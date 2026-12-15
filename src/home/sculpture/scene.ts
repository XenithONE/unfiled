import type { Project } from "../../types";
import {
  Color, MathUtils, PerspectiveCamera, Scene, Vector2, WebGPURenderer,
} from "three/webgpu";
import { createImprint } from "./imprint";
import { createOrbit } from "./orbit";

export type Instrument = {
  pause: (paused: boolean) => void;
  pulse: () => void;
  drag: (x: number, y: number) => void;
  dispose: () => void;
};

const { damp, clamp, smoothstep } = MathUtils;
const width = 1681 * 1.25;
const height = 936 * 1.5;
const distance = 3200;

export async function createInstrument(
  mount: HTMLDivElement, plate: HTMLImageElement, preview: { current: Project | null },
  signal: AbortSignal, lost: () => void,
): Promise<Instrument | null> {
  const canvas = document.createElement("canvas");
  const coarse = matchMedia("(pointer: coarse)").matches;
  const forceWebGL = !("gpu" in navigator && navigator.gpu) || new URLSearchParams(location.search).get("gl") === "1";
  // Test WebGL on the actual canvas only if WebGPU will not use it.
  if (forceWebGL && !canvas.getContext("webgl2", { alpha: true, antialias: !coarse })) return null;
  const renderer = new WebGPURenderer({
    canvas, forceWebGL, alpha: true, antialias: !coarse,
  });
  try {
    await renderer.init();
  } catch {
    // On a failed init, dispose() would start the rejected init again via setAnimationLoop.
    return null;
  }
  if (signal.aborted) {
    void renderer.dispose();
    return null;
  }
  const gpu = !!(renderer.backend as { isWebGPUBackend?: boolean }).isWebGPUBackend;
  canvas.dataset.renderer = gpu ? "webgpu" : "webgl2";
  const scene = new Scene();
  const camera = new PerspectiveCamera(360 / Math.PI * Math.atan(height / (2 * distance)), width / height, 10, 8000);
  camera.position.z = distance;
  const imprint = createImprint();
  const orbit = createOrbit(coarse, imprint.map, imprint.size);
  const { field, u } = orbit;
  scene.add(field);

  let disposed = false, paused = false, frame = 0;
  let last = 0, time = 0, shot = -4, amount = 0, slow = 0;
  let quality = coarse ? 1320 : 2050;
  const mouse = new Vector2(), aim = new Vector2(), turn = new Vector2(), twist = new Vector2();
  const ember = new Color("#ff550d");
  const accent = new Color();
  let previous: Project | null = null;
  let lastFormation = "0.000";
  const point = (e: PointerEvent) => {
    if (e.pointerType === "touch" || paused) return;
    if (preview.current && e.target instanceof Element && !e.target.closest(".film .cover")) preview.current = null;
    aim.set(2 * e.clientX / innerWidth - 1, 1 - 2 * e.clientY / innerHeight);
  };
  const reset = () => { aim.set(0, 0); turn.set(0, 0); };
  const size = () => {
    const w = Math.min(quality, Math.ceil(mount.offsetWidth * 1.25 * Math.min(devicePixelRatio, 1.8)));
    renderer.setSize(Math.max(1, w), Math.max(1, Math.round(w * height / width)), false);
  };

  function draw(now: number) {
    if (disposed || paused || document.hidden) return;
    // Use elapsed time for timing, and drop long interruptions such as a
    // background tab. Lower the pixel cost on GPUs that can't hold 30 Hz.
    const dt = last ? Math.min(.075, (now - last) / 1000) : .016;
    last = now;
    time += dt;
    if (time > 2 && quality > 900) {
      slow = Math.max(0, slow + (dt > .036 ? 1 : -.5));
      if (slow > 38) {
        quality = Math.floor(quality * .77);
        slow = 0;
        size();
      }
    }
    mouse.lerp(aim, 1 - Math.exp(-dt * 4));
    twist.lerp(turn, 1 - Math.exp(-dt * 7));
    const age = time - shot;
    const kick = (1 - Math.exp(-age * 12)) * (1 - smoothstep(age, .22, 1.92));
    amount = damp(amount, kick, 14, dt);
    const entry = smoothstep(time, 0, .68);
    if (preview.current !== previous) {
      previous = preview.current;
      imprint.select(previous);
      if (previous) accent.set(previous.accent);
    }
    const formed = damp(u.formation.value, imprint.ready ? 1 : 0, imprint.ready ? 5 : 9, dt);
    u.formation.value = formed;
    const reveal = Math.max(formed, smoothstep(twist.length(), .045, .52), smoothstep(amount, .02, .45));
    orbit.ring.rotation.x = 1.135 - .64 * formed;
    u.tint.value.lerp(previous ? accent : ember, 1 - Math.exp(-dt * 6));
    u.time.value = time + 1.25 * amount - 1.8 * Math.exp(-time * 1.8);
    u.burst.value = amount;
    u.reveal.value = reveal;
    u.focus.value = damp(u.focus.value, previous ? 1 : 0, 5, dt);
    u.pointer.value.set(mouse.x, mouse.y);
    field.rotation.set(-twist.y + mouse.y * .085 + .038 * Math.sin(time * .56),
      twist.x + mouse.x * .115 + .06 * Math.sin(time * .47),
      .405 - .31 * formed + .032 * Math.sin(time * .39) + .35 * amount, "ZXY");
    field.position.set(mouse.x * 13, -32 + mouse.y * 12 + 6 * Math.sin(time * .82), 0);
    field.scale.setScalar(1 + .02 * Math.sin(time * .67) - .16 * amount - .135 * reveal - .068 * formed);
    plate.style.opacity = ((1 - reveal) * (1 - .16 * u.focus.value)).toFixed(3);
    if (lastFormation !== formed.toFixed(3)) {
      lastFormation = formed.toFixed(3);
      if (formed < .001) mount.parentElement?.style.removeProperty("--formed");
      else mount.parentElement?.style.setProperty("--formed", lastFormation);
    }
    canvas.style.opacity = (entry * (.62 + .38 * reveal)).toFixed(3);
    try {
      renderer.render(scene, camera);
    } catch {
      lost();
      return;
    }
    frame = requestAnimationFrame(draw);
  }
  function resume() {
    cancelAnimationFrame(frame);
    last = 0;
    if (!document.hidden && !paused) frame = requestAnimationFrame(draw);
    else reset();
  }
  const observer = new ResizeObserver(size);
  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("pointermove", point);
    window.removeEventListener("blur", reset);
    document.removeEventListener("visibilitychange", resume);
    mount.parentElement?.style.removeProperty("--formed");
    plate.style.removeProperty("opacity");
    canvas.remove();
    imprint.dispose();
    orbit.dispose();
    void renderer.dispose();
  }
  const fallback = () => { if (!disposed) lost(); };
  renderer.onDeviceLost = fallback;
  renderer.onError = fallback;
  mount.appendChild(canvas);
  observer.observe(mount);
  window.addEventListener("pointermove", point, { passive: true });
  window.addEventListener("blur", reset);
  document.addEventListener("visibilitychange", resume);
  size();
  resume();
  return {
    pause(value) { paused = value; resume(); },
    pulse() { shot = time; },
    drag(x, y) {
      const factor = 6 / Math.max(320, mount.clientWidth);
      turn.set(clamp(x * factor, -3.5, 3.5), clamp(y * factor, -2, 2));
    },
    dispose,
  };
}
