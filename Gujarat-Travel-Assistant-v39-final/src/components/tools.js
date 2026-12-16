'use client';

// Budget calculator, Food finder, Travel facilities, Travel safety.
import { useState } from 'react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { useTrip } from '../lib/trip';
import { calcBudget } from '../lib/budget';
import { inr, mapsSearch, tp } from '../lib/format';
import { destinations } from '../data/destinations';
import { foodCategories, facilityTypes, emergencyNumbers, restaurants } from '../data/food-facilities';
import { safety } from '../data/safety';
import { Banner, FacilityChips, Section } from './ui';

const EMPTY = { travellers: '', days: '', km: '', mileage: '', fuelPrice: '', transport: '', nights: '', rooms: '', hotel: '', food: '', tickets: '' };
// Illustrative numbers only (from the business report's calculator example) – not real prices.
const EXAMPLE = { travellers: '4', days: '2', km: '300', mileage: '15', fuelPrice: '100', transport: '', nights: '1', rooms: '1', hotel: '3000', food: '250', tickets: '1000' };
const FIELDS = [
  ['travellers', 'travellers'],
  ['days', 'daysLbl'],
  ['km', 'kmLbl'],
  ['mileage', 'mileageLbl'],
  ['fuelPrice', 'fuelPriceLbl'],
  ['transport', { gu: 'અન્ય મુસાફરી ખર્ચ: ટોલ, પાર્કિંગ, ટેક્સી/બસ (₹)', en: 'Other transport: toll, parking, taxi / bus (₹)' }],
  ['nights', 'nightsLbl'],
  ['rooms', 'roomsLbl'],
  ['hotel', 'hotelLbl'],
  ['food', 'foodLbl'],
  ['tickets', 'ticketsLbl'],
];

export function BudgetPage() {
  const { t, tx } = useLang();
  const L = (x) => (typeof x === 'string' ? t(x) : tx(x));
  const { info } = useTrip();
  const [v, setV] = useState(EMPTY);
  const [travellerPrefillDismissed, setTravellerPrefillDismissed] = useState(false);
  // Travellers chosen in the home search box are used as a starting value until the visitor edits/resets the form.
  const shown = !travellerPrefillDismissed && v.travellers === '' && info.trav ? { ...v, travellers: String(info.trav) } : v;
  const r = calcBudget(Object.fromEntries(Object.entries(shown).map(([k, x]) => [k, Number(x) || 0])));
  const rows = [
    ['fuelCost', r.fuel],
    [{ gu: 'અન્ય મુસાફરી ખર્ચ', en: 'Other transport' }, r.transport],
    ['hotelCost', r.hotel],
    ['foodCost', r.food],
    ['ticketCost', r.tickets],
  ];
  return (
    <>
      <Banner title={t('calcTitle')} subtitle={t('calcSub')} />
      <div className="wrap pg-budget" style={{ padding: '30px 16px' }}>
        <div className="two">
          <form className="card" onSubmit={(e) => e.preventDefault()}>
            <div className="form">
              {FIELDS.map(([key, label]) => (
                <label key={key}>
                  {L(label)}
                  <input type="number" min="0" step="any" inputMode="decimal" value={shown[key]} onChange={(e) => { setTravellerPrefillDismissed(true); setV({ ...shown, [key]: e.target.value }); }} />
                </label>
              ))}
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn alt" onClick={() => { setTravellerPrefillDismissed(true); setV(EXAMPLE); }}>
                {t('fillExample')}
              </button>
              <button type="button" className="btn alt" onClick={() => { setTravellerPrefillDismissed(true); setV(EMPTY); }}>
                {t('resetBtn')}
              </button>
            </div>
          </form>
          <section className="res" aria-live="polite">
            <h2>{t('resultsHeading')}</h2>
            <dl>
              {rows.map(([label, value]) => (
                <div className="r" key={typeof label === 'string' ? label : label.en}>
                  <dt>{L(label)}</dt>
                  <dd>{inr(value)}</dd>
                </div>
              ))}
            </dl>
            <div className="r">
              <b>{t('totalCost')}</b>
              <span className="tot">{inr(r.total)}</span>
            </div>
            <div className="r" style={{ marginTop: 4 }}>
              <span>{t('perPerson')}</span>
              <b>{inr(r.per)}</b>
            </div>
            <p style={{ fontSize: 12, opacity: 0.75 }}>{t('calcDisclaimer')}</p>
          </section>
        </div>
      </div>
    </>
  );
}

