// Small helpers used across the site.

/** Typographic quotes/apostrophes for text people read. */
export const tp = (s) => String(s).replace(/(\w)'(\w)/g, '$1’$2').replace(/"([^"]+)"/g, '“$1”');

const MONTHS = {
  gu: ['જાન્યુઆરી', 'ફેબ્રુઆરી', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઑગસ્ટ', 'સપ્ટેમ્બર', 'ઑક્ટોબર', 'નવેમ્બર', 'ડિસેમ્બર'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

/** '2026-11-28' -> '28 નવેમ્બર 2026' / '28 November 2026' (no locale/ICU dependence). */
export function formatDate(iso, lang) {
  const [y, m, d] = String(iso ?? '').split('-').map(Number);
  const monthNames = MONTHS[lang] || MONTHS.gu;
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d) || m < 1 || m > 12 || d < 1 || d > 31) {
    return String(iso ?? '');
  }
  return d + ' ' + monthNames[m - 1] + ' ' + y;
}

export const inr = (v) => '₹' + Math.round(v).toLocaleString('en-IN');

export const mapsSearch = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);

/** Google Maps route for a trip plan (origin is Surat). */
export function planRoute(plan) {
  const p = new URLSearchParams({ api: '1', origin: 'Surat, Gujarat', destination: plan.mapsDestination, travelmode: 'driving' });
  if (plan.mapsWaypoints && plan.mapsWaypoints.length) p.set('waypoints', plan.mapsWaypoints.join('|'));
  return 'https://www.google.com/maps/dir/?' + p.toString();
}

/** Google Maps directions from the visitor's current location (no origin = "Your location"). */
export const mapsDirections = (q) => 'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination=' + encodeURIComponent(q);

/** Google Maps route through several places; origin is left empty so Maps uses the visitor's location. */
export function circuitRoute(queries) {
  const stops = (queries || []).filter(Boolean);
  if (!stops.length) return '';
  const p = new URLSearchParams({ api: '1', destination: stops[stops.length - 1], travelmode: 'driving' });
  if (stops.length > 1) p.set('waypoints', stops.slice(0, -1).join('|'));
  return 'https://www.google.com/maps/dir/?' + p.toString();
}

/** Google Maps route through the destinations chosen in "My trip". */
export function tripRouteUrl(queries, origin) {
  const stops = Array.isArray(queries) ? queries.filter((q) => typeof q === 'string' && q.trim()) : [];
  if (!stops.length) return '';
  const p = new URLSearchParams({ api: '1', origin: String(origin || '').trim() || 'Surat, Gujarat', destination: stops[stops.length - 1], travelmode: 'driving' });
  if (stops.length > 1) p.set('waypoints', stops.slice(0, -1).join('|'));
  return 'https://www.google.com/maps/dir/?' + p.toString();
}
