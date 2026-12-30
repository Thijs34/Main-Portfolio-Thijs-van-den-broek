import {
  AdditiveBlending,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  MathUtils,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Quaternion,
  Raycaster,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  ImageBitmapLoader,
  Texture,
  Plane,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { filmsPlay, filmUrl } from "../lib/films";
import { imageUrl, type ResponsiveImage } from "../lib/images";
import { smallScreen } from "../lib/screen";
import { Film } from "./film";
import { Pipeline } from "./pipeline";
import {
  floorFragment,
  haloFragment,
  hazeFragment,
  planeVertex,
  screenFragment,
  tubeFragment,
  tubeVertex,
} from "./shaders";
import { signatureCurves } from "./signature";
import { tubeGeometry } from "./tube";

export type ScreenSource = {
  image: ResponsiveImage;
  color: string;
  /** Path of a silent film that takes the place of the image. */
  film?: string;
  /** How many standing panels the image consists of. */
  panels?: number;
};

type Screen = { screen: ShaderMaterial; halo: ShaderMaterial; group: Group; from: number; film: Film | null };

const FOV = 32;
const SCREEN = new Vector2(6.4, 3.6);
/** Part of the width that one of three panels takes. The rest is the space between them. */
const PANEL = 0.3164;
/** How far the outer panels turn towards the middle. */
const PANEL_ANGLE = 0.3;
const SIGNATURE_AT = new Vector3(0, 2.5, 0);
const GLASS = 0.098;
const LINE = 0.022;
const WHITE = "#eef1ff";
/** The opening looks at the signature slightly from the side, so its depth shows. */
const HERO_ANGLE = -0.38;

/** Where the camera stands, where it looks, and how far the picture is moved on screen (-1 to 1). */
type Pose = { position: Vector3; rotation: Quaternion; shift: Vector2 };

const smoother = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const lookAlong = (from: Vector3, to: Vector3) => {
  const camera = new PerspectiveCamera();
  camera.position.copy(from);
  camera.lookAt(to);
  return camera.quaternion.clone();
};

/** One flat screen, or three panels around the visitor like an open altarpiece. */
const screenGeometry = (panels: number) => {
  if (panels === 1) return new PlaneGeometry(SCREEN.x, SCREEN.y);
  const width = PANEL * SCREEN.x;
  const hinge = SCREEN.x / 2 - width;
  const x = [-hinge - width * Math.cos(PANEL_ANGLE), -hinge, -width / 2, width / 2, hinge, hinge + width * Math.cos(PANEL_ANGLE)];
  const z = [width * Math.sin(PANEL_ANGLE), 0, 0, 0, 0, width * Math.sin(PANEL_ANGLE)];
  const u = [0, PANEL, 0.5 - PANEL / 2, 0.5 + PANEL / 2, 1 - PANEL, 1];
  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute(x.flatMap((value, i) => [value, -SCREEN.y / 2, z[i], value, SCREEN.y / 2, z[i]]), 3),
  );
  geometry.setAttribute("uv", new Float32BufferAttribute(u.flatMap((value) => [value, 0, value, 1]), 2));
  geometry.setIndex([0, 4, 8].flatMap((i) => [i, i + 2, i + 1, i + 1, i + 2, i + 3]));
  return geometry;
};

export class World {
  private readonly renderer: WebGLRenderer;
  private readonly pipeline: Pipeline;
  private readonly scene = new Scene();
  private readonly camera = new PerspectiveCamera(FOV, 1, 0.05, 140);
  /** Everything that the floor mirrors. */
  private readonly solid = new Group();
  private readonly floor: Mesh<PlaneGeometry, ShaderMaterial>;
  private readonly tubes: ShaderMaterial;
  private readonly haze: ShaderMaterial;
  private readonly screens: Screen[] = [];
  private poses: Pose[] = [];
  private flights: CatmullRomCurve3[] = [];
  /** How far the light has come at each stop. */
  private heads: number[] = [];
  private signatureLength = 0;
  /** Size of a pixel at a distance of 1. */
  private pixel = 0.001;
  private readonly opening = new Group();
  private readonly line = new Group();
  private readonly closing = new Group();
  /** How bright the end of the light is. It cools down when it has nowhere to go. */
  private heat = 5;
  private head = 0;
  private readonly pointer = new Vector2();
  private readonly pointerSmooth = new Vector2();
  private pointerPower = 0;
  private readonly ray = new Raycaster();
  private readonly wall = new Plane(new Vector3(0, 0, 1), 0);
  private time = 0;
  /** 0 to 1 while the signature is being written. */
  private intro = 0;
  /** 0 is the opening, 1 the first project and so on; then the text about Thijs, then the closing. */
  progress = 0;
  /** -1 to 1 while the page stands still at a stop. The camera keeps moving a little. */
  linger = 0;
  /** Colour for the signature in the opening, for example of the project someone points at. */
  accent: string | null = null;
  private readonly heroColor = new Color(WHITE);

