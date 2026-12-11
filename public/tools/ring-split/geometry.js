const decimal = /^(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d*)?|\.\d+)$/;
const fourPlaces = new Intl.NumberFormat('en-US', {
  useGrouping: false,
  minimumFractionDigits: 4,
  maximumFractionDigits: 4,
});

export function readNumber(text) {
  const value = text.normalize('NFKC').trim();
  return decimal.test(value) ? Number(value.replaceAll(',', '')) : NaN;
}

export function formatDistance(mm) {
  return fourPlaces.format(mm);
}

// All radii in the drawing are fractions of the outer radius. This avoids
// squaring diameters, and keeps a very thin wall measurable at a large ID.
export function boundary(inner, outer, parts, index) {
  const fraction = index / parts;
  const bore = inner / outer;
  const radiusRatio = Math.sqrt(bore * bore + fraction * (1 - bore) * (1 + bore));
  // Rationalized form of (radiusRatio - bore) * outer / 2.
  const wallFraction = fraction * (1 + bore) / (radiusRatio + bore);
  return { radiusRatio, distance: ((outer - inner) / 2) * wallFraction };
}
