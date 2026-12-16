// Gujarat districts by region. A district page opens only when it has a destination in destinations.js.
export const regions = [
  { id: 'south', name: { en: 'South Gujarat', gu: 'દક્ષિણ ગુજરાત' }, list: 'Surat:સુરત,Dang:ડાંગ,Valsad:વલસાડ,Narmada:નર્મદા,Tapi:તાપી,Bharuch:ભરૂચ,Navsari:નવસારી' },
  { id: 'saurashtra', name: { en: 'Saurashtra', gu: 'સૌરાષ્ટ્ર' }, list: 'Devbhumi Dwarka:દેવભૂમિ દ્વારકા,Gir Somnath:ગીર સોમનાથ,Junagadh:જૂનાગઢ,Rajkot:રાજકોટ,Jamnagar:જામનગર,Bhavnagar:ભાવનગર,Amreli:અમરેલી,Porbandar:પોરબંદર,Morbi:મોરબી,Botad:બોટાદ,Surendranagar:સુરેન્દ્રનગર' },
  { id: 'kutch', name: { en: 'Kutch', gu: 'કચ્છ' }, list: 'Kutch:કચ્છ' },
  { id: 'central', name: { en: 'Central Gujarat', gu: 'મધ્ય ગુજરાત' }, list: 'Ahmedabad:અમદાવાદ,Vadodara:વડોદરા,Anand:આણંદ,Kheda:ખેડા,Panchmahal:પંચમહાલ,Dahod:દાહોદ,Mahisagar:મહીસાગર,Chhota Udaipur:છોટા ઉદેપુર' },
  { id: 'north', name: { en: 'North Gujarat', gu: 'ઉત્તર ગુજરાત' }, list: 'Gandhinagar:ગાંધીનગર,Mehsana:મહેસાણા,Patan:પાટણ,Banaskantha:બનાસકાંઠા,Sabarkantha:સાબરકાંઠા,Aravalli:અરવલ્લી,Vav-Tharad:વાવ-થરાદ' },
];

export const districts = regions.flatMap((r) =>
  r.list.split(',').map((item) => {
    const [en, gu] = item.split(':');
    return { id: en.toLowerCase().replace(/ /g, '-'), name: { en, gu }, region: r.id };
  }),
);