  constructor(canvas: HTMLCanvasElement, sources: ScreenSource[]) {
    this.renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 1);
    this.pipeline = new Pipeline(this.renderer);
    this.scene.add(this.solid);
    this.solid.add(this.opening, this.line, this.closing);

    const stops = sources.length + 2;
    this.tubes = new ShaderMaterial({
      vertexShader: tubeVertex,
      fragmentShader: tubeFragment,
      defines: { STOPS: stops },
      uniforms: {
        uTime: { value: 0 },
        uHead: { value: 0 },
        uHeat: { value: 5 },
        // Only the opening shows glass that has no light in it yet.
        uUnlit: { value: 1 },
        uIdle: { value: 0.52 },
        uPixel: { value: 0.001 },
        uPointer: { value: new Vector3(0, 0, -100) },
        uPointerPower: { value: 0 },
        uColors: { value: [this.heroColor, ...sources.map(({ color }) => new Color(color)), new Color(WHITE)] },
        uStarts: { value: new Array(stops).fill(0) },
        uFog: { value: 0.028 },
      },
    });

    this.floor = new Mesh(
      new PlaneGeometry(400, 400).rotateX(-Math.PI / 2),
      new ShaderMaterial({
        vertexShader: planeVertex,
        fragmentShader: floorFragment,
        uniforms: {
          uMirror: { value: this.pipeline.reflection },
          uResolution: { value: new Vector2(1, 1) },
          uGloss: { value: 1 },
          uFog: { value: 0.02 },
        },
      }),
    );
    this.scene.add(this.floor);

    this.haze = new ShaderMaterial({
      vertexShader: planeVertex,
      fragmentShader: hazeFragment,
      uniforms: { uTime: this.tubes.uniforms.uTime, uPower: { value: 0 }, uColor: { value: this.heroColor } },
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      side: DoubleSide,
    });
    const haze = new Mesh(new PlaneGeometry(26, 13), this.haze);
    haze.position.set(0.4, 2.6, -2.5);
    this.solid.add(haze);

