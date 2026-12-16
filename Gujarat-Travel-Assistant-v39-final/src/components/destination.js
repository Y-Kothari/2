'use client';

// Destination detail page (same layout for every destination).
import { useEffect, useState } from 'react';
import Link from './L';
import { useRouter } from 'next/navigation';
import { useLang } from '../lib/i18n';
import { CalIcon } from './cal';
import { useTrip } from '../lib/trip';
import { IMG, GALLERY, IMG_POS, HERO_POS, ILLUSTRATION } from '../lib/images';
import { inr, mapsSearch, mapsDirections, tp } from '../lib/format';
import { estimate } from '../lib/budget';
import { destPath, planPath, paths } from '../lib/paths';
import { getDestination } from '../data/destinations';
import { rich } from '../data/rich';
import { ui } from '../data/ui';
import { cards } from '../data/home';
import { circuits } from '../data/circuits';
import { tripPlans } from '../data/trip-plans';
import { Badge, FactBody, FacilityChips, Note, Section, TripButtons, TripNote, ItemList } from './ui';

/** Detailed content if we have it, otherwise build the same shape from the basic facts. */
function richOf(d) {
  if (rich[d.slug]) return rich[d.slug];
  const f = d.facts;
  const pend = () => ({ status: 'pending' });
  const sources = (Array.isArray(d.sources) ? d.sources : []).map((s) => ({ label: s.label, url: s.url, official: false }));
  if (d.officialUrl) sources.push({ label: ui.officialLbl, url: d.officialUrl, official: false });
  return {
    lastChecked: d.lastChecked,
    sources,
    overview: f.overview,
    attractions: f.attractions,
    todo: pend(),
    bestTime: f.bestTime,
    reach: { road: f.howToReach, rail: pend(), air: pend() },
    duration: f.timeNeeded.status === 'pending' ? f.timeNeeded : { status: 'estimate', text: f.timeNeeded.text },
    food: f.stayFood,
    tips: f.safety,
    fee: f.ticketTiming,
    nearby: [],
    faq: [],
    verify: [ui.vTickets, ui.vOfficial],
  };
}

const TINTS = ['var(--ccream)', 'var(--cgreen)', 'var(--cpink)', 'var(--clav)'];
function Titled({ text }) {
  const i = text.indexOf(': ');
  return i > 0 && i < 48 ? <><b>{text.slice(0, i + 1)}</b>{text.slice(i + 1)}</> : <>{text}</>;
}
/** Coloured card list used on pages marked clean. tints: array of CSS colours, repeated. */
function TintList({ items, tints = TINTS }) {
  return (
    <ul className="items" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
      {items.map((i, n) => (
        <li key={i} style={{ background: tints[n % tints.length], color: '#0b2350', padding: '10px 14px', borderRadius: 12 }}><Titled text={tp(i)} /></li>
      ))}
    </ul>
  );
}

