// Budget Calculator maths (formulas from the business report, chapter 16.2).
// Blank, negative or non-numeric input counts as 0, so the result is never NaN/Infinity.
const n = (x) => {
  const value = typeof x === 'number' ? x : Number(x);
  return Number.isFinite(value) && value > 0 ? value : 0;
};

export function calcBudget(i = {}) {
  const fuel = n(i.mileage) > 0 ? (n(i.km) / n(i.mileage)) * n(i.fuelPrice) : 0;
  const hotel = n(i.nights) * n(i.rooms) * n(i.hotel);
  const food = n(i.travellers) * n(i.days) * n(i.food);
  const tickets = n(i.tickets);
  const transport = n(i.transport); // other transport: toll, parking, taxi / bus
  const total = fuel + transport + hotel + food + tickets;
  return { fuel, transport, hotel, food, tickets, total, per: n(i.travellers) > 0 ? total / n(i.travellers) : 0 };
}

// Destination page estimator: uses ONLY numbers the visitor types in.
export function estimate(v = {}) {
  const total = n(v.transport) + n(v.nights) * n(v.rooms) * n(v.hotel) + n(v.travellers) * n(v.days) * n(v.food) + n(v.entry);
  return { total, per: n(v.travellers) > 0 ? total / n(v.travellers) : 0 };
}

// Surat Explorer budget. TICKETS use the Surat Municipal Corporation (SMC) rates below.
// Everything else (food, local transport, parking, shopping) is ONLY what the visitor types in.
// Seniors (above 60) pay Rs 50 at Surat Fort; this calculator counts adults and children only.
export const SURAT_RATES = {
  fort: { adult: 100, child: 50 }, // adults 17-60, children 3-16
  sci: { adult: 60, child: 40 }, // Science Centre + Diamond Gallery: above 18 / ages 5-18
  khoj: { adult: 60, child: 40 }, // Khoj Museum: above 18 / ages 5-18
  pop: { child: 40 }, // Power of Play: ages 3-12 (children only)
};

export function suratBudget(i = {}) {
  const adults = Math.floor(n(i.adults));
  const children = Math.floor(n(i.children));
  const days = Math.max(1, Math.floor(n(i.days)));
  const sel = i.tickets || {};
  const R = SURAT_RATES;
  const fort = sel.fort ? adults * R.fort.adult + children * R.fort.child : 0;
  const sci = sel.sci ? adults * R.sci.adult + children * R.sci.child : 0;
  const khoj = sel.khoj ? adults * R.khoj.adult + children * R.khoj.child : 0;
  const pop = sel.pop ? children * R.pop.child : 0;
  const entry = fort + sci + khoj + pop;
  const people = adults + children;
  const food = n(i.food) * people * days;
  const local = n(i.local) * days;
  const parking = i.transport === 'own' ? n(i.parking) * days : 0;
  const shopping = n(i.shopping);
  const estimates = food + local + parking + shopping;
  const total = entry + estimates;
  return { people, days, fort, sci, khoj, pop, entry, food, local, parking, shopping, estimates, total, per: people > 0 ? total / people : 0 };
}
