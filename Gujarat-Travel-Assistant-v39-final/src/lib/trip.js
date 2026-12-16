'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getDestination } from '../data/destinations';

const K_TRIP = 'gta-trip';
const K_INFO = 'gta-tripinfo';
const K_ORIGIN = 'gta-origin';

export const TripContext = createContext({
  trip: [],
  info: { date: '', trav: '' },
  origin: 'Surat, Gujarat',
  has: () => false,
  toggle: () => {},
  setInfo: () => {},
  setOrigin: () => {},
  saveTrip: () => false,
});

// "My trip": the destinations the visitor picked, the travel date and number of travellers.
// Saved only in this browser (localStorage). There is no server or account.
export function TripProvider({ children }) {
  const [trip, setTrip] = useState([]);
  const [info, setInfoState] = useState({ date: '', trav: '' });
  const [origin, setOriginState] = useState('Surat, Gujarat');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(K_TRIP) || '[]');
      if (Array.isArray(saved)) setTrip(saved.filter((s) => getDestination(s)));
      const ti = JSON.parse(localStorage.getItem(K_INFO) || 'null');
      if (ti) setInfoState({ date: ti.date || '', trav: ti.trav || '' });
      const o = localStorage.getItem(K_ORIGIN);
      if (o) setOriginState(o);
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(K_TRIP, JSON.stringify(trip));
      localStorage.setItem(K_INFO, JSON.stringify(info));
      localStorage.setItem(K_ORIGIN, origin);
    } catch {}
  }, [loaded, trip, info, origin]);

  const has = useCallback((slug) => trip.includes(slug), [trip]);
  const toggle = useCallback((slug, force) => {
    setTrip((cur) => {
      const on = force === undefined ? !cur.includes(slug) : force;
      const rest = cur.filter((s) => s !== slug);
      return on ? [...rest, slug] : rest;
    });
  }, []);
  const setInfo = useCallback((next) => setInfoState({ date: next.date || '', trav: next.trav || '' }), []);
  const setOrigin = useCallback((o) => setOriginState(o), []);
  // Persist the current itinerary immediately when the visitor presses Save.
  const saveTrip = useCallback(() => {
    try {
      localStorage.setItem(K_TRIP, JSON.stringify(trip));
      localStorage.setItem(K_INFO, JSON.stringify(info));
      localStorage.setItem(K_ORIGIN, origin);
      return true;
    } catch {
      return false;
    }
  }, [trip, info, origin]);

  return <TripContext.Provider value={{ trip, info, origin, has, toggle, setInfo, setOrigin, saveTrip }}>{children}</TripContext.Provider>;
}

export const useTrip = () => useContext(TripContext);
