// Names listed as "Coming soon" have no destination page yet.
// Optional third argument: an official Gujarat Tourism page for the place.
const n = (en, gu, link) => ({ en, gu, ...(link ? { link } : {}) });
const shivrajpur = n('Shivrajpur Beach', 'શિવરાજપુર બીચ'), mandvi = n('Mandvi Beach', 'માંડવી બીચ');
const champaner = n('Champaner-Pavagadh', 'ચાંપાનેર-પાવાગઢ'), girnar = n('Girnar', 'ગિરનાર'), polo = n('Polo Forest', 'પોળો ફોરેસ્ટ', 'https://gujarattourism.com/north-zone/sabarkantha/polo-forest.html'), nal = n('Nal Sarovar', 'નળ સરોવર', 'https://gujarattourism.com/central-zone/ahmedabad/nalsarovar-bird-sanctuary.html');

export const soon = {
  beaches: [shivrajpur, mandvi],
  heritage: [n('Rani ki Vav', 'રાણીની વાવ', 'https://gujarattourism.com/north-zone/patan/rani-ki-vav.html'), n('Dholavira', 'ધોળાવીરા'), champaner],
  wildlife: [n('Velavadar Blackbuck National Park', 'વેળાવદર કાળિયાર નેશનલ પાર્ક'), nal, polo],
  spiritual: [n('Ambaji', 'અંબાજી'), girnar],
};

// Weekend ideas by starting city: a string is an existing destination slug.
export const weekendFrom = [
  { id: 'surat', name: n('Surat', 'સુરત'), places: ['saputara', 'statue-of-unity', 'tithal-beach', 'gira-waterfall', 'wilson-hills', 'ukai-dam', 'dumas-beach'] },
  { id: 'ahmedabad', name: n('Ahmedabad', 'અમદાવાદ'), places: [polo, nal, n('Modhera and Patan', 'મોઢેરા અને પાટણ', 'https://gujarattourism.com/tours/suggested-tours/ahmedabad-one-day-tours---3.html')] },
  { id: 'vadodara', name: n('Vadodara', 'વડોદરા'), places: ['statue-of-unity', champaner, n('Jambughoda', 'જાંબુઘોડા')] },
  { id: 'rajkot', name: n('Rajkot', 'રાજકોટ'), places: [girnar, 'somnath', 'dwarka'] },
];

export const routes = [
  { name: n('Surat to Saputara', 'સુરતથી સાપુતારા'), from: 'Surat, Gujarat', to: 'Saputara, Gujarat', text: n('A drive into the hills and forests of Dang.', 'ડાંગના પહાડો અને જંગલોમાં ડ્રાઇવ.') },
  { name: n('Somnath to Dwarka', 'સોમનાથથી દ્વારકા'), from: 'Somnath, Gujarat', to: 'Dwarka, Gujarat', text: n('A coastal route linking two famous temples.', 'બે પ્રખ્યાત મંદિરોને જોડતો દરિયાકિનારાનો રૂટ.') },
  { name: n('Khavda to Dholavira', 'ખાવડાથી ધોળાવીરા'), from: 'Khavda, Kutch', to: 'Dholavira, Kutch', text: n('Known as the Road to Heaven, across the Rann.', 'રણ વચ્ચેથી પસાર થતો ‘રોડ ટુ હેવન’.') },
];

export const festivals = [
  { name: n('Rann Utsav', 'રણોત્સવ'), when: n('1 November 2026 to 7 March 2027', '1 નવેમ્બર 2026 થી 7 માર્ચ 2027'), place: n('Dhordo, Kutch', 'ધોરડો, કચ્છ'), source: 'https://gujarattourism.com/fair-and-festival/rann-utsav.html' },
  { name: n('Uttarayan (Kite Festival)', 'ઉત્તરાયણ (પતંગ મહોત્સવ)'), when: n('January', 'જાન્યુઆરી'), place: n('Across Gujarat', 'સમગ્ર ગુજરાત') },
  { name: n('Navratri', 'નવરાત્રી'), when: n('September or October (as per the Hindu calendar)', 'સપ્ટેમ્બર કે ઑક્ટોબર (તિથિ મુજબ)'), place: n('Across Gujarat', 'સમગ્ર ગુજરાત') },
];
