'use client';

import Link from './L';
import { useLang } from '../lib/i18n';
import { paths } from '../lib/paths';
import { routes, festivals } from '../data/extra';
import { Banner } from './ui';

export function SoonCard({ name, map }) {
  const { t, tx } = useLang();
  return (
    <li className="card">
      <h3>📍 {tx(name)}</h3>
      <p className="muted">{tx({ en: 'Coming soon', gu: 'ટૂંક સમયમાં' })}</p>
      {name.link ? (
        <p>
          <a target="_blank" rel="noopener noreferrer" href={name.link}>{t('officialLbl')} ↗</a>
        </p>
      ) : null}
      {map ? (
        <a className="btn out" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name.en + ', Gujarat')}`}>
          {tx({ en: 'View on Google Maps', gu: 'Google Maps માં જુઓ' })}
        </a>
      ) : null}
    </li>
  );
}

export function RoadTripsPage() {
  const { t, tx } = useLang();
  return (
    <>
      <Banner title={tx({ en: 'Road Trips', gu: 'રોડ ટ્રિપ' })} />
      <div className="wrap stack" style={{ padding: '30px 16px' }}>
        <ul className="grid">
          {routes.map((r) => (
            <li className="card" key={r.from}>
              <h3>🚗 {tx(r.name)}</h3>
              <p>{tx(r.text)}</p>
              <a className="btn out" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(r.from)}&destination=${encodeURIComponent(r.to)}`}>
                {tx({ en: 'Open route in Google Maps', gu: 'Google Maps માં રૂટ જુઓ' })}
              </a>
            </li>
          ))}
        </ul>
        <p className="note">{t('suggestNote')}</p>
        <Link className="btn out" href={paths.plans || '/trip-plans'}>{tx({ en: 'Ready trip plans from Surat', gu: 'સુરતથી તૈયાર ટ્રિપ પ્લાન' })} →</Link>
      </div>
    </>
  );
}

export function FestivalsPage() {
  const { t, tx } = useLang();
  return (
    <>
      <Banner title={tx({ en: 'Festivals & Fairs', gu: 'તહેવારો અને મેળા' })} />
      <div className="wrap stack" style={{ padding: '30px 16px' }}>
        <ul className="grid">
          {festivals.map((f) => (
            <li className="card" key={f.name.en}>
              <h3>🎉 {tx(f.name)}</h3>
              <p><b>{tx(f.when)}</b></p>
              <p className="muted">{tx(f.place)}</p>
              {f.source ? <p><a target="_blank" rel="noopener noreferrer" href={f.source}>{t('srcGT')} ↗</a></p> : null}
            </li>
          ))}
        </ul>
        <p className="note">{tx({ en: 'Please confirm dates with Gujarat Tourism before you travel.', gu: 'જતા પહેલાં ગુજરાત ટૂરિઝમ પાસેથી તારીખ તપાસો.' })}</p>
      </div>
    </>
  );
}
