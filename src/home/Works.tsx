import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "../types";
import { assetUrl } from "../data";

export const number = (n: number) => String(n).padStart(2, "0");

// Six editorial illustrations in one atlas. Original covers are always
// used in the work detail and 3D exhibition, independently of ordering.
const artwork = ["ward-call", "ring-split", "fude", "aipollo11", "myriad", "orbital-recoil"];

export type WorksProps = {
  projects: Project[];
  onPick: (index: number) => void;
};

export function Cover({ work, index, onPick, onPreview }: {
  onPreview?: (work: Project | null) => void;
  work: Project;
  index: number;
  onPick: (index: number) => void;
}) {
  const tile = artwork.indexOf(work.id);
  const press = useRef<number | null>(null);
  return (
    <button className="cover" data-id={work.id}
      onPointerDown={e => {
        press.current = null;
        if (!onPreview || !e.isPrimary || e.pointerType === "mouse") return;
        press.current = e.timeStamp;
        onPreview(work);
      }}
      onPointerUp={() => { if (press.current !== null) onPreview?.(null); }}
      onPointerCancel={() => { press.current = null; onPreview?.(null); }}
      onContextMenu={e => { if (press.current !== null) e.preventDefault(); }}
      onClick={e => {
        // A long touch is a preview. Keep taps and keyboard activation immediate.
        if (e.detail && press.current !== null && e.timeStamp - press.current >= 500) return;
        onPick(index);
      }}
      onPointerEnter={e => { if (e.pointerType === "mouse") onPreview?.(work); }}
      onPointerLeave={() => onPreview?.(null)}
      onFocus={e => { if (e.target.matches(":focus-visible")) onPreview?.(work); }}
      onBlur={() => onPreview?.(null)}
      aria-label={number(index + 1) + " " + work.title} aria-haspopup="dialog">
      {tile >= 0 ? (
        <span className="illustration" style={{
          backgroundPosition: (tile % 3) * 50 + "% " + Math.floor(tile / 3) * 100 + "%",
        }} />
      ) : <img loading="lazy" decoding="async" alt="" src={assetUrl(work.cover)} />}
      <span className="cover-number">{number(index + 1)}</span>
      <ArrowUpRight className="open-mark" aria-hidden="true" />
      <span className="cover-title">{work.title}</span>
    </button>
  );
}

export function WorksCount({ count }: { count: number }) {
  return <span className="work-count">Works<sup>{count}</sup></span>;
}

type ShelfProps = WorksProps & {
  current: number;
  onPreview?: (work: Project | null) => void;
  onIndex: () => void;
  onMove: (index: number) => void;
  disabled: boolean;
  reduced: boolean;
};

export function Shelf({ projects, onPreview, current, onIndex, onPick, onMove, disabled, reduced }: ShelfProps) {
  const rail = useRef<HTMLDivElement>(null);
  const wheelState = useRef({ last: -Infinity, accumulated: 0 });
  const [first, setFirst] = useState(0);
  const [columns, setColumns] = useState(6);
  const count = projects.length;
  const end = Math.max(0, count - columns);

  useLayoutEffect(() => {
    const row = rail.current!;
    const measure = () => setColumns(Number(getComputedStyle(row).getPropertyValue("--columns")));
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    measure();
    return () => observer.disconnect();
  }, []);

  function seek(n: number, animate = true) {
    const row = rail.current!;
    const target = Math.max(0, Math.min(n, end));
    row.scrollTo({
      left: row.children[target].getBoundingClientRect().left - row.getBoundingClientRect().left + row.scrollLeft,
      behavior: !reduced && animate ? "smooth" : "instant",
    });
  }

  // Keep the selected work within reach after following a deep link or
  // stepping through a detail view. Don't displace a visible opener.
  useLayoutEffect(() => {
    if (current >= 0 && (current < first || current >= first + columns)) seek(current, false);
  }, [current, columns]);

  const page = (direction: number) => {
    if (!end) return;
    if (first === 0 && direction < 0) seek(end, false);
    else if (first === end && direction > 0) seek(0, false);
    else seek(first + columns * direction);
  };

  useEffect(() => {
    if (disabled) return;
    function key(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const row = rail.current!;
      const focused = Array.from(row.children).indexOf(document.activeElement!);
      let next = focused < 0 ? first : focused;
      switch (e.key) {
        case "ArrowDown": case "ArrowRight": next++; break;
        case "ArrowUp": case "ArrowLeft": next--; break;
        case "PageDown": next += columns; break;
        case "PageUp": next -= columns; break;
        case "Home": next = 0; break;
        case "End": next = count - 1; break;
        case "Enter":
          if (document.activeElement === document.body) onPick(first);
          return;
        default: return;
      }
      e.preventDefault();
      next = Math.max(0, Math.min(next, count - 1));
      if (next < first || next >= first + columns) seek(Math.floor(next / columns) * columns);
      (row.children[next] as HTMLElement).focus({ preventScroll: true });
    }
    // Native horizontal scrolling handles touch and trackpads. A mouse
    // wheel moves along the shelf even when hovering the artwork above it.
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const now = performance.now();
      const state = wheelState.current;
      if (now - state.last < 320) return;
      state.accumulated += e.deltaY * (e.deltaMode === 0 ? 1 : 40);
      if (Math.abs(state.accumulated) < 30) return;
      state.last = now;
      seek(first + Math.sign(state.accumulated));
      state.accumulated = 0;
    }
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, [disabled, count, columns, first, reduced, onPick]);

  return (
    <section className="shelf" aria-label="作品" aria-roledescription="カルーセル">
      <div className="shelf-tools">
        <h2><button onClick={onIndex} aria-label="作品一覧を開く"><WorksCount count={count} /></button></h2>
        <div className="position" aria-live="polite" aria-atomic="true">
          {number(first + 1)}
          <span className="track"><span style={{ transform: "scaleX(" + Math.min(1, (first + 3) / (end + 3)) + ")" }} /></span>
          {number(count)}
        </div>
        <div className="arrows">
          <button className="round" aria-label="前の作品を表示" onClick={() => page(-1)} disabled={!end}>
            <ArrowLeft aria-hidden="true" />
          </button>
          <button className="round" aria-label="次の作品を表示" onClick={() => page(1)} disabled={!end}>
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="film" ref={rail} onScroll={e => {
        const row = e.currentTarget;
        const fraction = row.scrollLeft / (row.scrollWidth - row.clientWidth || 1);
        const index = Math.round(end * Math.max(0, Math.min(1, fraction)));
        if (first !== index) {
          setFirst(index);
          onMove(index);
        }
      }}>
        {projects.map((work, i) => <Cover key={work.id} work={work} index={i} onPick={onPick} onPreview={onPreview} />)}
      </div>
    </section>
  );
}
