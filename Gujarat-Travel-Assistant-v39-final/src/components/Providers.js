'use client';

import { LanguageProvider } from '../lib/i18n';
import { TripProvider } from '../lib/trip';

export default function Providers({ children }) {
  return (
    <LanguageProvider>
      <TripProvider>{children}</TripProvider>
    </LanguageProvider>
  );
}
