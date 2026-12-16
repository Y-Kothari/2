'use client';

import NextLink from 'next/link';
import { useLang } from '../lib/i18n';

// next/link that keeps the visitor in the current language (adds /gu to internal paths when Gujarati).
export default function Link({ href, ...rest }) {
  const { lp } = useLang();
  return <NextLink href={typeof href === 'string' ? lp(href) : href} {...rest} />;
}
