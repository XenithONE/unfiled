import type { Project } from "../types";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type RefObject } from "react";
import { Plus } from "lucide-react";
import { assetUrl } from "../data";
import type { Instrument } from "./sculpture/scene";

const hues = [0, 180, 284, 113];
type Props = {
  reduced: boolean;
  paused: boolean;
  bare: boolean;
  live: boolean;
  setLive: (value: boolean) => void;
  preview: RefObject<Project | null>;
  onPulse: (index: number) => void;
};

// The plate is also the instant, low-power version. Building the scene never
// blocks the work list and a lost context returns directly to this version.
export default function Sculpture({ reduced, paused, bare, preview, live, setLive, onPulse }: Props) {
  const mount = useRef<HTMLDivElement>(null);
  const plate = useRef<HTMLImageElement>(null);
  const instrument = useRef<Instrument | null>(null);
  const drag = useRef<{ x: number; y: number; id: number; moved: boolean } | null>(null);
  const [phase, setPhase] = useState(0);
  const [requested, setRequested] = useState(!paused);

  useEffect(() => {
    if (!paused) setRequested(true);
    instrument.current?.pause(paused);
  }, [paused, live]);

  useEffect(() => {
    if (!requested || reduced) return;
    let active = true;
    const controller = new AbortController();
    const release = () => {
      instrument.current?.dispose();
      instrument.current = null;
      setLive(false);
    };
    async function start() {
      const { createInstrument } = await import("./sculpture/scene");
      if (!active) return;
      const stage = await createInstrument(mount.current!, plate.current!, preview, controller.signal, release);
      if (!stage) return;
      if (!active) return stage.dispose();
      instrument.current = stage;
      setLive(true);
    }
    void start().catch(() => { if (active) release(); });
    return () => {
      active = false;
      controller.abort();
      release();
    };
  }, [requested, reduced, preview, setLive]);

  const pulse = () => {
    const next = (phase + 1) % hues.length;
    setPhase(next);
    instrument.current?.pulse();
    onPulse(next);
  };
  function begin(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.hypot(dx, dy) > 5) start.moved = true;
    if (start.moved) instrument.current?.drag(dx, dy);
  }
  function end(e: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== e.pointerId) return;
    if (!drag.current.moved && e.type === "pointerup") pulse();
    drag.current = null;
    instrument.current?.drag(0, 0);
  }
  return (
    <div className="sculpture" data-live={live} data-phase={phase}>
      <div className="art" aria-hidden="true" ref={mount}
        style={{ "--hue": hues[phase] + "deg" } as CSSProperties}>
        <img ref={plate} src={assetUrl("images/filament.webp")} width="1681" height="936"
          alt="" draggable={false} fetchPriority="high" />
      </div>
      <div className="grip" aria-hidden="true" onPointerDown={begin} onPointerMove={move}
        onPointerUp={end} onLostPointerCapture={end} onPointerCancel={end} />
      <button className="core-control" aria-label="光の輪の色を変える" disabled={bare}
        title={live ? "クリックで光を解放・輪をドラッグで回転" : "光の輪の色を変える"}
        onClick={pulse}><Plus aria-hidden="true" /></button>
    </div>
  );
}
