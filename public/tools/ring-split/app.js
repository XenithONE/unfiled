import { boundary, formatDistance, readNumber } from './geometry.js';

const byId = (id) => document.getElementById(id);
const inputs = ['inner', 'outer', 'parts'].map(byId);
const pageSize = 30;
const diagramLimit = 48;
const radius = 191;
const cx = 310;
const cy = 221;
const svgNS = 'http://www.w3.org/2000/svg';
let model = null;
let selected = 1;
let page = 0;

function showError(input, message) {
  input.setAttribute('aria-invalid', String(Boolean(message)));
  const error = byId(input.id + '-error');
  error.textContent = message;
  error.hidden = !message;
}

function readDimensions() {
  const [inner, outer, parts] = inputs.map((input) => readNumber(input.value));
  const innerError = Number.isFinite(inner) ? '' : '内径は 0 以上の数値を入力してください。';
  let outerError = Number.isFinite(outer) && outer > 0 ? '' : '外径は 0 より大きい数値を入力してください。';
  if (!outerError && !innerError && outer <= inner) {
    outerError = '外径は内径より大きくしてください。';
  }
  const partsError = Number.isSafeInteger(parts) && parts >= 2 ? '' : '分割数は 2 以上の整数を入力してください。';
  [innerError, outerError, partsError].forEach((message, i) => showError(inputs[i], message));
  byId('decrease').disabled = !partsError && parts === 2;
  byId('increase').disabled = parts === Number.MAX_SAFE_INTEGER;
  return innerError || outerError || partsError ? null : { inner, outer, parts };
}

function circlePath(r) {
  return `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 Z`;
}

function drawRing() {
  const { inner, outer, parts } = model;
  const bore = radius * (inner / outer);
  byId('bore').setAttribute('r', bore);
  byId('metal').setAttribute('d', circlePath(radius) + (bore > 0 ? ' ' + circlePath(bore) : ''));
  const rings = document.createDocumentFragment();
  if (parts - 1 <= diagramLimit) {
    for (let k = 1; k < parts; k += 1) {
      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', cx);
      circle.setAttribute('cy', cy);
      circle.setAttribute('r', radius * boundary(inner, outer, parts, k).radiusRatio);
      rings.append(circle);
    }
  }
  byId('other-cuts').replaceChildren(rings);
  byId('diagram-note').hidden = parts - 1 <= diagramLimit;
}

function showBoundary() {
  const { inner, outer, parts } = model;
  const { distance, radiusRatio } = boundary(inner, outer, parts, selected);
  const mm = formatDistance(distance);
  const boreX = cx + radius * (inner / outer);
  const cutX = cx + radius * radiusRatio;
  const head = Math.min(5, (cutX - boreX) / 3);
  const line = `M ${boreX} ${cy} H ${cutX}`;
  const start = `M ${boreX + head} ${cy - head * .65} L ${boreX} ${cy} l ${head} ${head * .65}`;
  const end = `M ${cutX - head} ${cy - head * .65} L ${cutX} ${cy} l ${-head} ${head * .65}`;
  byId('cut').setAttribute('r', radius * radiusRatio);
  byId('dimension-line').setAttribute('d', [line, start, end].join(' '));
  const label = byId('dimension-text');
  label.setAttribute('x', (boreX + cutX) / 2);
  label.textContent = mm.length <= 16 ? mm + ' mm' : '境界 ' + selected;
  byId('diagram-description').textContent =
    `内径 ${inner} mm、外径 ${outer} mmを${parts}分割。内周面から境界 ${selected} まで ${mm} mm。`;
  byId('boundary-label').textContent = '境界 ' + selected;
  byId('distance').textContent = mm;
}

function markSelectedRow() {
  for (const button of byId('positions').querySelectorAll('button')) {
    const active = Number(button.dataset.index) === selected;
    button.setAttribute('aria-pressed', String(active));
    button.closest('tr').classList.toggle('selected', active);
  }
}

function showTable() {
  const { inner, outer, parts } = model;
  const total = parts - 1;
  byId('boundary-list').hidden = total === 1;
  if (total === 1) return;

  const first = page * pageSize + 1;
  const last = Math.min(first + pageSize - 1, total);
  const fragment = document.createDocumentFragment();
  for (let k = first; k <= last; k += 1) {
    const row = document.createElement('tr');
    const cell = row.insertCell();
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'pick';
    button.dataset.index = String(k);
    button.textContent = '境界 ' + k;
    cell.append(button);
    row.insertCell().textContent = formatDistance(boundary(inner, outer, parts, k).distance);
    fragment.append(row);
  }
  byId('positions').replaceChildren(fragment);
  markSelectedRow();
  byId('pagination').hidden = total <= pageSize;
  byId('previous').disabled = page === 0;
  byId('next').disabled = last === total;
  byId('page-info').textContent = `${first}–${last} / ${total} 境界`;
}

function recalculate(resetSelection) {
  if (resetSelection) { selected = 1; page = 0; }
  model = readDimensions();
  byId('geometry').toggleAttribute('hidden', !model);
  byId('empty-drawing').toggleAttribute('hidden', Boolean(model));
  if (!model) {
    byId('boundary-label').textContent = '入力を確認してください';
    byId('distance').textContent = '—';
    byId('boundary-list').hidden = true;
    byId('diagram-note').hidden = true;
    byId('diagram-description').textContent = '正しい寸法と分割数を入力すると断面図を表示します。';
    return;
  }
  selected = Math.min(selected, model.parts - 1);
  page = Math.floor((selected - 1) / pageSize);
  drawRing();
  showBoundary();
  showTable();
}

function stepParts(step) {
  const count = readNumber(byId('parts').value);
  byId('parts').value = Number.isSafeInteger(count)
    ? Math.max(2, Math.min(Number.MAX_SAFE_INTEGER, count + step))
    : 2;
  recalculate(true);
}

function turnPage(step) {
  page += step;
  selected = page * pageSize + 1;
  showBoundary();
  showTable();
}

byId('dimensions').addEventListener('submit', (event) => event.preventDefault());
byId('dimensions').addEventListener('input', (event) => {
  if (!event.isComposing) recalculate(event.target.id === 'parts');
});
byId('dimensions').addEventListener('compositionend', (event) => recalculate(event.target.id === 'parts'));
byId('decrease').addEventListener('click', () => stepParts(-1));
byId('increase').addEventListener('click', () => stepParts(1));
byId('positions').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-index]');
  if (!button) return;
  selected = Number(button.dataset.index);
  showBoundary();
  markSelectedRow();
});
byId('previous').addEventListener('click', () => turnPage(-1));
byId('next').addEventListener('click', () => turnPage(1));
recalculate(true);
