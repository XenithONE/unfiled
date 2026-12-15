import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid, Pause, Play, Search, X } from "lucide-react";
import { GROUP_LABEL, assetUrl, groupOf, type Group } from "../data";
import { Cover, WorksCount, number, type WorksProps } from "./Works";

type PanelProps = { onClose: () => void };
type Navigation = PanelProps & { onIndex: () => void };

function Panel({ kind, label, children, onClose }: PanelProps & {
  kind: string; label: string; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector<HTMLButtonElement>(".close")?.focus({ preventScroll: true });
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} className={"panel " + kind} aria-label={label}
      onCancel={e => { e.preventDefault(); onClose(); }}>
      <div className="panel-inner">
        <button className="round close" aria-label="閉じる" onClick={onClose}><X aria-hidden="true" /></button>
        {children}
      </div>
    </dialog>
  );
}

const groups: (Group | "all")[] = ["all", "worlds", "games", "tools", "stories"];
const normalize = (s: string) => s.normalize("NFKC").toLowerCase();

export function Gallery({ projects, onPick, onClose }: PanelProps & WorksProps) {
  const [group, setGroup] = useState<Group | "all">("all");
  const [query, setQuery] = useState("");
  const terms = normalize(query).trim().split(/\s+/);
  const items = projects.map((work, index) => ({ work, index, section: groupOf(work) }));
  const visible = items.filter(({ work, section }) => {
    if (group !== "all" && group !== section) return false;
    const fields = normalize([work.title, work.subtitle, work.category, work.description,
      GROUP_LABEL[section].ja, GROUP_LABEL[section].en, work.id].join(" "));
    return terms.every(term => fields.includes(term));
  });
  return (
    <Panel label="作品一覧" kind="gallery" onClose={onClose}>
      <h2><WorksCount count={projects.length} /><span>作品一覧</span></h2>
      <div className="filters">
        <div role="group" aria-label="ジャンル">
          {groups.map(key => (
            <button key={key} aria-pressed={group === key} onClick={() => setGroup(key)}>
              {key === "all" ? "すべて" : GROUP_LABEL[key].ja}
              <sup>{number(key === "all" ? projects.length : items.filter(item => item.section === key).length)}</sup>
            </button>
          ))}
        </div>
        <label className="search">
          <Search aria-hidden="true" />
          <input type="search" value={query} placeholder="作品を検索" aria-label="作品を検索"
            onChange={e => setQuery(e.target.value)} />
        </label>
      </div>
      <span className="visually-hidden" role="status">{visible.length}作品</span>
      <div className="collection">
        {visible.map(({ work, index }) => <Cover work={work} key={work.id} index={index} onPick={onPick} />)}
      </div>
      {!visible.length && projects.length > 0 && (
        <div className="empty">
          <p>条件に合う作品が見つかりません。</p>
          <button onClick={() => { setQuery(""); setGroup("all"); }}>すべての作品を見る</button>
        </div>
      )}
    </Panel>
  );
}

function IndexLink({ onIndex }: Pick<Navigation, "onIndex">) {
  return <button className="index-link" onClick={onIndex}><LayoutGrid aria-hidden="true" />作品一覧</button>;
}

export function Detail({ projects, current, onPick, onClose, onIndex }: WorksProps & Navigation & { current: number }) {
  const work = projects[current];
  const prev = projects[current - 1];
  const next = projects[current + 1];
  const longest = Math.max(...work.title.split(" ").map(word => word.length));
  const article = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const panel = article.current!.closest("dialog")!;
    panel.scrollTop = 0;
    function move(e: KeyboardEvent) {
      if (e.metaKey || e.altKey || e.ctrlKey) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        if (next) onPick(current + 1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        if (prev) onPick(current - 1);
      }
    }
    panel.addEventListener("keydown", move);
    return () => panel.removeEventListener("keydown", move);
  }, [current, onPick, prev, next]);

  return (
    <Panel kind="detail" label={work.title} onClose={onClose}>
      <IndexLink onIndex={onIndex} />
      <article key={work.id} ref={article}>
        <a href={work.url} target="_blank" rel="noopener noreferrer" className="full-cover"
          aria-label={work.title + " を新しいタブで開く"}>
          <img src={assetUrl(work.cover)} alt={work.title + "の表紙"} />
        </a>
        <div className="project-text">
          <p className="metadata">{number(current + 1)}<i />{work.category}<span>/</span>{work.year}</p>
          <h2 aria-live="polite" className={work.title.length > 12 ? "long" : ""}
            style={{ "--letters": longest } as CSSProperties}
            lang={/[ぁ-龥]/.test(work.title) ? "ja" : "en"}>
            {work.title}
          </h2>
          <p className="subtitle">{work.subtitle}</p>
          <p className="description">{work.description}</p>
          <div className="actions">
            <a className="visit" href={work.url} target="_blank" rel="noopener noreferrer">
              作品をひらく<ArrowUpRight aria-hidden="true" />
            </a>
            {work.source && <a className="source" href={work.source} target="_blank" rel="noopener noreferrer">
              GitHub<ArrowUpRight aria-hidden="true" />
            </a>}
          </div>
        </div>
      </article>
      <footer>
        <button aria-label="前の作品" disabled={!prev} onClick={() => onPick(current - 1)}>
          <ArrowLeft /><span>{prev?.title}</span>
        </button>
        <span>{number(current + 1)} / {number(projects.length)}</span>
        <button aria-label="次の作品" disabled={!next} onClick={() => onPick(current + 1)}>
          <span>{next?.title}</span><ArrowRight />
        </button>
      </footer>
    </Panel>
  );
}

export function About({ onClose, onIndex, reduced, onMotion }: Navigation & {
  reduced: boolean; onMotion: () => void;
}) {
  const MotionIcon = reduced ? Play : Pause;
  return (
    <Panel kind="about" label="この場所について" onClose={onClose}>
      <IndexLink onIndex={onIndex} />
      <article>
        <p className="metadata">UNFILED<i />この場所について</p>
        <h2>つくる。ためす。<br />また、つくる。</h2>
        <p>つくりたいものは、そのときの好奇心で変わる。<br />
          宇宙へ行ったり、時間を旅したり、ただ海を眺めたり。</p>
        <p>ここは、XenithONEがAIといっしょに<br className="wide-break" />
          思いつきをかたちにした作品の置き場所です。</p>
        <p>気になる一作を、好きなところからどうぞ。</p>
        <button className="motion-toggle" onClick={onMotion}>
          <MotionIcon aria-hidden="true" />ホームの動きを{reduced ? "再生" : "止める"}
        </button>
      </article>
      <footer>
        <a href="https://github.com/XenithONE" target="_blank" rel="noopener noreferrer">XenithONE<ArrowUpRight /></a>
        <a href="https://github.com/XenithONE/unfiled" target="_blank" rel="noopener noreferrer">GitHub<ArrowUpRight /></a>
      </footer>
    </Panel>
  );
}
