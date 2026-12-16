'use client';

import Link from '../components/L';
import { useLang } from '../lib/i18n';
import { paths } from '../lib/paths';

// Shown when a page fails to render in the browser; the rest of the site keeps working.
export default function Error({ reset }) {
  const { t } = useLang();
  return (
    <div className="wrap stack" style={{ padding: '60px 16px', maxWidth: 640 }} role="alert">
      <h1>{t('errTitle')}</h1>
      <p>{t('errBody')}</p>
      <p>
        <button className="btn" type="button" onClick={() => reset()}>{t('errRetry')}</button>{' '}
        <Link className="btn out" href={paths.home}>{t('goHome')}</Link>
      </p>
    </div>
  );
}
