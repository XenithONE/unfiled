import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Info, LayoutGrid } from "lucide-react";
import { loadProjects } from "../data";
import type { Project } from "../types";
import { Soundscape } from "../audio/Soundscape";
import { About, Detail, Gallery } from "./Panels";
import { Shelf } from "./Works";
import Sculpture from "./Sculpture";
import "@fontsource/inter/latin-700.css";
import "@fontsource/inter/latin-800.css";
import "@fontsource/inter/latin-900.css";
import "./home.css";
import "./layout.css";
import "./panels.css";

const motion = new URLSearchParams(location.search).get("motion");
const media = matchMedia("(prefers-reduced-motion: reduce)");
const reduceMotion = () => motion === "reduce" || (motion !== "full" && media.matches);
const defaultTitle = document.title;

function readRoute() {
  const id = location.hash.slice(1);
  const index = id === "index" || id === "works";
  return { id, index, fromIndex: index || Boolean(history.state?.fromIndex) };
}

function useRoute() {
  const [route, setRoute] = useState(readRoute);
  useEffect(() => {
    const sync = () => setRoute(readRoute());
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const go = useCallback((id: string, replace = false) => {
    const url = location.pathname + location.search + (id ? "#" + id : "");
    if (replace) history.replaceState(id ? history.state : null, "", url);
    else history.pushState({ inside: true, fromIndex: readRoute().index }, "", url);
    setRoute(readRoute());
  }, []);
  const close = useCallback(() => {
    // A shared deep link has no previous entry on this site.
    if (history.state?.inside) history.back();
    else go("", true);
  }, [go]);
  return { route, go, close };
}

function useSound() {
  const audio = useRef<Soundscape | null>(null);
  const [enabled, setEnabled] = useState(Soundscape.remembered);

  const start = useCallback(() => {
    const sound = (audio.current ??= new Soundscape());
    sound.setHour(0.45);
    setEnabled(true);
    void sound.enable().catch(() => {
      sound.disable();
      setEnabled(false);
    });
  }, []);
  useEffect(() => {
    if (!enabled || audio.current) return;
    const arm = () => {
      start();
      disarm();
    };
    function disarm() {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
    }
    window.addEventListener("pointerdown", arm);
    window.addEventListener("keydown", arm);
    return disarm;
  }, [start, enabled]);
  useEffect(() => () => audio.current?.dispose(), []);
  const toggle = () => {
    if (enabled) {
      audio.current?.disable();
      setEnabled(false);
    } else start();
  };
  return { audio, enabled, toggle };
}

function TourLink({ href }: { href: string }) {
  return (
    <a className="tour" href={href}>
      <svg viewBox="0 0 52 40" aria-hidden="true" fill="none" stroke="currentColor">
        <circle cx="26" cy="20" r="18" />
        <ellipse cx="26" cy="20" rx="11" ry="18" />
        <ellipse cx="26" cy="20" rx="22" ry="12" />
        <ellipse cx="26" cy="20" rx="25" ry="7" />
        <path d="M1 20h50" />
      </svg>
      3D Tour
      <ArrowRight aria-hidden="true" />
    </a>
  );
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [reduced, setReduced] = useState(reduceMotion);
  const [bare, setBare] = useState(false);
  const [live, setLive] = useState(false);
  const preview = useRef<Project | null>(null);
  const { route, go, close } = useRoute();
  const { audio, enabled, toggle } = useSound();
  const current = projects.findIndex(p => p.id === route.id);
  const about = route.id === "about";
  const gallery = route.index || (current >= 0 && route.fromIndex);
  const dialog = gallery || about || current >= 0;
  const tourUrl = new URL(location.href);
  tourUrl.searchParams.set("view", "tour");
  tourUrl.hash = "";

  useEffect(() => {
    const controller = new AbortController();
    loadProjects(controller.signal).then(list => {
      if (!list.length) throw new Error("作品が登録されていません。");
      setProjects(list);
    }).catch((err: Error) => {
      if (!controller.signal.aborted) setError(err.message);
    });
    return () => controller.abort();
  }, [attempt]);

  useEffect(() => {
    const update = () => setReduced(reduceMotion());
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const title = projects[current]?.title ?? (about ? "この場所について" : gallery ? "作品一覧" : "");
  useEffect(() => {
    document.title = title ? title + " — UNFILED" : defaultTitle;
  }, [title]);

  const choose = (index: number) => {
    if (!projects[index]) return;
    go(projects[index].id, current >= 0);
    audio.current?.open();
  };
  const dismiss = () => {
    audio.current?.close();
    close();
  };
  const toIndex = () => {
    if (gallery) close();
    else go("index", dialog);
  };

  const tour = tourUrl.href;
  useEffect(() => {
    if (dialog || bare) preview.current = null;
    if (dialog) return;
    function keyboard(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
      if (e.key.toLowerCase() === "h" || (bare && e.key === "Escape")) setBare(b => !b);
      else if (e.key.toLowerCase() === "i") {
        setBare(false);
        go("index");
      } else if (e.key.toLowerCase() === "t") location.assign(tour);
    }
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, [dialog, bare, go, tour]);

  return (
    <main className="observatory" data-motion={reduced ? "reduce" : "full"} data-bare={bare}
      onClick={event => {
        if (bare) setBare(false);
        else if (!dialog && !(event.target as Element).closest("a,button,input,.grip")) audio.current?.drop();
      }}>
      <Sculpture reduced={reduced} paused={dialog} bare={bare} preview={preview} live={live} setLive={setLive}
        onPulse={index => audio.current?.tick(index * 2 + 1)} />
      <div className="scene-ui" inert={bare}>
        <header className="mast">
          <a href="./" className="author" aria-label="XenithONE — UNFILED ホーム">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path fill="currentColor" d="M20 0C22.2 17 23 17.8 40 20C23 22.2 22.2 23 20 40C17.8 23 17 22.2 0 20C17 17.8 17.8 17 20 0Z" />
            </svg>
            XenithONE
          </a>
          <nav aria-label="メインナビゲーション">
            <button aria-label="作品一覧" onClick={toIndex}>
              <LayoutGrid aria-hidden="true" /><span>作品一覧</span>
            </button>
            <button aria-label="この場所について" onClick={() => go("about")}>
              <Info className="mobile-icon" aria-hidden="true" /><span>この場所について</span>
            </button>
            <button className="sound" onClick={toggle} aria-pressed={enabled} aria-label="環境音">
              <i aria-hidden="true"><b /><b /><b /><b /><b /></i><span>Sound {enabled ? "On" : "Off"}</span>
            </button>
          </nav>
        </header>
        <div className="inscription">
          <h1>UNFILED</h1>
          <p>好奇心の、散らばるままに。</p>
          <TourLink href={tour} />
        </div>
        {error ? (
          <div className="load-error" role="alert">{error}
            <button onClick={() => { setError(""); setAttempt(n => n + 1); }}>もう一度読み込む</button>
          </div>
        ) : projects.length > 0 ? (
          <Shelf projects={projects} onPick={choose} current={current} onIndex={toIndex}
            onPreview={live ? work => { preview.current = work; } : undefined}
            onMove={i => audio.current?.tick(i)} disabled={dialog || bare} reduced={reduced} />
        ) : <p className="loading" role="status">作品を読み込んでいます…</p>}
      </div>
      {gallery && !error && <Gallery projects={projects} onPick={choose} onClose={dismiss} />}
      {about && <About onClose={dismiss} onIndex={toIndex} reduced={reduced} onMotion={() => setReduced(value => !value)} />}
      {current >= 0 && <Detail projects={projects} current={current} onPick={choose} onClose={dismiss} onIndex={toIndex} />}
    </main>
  );
}
