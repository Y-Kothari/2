'use client';

import { useEffect, useState } from 'react';

// Calendar icon that shows today's date on the visitor's device.
export function CalIcon() {
  const [now, setNow] = useState(null); // set after load, so the build date is never shown
  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="cal" aria-hidden="true">
      <i>{now ? now.toLocaleString('en-IN', { month: 'short' }) : ''}</i>
      <b>{now ? now.getDate() : ''}</b>
    </span>
  );
}
