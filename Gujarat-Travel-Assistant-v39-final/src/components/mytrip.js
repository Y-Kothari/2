'use client';

// "My trip": choose destinations, set date and travellers, see the route.
import { useState } from 'react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { useTrip } from '../lib/trip';
import { tp, tripRouteUrl } from '../lib/format';
import { destPath, paths } from '../lib/paths';
import { destinations, getDestination } from '../data/destinations';
import { rich } from '../data/rich';
import { Badge, Banner, Section } from './ui';

export default function MyTripPage() {
  const { t, tx, date } = useLang();
  const { trip, info, origin, has, toggle, setInfo, setOrigin, saveTrip } = useTrip();
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const sel = trip.map(getDestination).filter(Boolean);
  const route = tripRouteUrl(sel.map((d) => d.mapsQuery), origin);

  const summary = () =>
    'Gujarat Travel Assistant – ' + t('myTrip') + '\n' +
    t('tDate') + ': ' + (info.date ? date(info.date) : '—') + '\n' +
    t('tTrav') + ': ' + (info.trav || '—') + '\n' +
    t('tDest') + ': ' + (sel.map((d) => tx(d.name)).join(' → ') || '—') +
    (route ? '\n' + route : '');

  const save = () => {
    const ok = saveTrip();
    setSaveStatus(ok ? 'saved' : 'failed');
  };

  const share = async () => {
    const text = summary();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: 'Gujarat Travel Assistant', text });
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') return;
      }
    }
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary());
      setCopied(true);
      setCopyFailed(false);
    } catch {
      setCopied(false);
      setCopyFailed(true);
    }
  };

  return (
    <>
      <Banner title={t('myTrip')} subtitle={t('myTripSub')} />
      <div className="wrap" style={{ padding: '26px 16px' }}>
        <div className="two">
          <div className="stack">
            <Section title={t('tripDetails')}>
              <div className="form">
                <label>
                  {t('tDate')}
                  <input type="date" min={today} value={info.date} onBlur={(e) => { if (e.target.value && e.target.value < today) setInfo({ ...info, date: '' }); }} onChange={(e) => setInfo({ ...info, date: e.target.value })} />
                </label>
                <label>
                  {t('tTrav')}
                  <select value={info.trav} onChange={(e) => setInfo({ ...info, trav: e.target.value })}>
                    <option value="">—</option>
                    {Array.from({ length: 15 }, (_, k) => k + 1).map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  {t('tOrigin')}
                  <input type="text" placeholder="Surat, Gujarat" value={origin} onChange={(e) => setOrigin(e.target.value)} />
                </label>
              </div>
            </Section>

            <Section title={t('tSelected') + ' (' + sel.length + ')'}>
              {sel.length ? (
                sel.map((d) => (
                  <div className="sel" key={d.slug}>
                    <Link href={destPath(d.slug)}>
                      <b>{tp(tx(d.name))}</b>
                    </Link>
                    <button type="button" className="btn sm ghost" onClick={() => toggle(d.slug, false)}>
                      ✕ {t('removeTrip')}
                    </button>
                  </div>
                ))
              ) : (
                <p className="muted">{t('tripEmpty')}</p>
              )}
            </Section>

            <Section title={t('tAdd')}>
              <ul className="pick">
                {destinations.map((d) => (
                  <li key={d.slug}>
                    <button type="button" className={'btn sm ' + (has(d.slug) ? 'on' : 'alt')} style={{ width: '100%', textAlign: 'left' }} onClick={() => toggle(d.slug)}>
                      {has(d.slug) ? '✓ ' : '➕ '}
                      {tp(tx(d.name))}
                    </button>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          <aside className="stack">
            <Section title={t('tSummary')}>
              {sel.some((d) => rich[d.slug]) ? (
                <>
                  <ul className="items">
                    {sel
                      .filter((d) => rich[d.slug])
                      .map((d) => (
                        <li key={d.slug}>
                          <div className="nbrow">
                            <span>
                              {tp(tx(d.name))}: {tp(tx(rich[d.slug].duration.text))}
                            </span>
                            <Badge status="estimate" />
                          </div>
                        </li>
                      ))}
                  </ul>
                  <p className="muted" style={{ marginTop: 8 }}>
                    {t('durNote')}
                  </p>
                </>
              ) : (
                <p className="muted">{t('tripEmpty')}</p>
              )}
              {sel.length > 10 ? (
                <p className="muted" style={{ marginTop: 8 }}>
                  {tx({ gu: 'Google Maps એક સાથે લગભગ 10 સ્થળો સુધી જ રૂટ બતાવી શકે છે. વધુ સ્થળો હોય તો ટ્રિપ બે ભાગમાં વહેંચો.', en: 'Google Maps can show a route for about 10 places at a time. If you have more, split the trip into two parts.' })}
                </p>
              ) : null}
              <div className="actions" style={{ marginTop: 12 }}>
                {sel.length ? (
                  <>
                    <button type="button" className="btn alt" onClick={save}>
                      {t('saveTrip')}
                    </button>
                    <a className="btn" target="_blank" rel="noopener noreferrer" href={route}>
                      {t('openRoute')}
                    </a>
                    <button type="button" className="btn alt" onClick={copy}>
                      {copied ? '✓ ' + t('copied') : t('copySummary')}
                    </button>
                    <button type="button" className="btn alt" onClick={share}>
                      {t('shareTrip')}
                    </button>
                    <a className="btn alt" target="_blank" rel="noopener noreferrer" href={'https://wa.me/?text=' + encodeURIComponent(summary())}>
                      {t('shareWA')}
                    </a>
                  </>
                ) : null}
              </div>
              <p style={{ margin: '10px 0 0' }}>
                <Link href={paths.budget}>
                  <b>{t('budgetLink')} →</b>
                </Link>
              </p>
              {saveStatus === 'saved' ? <p className="note" role="status">{t('tripSaved')}</p> : null}
              {saveStatus === 'failed' ? <p className="note" role="alert">{t('tripSaveFailed')}</p> : null}
              {copyFailed ? <p className="note" role="status">{t('copyFailed')}</p> : null}
              {sel.length > 4 ? <p className="note">{tx({ en: 'Google Maps may not show every stop, especially in a mobile browser. Please check the route.', gu: 'Google Maps બધા સ્ટોપ ન પણ બતાવે, ખાસ કરીને મોબાઇલ બ્રાઉઝરમાં. રૂટ તપાસી લો.' })}</p> : null}
              <p className="note">{t('tripNote2')}</p>
            </Section>
          </aside>
        </div>
      </div>
    </>
  );
}
