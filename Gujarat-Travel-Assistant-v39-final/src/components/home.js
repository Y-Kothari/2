'use client';

// Home page: hero + search, category tiles, trust strip, popular destinations.
import { useEffect, useState } from 'react';
import Link from './L';
import { useRouter } from 'next/navigation';
import { useLang } from '../lib/i18n';
import { CalIcon } from './cal';
import { useTrip } from '../lib/trip';
import { IMG, CARD_IMG, CARD_STYLE, thumb } from '../lib/images';
import { tp } from '../lib/format';
import { destPath, paths } from '../lib/paths';
import { destinations } from '../data/destinations';
import { cards, cats, trust } from '../data/home';
import { districts } from '../data/districts';
import { tripPlans } from '../data/trip-plans';
import { PlanCard } from './ui';
import { DistrictCard } from './districts';

function Hero() {
  const { t, tx, lp } = useLang();
  const { setInfo } = useTrip();
  const router = useRouter();
  const [slug, setSlug] = useState('');
  const [when, setWhen] = useState('');
  const [today, setToday] = useState('');
  // Build the date in local time (not UTC) so the minimum date is correct in India too.
  useEffect(() => {
    const now = new Date();
    const localToday = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    setToday(localToday);
  }, []);
  const [trav, setTrav] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    if (when && today && when < today) {
      setWhen('');
      return;
    }
    setInfo({ date: when, trav });
    router.push(lp(slug ? destPath(slug) : paths.destinations));
  }

  return (
    <>
      <section className="hero3" aria-label="Hero">
        <div className="hbg" role="img" aria-label="Gujarat – Statue of Unity, Somnath, Gir lion and the Rann of Kutch" style={{ backgroundImage: `url(${IMG.hero})` }} />
        <div className="hpanel">
          <h1>
            {t('h1')}
            <em>{t('h2')}</em>
          </h1>
          <Link className="btn" href={paths.destinations}>
            {t('now')} →
          </Link>
        </div>
      </section>
      <div className="wrap">
        <form className="sbar" onSubmit={onSubmit}>
          <label className="seg">
            <span aria-hidden="true">📍</span>
            <select value={slug} onChange={(e) => setSlug(e.target.value)} aria-label={t('searchLabel')}>
              <option value="">{t('searchLabel')}</option>
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {tp(tx(d.name))}
                </option>
              ))}
            </select>
          </label>
          <label className="seg">
            <CalIcon />
            <input type="date" className={when ? '' : 'is-empty'} value={when} min={today || undefined} onChange={(e) => setWhen(e.target.value)} aria-label={t('when')} />
            {when ? null : <span className="date-hint" aria-hidden="true">{tx({ en: 'Select date', gu: 'તારીખ પસંદ કરો' })}</span>}
          </label>
          <label className="seg">
            <span aria-hidden="true">👥</span>
            <select value={trav} onChange={(e) => setTrav(e.target.value)} aria-label={t('trav')}>
              <option value="">{t('trav')}</option>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} {t(n > 1 ? 'travs' : 'trav1')}
                </option>
              ))}
            </select>
          </label>
          <button type="submit">🔍 {t('searchBtn')}</button>
        </form>
      </div>
    </>
  );
}

export default function HomePage() {
  const { t, tx } = useLang();
  const [paused, setPaused] = useState(false);
  return (
    <>
      <Hero />
      <div className="wrap">
        <section
          className={'category-carousel' + (paused ? ' is-paused' : '')}
          aria-label={t('categories') || 'Explore categories'}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
          }}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="category-track">
            {[0, 1].map((copy) => (
              <div className="category-set" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                {cats.map((c) => {
                  const isAi = c.id === 'assistant';
                  const noImg = !c.img && !isAi;
                  return (
                    <Link
                      key={`${copy}-${c.id}`}
                      className={'tile' + (isAi ? ' ai' : '') + (noImg ? ' noimg' : '')}
                      href={c.href}
                      tabIndex={copy === 1 ? -1 : undefined}
                    >
                      <div className="im" style={c.img && IMG[c.img] ? { backgroundImage: `url(${thumb(IMG[c.img])})` } : undefined}>
                        {isAi ? '🤖' : noImg ? '🌆' : ''}
                      </div>
                      <span className="ic" aria-hidden="true">{c.icon}</span>
                      <div className="lb">{tp(tx(c.label))}</div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        <div className="trust">
          {trust.map((i) => (
            <div className="it" key={i.t.en}>
              <span className="i" aria-hidden="true">
                {i.icon}
              </span>
              <span>
                <b>{tp(tx(i.t))}</b>
                {tp(tx(i.d))}
              </span>
            </div>
          ))}
        </div>

        <div className="ph-head">
          <div>
            <h2>{t('popularDestinations')}</h2>
            <p>{t('popSub')}</p>
          </div>
          <Link className="btn out" href={paths.destinations}>
            {t('viewAll')} →
          </Link>
        </div>
        <section className="category-carousel popular-carousel" aria-label={t('popularDestinations')}>
          <div className="category-track">
            {[0, 1].map((copy) => (
              <div className="category-set" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
                {cards.map((c) => {
                  const im = thumb(IMG[CARD_IMG[c.slug] || c.img]);
                  return (
                    <Link key={c.slug} className={'tile' + (im ? '' : ' noimg')} href={destPath(c.slug)} tabIndex={copy === 1 ? -1 : undefined}>
                      <div className="im" style={im ? { backgroundImage: `url(${im})`, ...CARD_STYLE[c.slug] } : undefined} />
                      <span className="ic" aria-hidden="true">📍</span>
                      <div className="lb">
                        {tp(tx(c.name))}
                        <small>{tp(tx(c.tag))}</small>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </section>

        <div className="ph-head">
          <div>
            <h2>{tx({ en: 'Trip plans from Surat', gu: 'સુરતથી ટ્રિપ પ્લાન' })}</h2>
            <p>{tx({ en: 'Ready plans to start with', gu: 'શરૂ કરવા માટે તૈયાર પ્લાન' })}</p>
          </div>
          <Link className="btn out" href="/trip-plans">
            {tx({ en: 'View all plans', gu: 'બધા પ્લાન જુઓ' })} →
          </Link>
        </div>
        <ul className="grid plans-grid">
          {tripPlans.slice(0, 5).map((p) => (
            <PlanCard key={p.slug} plan={p} />
          ))}
        </ul>

        <div className="ph-head">
          <div>
            <h2>{tx({ en: 'Explore by district', gu: 'જિલ્લા પ્રમાણે ફરો' })}</h2>
            <p>{tx({ en: 'Find places to visit in each district', gu: 'દરેક જિલ્લામાં ફરવા જેવાં સ્થળો શોધો' })}</p>
          </div>
          <Link className="btn out" href="/districts">
            {tx({ en: 'View all districts', gu: 'બધા જિલ્લા જુઓ' })} →
          </Link>
        </div>
        <ul className="grid district-home">
          {['surat', 'dang', 'valsad', 'narmada', 'kutch', 'devbhumi-dwarka', 'gir-somnath', 'junagadh'].map((id) => (
            <DistrictCard key={id} d={districts.find((d) => d.id === id)} />
          ))}
        </ul>
      </div>
    </>
  );
}
