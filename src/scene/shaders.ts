/** Soft boxes in a dark studio, by direction. This is what the glass reflects. */
const studio = /* glsl */ `
  float softBox(vec3 dir, vec3 at, vec3 across, vec2 size, float soft) {
    float facing = dot(dir, at);
    if (facing <= 0.0) return 0.0;
    vec3 up = cross(at, across);
    vec2 p = abs(vec2(dot(dir, across), dot(dir, up)) / facing) - size;
    return smoothstep(soft, -soft, max(p.x, p.y));
  }

  vec3 studio(vec3 dir, vec3 light) {
    float top = softBox(dir, normalize(vec3(0.1, 1.0, 0.25)), vec3(1.0, 0.0, 0.0), vec2(1.6, 0.16), 0.1);
    float left = softBox(dir, normalize(vec3(-1.0, 0.25, 0.35)), normalize(vec3(0.35, 0.0, 1.0)), vec2(0.13, 1.5), 0.1);
    float right = softBox(dir, normalize(vec3(1.0, 0.1, -0.2)), normalize(vec3(0.2, 0.0, 1.0)), vec2(0.06, 1.2), 0.05);
    float behind = pow(max(-dir.z, 0.0), 4.0) * 0.12;
    return vec3(0.95, 0.97, 1.0) * (top * 7.0 + left * 4.0) + light * (right * 6.0 + behind + 0.02);
  }
`;

export const tubeVertex = /* glsl */ `
  attribute vec3 tangent3;
  attribute vec3 along;
  uniform float uPixel;
  varying vec3 vWorld;
  varying vec3 vNormal3;
  varying vec3 vTangent3;
  varying float vAlong;
  varying float vThin;
  varying float vRadius;

  void main() {
    vec4 centre = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(mat3(modelMatrix) * normal);
    // Never thinner than a pixel, or the line breaks up in the distance.
    float pixel = -(viewMatrix * centre).z * uPixel;
    float radius = max(along.y, pixel * step(0.0001, along.y));
    vThin = along.y / max(radius, 0.0001);
    vWorld = centre.xyz + n * radius;
    vNormal3 = n;
    vTangent3 = mat3(modelMatrix) * tangent3;
    vAlong = along.x;
    vRadius = along.z;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
  }
`;

/** A glass tube with a line of light inside. */
export const tubeFragment = /* glsl */ `
  uniform float uTime;
  uniform float uHead;
  uniform float uHeat;
  uniform float uUnlit;
  uniform float uIdle;
  uniform vec3 uPointer;
  uniform float uPointerPower;
  uniform vec3 uColors[STOPS];
  uniform float uStarts[STOPS];
  uniform float uFog;
  varying vec3 vWorld;
  varying vec3 vNormal3;
  varying vec3 vTangent3;
  varying float vAlong;
  varying float vThin;
  varying float vRadius;
  ${studio}

  vec3 lightColor(float s) {
    vec3 color = uColors[0];
    for (int i = 1; i < STOPS; i++) color = mix(color, uColors[i], smoothstep(uStarts[i] - 3.0, uStarts[i] + 3.0, s));
    return color;
  }

  void main() {
    vec3 toEye = cameraPosition - vWorld;
    float distanceToEye = length(toEye);
    vec3 v = toEye / distanceToEye;
    vec3 n = normalize(vNormal3);
    vec3 t = normalize(vTangent3);
    vec3 color = lightColor(vAlong);

    // How far from the middle of the tube are we looking? The glass acts as a lens, so the line of
    // light in the centre looks thicker than it is.
    vec3 across = normalize(n - t * dot(n, t) + 1e-5);
    vec3 eye = normalize(v - t * dot(v, t) + 1e-5);
    float offCentre = dot(cross(across, eye), t);

    float written = smoothstep(0.0, -0.25, vAlong - uHead);
    // The thin line only exists where there is light.
    if (written == 0.0 && (vRadius < 0.03 || uUnlit == 0.0)) discard;
    float fromHead = max(uHead - vAlong, 0.0);
    float hot = written * exp(-fromHead * 0.55);
    float wave = mod(vAlong - uTime * 2.6, 17.0) - 8.5;
    float pulse = exp(-wave * wave * 0.5);
    float touch = exp(-dot(vWorld - uPointer, vWorld - uPointer) * 1.1) * uPointerPower;
    float energy = written * (uIdle + pulse * 0.9 + touch * 2.2) + hot * uHeat;

    // White light splits into its colours on the way out, like in a prism. Coloured light doesn't.
    float white = min(color.r, min(color.g, color.b)) / max(color.r, max(color.g, color.b));
    vec3 split = vec3(1.0, 0.12, -1.0) * smoothstep(0.35, 0.8, white);
    // From far away the line of light is thinner than a pixel. Spread it out, or it breaks into dots.
    float pixel = fwidth(offCentre);
    float sharpness = 1.0 / (1.0 / 26.0 + pixel * pixel);
    vec3 line = exp(-pow(vec3(offCentre) + split * 0.1, vec3(2.0)) * sharpness) * sqrt(sharpness / 26.0);
    vec3 body = exp(-pow(vec3(offCentre) + split * 0.6, vec3(2.0)) * 4.5) * mix(vec3(1.0), vec3(1.2, 0.5, 1.5), abs(split.r));
    vec3 emitted = energy * (line * mix(color, vec3(1.0), 0.6) * 2.4 + body * color * 0.75);

    float facing = max(dot(n, v), 0.0);
    float fresnel = 0.04 + 0.3 * pow(1.0 - facing, 5.0);
    vec3 reflected = studio(reflect(-v, n), color) * fresnel;
    // Each colour bends a little differently, which gives the edges their fringe.
    vec3 bent = vec3(
      studio(refract(-v, n, 0.7), color).r,
      studio(refract(-v, n, 0.67), color).g,
      studio(refract(-v, n, 0.64), color).b
    );
    vec3 glass = reflected + bent * 0.05 * (1.0 - fresnel) + color * pow(1.0 - facing, 3.0) * 0.12 * written;
    // Far down the line it is too thin to see any glass.
    glass *= smoothstep(0.03, 0.09, vRadius);
    glass += vec3(0.012, 0.013, 0.016) * (1.0 - written);

    vec3 result = (glass + emitted) * mix(0.45, 1.0, vThin) * exp(-distanceToEye * uFog);
    gl_FragColor = vec4(result, 1.0);
  }
`;

