import { destinations } from '../data/destinations';
import { tripPlans } from '../data/trip-plans';
import { cats } from '../data/home';
import { districts } from '../data/districts';
import { rich } from '../data/rich';
import { paths, destPath, planPath, catPath } from '../lib/paths';

// Set NEXT_PUBLIC_SITE_URL to the canonical production origin before deployment.
export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');
  if (!base) return [];
  const staticPaths = [
    paths.home, paths.destinations, paths.plans, paths.trip, paths.budget,
    paths.food, paths.facilities, paths.safety, paths.blog, paths.about,
    paths.contact, paths.privacy, paths.disclaimer, '/districts', '/road-trips', '/festivals',
  ];
  // lastModified only for destinations, from the lastChecked date already stored in the data.
  const modified = {};
  destinations.forEach((d) => {
    const date = rich[d.slug]?.lastChecked || d.lastChecked;
    if (date) modified[destPath(d.slug)] = new Date(date);
  });
  // Same rule as the district page: only districts that have a destination.
  const districtPaths = districts
    .filter((x) => destinations.some((p) => p.district.en.split(' / ').includes(x.name.en)))
    .map((x) => '/districts/' + x.id);
  const dynamicPaths = [
    ...destinations.map((d) => destPath(d.slug)),
    ...districtPaths,
    ...tripPlans.map((p) => planPath(p.slug)),
    ...cats.filter((c) => c.slugs).map((c) => catPath(c.id)),
  ];
  // Every page is listed in English and Gujarati (/gu), each pointing at the other with hreflang.
  const entries = [];
  [...staticPaths, ...dynamicPaths].forEach((path) => {
    const gu = path === '/' ? '/gu' : '/gu' + path;
    const alternates = { languages: { en: `${base}${path}`, gu: `${base}${gu}`, 'x-default': `${base}${path}` } };
    [path, gu].forEach((p) =>
      entries.push({
        url: `${base}${p}`,
        ...(modified[path] && !isNaN(modified[path]) ? { lastModified: modified[path] } : {}),
        changeFrequency: 'monthly',
        priority: path === paths.home ? 1 : 0.7,
        alternates,
      })
    );
  });
  return entries;
}
