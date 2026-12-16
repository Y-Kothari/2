/*
  EXTRA BLOG ARTICLES: data file for Gujarat Travel Assistant.
  Same shape as the existing `articles` array in src/components/simple.js.
  Categories used: 'planning', 'safety', 'weather' (the three that already exist).

  PLACE THIS FILE AT:  src/data/blog-articles.js
  The exact edits to src/components/simple.js (STEP 7) are written in the
  instructions at the top of extra-pages.js. Follow those.
*/

export const extraArticles = [
  // ---------- planning ----------
  {
    cat: 'planning',
    title: { gu: 'ઓછા બજેટમાં પ્રવાસનું આયોજન', en: 'Planning a trip on a small budget' },
    intro: {
      gu: 'ખર્ચને ભાગોમાં વહેંચી દો, તો પ્રવાસ પહેલાં જ ખબર પડી જાય કે ક્યાં બચત થઈ શકે.',
      en: 'Split your costs into parts, and you can see before you leave where you can save.',
    },
    points: {
      gu: [
        'મુસાફરી, રહેઠાણ, ખોરાક અને પ્રવેશ ટિકિટનો અલગ અલગ અંદાજ લખો.',
        'સપ્તાહના અંતે અને તહેવારોમાં ભીડ અને ભાવ વધી શકે છે; શક્ય હોય તો અઠવાડિયાના દિવસો પસંદ કરો.',
        'અણધાર્યા ખર્ચ માટે બજેટનો થોડો ભાગ અલગ રાખો.',
        'બજેટ કેલ્ક્યુલેટરના આંકડા અંદાજ છે; બુકિંગ પહેલાં વાસ્તવિક ભાવ સીધા તપાસો.',
      ],
      en: [
        'Write separate estimates for travel, stay, food and entry tickets.',
        'Weekends and festivals can bring crowds and higher prices; choose weekdays if you can.',
        'Keep a small part of your budget aside for unexpected costs.',
        'The budget calculator gives estimates; check real prices directly before you book.',
      ],
    },
  },
  {
    cat: 'planning',
    title: { gu: 'પરિવાર અને વડીલો સાથે પ્રવાસ', en: 'Travelling with family and senior members' },
    intro: {
      gu: 'ધીમી ગતિ, પૂરતો આરામ અને સરળ સુવિધાઓ સાથે પ્રવાસ સૌ માટે આનંદદાયક બને છે.',
      en: 'A slower pace, enough rest and easy facilities make a trip comfortable for everyone.',
    },
    points: {
      gu: [
        'એક દિવસમાં ઓછાં સ્થળો રાખો અને વચ્ચે આરામનો સમય રાખો.',
        'ચાલવાનું, સીડીઓ અને રેલિંગ-વિહોણા રસ્તા કેટલા છે તે અગાઉથી તપાસો.',
        'જરૂરી દવાઓ, પાણી અને નાસ્તો હાથવગા રાખો.',
        'નજીકની હોસ્પિટલ અને કટોકટીના નંબર પ્રવાસ પહેલાં સાચવી લો.',
      ],
      en: [
        'Plan fewer places per day and leave time to rest in between.',
        'Check beforehand how much walking there is, how many steps, and whether the paths have railings.',
        'Keep essential medicines, water and snacks within reach.',
        'Save the nearest hospital and emergency numbers before you start.',
      ],
    },
  },
  {
    cat: 'planning',
    title: { gu: 'રોડ ટ્રિપ પહેલાંની તપાસ', en: 'A road trip check before you leave' },
    intro: {
      gu: 'લાંબી મુસાફરી પહેલાં વાહન, માર્ગ અને સમયની નાની તૈયારી મોટી તકલીફથી બચાવે છે.',
      en: 'A little preparation of the vehicle, route and timing can save you from big trouble on a long drive.',
    },
    points: {
      gu: [
        'ટાયર, બ્રેક, ઇંધણ અને સ્પેર વ્હીલ નીકળતા પહેલાં તપાસો.',
        'અંધારું થાય તે પહેલાં પહોંચી શકાય તે રીતે સમય ગોઠવો.',
        'ઓફલાઇન નકશો ડાઉનલોડ કરી રાખો, કારણ કે બધે નેટવર્ક ન પણ મળે.',
        'થાક લાગે ત્યારે વિરામ લો; ડ્રાઇવર બદલી શકાય તો બદલો.',
      ],
      en: [
        'Check tyres, brakes, fuel and the spare wheel before you set off.',
        'Time your drive so you can arrive before dark.',
        'Download an offline map, as network may not be available everywhere.',
        'Take a break when tired, and switch drivers if you can.',
      ],
    },
  },

  // ---------- safety ----------
  {
    cat: 'safety',
    title: { gu: 'દરિયાકિનારે સલામતી', en: 'Staying safe at the beach' },
    intro: {
      gu: 'દરિયો શાંત દેખાય તો પણ અચાનક બદલાઈ શકે છે; સ્થાનિક સૂચનાઓ સૌથી મહત્વની છે.',
      en: 'The sea can change suddenly even when it looks calm; local notices matter most.',
    },
    points: {
      gu: [
        'સૂચના બોર્ડ અને સ્થાનિક અધિકારીઓની સલાહ મુજબ જ પાણીમાં ઉતરો.',
        'ભરતી, ઊંચા મોજાં કે પ્રતિબંધ હોય ત્યારે પાણીમાં ન જશો.',
        'બાળકોને હંમેશાં નજર સામે રાખો અને પાણીમાં એકલા ન મોકલો.',
        'અંધારા પછી કે એકાંત જગ્યાએ દરિયા પાસે ન રહો.',
      ],
      en: [
        'Enter the water only as the notice boards and local officials allow.',
        'Stay out during high tide, high waves or any restriction.',
        'Keep children in sight and never let them go into the water alone.',
        'Avoid staying near the sea after dark or in isolated spots.',
      ],
    },
  },
  {
    cat: 'safety',
    title: { gu: 'મંદિર અને ધાર્મિક સ્થળોએ શિષ્ટાચાર', en: 'Etiquette at temples and religious places' },
    intro: {
      gu: 'દરેક સ્થળના પોતાના નિયમો હોય છે; તેનું પાલન કરવાથી સૌનો અનુભવ સારો રહે છે.',
      en: 'Every place has its own rules; following them makes the visit better for everyone.',
    },
    points: {
      gu: [
        'શાલીન પોશાક પહેરો અને પ્રવેશદ્વારે મૂકેલા નિયમો વાંચો.',
        'ફોટા કે વીડિયો પર પ્રતિબંધ હોય તો તેનું પાલન કરો.',
        'દર્શનની લાઇનમાં ધીરજ રાખો અને ધક્કામુક્કી ટાળો.',
        'કિંમતી વસ્તુઓ સંભાળીને રાખો અને ભીડમાં ખિસ્સાની સાવચેતી રાખો.',
      ],
      en: [
        'Dress modestly and read the rules posted at the entrance.',
        'Respect any ban on photos or video.',
        'Be patient in the darshan queue and avoid pushing.',
        'Keep valuables safe and watch your pockets in crowds.',
      ],
    },
  },
  {
    cat: 'safety',
    title: { gu: 'જંગલ અને અભયારણ્યની મુલાકાત', en: 'Visiting forests and sanctuaries' },
    intro: {
      gu: 'જંગલમાં પ્રવેશના નિયમો વન્યજીવો અને તમારી બંનેની સલામતી માટે છે.',
      en: 'Forest entry rules exist to protect both the wildlife and you.',
    },
    points: {
      gu: [
        'પ્રવેશ, સફારી કે પરમિટ ફક્ત સત્તાવાર માધ્યમથી જ બુક કરો.',
        'માર્ગદર્શકની સૂચના મુજબ ચાલો અને વાહનમાંથી ઉતરવાનું ટાળો.',
        'મોટો અવાજ, સંગીત અને ફ્લેશ ફોટોગ્રાફી ન કરો.',
        'પ્લાસ્ટિક અને કચરો જંગલમાં ન છોડો.',
      ],
      en: [
        'Book entry, safaris and permits only through official channels.',
        'Follow your guide’s instructions and avoid getting out of the vehicle.',
        'Avoid loud noise, music and flash photography.',
        'Do not leave plastic or litter in the forest.',
      ],
    },
  },

  // ---------- weather ----------
  {
    cat: 'weather',
    title: { gu: 'ચોમાસામાં ધોધ અને પહાડીની મુલાકાત', en: 'Visiting waterfalls and hills in the monsoon' },
    intro: {
      gu: 'ચોમાસામાં કુદરત સુંદર લાગે છે, પરંતુ પાણી અને લપસણા રસ્તા જોખમી બની શકે છે.',
      en: 'Nature looks lovely in the monsoon, but water and slippery paths can be dangerous.',
    },
    points: {
      gu: [
        'ભારે વરસાદ પછી નદી કે ઝરણાંમાં પાણી અચાનક વધી શકે છે; પાણીમાં ઉતરશો નહીં.',
        'સારી પકડવાળા બૂટ પહેરો અને ઢાળ કે ખડકો પર સાવચેતીથી ચાલો.',
        'ચેતવણી, રોકાણ કે પ્રતિબંધની સૂચના હોય તો તેનું પાલન કરો.',
        'ફોન અને દસ્તાવેજો વોટરપ્રૂફ કવરમાં રાખો.',
      ],
      en: [
        'After heavy rain, rivers and streams can rise suddenly; do not enter the water.',
        'Wear shoes with a good grip and walk carefully on slopes and rocks.',
        'Follow any warning, closure or restriction notice.',
        'Keep your phone and documents in a waterproof cover.',
      ],
    },
  },
  {
    cat: 'weather',
    title: { gu: 'ગરમીમાં પ્રવાસની કાળજી', en: 'Travelling in the heat' },
    intro: {
      gu: 'ગરમીમાં પાણી, છાંયો અને યોગ્ય સમય પસંદ કરવાથી થાકથી બચી શકાય છે.',
      en: 'Water, shade and the right timing help you avoid heat exhaustion.',
    },
    points: {
      gu: [
        'બહારનાં સ્થળો સવારે વહેલા કે સાંજે જુઓ; બપોરે આરામ કરો.',
        'તરસ ન લાગે તો પણ નિયમિત પાણી કે ઓઆરએસ પીતા રહો.',
        'હળવા, ઢીલા કપડાં, ટોપી અને સનગ્લાસ સાથે રાખો.',
        'ચક્કર, ઉબકા કે અતિશય થાક લાગે તો તરત છાંયડામાં બેસીને તબીબી મદદ લો.',
      ],
      en: [
        'See outdoor places early in the morning or in the evening and rest at noon.',
        'Keep sipping water or ORS even if you do not feel thirsty.',
        'Carry light, loose clothes, a hat and sunglasses.',
        'If you feel dizzy, sick or very tired, sit in the shade at once and get medical help.',
      ],
    },
  },
  {
    cat: 'weather',
    title: { gu: 'શિયાળામાં પ્રવાસનું આયોજન', en: 'Planning a winter trip' },
    intro: {
      gu: 'શિયાળામાં હવામાન સામાન્ય રીતે આરામદાયક હોય છે, પણ પ્રવાસીઓની ભીડ વધી શકે છે.',
      en: 'Winter weather is usually comfortable, but tourist crowds can also grow.',
    },
    points: {
      gu: [
        'લોકપ્રિય સ્થળોએ રહેઠાણ અને પરિવહન વહેલાં બુક કરો.',
        'સવાર અને રાતે ઠંડી લાગી શકે છે; એક હળવું જેકેટ સાથે રાખો.',
        'સવારે ધુમ્મસ હોય તો રસ્તા પર ધીમે ચલાવો.',
        'તહેવાર કે મેળાની તારીખો સત્તાવાર સ્ત્રોતથી ખાતરી કરો.',
      ],
      en: [
        'Book stay and transport early for popular places.',
        'Mornings and nights can feel cold; carry a light jacket.',
        'If there is morning fog, drive slowly.',
        'Confirm festival and fair dates with the official source.',
      ],
    },
  },
];