export const planeVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const roundedBox = /* glsl */ `
  float roundedBox(vec2 p, vec2 half_, float r) {
    vec2 q = abs(p) - half_ + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
`;

/** What is on a screen, and where its edges are. Shared by the screen and the light around it. */
const screenPicture = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uReady;
  uniform sampler2D uFilm;
  uniform float uFilmReady;
  uniform float uPower;
  uniform vec2 uSize;
  // The width of a panel and the step to the next one, as part of the whole.
  uniform vec2 uPanel;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vWorld;
  ${roundedBox}

  // Distance to the edge of the nearest panel, negative inside of it.
  float screenEdge(vec2 p) {
    float last = floor((1.0 - uPanel.x) / uPanel.y + 0.5);
    float nearest = clamp(floor((p.x / uSize.x + 0.5 - uPanel.x * 0.5) / uPanel.y + 0.5), 0.0, last);
    p.x -= (nearest * uPanel.y + uPanel.x * 0.5 - 0.5) * uSize.x;
    return roundedBox(p, uSize * vec2(uPanel.x, 1.0) * 0.5, 0.12);
  }

  vec3 decode(vec3 c) {
    return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
  }

  // Slightly sharper than the graphics card would choose, or small text on a screen gets soft.
  const float SHARPER = -0.6;

  // The image, until the film is there.
  vec3 picture(vec2 at) {
    vec3 image = texture2D(uMap, at, SHARPER).rgb * uReady;
    return uFilmReady > 0.0 ? mix(image, decode(texture2D(uFilm, at, SHARPER).rgb), uFilmReady) : image;
  }

  vec3 blurredPicture(vec2 at) {
    vec3 image = textureLod(uMap, at, 7.3).rgb * uReady;
    return uFilmReady > 0.0 ? mix(image, decode(textureLod(uFilm, at, 7.1).rgb), uFilmReady) : image;
  }
`;

/** A project's screenshot or film as a lit screen. */
export const screenFragment = /* glsl */ `
  ${screenPicture}

  void main() {
    vec2 p = (vUv - 0.5) * uSize;
    float d = screenEdge(p);
    float edge = fwidth(d);
    float alpha = smoothstep(edge * 0.5, -edge * 0.5, d) * smoothstep(0.0, 0.2, uPower);
    if (alpha < 0.004) discard;
    vec3 image = picture(vUv);
    // The panel lights up from the bottom, where the line passes.
    float lit = smoothstep(0.0, 1.0, uPower * 1.8 - vUv.y * 0.8);
    vec3 rim = mix(uColor, vec3(1.0), 0.4) * smoothstep(edge * 2.5 + 0.012, 0.0, abs(d)) * 0.6 * uPower;
    gl_FragColor = vec4(image * 0.8 * lit + rim, alpha);
  }
`;

/** The light a screen throws around itself: its own picture, out of focus. */
export const haloFragment = /* glsl */ `
  uniform vec2 uHalo;
  ${screenPicture}

  void main() {
    vec2 p = (vUv - 0.5) * uHalo;
    float d = max(screenEdge(p), 0.0);
    vec3 image = blurredPicture(clamp(p / uSize + 0.5, 0.08, 0.92));
    float room = 1.0 - smoothstep(0.0, 1.0, length(p / (uHalo * 0.5)));
    // Fades towards the floor, where the reflection takes over.
    float ground = 0.25 + 0.75 * smoothstep(0.0, 1.6, abs(vWorld.y));
    float glow = (0.2 * exp(-d * 3.0) + 0.09 * exp(-d * 0.8)) * room * ground;
    gl_FragColor = vec4((image * 0.6 + uColor * 0.8) * glow * uPower, 1.0);
  }
