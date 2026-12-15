import { CanvasTexture, LinearFilter, SRGBColorSpace, Vector2 } from "three/webgpu";
import { assetUrl } from "../../data";
import type { Project } from "../../types";

// The light field uses one persistent texture, including while the user moves
// quickly between covers. Late decodes can never paint over the selected work.
export function createImprint() {
  const film = document.createElement("canvas");
  film.width = 384;
  film.height = 224;
  const brush = film.getContext("2d")!;
  const map = new CanvasTexture(film);
  map.colorSpace = SRGBColorSpace;
  map.generateMipmaps = false;
  map.minFilter = LinearFilter;
  const size = new Vector2(520, 310);
  let timer = 0, revision = 0;
  let ready = false;
  function select(work: Project | null) {
    clearTimeout(timer);
    const id = ++revision;
    ready = false;
    if (!work) return;
    // No cover downloads on a casual sweep across the shelf.
    timer = window.setTimeout(async () => {
      const image = new Image();
      image.src = assetUrl(work.cover);
      try { await image.decode(); } catch { return; }
      if (revision !== id) return;
      const aspect = image.naturalWidth / image.naturalHeight;
      const h = Math.min(355, 525 / aspect);
      size.set(h * aspect, h);
      brush.clearRect(0, 0, film.width, film.height);
      brush.drawImage(image, 0, 0, film.width, film.height);
      map.needsUpdate = true;
      ready = true;
    }, 240);
  }
  return {
    map, size, select,
    get ready() { return ready; },
    dispose() { select(null); map.dispose(); },
  };
}
