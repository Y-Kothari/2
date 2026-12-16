'use client';

import { useState } from 'react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { districts, regions } from '../data/districts';
import { destinations } from '../data/destinations';
import { IMG, thumb } from '../lib/images';
import { Banner, DestCard } from './ui';

export const placesIn = (name) => destinations.filter((d) => d.district.en.split(' / ').includes(name));

// District photos: deliberately different from the Popular destinations cards.
const PHOTO = {
  surat: 'surat-city', dang: 'dang-region', valsad: 'tithal-beach', narmada: 'statue-of-unity',
  kutch: 'rann-moonlit-cultural-camp', 'devbhumi-dwarka': 'dwarka-temple-sunset', 'gir-somnath': 'somnath-sunset',
  junagadh: 'cat-wildlife', tapi: 'ukai-dam', bharuch: 'kabirvad',
};
const FILE = { narmada: '/images/statue-of-unity.webp' };

export function DistrictCard({ d }) {
  const { t, tx } = useLang();
  const count = placesIn(d.name.en).length;
  const places = tx({ en: count + (count > 1 ? ' places' : ' place'), gu: count + ' સ્થળ' });
  return (
    <li className={'card' + (count ? ' go' : '')}>
      {PHOTO[d.id] ? <div className="ph dist-ph" style={{ backgroundImage: `url(${thumb(FILE[d.id] || IMG[PHOTO[d.id]])})`, backgroundPosition: { narmada: 'left top', kutch: 'right center' }[d.id], backgroundSize: d.id === 'narmada' ? 'auto 122%' : undefined }} /> : null}
      <h3>📍 {tx(d.name)}</h3>
      {count ? (
        <Link href={'/districts/' + d.id}>
          <b>{places} →</b>
        </Link>
      ) : (
        <>
          <p className="muted">{tx({ en: 'No destination page on this site yet', gu: 'આ સાઇટ પર હજી સ્થળ પેજ નથી' })}</p>
          <a className="btn out" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('places to visit in ' + d.name.en + ' district, Gujarat')}`}>
            {t('mapsDistrict')}
          </a>
        </>
      )}
    </li>
  );
}

export function DistrictsPage() {
  const { tx } = useLang();
  const [q, setQ] = useState('');
  const [region, setRegion] = useState('');
  const term = q.trim().toLowerCase();
  const withPages = districts.filter((d) => placesIn(d.name.en).length).length;
  const shown = districts.filter((d) => (!region || d.region === region) && (d.name.en.toLowerCase().includes(term) || d.name.gu.includes(term)));
  return (
    <>
      <Banner title={tx({ en: 'Explore by district', gu: 'જિલ્લા પ્રમાણે ફરો' })} />
      <div className="wrap stack" style={{ padding: '26px 16px' }}>
        <div className="form">
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx({ en: 'Search district', gu: 'જિલ્લો શોધો' })} aria-label={tx({ en: 'Search district', gu: 'જિલ્લો શોધો' })} />
          <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label={tx({ en: 'Region', gu: 'વિસ્તાર' })}>
            <option value="">{tx({ en: 'All regions', gu: 'બધા વિસ્તાર' })}</option>
            {regions.map((r) => (
              <option key={r.id} value={r.id}>{tx(r.name)}</option>
            ))}
          </select>
        </div>
        <p className="note">
          {tx({
            en: `${withPages} of ${districts.length} districts have destination pages here. For the others, the button opens a Google Maps search; we have not added verified details for them yet.`,
            gu: `${districts.length} માંથી ${withPages} જિલ્લામાં અહીં સ્થળ પેજ છે. બાકીના માટે બટન Google Maps શોધ ખોલે છે; તેમની ચકાસાયેલી વિગતો અમે હજી ઉમેરી નથી.`,
          })}
        </p>
        <ul className="grid">
          {shown.map((d) => (
            <DistrictCard key={d.id} d={d} />
          ))}
        </ul>
        {shown.length ? null : <p className="muted">{tx({ en: 'No district found.', gu: 'કોઈ જિલ્લો મળ્યો નથી.' })}</p>}
      </div>
    </>
  );
}

export function DistrictPage({ id }) {
  const { tx } = useLang();
  const d = districts.find((x) => x.id === id);
  if (!d) return null;
  const region = regions.find((r) => r.id === d.region);
  const count = placesIn(d.name.en).length;
  return (
    <>
      <Banner title={tx(d.name)} subtitle={region ? tx(region.name) : undefined} />
      <div className="wrap stack" style={{ padding: '26px 16px' }}>
        <Link className="back" href="/districts">← {tx({ en: 'All districts', gu: 'બધા જિલ્લા' })}</Link>
        <ul className="grid">
          {placesIn(d.name.en).map((p) => (
            <DestCard key={p.slug} d={p} />
          ))}
        </ul>
        <p className="note">
          {tx({
            en: `${count} ${count > 1 ? 'destinations' : 'destination'} listed for this district. Each page shows its sources and the date it was last checked.`,
            gu: `આ જિલ્લાના ${count} સ્થળ અહીં છે. દરેક પેજ પર સ્ત્રોત અને છેલ્લી તપાસની તારીખ છે.`,
          })}
        </p>
        <p>
          <a className="btn out" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('places to visit in ' + d.name.en + ' district, Gujarat')}`}>
            {tx({ en: 'More places on Google Maps', gu: 'Google Maps પર વધુ સ્થળો' })}
          </a>
        </p>
      </div>
    </>
  );
}
