import { BufferGeometry, Float32BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry,
  OctahedronGeometry, PlaneGeometry } from "three/webgpu";
import { rng } from "../../stage/rng";

// Each strip is a separate helix, swept along its own path on the GPU.
// Positions encode phase, cross-section (-1..1) and private phase offset.
export function strips(wires: boolean, compact: boolean) {
  const random = rng(wires ? 319 : 709);
  const turns = wires ? (compact ? 62 : 112) : 18;
  const steps = compact ? 164 : 256;
  const sides = wires ? 1 : 6;
  const positions: number[] = [], strands: number[] = [], indices: number[] = [];
  for (let i = 0; i < turns; i++) {
    const initial = random() * Math.PI * 2;
    const offset = random() * Math.PI * 2;
    const width = wires ? .32 + random() * .88 : 5 + 24 * random() ** 2;
    const radius = 12 + random() * (wires ? 104 : 68);
    const seed = random();
    // Breaks in the strands are scattered, so the coronas have no common seam.
    const arc = 2 * Math.PI * (.5 + random() * .49);
    for (let u = 0; u <= steps; u++) {
      const along = u / steps;
      for (let v = 0; v <= sides; v++) {
        const index = positions.length / 3;
        positions.push(initial + along * arc, 2 * v / sides - 1, offset);
        strands.push(width, radius, along, seed);
        if (u && v) {
          const before = index - sides - 1;
          indices.push(before - 1, before, index, before - 1, index, index - 1);
        }
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("strand", new Float32BufferAttribute(strands, 4));
  geometry.setIndex(indices);
  return geometry;
}

// Instance parameters carry the orbit, axial spread and mass of each object.
// The entire sculpture has four draw calls, independent of the particle count.
export function debris(sparks: boolean, compact: boolean) {
  const random = rng(sparks ? 2207 : 930);
  const count = sparks ? (compact ? 10500 : 27000) : (compact ? 130 : 270);
  const base = sparks ? new PlaneGeometry(1, 1) : new OctahedronGeometry(1);
  const geometry = new InstancedBufferGeometry();
  if (base.index) geometry.setIndex(base.index);
  for (const [key, attribute] of Object.entries(base.attributes)) geometry.setAttribute(key, attribute);
  const orbit = new Float32Array(count * 4);
  const body = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const s = random();
    const a = random() * Math.PI * 2;
    const angle = random() * Math.PI * 2;
    const radial = 420 + (random() - .36) * (100 + 480 * s ** 4);
    const size = sparks ? .8 + random() ** 5 * 4.7 : 1 + random() ** 4 * 36;
    orbit.set([a, radial, angle, s], 4 * i);
    body.set([size, random(), random(), random()], 4 * i);
  }
  geometry.setAttribute("orbit", new InstancedBufferAttribute(orbit, 4));
  geometry.setAttribute("body", new InstancedBufferAttribute(body, 4));
  geometry.instanceCount = count;
  return geometry;
}
