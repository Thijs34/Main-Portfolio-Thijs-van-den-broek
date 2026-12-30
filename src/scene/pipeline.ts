import {
  AdditiveBlending,
  HalfFloatType,
  Mesh,
  NoBlending,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderTarget,
  type Camera,
  type WebGLRenderer,
} from "three";
import { downFragment, finishFragment, fullscreenVertex, upFragment } from "./shaders";

const glowTargets = (count: number) =>
  Array.from({ length: count }, () => new WebGLRenderTarget(1, 1, { type: HalfFloatType, depthBuffer: false }));

/** Renders the scene with its mirror image, adds the glow of bright light and finishes the picture. */
export class Pipeline {
  private readonly renderer: WebGLRenderer;
  private readonly quad = new Mesh(new PlaneGeometry(2, 2));
  private readonly quadScene = new Scene().add(this.quad);
  private readonly quadCamera = new OrthographicCamera();
  private readonly main = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 });
  private readonly mirror = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 });
  private readonly mirrorLevels = glowTargets(4);
  /** The mirror image, out of focus. The floor shows this. */
  readonly reflection = this.mirrorLevels[0].texture;
  private readonly levels = glowTargets(6);
  private readonly down = new ShaderMaterial({
    vertexShader: fullscreenVertex,
    fragmentShader: downFragment,
    uniforms: { uSource: { value: null }, uTexel: { value: new Vector2() }, uThreshold: { value: 0 } },
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
  private readonly up = new ShaderMaterial({
    vertexShader: fullscreenVertex,
    fragmentShader: upFragment,
    uniforms: { uSource: { value: null }, uTexel: { value: new Vector2() }, uStrength: { value: 1 } },
    blending: AdditiveBlending,
    depthTest: false,
    depthWrite: false,
  });
  readonly finish = new ShaderMaterial({
    vertexShader: fullscreenVertex,
    fragmentShader: finishFragment,
    uniforms: {
      uScene: { value: this.main.texture },
      uBloom: { value: this.levels[0].texture },
      uBloomStrength: { value: 0.5 },
      uTime: { value: 0 },
    },
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });

  constructor(renderer: WebGLRenderer) {
    this.renderer = renderer;
    this.quad.frustumCulled = false;
  }

  /** Size in real pixels. */
  resize(width: number, height: number) {
    this.main.setSize(width, height);
    this.mirror.setSize(Math.ceil(width / 2), Math.ceil(height / 2));
    const fit = (targets: WebGLRenderTarget[], first: number) =>
      targets.forEach((target, i) => {
        const scale = first * 2 ** i;
        target.setSize(Math.max(1, Math.ceil(width / scale)), Math.max(1, Math.ceil(height / scale)));
      });
    fit(this.mirrorLevels, 4);
    fit(this.levels, 2);
  }

  /** Lets the graphics driver compile every shader in the background, before the first picture. */
  async prepare(scene: Scene, camera: Camera) {
    const { renderer, quad, quadScene, quadCamera } = this;
    const compile = (material: ShaderMaterial, target: WebGLRenderTarget | null) => {
      quad.material = material;
      renderer.setRenderTarget(target);
      return renderer.compileAsync(quadScene, quadCamera);
    };
    renderer.setRenderTarget(this.main);
    await Promise.all([
      renderer.compileAsync(scene, camera),
      compile(this.down, this.levels[0]),
      compile(this.up, this.levels[0]),
      compile(this.finish, null),
    ]);
  }

  private pass(material: ShaderMaterial, target: WebGLRenderTarget | null, clear: boolean) {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.renderer.autoClear = clear;
    this.renderer.render(this.quadScene, this.quadCamera);
  }

  /** Shrinks a picture step by step and adds the steps back together, which leaves a soft, wide blur in the first one. */
  private blur(from: WebGLRenderTarget, levels: WebGLRenderTarget[], threshold: number, spread: number) {
    const { down, up } = this;
    levels.forEach((level, i) => {
      const source = i === 0 ? from : levels[i - 1];
      down.uniforms.uSource.value = source.texture;
      down.uniforms.uTexel.value.set(1 / source.width, 1 / source.height);
      down.uniforms.uThreshold.value = i === 0 ? threshold : 0;
      this.pass(down, level, true);
    });
    up.uniforms.uStrength.value = spread;
    for (let i = levels.length - 1; i > 0; i--) {
      up.uniforms.uSource.value = levels[i].texture;
      up.uniforms.uTexel.value.set(1 / levels[i].width, 1 / levels[i].height);
      this.pass(up, levels[i - 1], false);
    }
  }

  render(scene: Scene, camera: Camera, beforeMirror: () => void, afterMirror: () => void) {
    const { renderer } = this;
    renderer.autoClear = true;

    beforeMirror();
    renderer.setRenderTarget(this.mirror);
    renderer.render(scene, camera);
    this.blur(this.mirror, this.mirrorLevels, 0, 0.55);
    afterMirror();
    renderer.autoClear = true;
    renderer.setRenderTarget(this.main);
    renderer.render(scene, camera);
    this.blur(this.main, this.levels, 1, 0.8);
    this.pass(this.finish, null, true);
  }

  dispose() {
    [this.main, this.mirror, ...this.mirrorLevels, ...this.levels].forEach((target) => target.dispose());
    [this.down, this.up, this.finish].forEach((material) => material.dispose());
    this.quad.geometry.dispose();
  }
}