`;

/** Wet black floor. It shows what is mirrored below it, smeared towards the viewer. */
export const floorFragment = /* glsl */ `
  uniform sampler2D uMirror;
  uniform vec2 uResolution;
  uniform float uGloss;
  uniform float uFog;
  varying vec3 vWorld;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    vec3 toEye = cameraPosition - vWorld;
    float distanceToEye = length(toEye);
    float facing = toEye.y / distanceToEye;
    float jitter = hash(gl_FragCoord.xy) - 0.5;
    vec3 sum = vec3(0.0);
    float total = 0.0;
    for (int i = -4; i <= 4; i++) {
      float x = (float(i) + jitter) / 4.0;
      float weight = exp(-x * x * 2.0);
      sum += texture2D(uMirror, uv + vec2(0.0, x * 0.03)).rgb * weight;
      total += weight;
    }
    float fresnel = 0.1 + 0.9 * pow(1.0 - facing, 5.0);
    gl_FragColor = vec4(sum / total * fresnel * uGloss * exp(-distanceToEye * uFog), 1.0);
  }
`;

/** Thin smoke behind the signature, lit by it. */
export const hazeFragment = /* glsl */ `
  uniform float uTime;
  uniform float uPower;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vWorld;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
  }
  float smoke(vec2 p) {
    float sum = 0.0, size = 0.5;
    for (int i = 0; i < 4; i++) {
      sum += noise(p) * size;
      p = mat2(1.6, 1.2, -1.2, 1.6) * p;
      size *= 0.5;
    }
    return sum;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(2.0, 1.0);
    float bend = smoke(p * 3.0 + uTime * 0.03);
    float density = smoothstep(0.25, 0.9, smoke(p * vec2(3.0, 5.0) + bend * 1.5 - uTime * vec2(0.04, 0.015)));
    float falloff = smoothstep(1.0, 0.0, length(p * vec2(1.05, 2.1))) * smoothstep(0.0, 3.0, abs(vWorld.y));
    gl_FragColor = vec4(uColor * density * falloff * falloff * uPower, 1.0);
  }
`;

export const fullscreenVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const downFragment = /* glsl */ `
  uniform sampler2D uSource;
  uniform vec2 uTexel;
  uniform float uThreshold;
  varying vec2 vUv;
  vec3 take(float x, float y) { return texture2D(uSource, vUv + vec2(x, y) * uTexel).rgb; }

  void main() {
    vec3 a = take(-2.0, 2.0), b = take(0.0, 2.0), c = take(2.0, 2.0);
    vec3 d = take(-2.0, 0.0), e = take(0.0, 0.0), f = take(2.0, 0.0);
    vec3 g = take(-2.0, -2.0), h = take(0.0, -2.0), i = take(2.0, -2.0);
    vec3 j = take(-1.0, 1.0), k = take(1.0, 1.0), l = take(-1.0, -1.0), m = take(1.0, -1.0);
    vec3 color = e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125;
    if (uThreshold > 0.0) {
      float bright = max(color.r, max(color.g, color.b));
      color = min(color, vec3(24.0)) * smoothstep(uThreshold * 0.6, uThreshold * 1.4, bright);
    }
    gl_FragColor = vec4(color, 1.0);
  }
`;

export const upFragment = /* glsl */ `
  uniform sampler2D uSource;
  uniform vec2 uTexel;
  uniform float uStrength;
  varying vec2 vUv;
  vec3 take(float x, float y) { return texture2D(uSource, vUv + vec2(x, y) * uTexel).rgb; }

  void main() {
    vec3 color = take(0.0, 0.0) * 4.0;
    color += (take(-1.0, 0.0) + take(1.0, 0.0) + take(0.0, -1.0) + take(0.0, 1.0)) * 2.0;
    color += take(-1.0, -1.0) + take(1.0, -1.0) + take(-1.0, 1.0) + take(1.0, 1.0);
    gl_FragColor = vec4(color / 16.0 * uStrength, 1.0);
  }
`;

export const finishFragment = /* glsl */ `
  uniform sampler2D uScene;
  uniform sampler2D uBloom;
  uniform float uBloomStrength;
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * 0.1031);
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  // Leaves normal colours alone, so screenshots keep theirs, and rolls off only what is brighter.
  vec3 shoulder(vec3 x) {
    const float start = 0.72;
    return mix(x, start + (1.0 - start) * tanh((x - start) / (1.0 - start)), step(start, x));
  }

  void main() {
    vec3 color = texture2D(uScene, vUv).rgb + texture2D(uBloom, vUv).rgb * uBloomStrength;
    // Very bright light turns white, like it does on film.
    float bright = max(color.r, max(color.g, color.b));
    color = mix(color, vec3(bright), smoothstep(1.2, 7.0, bright) * 0.75);
    color = shoulder(color);
    color = mix(color * 12.92, 1.055 * pow(max(color, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, color));
    // Fine grain hides the steps between very dark shades.
    float grain = hash(gl_FragCoord.xy + fract(uTime) * 61.0) + hash(gl_FragCoord.xy + fract(uTime) * 37.0 + 11.0) - 1.0;
    gl_FragColor = vec4(color + grain / 160.0, 1.0);
  }
`;