export function FoodPage() {
  const { t, tx, date } = useLang();
  const [place, setPlace] = useState('Surat');
  return (
    <>
      <Banner title={t('foodTitle')} subtitle={t('foodSub')} />
      <div className="wrap pg-food" style={{ padding: '30px 16px' }}>
        <div className="card stack" style={{ marginBottom: 18 }}>
          <h2 style={{ margin: 0 }}>{tx({ gu: 'આ પેજ કેવી રીતે કામ કરે છે', en: 'How this page works' })}</h2>
          <ol style={{ margin: 0, paddingLeft: 20 }}>
            <li>{tx({ gu: 'નીચે સ્થળ પસંદ કરો.', en: 'Choose a place below.' })}</li>
            <li>{tx({ gu: 'ભોજનનો પ્રકાર પસંદ કરી “Google Mapsમાં શોધો” દબાવો.', en: 'Pick a type of food and press “Search on Google Maps”.' })}</li>
            <li>{tx({ gu: 'રેસ્ટોરન્ટ, રેટિંગ, સરનામાં અને સમય Google Maps બતાવે છે. તે અમારી ચકાસેલી યાદી નથી, તેથી જતાં પહેલાં ત્યાં જ ખાતરી કરો.', en: 'Google Maps shows the restaurants, ratings, addresses and opening hours. These are not our own verified listings, so confirm details there before you go.' })}</li>
          </ol>
        </div>
        <label style={{ maxWidth: 340 }}>
          {t('foodNearLbl')}
          <select value={place} onChange={(e) => setPlace(e.target.value)}>
            <option value="Surat">{t('surat')}</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.mapsQuery}>
                {tp(tx(d.name))}
              </option>
            ))}
          </select>
        </label>
        <ul className="grid" style={{ marginTop: 18 }}>
          {foodCategories.map((c) => (
            <li className="card" key={c.id}>
              <h3>{tp(tx(c.title))}</h3>
              <a className="btn" target="_blank" rel="noopener noreferrer" href={mapsSearch(c.query + ' near ' + place)}>
                {t('searchOnMaps')}
              </a>{' '}
              <a className="btn out" target="_blank" rel="noopener noreferrer" href={mapsSearch(c.query)}>
                {tx({ gu: 'મારા લોકેશન નજીક', en: 'Near my location' })}
              </a>
            </li>
          ))}
        </ul>
        {restaurants.length ? (
          <ul className="grid" style={{ marginTop: 18 }}>
            {restaurants.map((r) => (
              <li className="card" key={r.name + r.area}>
                <h3>{r.name}</h3>
                <p>{r.area}</p>
                <p>
                  {t('lastVerified')}: {date(r.lastVerified)}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="note">{tx({ gu: 'અમારી પોતાની ચકાસેલી રેસ્ટોરન્ટ યાદી હજી ઉમેરાઈ નથી. ત્યાં સુધી બધા પરિણામો Google Maps ના છે.', en: 'We have not added our own verified restaurant list yet. Until then, all results come from Google Maps.' })}</p>
        <p className="note">{t('foodNote')}</p>
      </div>
    </>
  );
}

export function FacilitiesPage() {
  const { t, tx } = useLang();
  return (
    <>
      <Banner title={t('facTitle')} subtitle={t('facSub')} />
      <div className="wrap pg-fac" style={{ padding: '30px 16px' }}>
        <h2>{t('emergencyTitle')}</h2>
        <ul className="em">
          {emergencyNumbers.map((e) => (
            <li key={e.number}>
              <a href={'tel:' + e.number}>
                {e.number}
                <small>{tx(e.label)}</small>
              </a>
            </li>
          ))}
        </ul>
        <ul className="grid" style={{ marginBottom: 18 }}>
          <li className="card">
            <h3>{t('surat')}</h3>
            <FacilityChips query="Surat, Gujarat" />
          </li>
          <li className="card">
            <h3>{tx({ gu: 'મારા લોકેશન નજીક', en: 'Near my location' })}</h3>
            <ul className="chips">
              {facilityTypes.map((f) => (
                <li key={f.id}>
                  <a target="_blank" rel="noopener noreferrer" href={mapsSearch(f.query)}>
                    {tp(tx(f.title))}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        </ul>
        <ul className="grid">
          {destinations.map((d) => (
            <li className="card" key={d.slug}>
              <h3>{tp(tx(d.name))}</h3>
              <FacilityChips query={d.mapsQuery} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function SafetyPage() {
  const { t, tx, txs } = useLang();
  const list = (key) => (
    <ul style={{ paddingLeft: 18, margin: 0 }}>
      {txs(safety[key]).map((i) => (
        <li key={i}>{tp(i)}</li>
      ))}
    </ul>
  );
  return (
    <>
      <Banner title={t('safetyTitle')} subtitle={t('safetySub')} />
      <div className="wrap stack pg-safety" style={{ padding: '30px 16px', maxWidth: 760 }}>
        <Section title={t('generalSafety')}>{list('general')}</Section>
        <Section title={t('monsoonSafety')}>{list('monsoon')}</Section>
        <Section title={tx({ gu: 'દરિયાકિનારે', en: 'At the beach' })}>{list('beach')}</Section>
        <Section title={tx({ gu: 'જંગલ અને અભયારણ્ય', en: 'Forests and sanctuaries' })}>{list('forest')}</Section>
        <Section title={tx({ gu: 'ગરમીમાં', en: 'In the heat' })}>{list('heat')}</Section>
        <Section title={tx({ gu: 'મંદિર અને ધાર્મિક સ્થળો', en: 'Temples and religious places' })}>{list('temples')}</Section>
        <p className="note">{t('safetyNote')}</p>
      </div>
    </>
  );
}
