'use client';

import { useState } from 'react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { soon, weekendFrom } from '../data/extra';
import { SoonCard } from './extra';
import { tp, planRoute, circuitRoute, mapsSearch, inr } from '../lib/format';
import { suratBudget } from '../lib/budget';
import { useTrip } from '../lib/trip';
import { circuits } from '../data/circuits';
import { destPath, paths, planPath } from '../lib/paths';
import { destinations, getDestination } from '../data/destinations';
import { tripPlans, getTripPlan } from '../data/trip-plans';
import { cats } from '../data/home';
import { Badge, Banner, DestCard, Section, Note } from './ui';

export function DestinationsPage() {
  const { t } = useLang();
  return (
    <>
      <Banner title={t('destPageTitle')} subtitle={t('destPageSub')} />
      <div className="wrap" style={{ padding: '30px 16px' }}>
        <ul className="grid">
          {destinations.map((d) => (
            <DestCard key={d.slug} d={d} />
          ))}
        </ul>
      </div>
    </>
  );
}

export function CategoryPage({ id }) {
  const { t, tx } = useLang();
  const c = cats.find((x) => x.id === id);
  const [city, setCity] = useState('surat');
  if (!c || !c.slugs) return null;
  const from = weekendFrom.find((w) => w.id === city);
  const list = id === 'weekend' ? from.places : [...c.slugs, ...(soon[id] || [])];
  return (
    <>
      <Banner title={tx(c.label)} />
      <div className="wrap" style={{ padding: '30px 16px' }}>
        {id === 'weekend' ? (
          <label className="form" style={{ marginBottom: 18 }}>
            {tx({ en: 'Where are you starting from?', gu: 'તમે ક્યાંથી નીકળશો?' })}
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              {weekendFrom.map((w) => (
                <option key={w.id} value={w.id}>{tx(w.name)}</option>
              ))}
            </select>
          </label>
        ) : null}
        <ul className="grid">
          {list.map((s) => {
            if (typeof s !== 'string') return <SoonCard key={s.en} name={s} map={id === 'weekend'} />;
            const d = getDestination(s);
            return d ? <DestCard key={s} d={d} /> : null;
          })}
        </ul>
        {id === 'weekend' ? <p className="note">{t('suggestNote')}</p> : null}
      </div>
    </>
  );
}

