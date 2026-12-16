'use client';

// Small reusable pieces used by many pages.
import Link from './L';
import { useRouter } from 'next/navigation';
import { useLang } from '../lib/i18n';
import { CalIcon } from './cal';
import { useTrip } from '../lib/trip';
import { IMG, CARD_IMG, CARD_STYLE, thumb } from '../lib/images';
import { facilityTypes } from '../data/food-facilities';
import { mapsSearch, tp } from '../lib/format';
import { destPath, paths, planPath } from '../lib/paths';

/** Verification badge: official | checked | draft | estimate | pending */
export function Badge({ status }) {
  const { t } = useLang();
  const key = { official: 'stOfficial', estimate: 'stEstimate', checked: 'statusChecked', draft: 'statusDraft', pending: 'statusPending' }[status] || 'statusPending';
  return <span className={'badge b-' + status}>{t(key)}</span>;
}

/** Blue page title bar. Pass plain strings. */
export function Banner({ title, subtitle }) {
  return (
    <div className="banner">
      <div className="wrap">
        <h1>{tp(title)}</h1>
        {subtitle ? <p>{tp(subtitle)}</p> : null}
      </div>
    </div>
  );
}

/** White card with a heading and an optional badge. */
export function Section({ title, status, children, className, id }) {
  return (
    <section id={id} className={'card fact' + (className ? ' ' + className : '')}>
      <div className="row">
        <h2>{tp(title)}</h2>
        {status ? <Badge status={status} /> : null}
      </div>
      {children}
    </section>
  );
}

export function Note({ n }) {
  const { tx } = useLang();
  return n ? <p className="note">{tp(tx(n))}</p> : null;
}

export function ItemList({ items, className = 'items' }) {
  return (
    <ul className={className}>
      {items.map((i) => (
        <li key={i}>{tp(i)}</li>
      ))}
    </ul>
  );
}

/** Text, list and note of a fact. Shows "will be added after verification" for pending facts. */
export function FactBody({ fact }) {
  const { t, tx, txs } = useLang();
  return (
    <>
      {fact.status === 'pending' ? <p className="muted">{t('pendingText')}</p> : null}
      {fact.text ? <p style={{ margin: 0 }}>{tp(tx(fact.text))}</p> : null}
      {fact.items ? <ItemList items={txs(fact.items)} /> : null}
      <Note n={fact.note} />
    </>
  );
}

/** Google Maps search chips for nearby facilities. */
export function FacilityChips({ query }) {
  const { tx } = useLang();
  return (
    <ul className="chips">
      {facilityTypes.map((f) => (
        <li key={f.id}>
          <a target="_blank" rel="noopener noreferrer" href={mapsSearch(f.query + ' near ' + query)}>
            {tp(tx(f.title))}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function DestCard({ d }) {
  const { t, tx } = useLang();
  const im = thumb(IMG[CARD_IMG[d.slug] || d.slug]);
  return (
    <li className="card go">
      <div className="ph" style={im ? { backgroundImage: `url(${im})`, backgroundPosition: 'center', ...CARD_STYLE[d.slug] } : undefined}>
        {im ? '' : (d.bonus ? t('bonus') + ' · ' : '') + t('photoSoon')}
      </div>
      <span className="dist">{tp(tx(d.district))}</span>
      <h3>{tp(tx(d.name))}</h3>
      <p>{tp(tx(d.summary))}</p>
      <Link href={destPath(d.slug)}>
        <b>{t('exploreMore')} →</b>
      </Link>
    </li>
  );
}

export function PlanCard({ plan }) {
  const { t, tx } = useLang();
  return (
    <li className="card go">
      <span className="dist">
        {plan.days} {t('daysShort')}
      </span>
      <h3>{tp(tx(plan.title))}</h3>
      <p>{tp(tx(plan.summary))}</p>
      <Link href={planPath(plan.slug)}>
        <b>{t('viewPlan')} →</b>
      </Link>
    </li>
  );
}

/** "Add to my trip" + "Plan Your Trip" buttons for a destination. */
export function TripButtons({ slug }) {
  const { t, lp } = useLang();
  const { has, toggle } = useTrip();
  const router = useRouter();
  const inTrip = has(slug);
  return (
    <div className="actions">
      <button type="button" className={'btn sm' + (inTrip ? ' on' : '')} onClick={() => toggle(slug)}>
        {inTrip ? '✓ ' + t('inTrip') : '➕ ' + t('addTrip')}
      </button>
      <button
        type="button"
        className="btn sm"
        onClick={() => {
          toggle(slug, true);
          router.push(lp(paths.trip));
        }}
      >
        <CalIcon /> {t('plan')}
      </button>
      <button
        type="button"
        className="btn sm"
        onClick={async () => {
          const url = window.location.href;
          const title = document.title;
          try {
            if (navigator.share) {
              await navigator.share({ title, url });
              return;
            }
          } catch (e) {
            if (e && e.name === 'AbortError') return;
          }
          window.open('https://wa.me/?text=' + encodeURIComponent(title + ' ' + url), '_blank', 'noopener');
        }}
      >
        📤 {t('share')}
      </button>
      <button type="button" className="btn sm" onClick={() => window.print()}>
        🖨️ {t('printPage')}
      </button>
    </div>
  );
}

/** Shows the date and travellers chosen in the search box, if any. */
export function TripNote() {
  const { t, date } = useLang();
  const { info } = useTrip();
  if (!info.date && !info.trav) return null;
  return (
    <p className="note">
      <b>{t('yourTrip')}:</b> {info.date ? date(info.date) : ''}
      {info.date && info.trav ? ' · ' : ''}
      {info.trav ? info.trav + ' ' + t(Number(info.trav) > 1 ? 'travs' : 'trav1') : ''}
    </p>
  );
}
