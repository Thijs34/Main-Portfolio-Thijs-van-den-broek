import { BufferAttribute, BufferGeometry, Vector3, type Curve } from "three";

type TubeOptions = {
  /** Radius at a distance along the tube. */
  radius: (distance: number) => number;
  /** Distance between two rings. */
  spacing: number;
  segments: number;
  /** Where this tube starts on the total length of everything that is written before it. */
  offset?: number;
};

const CAP_RINGS = 5;

/**
 * A round tube along a curve, closed with half spheres. The shader needs more than three's own
 * TubeGeometry has: the direction of the tube, its radius and the distance along it.
 */
export const tubeGeometry = (curve: Curve<Vector3>, { radius, spacing, segments, offset = 0 }: TubeOptions) => {
  const length = curve.getLength();
  const steps = Math.ceil(length / spacing);
  const rings: { centre: Vector3; tangent: Vector3; distance: number; radius: number; size: number; lean: number }[] = [];

  const addCap = (at: number, direction: 1 | -1) => {
    const centre = curve.getPointAt(at);
    const tangent = curve.getTangentAt(at);
    const size = radius(at * length);
    for (let i = 0; i < CAP_RINGS; i++) {
      const angle = ((direction === -1 ? i : CAP_RINGS - 1 - i) / CAP_RINGS) * (Math.PI / 2);
      const lean = direction * Math.cos(angle);
      rings.push({
        centre: centre.clone().addScaledVector(tangent, lean * size),
        tangent,
        distance: at * length + lean * size,
        radius: size * Math.sin(angle),
        size,
        lean,
      });
    }
  };

  addCap(0, -1);
  for (let i = 0; i <= steps; i++) {
    const at = i / steps;
    rings.push({
      centre: curve.getPointAt(at),
      tangent: curve.getTangentAt(at),
      distance: at * length,
      radius: radius(at * length),
      size: radius(at * length),
      lean: 0,
    });
  }
  addCap(1, 1);

  const stride = segments + 1;
  const count = rings.length * stride;
  const centres = new Float32Array(count * 3);
  const normals = new Float32Array(count * 3);
  const tangents = new Float32Array(count * 3);
  const along = new Float32Array(count * 3);
  const index: number[] = [];

  // Carry one side vector along the curve, so the rings don't twist.
  const side = new Vector3(0, 0, 1);
  const up = new Vector3();
  const normal = new Vector3();

  rings.forEach((ring, r) => {
    side.addScaledVector(ring.tangent, -side.dot(ring.tangent)).normalize();
    up.crossVectors(ring.tangent, side);
    const round = Math.sqrt(1 - ring.lean * ring.lean);
    for (let s = 0; s <= segments; s++) {
      const angle = (s / segments) * Math.PI * 2;
      normal
        .copy(side)
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(up, Math.sin(angle))
        .multiplyScalar(round)
        .addScaledVector(ring.tangent, ring.lean);
      const v = r * stride + s;
      ring.centre.toArray(centres, v * 3);
      normal.toArray(normals, v * 3);
      ring.tangent.toArray(tangents, v * 3);
      along[v * 3] = offset + ring.distance;
      along[v * 3 + 1] = ring.radius;
      along[v * 3 + 2] = ring.size;
      if (r > 0 && s > 0) {
        const a = v - stride - 1;
        const b = v - 1;
        index.push(a, a + 1, b, b, a + 1, v);
      }
    }
  });

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(centres, 3));
  geometry.setAttribute("normal", new BufferAttribute(normals, 3));
  geometry.setAttribute("tangent3", new BufferAttribute(tangents, 3));
  geometry.setAttribute("along", new BufferAttribute(along, 3));
  geometry.setIndex(index);
  return { geometry, length };
};