export function PlansPage() {
  const { t, tx } = useLang();
  return (
    <>
      <Banner title={t('tpPageTitle')} subtitle={t('tpPageSub')} />
      <div className="wrap pg-plans" style={{ padding: '30px 16px' }}>
        <ul className="grid plans-grid">
          {tripPlans.map((p) => (
            <li className="card go" key={p.slug}>
              <span className="dist">
                {tx({ gu: `${p.days} દિવસ`, en: `${p.days} ${p.days === 1 ? 'day' : 'days'}` })}
                {' · '}
                {tx({ gu: `${(p.placesCount || p.destinations.length)} સ્થળો`, en: `${(p.placesCount || p.destinations.length)} ${(p.placesCount || p.destinations.length) === 1 ? 'place' : 'places'}` })}
              </span>
              <h3>{tp(tx(p.title))}</h3>
              <p>{tp(tx(p.summary))}</p>
              <Link href={planPath(p.slug)}>
                <b>{t('viewPlan')} →</b>
              </Link>
            </li>
          ))}
        </ul>
        <h2 style={{ margin: '34px 0 6px' }}>{t('circuitsTitle')}</h2>
        <p className="note">{tx({ gu: 'એક જ પ્રવાસમાં કેટલાં સ્થળો જોડવાં તેનો સૂચિત ક્રમ. અંતર, સમય અને દિવસો પ્લાન કરતાં પહેલાં Google Maps પર તપાસો.', en: 'A suggested order for combining several places in one trip. Check distances, travel time and days on Google Maps before you plan.' })}</p>
        <ul className="grid plans-grid">
          {circuits.map((c) => {
            const ds = c.stops.map((s) => getDestination(s)).filter(Boolean);
            return (
              <li className="card go" key={c.id}>
                <h3>{tp(tx(c.title))}</h3>
                <p>{tp(tx(c.summary))}</p>
                <ul className="chips">
                  {ds.map((d) => (
                    <li key={d.slug}>
                      <Link href={destPath(d.slug)}>{tp(tx(d.name))}</Link>
                    </li>
                  ))}
                </ul>
                <a className="btn out" target="_blank" rel="noopener noreferrer" href={circuitRoute(ds.map((d) => d.mapsQuery))}>
                  {t('circuitRoute')}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

const DEFAULT_BUDGET_V = { adults: '2', children: '0', days: '2', transport: 'auto', food: '', local: '', parking: '', shopping: '' };
const DEFAULT_BUDGET_TK = { fort: true, sci: true, khoj: false, pop: false };

function SuratBudgetCard({ resetSignal, onBudgetChange }) {
  const { tx } = useLang();
  const [v, setV] = useState(DEFAULT_BUDGET_V);
  const [tk, setTk] = useState(DEFAULT_BUDGET_TK);
  const [lastReset, setLastReset] = useState(resetSignal);

  if (resetSignal !== lastReset) {
    setLastReset(resetSignal);
    setV(DEFAULT_BUDGET_V);
    setTk(DEFAULT_BUDGET_TK);
  }

  const r = suratBudget({ ...v, tickets: tk });
  const set = (k) => (e) => {
    const next = { ...v, [k]: e.target.value };
    setV(next);
    if (onBudgetChange) onBudgetChange(suratBudget({ ...next, tickets: tk }));
  };
  const tick = (k) => (e) => {
    const nextTk = { ...tk, [k]: e.target.checked };
    setTk(nextTk);
    if (onBudgetChange) onBudgetChange(suratBudget({ ...v, tickets: nextTk }));
  };

  const localLabel = {
    own: { gu: 'કાર / બાઇક ઇંધણ (₹ પ્રતિ દિવસ)', en: 'Car / bike fuel (₹ per day)' },
    auto: { gu: 'ઑટો-રિક્ષા ભાડું (₹ પ્રતિ દિવસ)', en: 'Auto-rickshaw fares (₹ per day)' },
    brts: { gu: 'BRTS સિટી બસ ભાડું (₹ પ્રતિ દિવસ)', en: 'BRTS bus fares (₹ per day)' },
    cab: { gu: 'ઍપ કૅબ ભાડું (₹ પ્રતિ દિવસ)', en: 'App cab fares (₹ per day)' },
    walking: { gu: 'ચાલવું / અન્ય મુસાફરી (₹ પ્રતિ દિવસ)', en: 'Walking / local transit (₹ per day)' },
  }[v.transport] || { gu: 'સ્થાનિક મુસાફરી (₹ પ્રતિ દિવસ)', en: 'Local transport (₹ per day)' };

  const num = (k, label) => (
    <label>
      {tx(label)}
      <input type="number" min="0" step="any" inputMode="decimal" value={v[k]} onChange={set(k)} placeholder="0" />
    </label>
  );

  const row = (label, value, strong) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '4px 0', fontWeight: strong ? 700 : 400 }}>
      <span>{tx(label)}</span>
      <span>{inr(value)}</span>
    </div>
  );

  const tickets = [
    ['fort', { gu: 'સુરત કિલ્લો + સરદાર પટેલ મ્યુઝિયમ: ₹100 પુખ્ત · ₹50 બાળકો (3–16)', en: 'Surat Fort + Sardar Patel Museum: ₹100 adults · ₹50 children (3–16)' }],
    ['sci', { gu: 'સાયન્સ સેન્ટર + ડાયમંડ ગેલેરી: ₹60 પુખ્ત · ₹40 (5–18)', en: 'Science Centre + Diamond Gallery: ₹60 adults · ₹40 (ages 5–18)' }],
    ['khoj', { gu: 'ખોજ મ્યુઝિયમ: ₹60 પુખ્ત · ₹40 (5–18)', en: 'Khoj Museum: ₹60 adults · ₹40 (ages 5–18)' }],
    ['pop', { gu: 'પાવર ઑફ પ્લે: ₹40 (3–12 વર્ષ, ફક્ત બાળકો)', en: 'Power of Play: ₹40 (ages 3–12, children only)' }],
  ];

  return (
    <section id="se-budget" className="se-card">
      <div className="se-card-head">
        <h2>{tx({ gu: 'બજેટ અંદાજ કેલ્ક્યુલેટર', en: 'Surat Trip Budget Estimator' })}</h2>
        <span className="se-badge-official">{tx({ gu: 'SMC ટિકિટ + તમારા અંદાજ', en: 'SMC Tariffs + Your Estimates' })}</span>
      </div>

      <div className="form">
        {num('adults', { gu: 'પુખ્ત (Adults)', en: 'Adults' })}
        {num('children', { gu: 'બાળકો (Children)', en: 'Children' })}
        <label>
          {tx({ gu: 'દિવસની સંખ્યા', en: 'Number of Days' })}
          <select value={v.days} onChange={set('days')}>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
          </select>
        </label>
        <label>
          {tx({ gu: 'મુસાફરીનું સાધન', en: 'Transport Preference' })}
          <select value={v.transport} onChange={set('transport')}>
            <option value="own">{tx({ gu: 'કાર (પોતાનું વાહન)', en: 'Car' })}</option>
            <option value="auto">{tx({ gu: 'ઑટો-રિક્ષા', en: 'Auto-Rickshaw' })}</option>
            <option value="brts">{tx({ gu: 'BRTS સિટી બસ', en: 'BRTS' })}</option>
            <option value="cab">{tx({ gu: 'ઍપ કૅબ (Ola / Uber)', en: 'App Cab' })}</option>
            <option value="walking">{tx({ gu: 'ચાલવું (Walking)', en: 'Walking' })}</option>
          </select>
        </label>
      </div>

      <div className="se-budget-split">
        <div className="se-budget-box official">
          <h3>{tx({ gu: '1. સત્તાવાર પ્રવેશ ટિકિટ (ચકાસેલા SMC દર)', en: '1. Entry Tickets (Verified SMC Rates)' })}</h3>
          <div className="stack" style={{ gap: 8 }}>
            {tickets.map(([k, label]) => (
              <label key={k} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontWeight: 400, cursor: 'pointer' }}>
                <input type="checkbox" checked={tk[k]} onChange={tick(k)} style={{ width: 18, height: 18, flex: 'none', marginTop: 3 }} />
                <span>{tx(label)}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="se-budget-box user">
          <h3>{tx({ gu: '2. તમારા અંદાજ (સત્તાવાર ભાવ નથી)', en: '2. Your Editable Estimates (Not Official Prices)' })}</h3>
          <div className="form">
            {num('food', { gu: 'ખોરાક અને ભોજન (₹ પ્રતિ વ્યક્તિ / દિવસ)', en: 'Food & Meals (₹ per person / day)' })}
            {num('local', localLabel)}
            {v.transport === 'own' ? num('parking', { gu: 'પાર્કિંગ (₹ પ્રતિ દિવસ)', en: 'Parking (₹ per day)' }) : null}
            {num('shopping', { gu: 'શોપિંગ અને પરચુરણ (₹ કુલ)', en: 'Shopping & Miscellaneous (₹ total)' })}
          </div>
        </div>
      </div>

      <div className="se-budget-summary" aria-live="polite">
        {row({ gu: 'પ્રવેશ ટિકિટ (SMC સત્તાવાર દર)', en: 'Entry Tickets (Official SMC)' }, r.entry, true)}
        {row({ gu: 'ખોરાક અને ભોજન (અંદાજ)', en: 'Food & Meals (Estimate)' }, r.food)}
        {row({ gu: 'સ્થાનિક મુસાફરી (અંદાજ)', en: 'Local Transport (Estimate)' }, r.local + r.parking)}
        {row({ gu: 'શોપિંગ અને પરચુરણ (અંદાજ)', en: 'Shopping & Miscellaneous (Estimate)' }, r.shopping)}
        <div className="se-budget-total">
          <div>
            <span>{tx({ gu: 'કુલ અંદાજિત ખર્ચ', en: 'Estimated Total' })}</span>
            <strong>{inr(r.total)}</strong>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span>{tx({ gu: 'પ્રતિ વ્યક્તિ ખર્ચ', en: 'Cost Per Person' })}</span>
            <strong>{inr(r.per)}</strong>
          </div>
        </div>
      </div>

      <p className="note">
        {tx({
          gu: 'ટિકિટની રકમ SMC ના સત્તાવાર દર મુજબ ગણાય છે. ખોરાક, મુસાફરી અને શોપિંગ ફક્ત તમે લખેલા અંદાજ છે. સુરત કિલ્લામાં 60 થી વધુ ઉંમરના વરિષ્ઠ નાગરિકો માટે ટિકિટ ₹50 છે.',
          en: 'Ticket totals use verified SMC tariffs. Food, local transport, and shopping are strictly user-entered estimates. At Surat Fort, senior citizens above 60 pay ₹50.',
        })}
      </p>
    </section>
  );
}

const SURTI_FOOD_SPECIALTIES = [
  { name: { en: 'Surti Locho', gu: 'સુરતી લોચો' }, tag: { en: 'Steamed Farsan', gu: 'સુરતી ફરસાણ' }, img: '/images/surat-city-sm.webp' },
  { name: { en: 'Khaman', gu: 'ખમણ' }, tag: { en: 'Classic Breakfast', gu: 'સવારનો નાસ્તો' }, img: '/images/surat-city-sm.webp' },
  { name: { en: 'Sev Khamani', gu: 'સેવ ખમણી' }, tag: { en: 'Sweet & Tangy', gu: 'ખાટી-મીઠી વાનગી' }, img: '/images/surat-city-sm.webp' },
  { name: { en: 'Ghari', gu: 'ઘારી' }, tag: { en: 'Traditional Sweet', gu: 'પરંપરાગત મીઠાઈ' }, img: '/images/surat-city-sm.webp' },
  { name: { en: 'Undhiyu', gu: 'ઊંધિયું' }, tag: { en: 'Gujarati Specialty', gu: 'ગુજરાતી વિશેષ' }, img: '/images/surat-city-sm.webp' },
  { name: { en: 'Ponk (Seasonal)', gu: 'પોંક (મોસમી)' }, tag: { en: 'Winter Delicacy', gu: 'શિયાળુ વાનગી' }, img: '/images/surat-city-sm.webp' },
];

const SURAT_MARKETS = [
  {
    name: { en: 'Chowk Bazaar', gu: 'ચોક બજાર' },
    desc: { en: 'Historic old-city market area near Surat Fort.', gu: 'સુરત કિલ્લા નજીકનું ઐતિહાસિક જૂનું બજાર.' },
    query: 'Chowk Bazaar, Surat, Gujarat',
  },
  {
    name: { en: 'Ring Road Textile Market', gu: 'રિંગ રોડ ટેક્સટાઇલ માર્કેટ' },
    desc: { en: 'Major textile trading hub; confirm retail/wholesale hours before visiting.', gu: 'મુખ્ય કાપડ બજાર; મુલાકાત પહેલાં સમય ચકાસો.' },
    query: 'Ring Road Textile Market, Surat, Gujarat',
  },
  {
    name: { en: 'Saree Markets', gu: 'સાડી માર્કેટ' },
    desc: { en: 'Traditional and designer saree markets across Surat.', gu: 'સુરતના પરંપરાગત અને ડિઝાઇનર સાડી બજારો.' },
    query: 'Saree Market, Surat, Gujarat',
  },
  {
    name: { en: 'Diamond Market', gu: 'ડાયમંડ માર્કેટ' },
    desc: { en: 'Visitor access is restricted and must be verified with official authorities before visiting.', gu: 'મુલાકાતીઓના પ્રવેશની ચકાસણી અગાઉથી સત્તાવાર રીતે કરવી જરૂરી છે.' },
    query: 'Diamond Market, Surat, Gujarat',
    restricted: true,
  },
];

export function PlanPage({ slug }) {
  const { t, tx } = useLang();
  const { toggle, info, saveTrip } = useTrip();
  const [added, setAdded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [start, setStart] = useState('');
  const [date, setDate] = useState('');
  const [activeTab, setActiveTab] = useState('se-day-1');
  const [resetCounter, setResetCounter] = useState(0);
  const [latestBudget, setLatestBudget] = useState(() => suratBudget({ adults: 2, children: 0, days: 2, tickets: DEFAULT_BUDGET_TK }));

  const p = getTripPlan(slug);
  if (!p) return null;

  const enc = encodeURIComponent;
  const from = start.trim();
  const when = date || (info && info.date) || '';
  const isMonday = p.explorer && when ? new Date(when + 'T00:00:00').getDay() === 1 : false;

  const navUrl = (q) => 'https://www.google.com/maps/dir/?api=1&destination=' + enc(q) + (from ? '&origin=' + enc(from) : '') + '&travelmode=driving';

  const dayRoute = (day) => {
    if (!day.route) return day.mapsUrl || null;
    if (!from) return day.routeUrl;
    const dest = day.route[day.route.length - 1];
    const wps = day.route.slice(0, -1);
    return 'https://www.google.com/maps/dir/?api=1&origin=' + enc(from) + '&destination=' + enc(dest) + (wps.length ? '&waypoints=' + wps.map(enc).join('|') : '') + '&travelmode=driving';
  };

  const completeRouteUrl = () => {
    const combinedStops = [
      'Surat Fort, Surat, Gujarat',
      'Surat Clock Tower, Surat',
      'Mughal Sarai, Surat',
      'Gopi Talav, Surat',
      'Science Centre, City Light, Surat, Gujarat',
      'Ambika Niketan Temple, Surat',
      'VR Surat, Dumas Road, Surat',
      'Dumas Beach, Surat, Gujarat',
    ];
    const originParam = from ? enc(from) : enc(combinedStops[0]);
    const destParam = enc(combinedStops[combinedStops.length - 1]);
    const wps = (from ? combinedStops.slice(0, -1) : combinedStops.slice(1, -1)).map(enc).join('|');
    return `https://www.google.com/maps/dir/?api=1&origin=${originParam}&destination=${destParam}&waypoints=${wps}&travelmode=driving`;
  };

  const optionalWord = tx({ gu: 'વૈકલ્પિક', en: 'optional' });

  const planText = () => {
    const lines = [tp(tx(p.title)), tp(tx(p.summary)), ''];
    p.schedule.forEach((day) => {
      lines.push(tx(day.title) + (day.optional ? ` (${optionalWord})` : ''));
      const r = dayRoute(day);
      if (r) lines.push(r);
      day.stops.forEach((s, i) => {
        lines.push(`${i + 1}. ${tp(tx(s.text))}` + (s.minutes ? ` (${s.minutes} ${tx({ gu: 'મિનિટ', en: 'min' })})` : ''));
        (s.details || []).forEach((x) => lines.push('   ' + tx(x)));
      });
      lines.push('');
    });
    lines.push(typeof window !== 'undefined' ? window.location.href : '');
    return lines.join('\n');
  };

  const shareText = () => {
    if (!p.explorer) return planText();
    const lines = [tp(tx(p.title)), ''];
    p.schedule.forEach((day) => {
      lines.push(tx(day.title) + (day.optional ? ` (${optionalWord})` : ''));
      const r = dayRoute(day);
      if (r) lines.push(r);
    });
    lines.push('', typeof window !== 'undefined' ? window.location.href : '');
    return lines.join('\n');
  };

  const copyPlan = async () => {
    try {
      await navigator.clipboard.writeText(planText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const addAll = () => {
    p.destinations.forEach((s) => getDestination(s) && toggle(s, true));
    saveTrip();
    setAdded(true);
  };

  const resetExplorerPlan = () => {
    setStart('');
    setDate('');
    setResetCounter((c) => c + 1);
  };

  const downloadPdfItinerary = () => {
    const win = window.open('', '_blank', 'width=960,height=800');
    if (!win) {
      window.print();
      return;
    }
    const dayBlocks = p.schedule
      .map(
        (day) => `
      <div style="margin-top:18px;border:1px solid #d8d0c0;border-radius:8px;padding:14px;">
        <h2 style="margin:0 0 8px;color:#0b2350;font-size:17px;border-bottom:2px solid #f28c1b;padding-bottom:4px;">
          ${tx(day.title)} ${day.optional ? '(Optional)' : ''}
        </h2>
        ${dayRoute(day) ? `<p style="font-size:12px;margin:4px 0 8px;"><a href="${dayRoute(day)}" style="color:#1b3a7a;">Open Day Route on Google Maps</a></p>` : ''}
        <ol style="margin:0;padding-left:20px;font-size:13px;line-height:1.5;">
          ${day.stops
            .map(
              (s) => `
            <li style="margin-bottom:6px;">
              <strong>${tp(tx(s.text))}</strong>
              ${(s.details || []).map((d) => `<div style="color:#475569;font-size:12px;">${tx(d)}</div>`).join('')}
              ${s.query ? `<div><a href="${navUrl(s.query)}" style="font-size:11px;color:#d9730a;">Google Maps Directions</a></div>` : ''}
            </li>`
            )
            .join('')}
        </ol>
      </div>`
      )
      .join('');

    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <title>Surat Explorer – Gujarat Travel Assistant</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #0b2350; padding: 24px; max-width: 850px; margin: 0 auto; }
    .hdr { background: #0b2350; color: #fff; padding: 18px 20px; border-radius: 10px; border-bottom: 4px solid #f28c1b; }
    .warn { background: #fff4d6; border-left: 4px solid #f28c1b; padding: 10px 14px; margin-top: 14px; font-size: 12px; color: #6b4a00; }
    .bud { background: #fdf8f0; border: 1px solid #e8e2d6; padding: 14px; border-radius: 8px; margin-top: 18px; font-size: 13px; }
  </style>
</head>
<body>
  <div class="hdr">
    <div style="font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#ffd98a;">Gujarat Travel Assistant</div>
    <h1 style="margin:4px 0;font-size:24px;">Surat Explorer – Official Trip Itinerary</h1>
    <div style="font-size:13px;opacity:0.9;">Starting Point: ${from || 'Custom / Not Specified'} ${when ? '| Date: ' + when : ''}</div>
  </div>
  <div class="warn">
    <strong>Important Notices:</strong> Surat Fort (Sardar Vallabhbhai Patel Museum) and Science Centre (City Light) remain CLOSED on Mondays and designated holidays. Jagdishchandra Bose Aquarium is temporarily closed per SMC maintenance notice.
  </div>
  ${dayBlocks}
  <div class="bud">
    <strong>Estimated Trip Budget:</strong>
    Entry Tickets (Official SMC): ${inr(latestBudget.entry)} |
    User Estimates (Food, Transport, Shopping): ${inr(latestBudget.estimates)} |
    <strong>Grand Total: ${inr(latestBudget.total)}</strong> (${inr(latestBudget.per)} per person)
  </div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`);
    win.document.close();
  };

  if (p.explorer) {
    const day1 = p.schedule[0];
    const day2 = p.schedule[1];
    const day3 = p.schedule[2];

    const quickTabs = [
      { id: 'se-day-1', label: { en: '1. Day 1 – Heritage & History', gu: '1. દિવસ 1 – વારસો અને ઇતિહાસ' } },
      { id: 'se-day-2', label: { en: '2. Day 2 – Modern & Science', gu: '2. દિવસ 2 – આધુનિક અને સાયન્સ' } },
      { id: 'se-day-3', label: { en: '3. Day 3 – Nature & Riverfront', gu: '3. દિવસ 3 – પ્રકૃતિ અને રિવરફ્રન્ટ' } },
      { id: 'se-food-shop', label: { en: '4. Food & Textile Shopping', gu: '4. ભોજન અને ટેક્સટાઇલ' } },
      { id: 'se-budget', label: { en: '5. Budget Estimator & Maps', gu: '5. બજેટ અને મેપ્સ' } },
    ];

    const jumpTo = (id) => {
      setActiveTab(id);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const renderDaySection = (day, sectionId, badgeText) => {
      if (!day) return null;
      const route = dayRoute(day);
      return (
        <section id={sectionId} className="se-card">
          <div className="se-sec-banner">
            <div>
              <span className="se-pill-gold">{tx(badgeText)}</span>
              <h2>{tx(day.title)}</h2>
              {day.visitTime ? <p className="se-sec-sub">{tx(day.visitTime)}</p> : null}
            </div>
            {route ? (
              <a className="se-btn-amber" target="_blank" rel="noopener noreferrer" href={route}>
                {tx({ gu: 'આ દિવસનો રૂટ Google Maps માં ખોલો →', en: 'Open Day Route on Google Maps →' })}
              </a>
            ) : null}
          </div>

          <div className="se-stops-list">
            {day.stops.map((s, idx) => {
              const d = s.destination ? getDestination(s.destination) : null;
              return (
                <article key={idx} className="se-stop-item">
                  <div className="se-stop-num">{idx + 1}</div>
                  <div className="se-stop-body">
                    <div className="se-stop-top">
                      <h3>{tp(tx(s.text))}</h3>
                      {s.optionalStop ? <span className="se-tag-opt">{tx({ gu: 'વૈકલ્પિક', en: 'Optional' })}</span> : null}
                      {s.minutes ? (
                        <span className="se-tag-time">
                          {tx({ gu: `અંદાજિત મુલાકાત: ${s.minutes} મિનિટ`, en: `Approx. visit: ${s.minutes} min` })}
                        </span>
                      ) : null}
                    </div>

                    <div className="se-stop-meta">
                      <span>
                        <strong>{tx({ gu: 'અંતર / મુસાફરી સમય:', en: 'Distance & Travel Time:' })}</strong>{' '}
                        {tx({ gu: 'લાઇવ Google Maps દિશા જુઓ (અંદાજિત આંકડા લખ્યા નથી)', en: 'Check live Google Maps directions (not fabricated)' })}
                      </span>
                    </div>

                    {(s.details || []).length > 0 ? (
                      <ul className="se-stop-details">
                        {s.details.map((det, k) => (
                          <li key={k}>{tx(det)}</li>
                        ))}
                      </ul>
                    ) : null}

                    {s.confirm ? (
                      <p className="se-confirm-note">
                        {tx({ gu: 'ટિકિટ અને ખુલ્લા રહેવાનો સમય મુલાકાત પહેલાં સત્તાવાર રીતે ચકાસો.', en: 'Confirm ticket rates and opening hours officially before visiting.' })}
                      </p>
                    ) : null}

                    <div className="se-stop-actions">
                      {s.query ? (
                        <a className="se-link-map" target="_blank" rel="noopener noreferrer" href={navUrl(s.query)}>
                          📍 {tx({ gu: 'Google Maps દિશા', en: 'Google Maps Directions' })}
                        </a>
                      ) : null}
                      {s.search ? (
                        <a className="se-link-map" target="_blank" rel="noopener noreferrer" href={mapsSearch(s.search)}>
                          🔍 {tx({ gu: 'Google Maps પર શોધો', en: 'Search on Google Maps' })}
                        </a>
                      ) : null}
                      {s.foodStop ? (
                        <Link className="se-link-food" href={paths.food}>
                          🍽️ {t('toolFood')} →
                        </Link>
                      ) : null}
                      {d ? (
                        <Link className="se-link-dest" href={destPath(d.slug)}>
                          {tp(tx(d.name))} →
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {(day.notes || []).map((n, k) => (
            <p key={k} className="note" style={{ marginTop: 12 }}>{tx(n)}</p>
          ))}
        </section>
      );
    };

    return (
      <div className="se-page-wrap">
        {/* HERO BANNER */}
        <section className="se-hero">
          <div className="se-container se-hero-grid">
            <div className="se-hero-copy">
              <span className="se-hero-kicker">
                {tx({ gu: 'ગુજરાત ટુરિઝમ • સુરત શહેર માર્ગદર્શિકા', en: 'Gujarat Tourism • Surat City Guide' })}
              </span>
              <h1>{tp(tx(p.title))}</h1>
              <p>{tp(tx(p.summary))}</p>
              <div className="se-hero-badges">
                {(p.chips || []).map((c) => (
                  <span key={c.en} className="se-hero-chip">{tx(c)}</span>
                ))}
              </div>
            </div>
            <div className="se-hero-media">
              <img src="/images/surat-city.webp" alt="Surat Tapi Riverfront and Skyline" />
            </div>
          </div>
        </section>

        {/* QUICK NAVIGATION TABS */}
        <nav className="se-tabs-bar" aria-label="Surat Explorer Sections">
          <div className="se-container se-tabs-inner">
            {quickTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={'se-tab-btn' + (activeTab === tab.id ? ' active' : '')}
                onClick={() => jumpTo(tab.id)}
              >
                {tx(tab.label)}
              </button>
            ))}
          </div>
        </nav>

        {/* DESKTOP 70% MAIN / 30% SIDEBAR CONTAINER */}
        <div className="se-container se-main-layout">
          {/* LEFT 70% COLUMN */}
          <div className="se-col-main">
            <section className="se-card">
              <div className="form">
                <label>
                  {tx({ gu: 'તમારું શરૂઆતનું સ્થળ (Custom Starting Point)', en: 'Custom Starting Point for Google Maps' })}
                  <input
                    type="text"
                    value={start}
                    onChange={(e) => setStart(e.target.value)}
                    placeholder={tx({ gu: 'દા.ત. સુરત રેલવે સ્ટેશન, હોટેલ, એરપોર્ટ', en: 'e.g. Surat Railway Station, Hotel, Airport' })}
                  />
                </label>
                <label>
                  {tx({ gu: 'પ્રવાસની તારીખ (સોમવાર ચેક)', en: 'Travel Date (Monday Closure Check)' })}
                  <input type="date" value={when} onChange={(e) => setDate(e.target.value)} />
                </label>
              </div>
              {isMonday ? (
                <p className="note" role="alert" style={{ fontWeight: 700, marginTop: 10 }}>
                  {tx({
                    gu: 'ચેતવણી: તમે સોમવાર પસંદ કર્યો છે. સુરત કિલ્લો અને સાયન્સ સેન્ટર સોમવારે બંધ રહે છે.',
                    en: 'Notice: You selected a Monday. Surat Fort and Science Centre remain CLOSED on Mondays.',
                  })}
                </p>
              ) : null}
            </section>

            {renderDaySection(day1, 'se-day-1', { en: 'Day 1 • Old Surat Heritage', gu: 'દિવસ 1 • જૂનું સુરત વારસો' })}
            {renderDaySection(day2, 'se-day-2', { en: 'Day 2 • Modern Surat & Sea Face', gu: 'દિવસ 2 • આધુનિક સુરત' })}
            {renderDaySection(day3, 'se-day-3', { en: 'Optional Day • Nature, Parks & Riverfront', gu: 'વૈકલ્પિક દિવસ • પ્રકૃતિ અને રિવરફ્રન્ટ' })}

            {/* FOOD & TEXTILE SHOPPING */}
            <section id="se-food-shop" className="se-card">
              <div className="se-sec-banner">
                <div>
                  <span className="se-pill-gold">{tx({ en: 'Cuisine & Markets', gu: 'ભોજન અને બજારો' })}</span>
                  <h2>{tx({ en: 'Local Food & Textile Shopping', gu: 'સ્થાનિક સુરતી ભોજન અને ટેક્સટાઇલ શોપિંગ' })}</h2>
                </div>
                <Link className="se-btn-amber" href={paths.food}>
                  {t('toolFood')} →
                </Link>
              </div>

              <h3 className="se-subhead">{tx({ en: 'Iconic Surti Food Specialties', gu: 'પ્રખ્યાત સુરતી વાનગીઓ' })}</h3>
              <div className="se-food-grid">
                {SURTI_FOOD_SPECIALTIES.map((f) => (
                  <div key={f.name.en} className="se-mini-card">
                    <img src={f.img} alt={tx(f.name)} />
                    <div className="se-mini-body">
                      <span className="se-mini-tag">{tx(f.tag)}</span>
                      <h4>{tx(f.name)}</h4>
                      <Link href={paths.food}>{t('toolFood')} →</Link>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="se-subhead" style={{ marginTop: 20 }}>
                {tx({ en: 'Textile, Saree & Diamond Markets', gu: 'ટેક્સટાઇલ, સાડી અને ડાયમંડ માર્કેટ' })}
              </h3>
              <div className="se-market-grid">
                {SURAT_MARKETS.map((m) => (
                  <div key={m.name.en} className={'se-market-card' + (m.restricted ? ' restricted' : '')}>
                    <h4>{tx(m.name)}</h4>
                    <p>{tx(m.desc)}</p>
                    <a className="se-link-map" target="_blank" rel="noopener noreferrer" href={navUrl(m.query)}>
                      📍 {tx({ en: 'Directions on Google Maps', gu: 'Google Maps દિશા' })}
                    </a>
                  </div>
                ))}
              </div>
              <p className="note" style={{ marginTop: 12 }}>
                {tx({
                  en: 'We do not list unverified restaurant names, food prices, or private shop timings. Use the Food Finder to search verified categories nearby.',
                  gu: 'અમે બિનપ્રમાણિત રેસ્ટોરન્ટના નામ, ભાવ કે દુકાનોના સમય લખતા નથી. નજીકની જગ્યા શોધવા Food Finder વાપરો.',
                })}
              </p>
            </section>

            <SuratBudgetCard resetSignal={resetCounter} onBudgetChange={setLatestBudget} />
          </div>

          {/* RIGHT 30% SIDEBAR */}
          <aside className="se-col-side">
            <section className="se-side-card navy">
              <h3>{tx({ en: 'Trip Actions & Tools', gu: 'ટ્રિપ એક્શન અને ટૂલ્સ' })}</h3>
              <a className="se-btn-amber full" target="_blank" rel="noopener noreferrer" href={completeRouteUrl()}>
                🗺️ {tx({ en: 'Open Complete Route on Google Maps', gu: 'Google Maps પર સંપૂર્ણ રૂટ ખોલો' })}
              </a>
              <button type="button" className="se-btn-white full" onClick={downloadPdfItinerary}>
                📄 {tx({ en: 'Download PDF Itinerary', gu: 'PDF પ્રવાસ કાર્યક્રમ ડાઉનલોડ કરો' })}
              </button>
              <button type="button" className="se-btn-outline full" onClick={resetExplorerPlan}>
                ↺ {tx({ en: 'Reset / Customize Plan', gu: 'પ્લાન રીસેટ / કસ્ટમાઇઝ કરો' })}
              </button>
            </section>

            <section className="se-side-card">
              <h3>{tx({ en: 'Getting Around Surat', gu: 'સુરતમાં ફરવાના સાધનો' })}</h3>
              <ul className="se-side-list">
                <li>
                  <strong>{tx({ en: 'BRTS City Bus:', gu: 'BRTS સિટી બસ:' })}</strong>{' '}
                  {tx({ en: 'Dedicated Sitilink bus corridors connecting major city zones.', gu: 'શહેરના મુખ્ય વિસ્તારોને જોડતી સિટીલિંક બસ સેવા.' })}
                </li>
                <li>
                  <strong>{tx({ en: 'Auto-Rickshaws:', gu: 'ઑટો-રિક્ષા:' })}</strong>{' '}
                  {tx({ en: 'Readily available across old and new Surat; confirm fare before starting.', gu: 'જૂના અને નવા સુરતમાં સરળતાથી ઉપલબ્ધ; ભાડું પહેલેથી નક્કી કરો.' })}
                </li>
                <li>
                  <strong>{tx({ en: 'Metro Connectivity:', gu: 'મેટ્રો કનેક્ટિવિટી:' })}</strong>{' '}
                  {tx({ en: 'Surat Metro corridors are under development; verify official operational status before planning metro travel.', gu: 'સુરત મેટ્રો નિર્માણાધીન છે; મુસાફરી પહેલાં સત્તાવાર સ્થિતિ ચકાસો.' })}
                </li>
                <li>
                  <strong>{tx({ en: 'App-Based Cabs:', gu: 'ઍપ-આધારિત કૅબ:' })}</strong>{' '}
                  {tx({ en: 'Available for point-to-point trips including Dumas Road.', gu: 'ડુમસ રોડ સહિત શહેરભરમાં ઉપલબ્ધ.' })}
                </li>
                <li>
                  <strong>{tx({ en: 'Walking:', gu: 'ચાલવું (Walking):' })}</strong>{' '}
                  {tx({ en: 'Ideal for the compact Surat Fort – Clock Tower – Mughal Sarai heritage stretch.', gu: 'સુરત કિલ્લો – ક્લોક ટાવર – મુઘલ સરાઈ વિસ્તાર માટે ઉત્તમ.' })}
                </li>
              </ul>
            </section>

            <section className="se-side-card">
              <h3>{tx({ en: 'A-to-Z Travel Essentials', gu: 'A-to-Z પ્રવાસ માહિતી' })}</h3>
              <ul className="se-side-list">
                <li>
                  <strong>{tx({ en: 'Best Time to Visit:', gu: 'મુલાકાતનો શ્રેષ્ઠ સમય:' })}</strong>{' '}
                  {tx({ en: 'October to March for pleasant weather.', gu: 'ઑક્ટોબરથી માર્ચ દરમિયાન ખુશનુમા હવામાન.' })}
                </li>
                <li>
                  <strong>{tx({ en: 'How to Reach Surat:', gu: 'સુરત કેવી રીતે પહોંચવું:' })}</strong>{' '}
                  {tx({ en: 'Connected by Surat Railway Station (Western Railway), Surat Airport, and NH-48.', gu: 'સુરત રેલવે સ્ટેશન, સુરત એરપોર્ટ અને NH-48 દ્વારા જોડાયેલું.' })}
                </li>
                <li>
                  <strong>{tx({ en: 'Important Warnings:', gu: 'મહત્વની ચેતવણીઓ:' })}</strong>{' '}
                  {tx({ en: 'Science Centre ticket sales close at 3:00 PM. Jagdishchandra Bose Aquarium is temporarily closed.', gu: 'સાયન્સ સેન્ટર ટિકિટ બારી 3:00 વાગ્યે બંધ થાય છે. માછલીઘર હાલ બંધ છે.' })}
                </li>
                <li>
                  <strong>{tx({ en: 'Safety & Dress Code:', gu: 'સુરક્ષા અને પોશાક:' })}</strong>{' '}
                  {tx({ en: 'Modest dress required at temples. Follow coastal advisories at Dumas Beach.', gu: 'મંદિરોમાં મર્યાદિત પોશાક જરૂરી. ડુમસ બીચ પર દરિયાઈ સૂચનાઓનું પાલન કરો.' })}
                </li>
                <li className="se-monday-box">
                  <strong>{tx({ en: 'Monday Closure Notice:', gu: 'સોમવાર બંધ સૂચના:' })}</strong>{' '}
                  {tx({ en: 'Surat Fort and Science Centre remain closed on Mondays and designated holidays.', gu: 'સુરત કિલ્લો અને સાયન્સ સેન્ટર સોમવારે અને નિર્ધારિત રજાઓમાં બંધ રહે છે.' })}
                </li>
              </ul>
            </section>

            <section className="se-side-card">
              <h3>{tx({ en: 'Save, Share & Stay Options', gu: 'સેવ, શેર અને રોકાણ' })}</h3>
              <div className="stack" style={{ gap: 8 }}>
                <button type="button" className={'btn' + (added ? ' on' : '')} onClick={addAll}>
                  {added ? tx({ gu: '✓ બધાં સ્થળો My Trip માં ઉમેર્યાં', en: '✓ All Places Added to My Trip' }) : tx({ gu: '➕ બધાં સ્થળો My Trip માં ઉમેરો', en: '➕ Add All Places to My Trip' })}
                </button>
                {added ? (
                  <Link href={paths.trip}>
                    <b>{tx({ gu: 'My Trip ખોલો', en: 'Open My Trip' })} →</b>
                  </Link>
                ) : null}
                <button type="button" className="btn out" onClick={copyPlan}>
                  {copied ? tx({ gu: '✓ પ્લાન કૉપિ થયો', en: '✓ Copied' }) : tx({ gu: 'પ્લાન કૉપિ કરો', en: 'Copy This Plan' })}
                </button>
                <a className="btn out" target="_blank" rel="noopener noreferrer" href={'https://wa.me/?text=' + encodeURIComponent(shareText())}>
                  {tx({ gu: 'WhatsApp પર શેર કરો', en: 'Share on WhatsApp' })}
                </a>
              </div>
              <div style={{ marginTop: 12, fontSize: 13 }}>
                <p style={{ margin: '0 0 6px' }}><strong>{t('stayLbl')}:</strong></p>
                <ul className="chips">
                  {p.destinations.map((s) => {
                    const d = getDestination(s);
                    return d ? (
                      <li key={s}>
                        <a target="_blank" rel="noopener noreferrer" href={mapsSearch('hotels near ' + d.mapsQuery)}>
                          {tx({ gu: tp(tx(d.name)) + ' નજીક હોટેલ', en: 'Hotels near ' + tp(tx(d.name)) })}
                        </a>
                      </li>
                    ) : null;
                  })}
                </ul>
                <p style={{ marginTop: 10 }}>
                  <Link href={paths.food}><b>{t('toolFood')} →</b></Link> ·{' '}
                  <Link href={paths.budget}><b>{t('budgetLink')} →</b></Link> ·{' '}
                  <Link href={paths.safety}><b>{t('seeSafety')} →</b></Link>
                </p>
              </div>
            </section>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <>
      <Banner title={tx(p.title)} subtitle={tx(p.summary)} />
      <div className="wrap pg-plan" style={{ padding: '26px 16px' }}>
        <Link className="back" href={paths.plans}>
          ← {t('tpPageTitle')}
        </Link>
        <ul className="chips overview">
          {(p.chips || [
            { gu: `${p.days} દિવસ`, en: `${p.days} ${p.days === 1 ? 'day' : 'days'}` },
            { gu: `${p.destinations.length} સ્થળો`, en: `${p.destinations.length} places` },
            { gu: 'શરૂઆત: સુરત', en: 'Starts from Surat' },
          ]).map((c) => (
            <li key={c.en}><span>{tx(c)}</span></li>
          ))}
        </ul>
        <div className="two">
          <div className="stack">
            <section className="card fact">
              <h2>{t('scheduleLbl')}</h2>
              {p.schedule.map((day) => (
                <div key={day.title.en} style={{ marginTop: 10 }}>
                  <span className="day">{tx(day.title)}</span>
                  <ol className="steps">
                    {day.stops.map((s, i) => {
                      const d = s.destination ? getDestination(s.destination) : null;
                      return (
                        <li key={i}>
                          {tp(tx(s.text))}
                          {d ? (
                            <>
                              {' '}
                              <Link href={destPath(d.slug)}>
                                <b>→ {tp(tx(d.name))}</b>
                              </Link>
                            </>
                          ) : null}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
              <p className="note">{p.note ? tp(tx(p.note)) : t('planNote')}</p>
            </section>
          </div>
          <aside className="stack">
            <section className="card fact">
              <h2>{t('startingPoint')}</h2>
              <p>{t('surat')}</p>
              <a className="btn" target="_blank" rel="noopener noreferrer" href={planRoute(p)}>
                {t('routeBtn')}
              </a>
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