/** Links to places in the same suggested circuit and to trip plans that include this place. Built only from existing data. */
function Related({ slug }) {
  const { t, tx } = useLang();
  const places = [];
  circuits.forEach((c) => {
    if (c.stops.includes(slug)) c.stops.forEach((s) => { if (s !== slug && !places.includes(s)) places.push(s); });
  });
  const plans = tripPlans.filter((p) => p.schedule.some((day) => day.stops.some((st) => st.destination === slug)));
  const dests = places.map((s) => getDestination(s)).filter(Boolean);
  if (!dests.length && !plans.length) return null;
  return (
    <Section title={t('relatedTitle')}>
      <ul className="items">
        {dests.map((x) => (
          <li key={x.slug}>
            <div className="nbrow">
              <Link href={destPath(x.slug)}><b>{tp(tx(x.name))}</b></Link>
              <span className="muted">{t('relatedPlaces')}</span>
            </div>
          </li>
        ))}
        {plans.map((p) => (
          <li key={p.slug}>
            <div className="nbrow">
              <Link href={planPath(p.slug)}><b>{tp(tx(p.title))}</b></Link>
              <span className="muted">{t('relatedPlans')}</span>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function ChkList({ fact }) {
  const { tx, txs } = useLang();
  if (!fact.items) return <FactBody fact={fact} />;
  return (
    <>
      <ul className="chk">
        {txs(fact.items).map((i, index) => {
          const mapsUrl = Array.isArray(fact.mapsUrl) ? fact.mapsUrl[index] : null;
          return (
            <li key={i}>
              {mapsUrl ? (
                <a className="attraction-map-link" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  <span>{tp(i)}</span><span className="attraction-map-hint" aria-hidden="true">Maps ↗</span>
                </a>
              ) : tp(i)}
            </li>
          );
        })}
      </ul>
      {fact.summary ? <p style={{ margin: '10px 0 0' }}>{tp(tx(fact.summary))}</p> : null}
      <Note n={fact.note} />
    </>
  );
}

function ReachRow({ icon, label, fact }) {
  const { t, tx } = useLang();
  return (
    <div className="rb">
      <span className="ic" aria-hidden="true">
        {icon}
      </span>
      <b>
        {label} <Badge status={fact.status} />
      </b>
      <span>
        {fact.text ? tp(tx(fact.text)) : <span className="muted">{t('pendingText')}</span>}
        <Note n={fact.note} />
      </span>
    </div>
  );
}

/** Budget block: no prices are listed; the visitor types their own numbers. */
function Estimator({ slug, budget, budgetNote }) {
  const { t, tx } = useLang();
  const { info } = useTrip();
  const [v, setV] = useState({ travellers: '', days: '', transport: '', nights: '', rooms: '', hotel: '', food: '', entry: '' });
  useEffect(() => {
    if (info.trav) setV((cur) => (cur.travellers ? cur : { ...cur, travellers: String(info.trav) }));
  }, [info.trav]);
  const r = estimate(Object.fromEntries(Object.entries(v).map(([k, x]) => [k, Number(x) || 0])));
  const budgetFor = (k) => (budget || []).find((x) => x.k === k);
  const fields = [
    ['travellers', 'eTrav'],
    ['days', 'eDays'],
    ['transport', 'eTransport'],
    ['nights', 'eNights'],
    ['rooms', 'eRooms'],
    ['hotel', 'eHotel'],
    ['food', 'eFood'],
    ['entry', 'eEntry'],
  ];
  return (
    <>
      <p style={{ margin: '0 0 8px' }}>{budget ? tx({ gu: 'નીચે આપેલા અંદાજ સાઇટના માલિકની તપાસ મુજબ છે. તમારા પોતાના આંકડા નીચે દાખલ કરીને કુલ અંદાજ જુઓ.', en: 'The ranges below come from the site owner’s own check. Enter your own numbers below to get an estimate.' }) : t('budgetIntro')}</p>
      <ul className="items">
        {['bTransport', 'bStay', 'bFood', 'bEntry'].filter((k) => !budget || budgetFor(k)).map((k) => (
          <li key={k}>
            <div className="nbrow" style={budgetFor(k) ? { flexDirection: 'column', alignItems: 'flex-start' } : undefined}>
              <span>{t(k)}</span>
              {budgetFor(k) ? <span><b>{tp(tx(budgetFor(k).v))}</b> <Badge status="estimate" /></span> : <Badge status="pending" />}
            </div>
          </li>
        ))}
      </ul>
      {budget && budgetNote ? <p className="note">{tp(tx(budgetNote))}</p> : null}
      <h3 style={{ margin: '14px 0 4px' }}>{t('estTitle')}</h3>
      <div className="est">
        {fields.map(([key, label]) => (
          <label key={key}>
            {t(label)}
            <input type="number" min="0" inputMode="decimal" value={v[key]} onChange={(e) => setV((cur) => ({ ...cur, [key]: e.target.value }))} />
          </label>
        ))}
      </div>
      <div className="res">
        <div className="r">
          <span>{t('estPer')}</span>
          <span className="tot">{inr(r.per)}</span>
        </div>
        <div className="r">
          <span>{t('estTotal')}</span>
          <b>{inr(r.total)}</b>
        </div>
        <p style={{ fontSize: 12, opacity: 0.8, margin: '8px 0 0' }}>{t('estNote')}</p>
      </div>
      <p style={{ margin: '10px 0 0' }}>
        <Link className={slug === 'somnath' ? 'btn sm budget-tool-link' : undefined} href={paths.budget}>
          <b>{t('budgetLink')} →</b>
        </Link>
      </p>
    </>
  );
}

export default function DestinationPage({ slug }) {
  const { t, tx, txs, date, lp, lang } = useLang();
  const { toggle } = useTrip();
  const router = useRouter();
  const [tab, setTab] = useState('x-overview');
  const [pick, setPick] = useState(0); // selected gallery photo
  const [lightbox, setLightbox] = useState(false);
  const d = getDestination(slug);
  const im = d ? (d.image || IMG[d.slug] || null) : null;
  const photos = d ? (GALLERY[d.slug] || []).map((k) => IMG[k]).filter(Boolean) : [];
  const closeLightbox = () => setLightbox(false);
  const showPrevious = () => setPick((current) => (current - 1 + photos.length) % photos.length);
  const showNext = () => setPick((current) => (current + 1) % photos.length);

  useEffect(() => {
    if (!lightbox) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightbox(false);
      if (event.key === 'ArrowLeft' && photos.length > 1) setPick((current) => (current - 1 + photos.length) % photos.length);
      if (event.key === 'ArrowRight' && photos.length > 1) setPick((current) => (current + 1) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, photos.length]);

  if (!d) return null;

  const r = richOf(d);
  const pos = IMG_POS[d.slug] || 'center';
  const name = tx(d.name);
  const card = cards.find((c) => c.slug === d.slug);
  const tag = r.tagline ? tx(r.tagline) : card ? tx(card.tag) : tx(d.summary);
  const official = r.sources.find((s) => s.official);

  // 4 quick stats: custom ones if we have them, otherwise generic ones.
  const quick = r.quick || [
    { icon: '📍', label: ui.districtLbl, value: d.district, status: 'checked' },
    { icon: '📅', label: ui.fBestTime, value: r.bestTime.status === 'pending' ? ui.verifyShort : ui.seeBelow, status: r.bestTime.status },
    { icon: '⏱️', label: ui.fTimeNeeded, value: r.duration.status === 'pending' ? ui.verifyShort : ui.seeBelow, status: r.duration.status },
    { icon: '🔎', label: ui.lastVerified, value: date(r.lastChecked), status: 'checked' },
  ];

  const tabs = [
    ['x-overview', t('fOverview')],
    ['x-attractions', t('fAttractions')],
    ['x-info', t('tInfo')],
    ['x-gallery', t('tGallery')],
    ['x-nearby', t('sNearby')],
  ];
  const goTo = (id) => {
    setTab(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const planNow = () => {
    toggle(d.slug, true);
    router.push(lp(paths.trip));
  };

  return (
    <div className={r.clean ? 'dclean' : undefined}>
      <div className="dhero" style={im ? { backgroundImage: `url(${im})`, backgroundPosition: HERO_POS[d.slug] || 'center 35%' } : undefined}>
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb">
            <Link href={paths.home}>{t('nHome')}</Link> › <Link href={paths.destinations}>{t('nDest')}</Link> › {tp(name)}
          </nav>
          <div className="dtitle">
            <h1>📍 {tp(name)}</h1>
            <p className="tag">{tp(tag)}</p>
            <span className="vpill">
              🔎 {t('lastVerified')}: {date(r.lastChecked)}
            </span>
          </div>
        </div>
      </div>

      <div className="wrap" style={{ paddingBottom: 20 }}>
        <div className="tabs" role="group" aria-label="Sections">
          {tabs.map(([id, label]) => (
            <button key={id} type="button" className={tab === id ? 'on' : ''} onClick={() => goTo(id)}>
              {tp(label)}
            </button>
          ))}
        </div>
        <TripNote />
        <TripButtons slug={d.slug} />

        <div className="top2">
          <section id="x-gallery" className="gal" aria-label={t('tGallery')}>
            {photos.length ? (
              <button
                type="button"
                className="gmain"
                aria-label={`${t('openPhoto')} ${pick + 1}`}
                style={{ backgroundImage: `url(${photos[pick]})`, backgroundPosition: pos }}
                onClick={() => setLightbox(true)}
              >
                <span className="gcount">{pick + 1} / {photos.length}</span>
                {ILLUSTRATION.has(photos[pick]) ? <span style={{position:'absolute',left:8,bottom:8,background:'rgba(0,0,0,.65)',color:'#fff',fontSize:12,padding:'3px 8px',borderRadius:6}}>{lang === 'gu' ? 'ચિત્ર (AI), વાસ્તવિક ફોટો નથી' : 'Illustration (AI) – not a real photo'}</span> : null}
                <span className="gexpand">⛶ {t('viewFullPhoto')}</span>
              </button>
            ) : (
              <div className="gmain gempty"><span>📷 {t('gallerySoon')}</span></div>
            )}
            <div className="gthumbs" aria-label={t('tGallery')}>
              {photos.map((photo, idx) => idx !== pick ? (
                <button
                  key={photo}
                  type="button"
                  className="gt"
                  aria-label={`${t('photo')} ${idx + 1}`}
                  style={{ backgroundImage: `url(${photo})`, backgroundPosition: pos }}
                  onClick={() => setPick(idx)}
                />
              ) : null)}
            </div>
            {lightbox && photos[pick] ? (
              <div className="glightbox" role="dialog" aria-modal="true" aria-label={t('tGallery')} onMouseDown={(event) => { if (event.target === event.currentTarget) closeLightbox(); }}>
                <button type="button" className="glclose" onClick={closeLightbox} aria-label={t('close')}>×</button>
                {photos.length > 1 ? <button type="button" className="glprev" onClick={showPrevious} aria-label={t('previousPhoto')}>‹</button> : null}
                <img className="glimage" src={photos[pick]} alt={`${name} ${t('photo')} ${pick + 1}`} />
                {photos.length > 1 ? <button type="button" className="glnext" onClick={showNext} aria-label={t('nextPhoto')}>›</button> : null}
                <div className="glcaption">{tp(name)} · {pick + 1} / {photos.length}</div>
              </div>
            ) : null}
          </section>
          <section id="x-overview" className="about">
            <h2>
              {tp(t('aboutX') + ' ' + name)} <Badge status={r.overview.status} />
            </h2>
            <FactBody fact={r.overview} />
            <div className="stats">
              {quick.map((q) => (
                <div className={'stat s-' + q.status} key={q.icon + q.label.en}>
                  <span className="ico" aria-hidden="true">
                    {q.icon === '📅' ? <CalIcon /> : q.icon}
                  </span>
                  {tp(tx(q.label))}
                  <b>{tp(typeof q.value === 'string' ? q.value : tx(q.value))}</b>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="four">
          <section id="x-attractions" className="pc attr">
            <h2>
              ⭐ {t('fAttractions')} <Badge status={r.attractions.status} />
            </h2>
            <ChkList fact={r.attractions} />
          </section>
          <section id="x-info" className="pc reach">
            <h2>📍 {t('fHowToReach')}</h2>
            <ReachRow icon="🚗" label={t('sRoad')} fact={r.reach.road} />
            <ReachRow icon="🚆" label={t('sRail')} fact={r.reach.rail} />
            <ReachRow icon="✈️" label={t('sAir')} fact={r.reach.air} />
          </section>
          <section className="pc fee">
            <h2>
              🎟️ {t('entryFee')} <Badge status={r.fee ? r.fee.status : 'pending'} />
            </h2>
            {r.fee && r.fee.items ? <ul className="chk">{txs(r.fee.items).map((i) => <li key={i}><span><Titled text={tp(i)} /></span></li>)}</ul> : null}
            <p style={{ margin: 0 }}>{r.fee && r.fee.text ? tp(tx(r.fee.text)) : t('feeNone')}</p>
            <Note n={r.fee && r.fee.note} />
            {official ? (
              <p style={{ margin: '10px 0 0' }}>
                <a target="_blank" rel="noopener noreferrer" href={official.url}>
                  <b>{t('officialPage')} →</b>
                </a>
              </p>
            ) : null}
          </section>
          <section className="pc tips">
            <h2>
              💡 {t('sTips')} <Badge status={r.tips.status} />
            </h2>
            <ChkList fact={r.tips} />
          </section>
        </div>

        <div className="two">
          <div className="stack">
            <Section title={t('sTodo')} status={r.todo.status}>
              {r.clean ? <TintList items={txs(r.todo.items)} /> : <FactBody fact={r.todo} />}
            </Section>
            <Section title={t('fBestTime')} status={r.bestTime.status}>
              {r.clean ? <TintList items={txs(r.bestTime.items)} tints={['var(--cgreen)', 'var(--clav)', 'var(--ccream)']} /> : <FactBody fact={r.bestTime} />}
            </Section>
            <Section title={t('sBudget')} status="estimate">
              <Estimator slug={slug} budget={r.budget} budgetNote={r.budgetNote} />
            </Section>
            {/* Hidden while it only holds a "will be added" placeholder (pending, no text). */}
            {r.clean || (r.food.status === 'pending' && !r.food.text) ? null : (
              <Section title={t('sFood')} status={r.food.status}>
                <FactBody fact={r.food} />
                {slug === 'somnath' ? (
                  <p style={{ margin: '10px 0 0' }}>
                    <Link href={paths.food}><b>{t('foodFinderLink')} →</b></Link>
                  </p>
                ) : null}
              </Section>
            )}
            <div id="x-nearby">
              <Section title={t('sNearby')}>
                {r.nearby.length ? (
                  <ul className="items">
                    {r.nearby.map((n, idx) => (
                      <li key={n.n.en} style={r.clean ? { background: TINTS[idx % 4], color: '#0b2350', padding: '10px 14px', borderRadius: 12, display: 'flex' } : undefined}>
                        <div className="nbrow" style={n.d ? { flexDirection: 'column', alignItems: 'flex-start', ...(r.clean ? { flex: 1, width: '100%' } : {}) } : undefined}>
                          {n.slug ? (
                            <Link href={destPath(n.slug)}>
                              <b>{tp(tx(n.n))} →</b>
                            </Link>
                          ) : (
                            <span>{r.clean ? <b>{tp(tx(n.n))}</b> : tp(tx(n.n))}</span>
                          )}
                          <span>{n.d ? <span className="muted" style={r.clean ? { color: '#33415c' } : undefined}>{tp(tx(n.d))} </span> : null}<Badge status={n.status} /></span>
                          {r.clean ? <a className="attraction-map-link" style={{ marginTop: 'auto' }} target="_blank" rel="noopener noreferrer" href={mapsSearch(n.n.en + ', Dang, Gujarat, India')}><span className="attraction-map-hint">Maps ↗</span></a> : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted">{t('pendingText')}</p>
                )}
              </Section>
            </div>
            <Section title={t('sFaq')}>
              {r.faq.length ? (
                r.faq.map((q) => (
                  <details className="faq" key={q.q.en}>
                    <summary>{tp(tx(q.q))}</summary>
                    <p>{tp(tx(q.a))}</p>
                    {q.link ? (
                      <p><a href={q.link.url} target="_blank" rel="noopener noreferrer"><b>{tp(tx(q.link.label))} ↗</b></a></p>
                    ) : null}
                    {r.clean ? null : <p><Badge status={q.status} /></p>}
                  </details>
                ))
              ) : (
                <p className="muted">{t('faqSoon')}</p>
              )}
            </Section>
            <Section title={t('sVerify')} status="pending">
              {r.clean ? null : <p className="muted" style={{ marginBottom: 8 }}>{t('verifyIntro')}</p>}
              {r.clean ? <TintList items={r.verify.map((v) => tx(v))} tints={['var(--cpink)', 'var(--clav)', 'var(--cgreen)', 'var(--ccream)']} /> : <ItemList items={r.verify.map((v) => tx(v))} />}
            </Section>
            <Related slug={d.slug} />
          </div>

          <aside className="stack">
            <Section title={t('lastVerified')}>
              <p style={{ fontSize: 18, fontWeight: 700, margin: 0 }}>{date(r.lastChecked)}</p>
              <p className="muted">{r.lastNote ? tp(tx(r.lastNote)) : t('verifiedHow')}</p>
            </Section>
            <Section title={t('sDuration')} status={r.duration.status}>
              {r.clean ? <p style={{ margin: 0, background: 'var(--clav)', color: '#0b2350', padding: '10px 14px', borderRadius: 12, fontWeight: 600 }}>{tp(tx(r.duration.text))}</p> : <FactBody fact={r.duration} />}
            </Section>
            {r.clean ? null : <Section title={t('legend')}>
              <div className="lg">
                {['official', 'checked', 'draft', 'estimate', 'pending'].map((k) => (
                  <div key={k}>
                    <Badge status={k} />
                    <span>{t('lg_' + k)}</span>
                  </div>
                ))}
              </div>
            </Section>}
            <Section title={t('nearbyFacilities')}>
              <a className="btn" target="_blank" rel="noopener noreferrer" href={mapsSearch(d.mapsQuery)}>
                {t('openMaps')}
              </a>{' '}
              <a className="btn out" target="_blank" rel="noopener noreferrer" href={mapsDirections(d.mapsQuery)}>
                {t('dirFromMe')}
              </a>
              <FacilityChips query={d.mapsQuery} />
            </Section>
            <Section title={t('sourcesLbl')}>
              {r.sources.length ? (
                <ul style={{ paddingLeft: 18, margin: 0 }}>
                  {r.sources.map((s) => (
                    <li key={s.url}>
                      <a target="_blank" rel="noopener noreferrer" href={s.url}>
                        {tp(typeof s.label === 'object' ? tx(s.label) : s.label)}
                      </a>
                      {s.official ? <> <span className="badge b-official">{t('stOfficial')}</span></> : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">{t('noSources')}</p>
              )}
              {!r.clean && r.sources.some((s) => s.official) ? <p className="note">{t('officialNote')}</p> : null}
            </Section>
          </aside>
        </div>

        <div className="cta2" style={im ? { backgroundImage: `linear-gradient(90deg,rgba(11,35,80,.9),rgba(11,35,80,.35)),url(${im})` } : undefined}>
          <h2>{tp(t('ctaVisit').replace('{n}', name))}</h2>
          <button type="button" className="btn big" onClick={planNow}>
            ✈ {t('plan')} →
          </button>
        </div>
      </div>
    </div>
  );
}
