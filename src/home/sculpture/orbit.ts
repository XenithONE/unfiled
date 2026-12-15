import {
  AdditiveBlending, Color, DoubleSide, Group, Mesh, MeshBasicNodeMaterial, Vector2, type Texture,
  type BufferGeometry,
} from "three/webgpu";
import { attribute, cameraProjectionMatrix, dFdx, dFdy, positionView, transformNormalToView } from "three/tsl";
import {
  Fn, abs, clamp, cos, cross, dot, exp, float, floor, fract, instanceIndex, length, mix, modelViewMatrix, normalize, texture,
  positionLocal, pow, reflect, sin, smoothstep, uniform, uv, varying, vec2, vec3, vec4, type N,
} from "../../stage/tsl";
import { debris, strips } from "./geometry";

export function createOrbit(compact: boolean, cover: Texture, size: Vector2) {
  const field = new Group();
  const ring = new Group();
  ring.rotation.x = 1.135;
  field.add(ring);
  const u = {
    time: uniform(0), burst: uniform(0), focus: uniform(0), reveal: uniform(0), pointer: uniform(new Vector2()),
    formation: uniform(0), pictureSize: uniform(size), tint: uniform(new Color("#ff550d")),
  };
  const { time, burst, tint, focus, reveal, pointer, formation, pictureSize } = u;
  const meshes: Mesh<BufferGeometry, MeshBasicNodeMaterial>[] = [];
  function layer(geometry: BufferGeometry, additive = false) {
    const material = new MeshBasicNodeMaterial();
    material.side = DoubleSide;
    material.forceSinglePass = true;
    material.fog = false;
    if (additive) {
      material.transparent = true;
      material.blending = AdditiveBlending;
      material.depthWrite = false;
    }
    const mesh = new Mesh(geometry, material);
    // Raw vertices are packed parameters. Their CPU bounds do not describe the object.
    mesh.frustumCulled = false;
    ring.add(mesh);
    meshes.push(mesh);
    return material;
  }

  function polar(a: N, r: N, h: N) {
    return vec3(cos(a).mul(r), sin(a).mul(r), h);
  }
  // Product photography lighting. Long softboxes, sharp edges, one warm
  // reflected strip. Only the facets of the flying crystals use flat normals.
  function silver(n: N) {
    const eye = normalize(positionView);
    const ray = reflect(eye, n).toVar();
    const strip = ray.y.add(ray.x.mul(.34)).add(pointer.x.mul(.24)).add(sin(time.mul(.43)).mul(.15));
    const rim = pow(float(1).sub(abs(dot(n, eye))).max(0), 4);
    const soft = exp(strip.sub(.48).pow2().mul(-52)).mul(.6);
    const light = smoothstep(.97, .997, cos(strip.mul(8.1))).mul(.64);
    const band = exp(ray.z.add(.25).pow2().mul(-145)).mul(1.25);
    const fire = pow(sin(ray.x.mul(6.1).add(ray.z.mul(2.7))).mul(.5).add(.5), 9);
    return vec3(.85, .91, 1).mul(soft.add(light).add(band).add(rim).add(.003))
      .add(tint.mul(fire).mul(focus.add(1.4)));
  }

  function makeRibbon(wire: boolean) {
    const mat = layer(strips(wire, compact), wire);
    const strand: N = attribute("strand", "vec4");
    const vNormal = varying(vec3(0));
    const vColor = varying(vec3(0));
    function sweep(p: N) {
      const seed = strand.w;
      const wave = p.x.mul(3).add(time.mul(.56)).add(seed.mul(2));
      const a = p.x.add(time.mul(.018)).add(sin(wave).mul(.075)).add(burst.mul(seed).mul(2));
      const twist = a.mul(2).sub(time.mul(.52)).add(p.z).add(sin(wave).mul(.63));
      const spread = strand.y.mul(sin(a.mul(3).add(time.mul(.72))).mul(.36).add(.91));
      const taper = sin(strand.z.mul(Math.PI)).max(.015);
      const side = strand.x.mul(p.y).mul(taper).mul(float(1).sub(burst.mul(.76)));
      const roll = twist.add(p.y.mul(.61)).add(time.mul(.2));
      const r = float(434).add(cos(twist).mul(spread)).add(cos(roll).mul(side))
        .add(sin(a.mul(2).add(.8)).mul(41)).add(burst.mul(seed.sub(.4)).mul(590));
      const h = sin(twist).mul(spread).add(sin(roll).mul(side)).add(sin(wave).mul(23))
        .add(burst.mul(sin(p.z)).mul(355));
      if (wire) {
        const spark = pow(cos(p.x.mul(2).sub(time.mul(2.7)).add(p.z)).mul(.5).add(.5), 19);
        const heat = mix(tint, vec3(.9, .96, 1), smoothstep(.72, .79, seed));
        vColor.assign(heat.mul(taper).mul(spark.mul(1.8).add(.14)).mul(focus.add(.72)));
      }
      return polar(a, r, h);
    }
    mat.positionNode = Fn(() => {
      const p = positionLocal;
      const center = sweep(p).toVar();
      if (!wire) {
        // A small step along and across the twisted metal gives a smooth
        // normal even where two strips cross or turn almost edge-on.
        const tangent = sweep(p.add(vec3(.002, 0, 0))).sub(center);
        const across = sweep(p.add(vec3(0, .015, 0))).sub(center);
        vNormal.assign(transformNormalToView(normalize(cross(tangent, across))));
      }
      return center;
    })();
    if (wire) mat.colorNode = vColor.mul(reveal.add(.48));
    else mat.colorNode = Fn(() => {
      const decay = mix(float(.058), float(.95), reveal);
      const reflection = silver(normalize(vNormal));
      return reflection.mul(decay);
    })();
  }
  makeRibbon(false);
  makeRibbon(true);

  const orbit: N = attribute("orbit", "vec4");
  const body: N = attribute("body", "vec4");
  function trajectory() {
    const rate = body.z.mul(.33).add(.055);
    const theta = orbit.x.add(time.mul(rate)).add(burst.mul(body.w).mul(2.8));
    const deflection = orbit.z.add(theta.mul(3)).add(time.mul(.58));
    const spread = orbit.w.mul(112).add(18);
    const r = orbit.y.add(cos(deflection).mul(spread)).add(burst.mul(body.y.sub(.4)).mul(1080));
    const h = sin(deflection).mul(spread).add(burst.mul(body.z.sub(.5)).mul(1380));
    return polar(theta, r, h);
  }
  const shards = layer(debris(false, compact));
  shards.positionNode = Fn(() => {
    const a = time.mul(body.y.add(.3)).add(orbit.z).add(burst.mul(6));
    const spin = orbit.x.add(orbit.z.mul(.32)).add(time.mul(.13)).add(burst.mul(2));
    const p = positionLocal.mul(body.x).mul(vec3(.29, 1.2, .18)).mul(burst.mul(1.4).add(1));
    const side = p.x.mul(cos(a)).sub(p.z.mul(sin(a)));
    return trajectory().add(vec3(
      side.mul(cos(spin)).sub(p.y.mul(sin(spin))),
      side.mul(sin(spin)).add(p.y.mul(cos(spin))),
      p.x.mul(sin(a)).add(p.z.mul(cos(a))),
    ));
  })();
  shards.colorNode = Fn(() => {
    const normal = normalize(cross(dFdx(positionView), dFdy(positionView)));
    return silver(normal).mul(reveal.add(.42));
  })();

  // Camera-facing embers. A small number bloom into four-point stars as
  // they pass a light source or sweep close to the pointer.
  const stars = layer(debris(true, compact), true);
  const radiance = varying(vec3(0));
  const flare = varying(float(0));
  const portrait = varying(float(0));
  const halo = varying(float(0));
  // The same embers now double as a photographic screen. Only part of the
  // field converges, leaving a moving fringe around the image.
  const cols = compact ? 120 : 192, rows = compact ? 70 : 112;
  stars.vertexNode = Fn(() => {
    const source = modelViewMatrix.mul(vec4(trajectory(), 1));
    const id = float(instanceIndex);
    const cell = vec2(fract(id.div(cols)), floor(id.div(cols)).div(rows)).add(vec2(.5 / cols, .5 / rows));
    // Disperse a few points at the corners to avoid a rectangular cutout.
    const edge = length(cell.sub(.5).mul(2));
    const bound = float(1).sub(smoothstep(.97, 1.34, edge.add(body.w.mul(.1))));
    const arrive = smoothstep(0, .71, formation.sub(body.z.mul(.28))).mul(bound).mul(float(1).sub(floor(cell.y)));
    const sample = texture(cover, cell).level(0);
    const destination = vec3(cell.sub(.5).mul(pictureSize), sample.g.mul(36).add(-3040));
    const path = sin(arrive.mul(Math.PI)).mul(body.w.sub(.5)).mul(420);
    const center = vec4(mix(source.xyz, destination, arrive).add(vec3(0, path, path)), 1);
    const delta = center.xy.sub(pointer.mul(vec2(830, 510)));
    const proximity = float(1).sub(smoothstep(0, 275, length(delta)));
    const twinkle = pow(sin(time.mul(body.z.mul(4).add(2)).add(orbit.z)).mul(.5).add(.5), 7);
    const sparkle = smoothstep(.963, .998, body.w).mul(twinkle);
    const aperture = mix(smoothstep(170, 365, length(center.xy.mul(vec2(1, 1.4)))), float(1), reveal);
    const size = body.x.mul(float(.75).add(sparkle.mul(11)).add(burst.mul(.65)).add(proximity.mul(.5))).mul(aperture);
    // A few hundred wider sprites make moving pools of light along the
    // filaments, without an additional full-resolution bloom render pass.
    const haze = smoothstep(.974, 1, body.y).mul(float(1).sub(arrive));
    halo.assign(haze);
    const pixel = pictureSize.div(vec2(cols, rows)).mul(1.33);
    const sprite = mix(vec2(size.add(haze.mul(twinkle.mul(75).add(44)))), pixel, arrive);
    const hot = tint.mul(1.25).add(vec3(.18, .035, .002));
    const color = mix(hot, vec3(.94, .97, 1), smoothstep(.6, .84, body.y));
    const base = color.mul(twinkle.add(.07)).mul(proximity.add(1).add(focus));
    const glow = mix(base, tint.mul(twinkle.add(.04)).mul(.039), smoothstep(.001, .03, haze));
    radiance.assign(mix(glow, sample.rgb.mul(1.48), arrive));
    portrait.assign(arrive);
    flare.assign(sparkle);
    return cameraProjectionMatrix.mul(center.add(vec4(positionLocal.xy.mul(sprite), 0, 0)));
  })();
  stars.colorNode = Fn(() => {
    const q = abs(uv().sub(.5).mul(2));
    const radius = dot(q, q);
    const shape = exp(radius.mul(-5.8).mul(flare.mul(18).add(1)));
    const rays = exp(q.x.min(q.y).mul(-39)).mul(clamp(float(1).sub(radius), 0, 1)).mul(flare);
    const lens = mix(shape.add(rays), exp(radius.mul(-10)), halo);
    return radiance.mul(mix(lens, float(1).sub(smoothstep(.25, 1, radius)), portrait));
  })();

  return {
    field, ring, u,
    dispose() {
      for (const { geometry, material } of meshes) {
        geometry.dispose();
        material.dispose();
      }
    },
  };
}
