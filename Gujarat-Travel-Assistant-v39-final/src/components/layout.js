'use client';

// Top bar, header (logo + menu) and footer. Shown on every page.
import { useEffect, useState } from 'react';
import Link from './L';
import { usePathname } from 'next/navigation';
import { useLang, stripGu } from '../lib/i18n';
import { CalIcon } from './cal';
import { useTrip } from '../lib/trip';
import { IMG } from '../lib/images';
import { paths, destPath } from '../lib/paths';
import { SocialLinks } from './extra-pages';
import { tp } from '../lib/format';
import { cards, navExtra } from '../data/home';

const LANGS = [
  { code: 'gu', label: 'ગુજરાતી' },
  { code: 'en', label: 'English' },
];

export function TopBar() {
  const { lang, setLang, t } = useLang();
  return (
    <>
    <a className="skip" href="#app">{t('skipLink')}</a>
    <div className="top">
      <div className="wrap">
        <span>📍 Gujarat, India</span>
        <span role="group" aria-label={t('language')}>
          {LANGS.map((l, i) => (
            <span key={l.code}>
              {i > 0 ? ' / ' : ''}
              <button type="button" aria-pressed={lang === l.code} onClick={() => setLang(l.code)}>
                {l.label}
              </button>
            </span>
          ))}
        </span>
      </div>
    </div>
    </>
  );
}

function groupOf(pathname) {
  if (pathname === '/' || pathname.startsWith('/category')) return 'home';
  if (pathname.startsWith('/destinations')) return 'destinations';
  if (['/trip-plans', '/budget-calculator', '/my-trip'].some((p) => pathname.startsWith(p))) return 'plans';
  if (pathname.startsWith('/ai-assistant')) return 'assistant';
  if (['/food-finder', '/travel-facilities', '/travel-safety', '/blog', '/about', '/contact'].some((p) => pathname.startsWith(p))) return 'guide';
  return '';
}

export function Header() {
  const { t, tx } = useLang();
  const { trip } = useTrip();
  const pathname = stripGu(usePathname() || '/');
  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState('');
  const cur = groupOf(pathname);

  useEffect(() => {
    setOpen(false);
    setOpenDropdown('');
  }, [pathname]);

  const items = [
    { id: 'home', label: t('nHome'), href: paths.home },
    {
      id: 'destinations',
      label: t('nDest'),
      kids: [...cards, ...navExtra].map((c) => ({ label: tx(c.name), href: destPath(c.slug) })).concat([{ label: t('viewAllNav'), href: paths.destinations }, { label: tx({ en: 'Explore by district', gu: 'જિલ્લા પ્રમાણે ફરો' }), href: '/districts' }]),
    },
    { id: 'plans', label: t('nPlanner'), kids: [{ label: t('nPlans'), href: paths.plans }, { label: t('nBudget'), href: paths.budget }, { label: t('myTrip'), href: paths.trip }] },
    {
      id: 'guide',
      label: t('nGuide'),
      kids: [
        { label: t('nFood'), href: paths.food },
        { label: t('nFac'), href: paths.facilities },
        { label: t('nSafety'), href: paths.safety },
        { label: t('nBlog'), href: paths.blog },
        { label: t('nAbout'), href: paths.about },
        { label: t('nContact'), href: paths.contact },
      ],
    },
    { id: 'assistant', label: tx({ gu: 'AI સહાયક', en: 'AI Assistant' }), href: paths.assistant },
  ];

  return (
    <header className={'nav' + (open ? ' open' : '')} id="hd">
      <div className="wrap">
        <Link className="logo" href={paths.home} aria-label="Gujarat Travel Assistant">
          {/* plain <img>: the logo is a small file with transparency */}
          <img src={IMG.logo} alt="Gujarat Travel Assistant" width="200" height="50" />
        </Link>
        <nav className="links" id="nav" aria-label="Main">
          {items.map((n) =>
            n.kids ? (
              <div className={'dd' + (openDropdown === n.id ? ' dropdown-open' : '')} key={n.id}>
                <button type="button" className={'nb' + (n.id === cur ? ' on' : '')} aria-haspopup="true" aria-expanded={openDropdown === n.id} onClick={() => setOpenDropdown((v) => (v === n.id ? '' : n.id))}>
                  {tp(n.label)} ▾
                </button>
                <div className="menu">
                  {n.kids.map((k) => (
                    <Link key={k.href} href={k.href}>
                      {tp(k.label)}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link key={n.id} href={n.href} aria-current={n.id === cur ? 'page' : undefined}>
                {tp(n.label)}
              </Link>
            ),
          )}
        </nav>
        <Link className="btn cta" id="cta" href={paths.trip}>
          <CalIcon /> {t('plan')}
          {trip.length ? ' (' + trip.length + ')' : ''}
        </Link>
        <button className="burger" id="burger" type="button" aria-expanded={open} aria-controls="nav" aria-label={t('menuLbl')} onClick={() => setOpen((v) => !v)}>
          ☰
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  const { t, tx } = useLang();
  const col = (title, links) => (
    <nav className="fcol" aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href}>{tp(l.label)}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
  return (
    <footer id="ft">
      <div className="fbanner" id="fbn" role="img" aria-label="Gujarat – A Journey of Endless Beauty" style={{ backgroundImage: `url(${IMG.fbanner})` }} />
      <div className="wrap" id="foot">
        <div className="fgrid">
          <div className="fbrand">
            <Link className="flogo" href={paths.home} aria-label="Gujarat Travel Assistant">
              <img src={IMG.logo} alt="Gujarat Travel Assistant" />
            </Link>
            <p>{t('footerAbout')}</p>
            <Link className="btn sm" href={paths.trip}>
              <CalIcon /> {t('plan')}
            </Link>
          </div>
          {col(t('fExplore'), [
            { label: t('nDest'), href: paths.destinations },
            { label: t('nPlans'), href: paths.plans },
            { label: t('nBudget'), href: paths.budget },
            { label: t('nFood'), href: paths.food },
            { label: t('nFac'), href: paths.facilities },
          ])}
          {col(t('topDestinations'), [...cards, ...navExtra].map((c) => ({ label: tx(c.name), href: destPath(c.slug) })))}
          {col(t('moreLinks'), [
            { label: t('myTrip'), href: paths.trip },
            { label: t('nSafety'), href: paths.safety },
            { label: t('nBlog'), href: paths.blog },
            { label: t('nAbout'), href: paths.about },
            { label: t('nContact'), href: paths.contact },
            { label: tx({ gu: 'ગોપનીયતા નીતિ', en: 'Privacy Policy' }), href: paths.privacy },
            { label: tx({ gu: 'અસ્વીકરણ', en: 'Disclaimer' }), href: paths.disclaimer },
          ])}
        </div>
        <div className="fbot">
          <p>{t('rights')}</p>
          <p>{t('footerNote')}</p>
          <SocialLinks />
          <button type="button" className="totop" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {t('backTop')}
          </button>
        </div>
      </div>
    </footer>
  );
}