    // Decodes away from the main thread, so scrolling doesn't stutter while images come in.
    const loader = new ImageBitmapLoader().setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none" });
    sources.forEach((source) => this.addScreen(loader, source));
  }

  private addScreen(loader: ImageBitmapLoader, { image, color, film: path, panels = 1 }: ScreenSource) {
    const halo = SCREEN.clone().multiplyScalar(2.6);
    const film = path ? new Film(filmUrl(path)) : null;
    const shared = {
      uMap: { value: null as Texture | null },
      uReady: { value: 0 },
      uFilm: { value: film?.texture ?? null },
      uFilmReady: { value: 0 },
      uPower: { value: 0 },
    };
    const base = {
      ...shared,
      uSize: { value: SCREEN },
      uPanel: { value: panels === 1 ? new Vector2(1, 1) : new Vector2(PANEL, (1 - PANEL) / 2) },
      uColor: { value: new Color(color) },
    };
    const screen = new ShaderMaterial({
      vertexShader: planeVertex,
      fragmentShader: screenFragment,
      uniforms: base,
      transparent: true,
      side: DoubleSide,
    });
    const haloMaterial = new ShaderMaterial({
      vertexShader: planeVertex,
      fragmentShader: haloFragment,
      uniforms: { ...base, uHalo: { value: halo } },
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      side: DoubleSide,
    });
    const group = new Group();
    const back = new Mesh(new PlaneGeometry(halo.x, halo.y), haloMaterial);
    back.position.z = -0.06;
    back.renderOrder = 1;
    const front = new Mesh(screenGeometry(panels), screen);
    front.renderOrder = 2;
    group.add(back, front);
    this.solid.add(group);
    this.screens.push({ screen, halo: haloMaterial, group, from: 0, film });

    loader.load(imageUrl(image, smallScreen() ? 960 : 1600), (bitmap) => {
      const texture = new Texture(bitmap);
      texture.flipY = false;
      texture.needsUpdate = true;
      texture.colorSpace = SRGBColorSpace;
      texture.minFilter = LinearMipmapLinearFilter;
      texture.magFilter = LinearFilter;
      texture.anisotropy = 8;
      shared.uMap.value = texture;
      shared.uReady.value = 1;
      // Upload now, not at the moment the screen comes into view.
      this.renderer.initTexture(texture);
    });
  }

  /** Puts the screens, the line and the camera in place for this shape of window. */
  private build(aspect: number) {
    const portrait = aspect < 0.9;
    // In a tall window the text is on top of the reflection.
    this.floor.material.uniforms.uGloss.value = portrait ? 0.35 : 1;
    const tan = Math.tan(MathUtils.degToRad(this.camera.fov / 2)) * 2;
    const share = portrait ? 0.9 : 0.58;
    const distance = Math.max(SCREEN.x / (share * tan * aspect), SCREEN.y / ((portrait ? 0.4 : 0.62) * tan));
    const spacing = distance + 5;
    const sideways = portrait ? 1.2 : 2.6;

    const knots: Vector3[] = [];
    const marks: number[] = [];
    knots.push(
      new Vector3(2.603, -0.305, 0).add(SIGNATURE_AT),
      new Vector3(3.9, 2.12, -0.4),
      new Vector3(5.7, 1.85, -1.5),
      new Vector3(6.6, 1.15, -3.8),
      new Vector3(5, 0.35, -7),
    );

    const heroDistance = Math.max(11.4, 6.1 / (tan * aspect));
    const heroPosition = new Vector3(Math.sin(HERO_ANGLE) * heroDistance, 1.35, Math.cos(HERO_ANGLE) * heroDistance);
    this.poses = [
      {
        position: heroPosition,
        rotation: lookAlong(heroPosition, new Vector3(0, 1.95, 0)),
        shift: portrait ? new Vector2(0, 0.2) : new Vector2(0.1, 0.06),
      },
    ];
    this.flights = [];

    let last = heroPosition;
    let through = new Vector3(0.78, SIGNATURE_AT.y - 1.24, 0);
    let behind = 0;
    this.screens.forEach(({ group }, i) => {
      const side = i % 2 === 0 ? 1 : -1;
      // In a tall window the line comes from the other side, so it stays clear of the text.
      const swing = portrait ? -side : side;
      const centre = new Vector3(side * sideways, SCREEN.y / 2 + 0.5, -spacing * i - (portrait ? spacing * 0.8 : 13));
      const yaw = side * -0.16;
      group.position.copy(centre);
      group.rotation.y = yaw;

      const normal = new Vector3(Math.sin(yaw), 0, Math.cos(yaw));
      const position = centre.clone().addScaledVector(normal, distance);
      position.y = centre.y + 0.1;
      const target = centre.clone();
      target.y = position.y - 0.25;
      this.poses.push({
        position,
        rotation: lookAlong(position, target),
        shift: portrait ? new Vector2(0, 0.34) : new Vector2(side * (1 - share - 0.07), 0.02),
      });
      this.flights.push(new CatmullRomCurve3([last, through, position], false, "centripetal"));
      last = position;
      through = new Vector3(centre.x - side * (SCREEN.x / 2 + 1.7), 1.9, centre.z + 0.6);
      behind = centre.z;

      knots.push(new Vector3(centre.x - swing * 4.6, 0.05, centre.z + 3.4));
      marks.push(knots.length - 1);
      knots.push(
        new Vector3(centre.x + swing * 0.4, 0.05, centre.z + 1.5),
        new Vector3(centre.x + swing * 4.4, 0.05, centre.z - 1.4),
      );
    });

    // After the last project the line winds on over the empty floor...
    const aboutPosition = new Vector3(0, 2.7, behind - 4);
    this.poses.push({
      position: aboutPosition,
      rotation: lookAlong(aboutPosition, new Vector3(0, 1.5, behind - 24)),
      shift: new Vector2(0, -0.3),
    });
    this.flights.push(new CatmullRomCurve3([last, through, aboutPosition], false, "centripetal"));

    // ...and signs the page once more at the end.
    const closing = new Vector3(0, SIGNATURE_AT.y, behind - 44);
    const closingAngle = portrait ? 0.3 : 0.5;
    const closingDistance = Math.max(12.5, (portrait ? 6.3 : 10.5) / (tan * aspect));
    const closingPosition = new Vector3(
      Math.sin(closingAngle) * closingDistance,
      1.5,
      closing.z + Math.cos(closingAngle) * closingDistance,
    );
    this.poses.push({
      position: closingPosition,
      rotation: lookAlong(closingPosition, new Vector3(0, 2.1, closing.z)),
      shift: portrait ? new Vector2(0, 0.3) : new Vector2(0.36, 0.06),
    });
    this.flights.push(
      new CatmullRomCurve3([aboutPosition, new Vector3(-0.6, 2, behind - 16), closingPosition], false, "centripetal"),
    );
    knots.push(
      new Vector3(1.5, 0.05, behind - 9),
      new Vector3(-3.4, 0.05, behind - 14),
      new Vector3(-1.5, 0.05, behind - 21),
      new Vector3(3.6, 0.05, behind - 27),
      new Vector3(1.2, 0.05, behind - 34),
      new Vector3(-3.2, 0.05, behind - 39),
      new Vector3(-2.6, 0.05, closing.z),
    );

    [this.opening, this.line, this.closing].forEach((group) => {
      group.children.forEach((child) => (child as Mesh).geometry.dispose());
      group.clear();
    });
    let offset = 0;
    const add = (into: Group, curve: CatmullRomCurve3, radius: (d: number, length: number) => number, spacingOfRings: number) => {
      curve.arcLengthDivisions = 600;
      const total = curve.getLength();
      const { geometry, length } = tubeGeometry(curve, {
        radius: (d) => radius(d, total),
        spacing: spacingOfRings,
        segments: 20,
        offset,
      });
      const mesh = new Mesh(geometry, this.tubes);
      mesh.frustumCulled = false;
      into.add(mesh);
      offset += length;
    };

    const strokes = signatureCurves(SIGNATURE_AT);
    const flourish = strokes[strokes.length - 1];
    knots[0].copy(flourish.points[flourish.points.length - 1]);
    strokes.slice(0, -1).forEach((curve) => add(this.opening, curve, () => GLASS, 0.05));
    // The last stroke doesn't end: it gets thinner and runs on into the page.
    const flourishKnots = flourish.points.length;
    const path = new CatmullRomCurve3([...flourish.points, ...knots.slice(1)], false, "centripetal");
    path.arcLengthDivisions = 1200;
    const lengths = path.getLengths(1200);
    const at = (knot: number) => lengths[Math.round((knot / (path.points.length - 1)) * 1200)];
    const endOfFlourish = at(flourishKnots - 1);
    const start = offset;
    add(this.line, path, (d) => MathUtils.lerp(GLASS, LINE, MathUtils.smoothstep(d, endOfFlourish - 1.6, endOfFlourish + 1.2)), 0.06);
    this.signatureLength = start + endOfFlourish;
    const endOfLine = offset;
    signatureCurves(closing).forEach((curve) => add(this.closing, curve, () => GLASS, 0.05));

    const starts = this.tubes.uniforms.uStarts.value as number[];
    this.heads = [this.signatureLength + 3];
    marks.forEach((mark, i) => {
      const from = start + at(flourishKnots - 1 + mark);
      starts[i + 1] = from - 1;
      this.screens[i].from = from;
      this.heads.push(from + 12);
    });
    starts[starts.length - 1] = this.heads[this.heads.length - 1] + 4;
    this.heads.push(endOfLine - 14, offset + 1);
  }

  resize(width: number, height: number, density: number) {
    const aspect = width / height;
    this.renderer.setPixelRatio(density);
    this.renderer.setSize(width, height, false);
    const w = Math.round(width * density);
    const h = Math.round(height * density);
    this.pipeline.resize(w, h);
    this.floor.material.uniforms.uResolution.value.set(w, h);
    this.camera.fov = aspect < 0.9 ? 46 : FOV;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.pixel = (Math.tan(MathUtils.degToRad(this.camera.fov / 2)) * 2 * 0.7) / h;
    this.build(aspect);
  }

  prepare() {
    return this.pipeline.prepare(this.scene, this.camera);
  }

  /** Position in the window, from -1 to 1. */
  point(x: number, y: number) {
    this.pointer.set(x, y);
    this.pointerPower = 1;
  }

  /** Be at a stop straight away, for example when the page opens further down. */
  cut(stop: number) {
    this.intro = 1;
    this.progress = stop;
    this.head = this.heads[stop] ?? Infinity;
  }

  private moveCamera(dt: number) {
    const { camera, poses, flights } = this;
    const stop = Math.min(Math.floor(this.progress), poses.length - 1);
    const next = Math.min(stop + 1, poses.length - 1);
    const t = smoother(this.progress - stop);
    const from = poses[stop];
    const to = poses[next];

    if (next === stop) camera.position.copy(from.position);
    else flights[stop].getPoint(t, camera.position);
    camera.quaternion.copy(from.rotation).slerp(to.rotation, t);

    this.pointerSmooth.lerp(this.pointer, 1 - Math.exp(-dt * 3));
    const { x, y } = this.pointerSmooth;
    if (stop === 0) {
      // In the opening the camera circles the signature a little.
      const near = 1 - t;
      const angle = (x * 0.3 + Math.sin(this.time * 0.25) * 0.09) * near;
      camera.position.applyAxisAngle(new Vector3(0, 1, 0), angle);
      camera.position.y += y * 0.7 * near;
      camera.quaternion.premultiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), angle));
      camera.rotateX(-y * 0.05 * near);
    }
    camera.translateZ(-this.linger * 0.3);
    const drift = stop === 0 ? t : 1;
    camera.translateX(x * 0.35 * drift);
    camera.translateY(y * 0.2 * drift);
    camera.rotateY(x * 0.022 * drift);

    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] = -MathUtils.lerp(from.shift.x, to.shift.x, t);
    camera.projectionMatrix.elements[9] = -MathUtils.lerp(from.shift.y, to.shift.y, t);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
  }

  frame(dt: number) {
    this.time += dt;
    const { tubes, heads } = this;
    // Whoever scrolls on doesn't have to wait for the signature.
    this.intro = Math.min(1, this.intro + (dt / 3.4) * (1 + this.progress * 20));
    const stop = Math.min(Math.floor(this.progress), heads.length - 1);
    const next = Math.min(stop + 1, heads.length - 1);
    const written = MathUtils.lerp(heads[stop], heads[next], MathUtils.smoothstep(this.progress - stop, 0, 0.8));
    const before = this.head;
    const wanted = this.intro < 1 ? heads[0] * (1 - (1 - this.intro) ** 2) : written;
    this.head = this.intro < 1 ? wanted : MathUtils.damp(Math.min(this.head, heads[heads.length - 1]), wanted, 6, dt);

    const moving = Math.min(1, Math.abs(this.head - before) / Math.max(dt, 0.001) / 3);
    this.heat = MathUtils.damp(this.heat, 0.7 + 4.3 * moving, moving > 0.5 ? 6 : 1.2, dt);
    tubes.uniforms.uHeat.value = this.heat;
    // Each end of the page has its own signature. Only draw the one that can be in view.
    this.opening.visible = this.progress < 1;
    tubes.uniforms.uUnlit.value = this.progress < 1 ? 1 : 0;
    this.closing.visible = this.progress > this.screens.length;

    this.moveCamera(dt);

    this.heroColor.lerp(new Color(this.accent ?? WHITE), 1 - Math.exp(-dt * 6));
    this.pointerPower = MathUtils.damp(this.pointerPower, this.progress < 0.5 ? 0.6 : 0, 2, dt);
    this.ray.setFromCamera(this.pointerSmooth, this.camera);
    this.ray.ray.intersectPlane(this.wall, tubes.uniforms.uPointer.value);
    tubes.uniforms.uPointerPower.value = this.pointerPower;
    tubes.uniforms.uTime.value = this.time;
    tubes.uniforms.uHead.value = this.head;
    this.haze.uniforms.uPower.value = 0.05 * this.intro * Math.max(0, 1 - this.progress * 1.6);
    this.pipeline.finish.uniforms.uTime.value = this.time;

    this.screens.forEach(({ screen, group, from, film }, i) => {
      const { uPower, uFilmReady } = screen.uniforms;
      const power = MathUtils.smoothstep(this.head, from + 1, from + 9);
      uPower.value = power;
      if (film) {
        const ready = film.update(Math.abs(this.progress - i - 1), filmsPlay());
        uFilmReady.value = ready ? Math.min(1, uFilmReady.value + dt * 2.5) : 0;
      }
      group.visible = power > 0 && this.camera.position.z > group.position.z - 1;
    });

    this.pipeline.render(
      this.scene,
      this.camera,
      () => {
        this.floor.visible = false;
        this.solid.scale.y = -1;
        // The mirror image has half as many pixels, so the line has to be twice as thick to survive.
        tubes.uniforms.uPixel.value = this.pixel * 2.5;
      },
      () => {
        this.floor.visible = true;
        this.solid.scale.y = 1;
        tubes.uniforms.uPixel.value = this.pixel;
      },
    );
  }

  dispose() {
    this.solid.traverse((child) => child instanceof Mesh && child.geometry.dispose());
    this.screens.forEach(({ screen, halo, film }) => {
      film?.dispose();
      screen.uniforms.uMap.value?.dispose();
      screen.dispose();
      halo.dispose();
    });
    this.tubes.dispose();
    this.haze.dispose();
    this.floor.material.dispose();
    this.pipeline.dispose();
    this.renderer.dispose();
  }
}
