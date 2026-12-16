// Helpers for the Gujarati (/gu) copies of every page.
// The page components are shared; the URL, canonical, OpenGraph locale and meta description change.
import { guPath } from './seo';

function toGu(m, description) {
  if (!m || typeof m !== 'object') return m;
  const out = { ...m };
  const canon = m.alternates && m.alternates.canonical;
  if (canon) {
    out.alternates = { ...m.alternates, canonical: guPath(canon) };
    if (m.openGraph && m.openGraph.url) out.openGraph = { ...m.openGraph, url: guPath(m.openGraph.url) };
  }
  if (out.openGraph) out.openGraph = { ...out.openGraph, locale: 'gu_IN' };
  if (description) {
    out.description = description;
    if (out.openGraph) out.openGraph = { ...out.openGraph, description };
    if (out.twitter) out.twitter = { ...out.twitter, description };
  }
  return out;
}

// metadata object -> Gujarati metadata object (description = Gujarati meta description, optional)
export const guMetadata = (m, description) => toGu(m, description);

// generateMetadata function -> Gujarati generateMetadata function.
// description may be a string or a function of the route params (returns a string or nothing).
export const guGenerateMetadata = (fn, description) => async (props, parent) => {
  const m = await fn(props, parent);
  const params = props && props.params ? await props.params : {};
  return toGu(m, typeof description === 'function' ? description(params) : description);
};
