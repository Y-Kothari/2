'use client';

/*
  EXTRA PAGES + COMPONENTS: one drop-in file for Gujarat Travel Assistant.
  Contains: Privacy Policy page, Disclaimer page, a fuller About page,
  a WhatsApp button and social links. Works together with blog-articles.js.
  Nothing here changes the destination pages.

  ===================== INSTRUCTIONS FOR WHOEVER ADDS THIS =====================
  Add exactly these two files:
    1) this file      -> src/components/extra-pages.js
    2) blog-articles.js -> src/data/blog-articles.js
  Then make ONLY the small edits below. Do not touch destination files
  (src/data/destinations.js, src/data/rich.js, src/components/destination.js).

  STEP 1  src/lib/paths.js
          inside the `paths` object add:
            privacy: '/privacy',
            disclaimer: '/disclaimer',

  STEP 2  create src/app/privacy/page.js
            import { pageMetadata } from '../../lib/seo';
            import { PrivacyPage } from '../../components/extra-pages';
            export const metadata = pageMetadata({
              title: 'Privacy Policy – ગોપનીયતા નીતિ',
              description: 'How Gujarat Travel Assistant handles your information: no accounts, trip plans saved only in your own browser.',
              path: '/privacy',
            });
            export default function Page() { return <PrivacyPage />; }

  STEP 3  create src/app/gu/privacy/page.js
            import Page, { metadata as baseMetadata } from '../../privacy/page';
            import { guMetadata } from '../../../lib/gu';
            export const metadata = guMetadata(baseMetadata, 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ તમારી માહિતી કેવી રીતે સંભાળે છે: કોઈ ખાતું નહીં, ટ્રિપ પ્લાન ફક્ત તમારા બ્રાઉઝરમાં.');
            export default Page;

  STEP 4  create src/app/disclaimer/page.js
            import { pageMetadata } from '../../lib/seo';
            import { DisclaimerPage } from '../../components/extra-pages';
            export const metadata = pageMetadata({
              title: 'Disclaimer – અસ્વીકરણ',
              description: 'Travel details such as timings, tickets and prices can change. Always confirm with the official source before you travel.',
              path: '/disclaimer',
            });
            export default function Page() { return <DisclaimerPage />; }

  STEP 5  create src/app/gu/disclaimer/page.js
            import Page, { metadata as baseMetadata } from '../../disclaimer/page';
            import { guMetadata } from '../../../lib/gu';
            export const metadata = guMetadata(baseMetadata, 'સમય, ટિકિટ અને ભાવ જેવી પ્રવાસ વિગતો બદલાઈ શકે છે. મુસાફરી પહેલાં હંમેશાં સત્તાવાર સ્ત્રોતથી ખાતરી કરો.');
            export default Page;

  STEP 6  src/app/about/page.js
          change the import line from  '../../components/simple'
          to  '../../components/extra-pages'   (the name AboutPage stays the same).
          src/app/gu/about/page.js needs no change.

  STEP 7  src/components/simple.js  (blog articles)
          a) add with the other imports:
               import { extraArticles } from '../data/blog-articles';
          b) right after the closing `];` of the `articles` array add:
               const allArticles = [...articles, ...extraArticles];
          c) in BlogPage change  `articles.filter(`  to  `allArticles.filter(`

  STEP 8  src/components/layout.js  (footer)
          a) add:  import { SocialLinks } from './extra-pages';
          b) in Footer, inside the last col(t('moreLinks'), [ ... ]) list add:
               { label: tx({ gu: 'ગોપનીયતા નીતિ', en: 'Privacy Policy' }), href: paths.privacy },
               { label: tx({ gu: 'અસ્વીકરણ', en: 'Disclaimer' }), href: paths.disclaimer },
          c) inside <div className="fbot">, before the "totop" button add:  <SocialLinks />

  STEP 9  src/components/simple.js  (Contact page)
          a) add:  import { WhatsAppButton, SocialLinks } from './extra-pages';
          b) inside ContactPage, just before the final closing </div>, add:
               <p><WhatsAppButton /></p>
               <SocialLinks />
          c) optional share button on any page:
               <WhatsAppButton share />

  STEP 10 src/app/sitemap.js
          in `staticPaths` add:  paths.privacy, paths.disclaimer,

  STEP 11 (optional) replace .env.example and README.md with the new ones given.

  FILL IN BEFORE GOING LIVE (inside this file, near the top):
    - `links`  : whatsapp (digits with country code, e.g. '919XXXXXXXXX'), instagram, facebook, youtube.
                 Empty ones stay hidden.
    - `maker`  : your name, role and a short story for the About page.
                 Hidden while `name` is empty.

  After the steps run `npm run build` and open /privacy, /disclaimer, /about,
  /blog and their /gu versions.
*/

import { usePathname } from 'next/navigation';
import Link from './L';
import { useLang } from '../lib/i18n';
import { paths } from '../lib/paths';
import { Banner } from './ui';

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

const links = {
  whatsapp: '',
  instagram: '',
  facebook: '',
  youtube: '',
};

const SITE = process.env.NEXT_PUBLIC_SITE_URL || '';


// Fill these with real details. Nothing is shown while name is empty.
const maker = {
  name: '',
  roleEn: '', // e.g. what you do
  roleGu: '',
  storyEn: '', // 2-3 sentences: why you built this site
  storyGu: '',
};


export function PrivacyPage() {
  const { tx } = useLang();

  const sections = [
    {
      h: { gu: 'ટૂંકમાં', en: 'In short' },
      p: [
        {
          gu: 'આ સાઇટ પર ખાતું બનાવવાની જરૂર નથી અને અમે તમારી અંગત માહિતી સર્વર પર સંગ્રહ કરતા નથી. તમારી ટ્રિપ યોજના ફક્ત તમારા પોતાના બ્રાઉઝરમાં સચવાય છે.',
          en: 'You do not need an account to use this site, and we do not store your personal information on a server. Your trip plan is saved only in your own browser.',
        },
      ],
    },
    {
      h: { gu: 'તમારા બ્રાઉઝરમાં શું સચવાય છે', en: 'What is saved in your browser' },
      p: [
        {
          gu: 'જ્યારે તમે “My Trip” માં સ્થળો ઉમેરો છો, ત્યારે તમારી પસંદ કરેલી જગ્યાઓ, મુસાફરોની વિગતો અને શરૂઆતનું સ્થળ તમારા ઉપકરણના બ્રાઉઝર સ્ટોરેજ (localStorage) માં સચવાય છે. આ માહિતી અમારા સુધી પહોંચતી નથી.',
          en: 'When you add places to “My Trip”, your chosen places, traveller details and starting point are saved in your device’s browser storage (localStorage). This information never reaches us.',
        },
        {
          gu: 'તમે બ્રાઉઝરનો ડેટા સાફ કરશો તો આ માહિતી કાઢી નંખાશે. અન્ય ઉપકરણ સાથે તે આપમેળે સમન્વયિત થતી નથી.',
          en: 'If you clear your browser data, this information is removed. It does not sync automatically to other devices.',
        },
      ],
    },
    {
      h: { gu: 'સંપર્ક કરતી વખતે', en: 'When you contact us' },
      p: [
        {
          gu: 'Contact પેજ પરનું ફોર્મ તમારા ઉપકરણની ઇમેઇલ એપ ખોલે છે. તમે જે લખો અને મોકલો તે ફક્ત તમારા ઇમેઇલ સરનામા સાથે અમને મળે છે. અમે તેનો ઉપયોગ ફક્ત તમારા સંદેશનો જવાબ આપવા અથવા સુધારો કરવા માટે કરીએ છીએ.',
          en: 'The form on the Contact page opens your device’s email app. What you write and send reaches us along with your email address. We use it only to reply to your message or to make a correction.',
        },
      ],
    },
    {
      h: { gu: 'Google Maps અને WhatsApp વાપરતી વખતે', en: 'When you use Google Maps or WhatsApp' },
      p: [
        {
          gu: 'જો તમે નકશો, રૂટ કે “WhatsApp પર શેર કરો” જેવા બટન પર ક્લિક કરો, તો તમે તે સેવાની વેબસાઇટ કે એપ પર જાઓ છો. તે વખતે તમે પસંદ કરેલાં સ્થળો કે સંદેશ તે સેવાને મળે છે અને તેની પોતાની ગોપનીયતા નીતિ લાગુ પડે છે. અમને તે માહિતી મળતી નથી.',
          en: 'If you click a map, a route or a “Share on WhatsApp” button, you go to that service’s website or app. The places or message you chose are then sent to that service, and its own privacy policy applies. We do not receive that information.',
        },
      ],
    },
    {
      h: { gu: 'કૂકીઝ અને ટ્રેકિંગ', en: 'Cookies and tracking' },
      p: [
        {
          gu: 'હાલમાં આ સાઇટ કોઈ ઍનાલિટિક્સ, જાહેરાત કે ટ્રેકિંગ કૂકીઝનો ઉપયોગ કરતી નથી.',
          en: 'At present this site does not use analytics, advertising or tracking cookies.',
        },
      ],
    },
    {
      h: { gu: 'બહારની વેબસાઇટ્સની લિંક', en: 'Links to other websites' },
      p: [
        {
          gu: 'અમારા પેજ પર સરકારી, મંદિર, ટિકિટ બુકિંગ અને નકશા જેવી બહારની વેબસાઇટ્સની લિંક હોય છે. તે સાઇટ્સની ગોપનીયતા નીતિ અલગ હોય છે અને તેના પર અમારું નિયંત્રણ નથી. કૃપા કરીને ત્યાં માહિતી આપતા પહેલાં તેમની નીતિ વાંચો.',
          en: 'Our pages link to outside websites such as government, temple, ticket-booking and map sites. Those sites have their own privacy policies and we do not control them. Please read their policies before sharing any information there.',
        },
      ],
    },
    {
      h: { gu: 'ઍનાલિટિક્સ, જાહેરાતો અને એફિલિએટ લિંક', en: 'Analytics, ads and affiliate links' },
      p: [
        {
          gu: 'ભવિષ્યમાં અમે સાઇટ સુધારવા માટે ઍનાલિટિક્સ ઉમેરીએ અથવા જાહેરાત કે એફિલિએટ લિંક વાપરીએ, તો આ પેજ અપડેટ કરીશું અને તેની વિગતો અહીં જણાવીશું.',
          en: 'If we later add analytics to improve the site, or use ads or affiliate links, we will update this page and describe the details here.',
        },
      ],
    },
    {
      h: { gu: 'બાળકો', en: 'Children' },
      p: [
        {
          gu: 'આ સાઇટ સામાન્ય પ્રવાસ માહિતી માટે છે. અમે જાણીજોઈને બાળકોની અંગત માહિતી એકત્ર કરતા નથી.',
          en: 'This site is for general travel information. We do not knowingly collect personal information from children.',
        },
      ],
    },
    {
      h: { gu: 'ફેરફારો', en: 'Changes to this policy' },
      p: [
        {
          gu: 'સાઇટમાં ફેરફાર થાય ત્યારે અમે આ નીતિ અપડેટ કરી શકીએ છીએ. નવીનતમ આવૃત્તિ હંમેશાં આ પેજ પર હશે.',
          en: 'We may update this policy when the site changes. The latest version will always be on this page.',
        },
      ],
    },
  ];

  return (
    <>
      <Banner
        title={tx({ gu: 'ગોપનીયતા નીતિ', en: 'Privacy Policy' })}
        subtitle={tx({ gu: 'તમારી માહિતી સાથે અમે શું કરીએ છીએ.', en: 'What we do, and do not do, with your information.' })}
      />
      <div className="wrap pg-legal" style={{ padding: '30px 16px', maxWidth: 760 }}>
        {sections.map((s) => (
          <section key={s.h.en} className="card stack" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: 0 }}>{tx(s.h)}</h2>
            {s.p.map((para) => (
              <p key={para.en} style={{ margin: 0 }}>{tx(para)}</p>
            ))}
          </section>
        ))}

        <section className="card stack">
          <h2 style={{ margin: 0 }}>{tx({ gu: 'સંપર્ક', en: 'Questions' })}</h2>
          <p style={{ margin: 0 }}>
            {tx({ gu: 'આ નીતિ વિશે પ્રશ્ન હોય તો અમને લખો:', en: 'If you have a question about this policy, write to us:' })}{' '}
            {email ? <a href={`mailto:${email}`}>{email}</a> : tx({ gu: 'Contact પેજ જુઓ.', en: 'see the Contact page.' })}
          </p>
        </section>
      </div>
    </>
  );
}

export function DisclaimerPage() {
  const { tx } = useLang();

  const sections = [
    {
      h: { gu: 'માહિતી બદલાઈ શકે છે', en: 'Information can change' },
      p: [
        {
          gu: 'સમય, પ્રવેશ ટિકિટ, ભાવ, સફારી બુકિંગ, તહેવારની તારીખો અને રસ્તાની સ્થિતિ જેવી વિગતો કોઈ પણ સમયે બદલાઈ શકે છે. અમે માહિતી સાચી રાખવા પ્રયત્ન કરીએ છીએ, પરંતુ દરેક વિગત હંમેશાં તાજી હોવાની ખાતરી આપી શકતા નથી.',
          en: 'Details such as timings, entry tickets, prices, safari bookings, festival dates and road conditions can change at any time. We try to keep information accurate, but we cannot promise that every detail is always up to date.',
        },
      ],
    },
    {
      h: { gu: 'મુસાફરી પહેલાં ખાતરી કરો', en: 'Confirm before you travel' },
      p: [
        {
          gu: 'દરેક સ્થળ પેજ પર સ્ત્રોતની લિંક અને છેલ્લી તપાસની તારીખ આપેલી હોય છે. ટિકિટ, સમય, બુકિંગ કે પરમિટ માટે મુસાફરી પહેલાં તે સ્થળના સત્તાવાર સ્ત્રોતથી જરૂર ખાતરી કરો.',
          en: 'Each place page shows source links and the date it was last checked. Before you travel, please confirm tickets, timings, bookings and permits with the official source for that place.',
        },
      ],
    },
    {
      h: { gu: 'અંદાજિત ખર્ચ', en: 'Estimated costs' },
      p: [
        {
          gu: 'બજેટ કેલ્ક્યુલેટર અને ટ્રિપ પ્લાનમાં બતાવેલા ખર્ચ અંદાજ છે. વાસ્તવિક ખર્ચ તમારી મુસાફરી, સીઝન, હોટેલ અને ખોરાક પર આધારિત રહેશે.',
          en: 'Costs shown in the budget calculator and trip plans are estimates. Your actual costs will depend on your travel, the season, your hotel and your food.',
        },
      ],
    },
    {
      h: { gu: 'આ સત્તાવાર સાઇટ નથી', en: 'We are not an official body' },
      p: [
        {
          gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ સરકારી, મંદિર ટ્રસ્ટ કે કોઈ પ્રવાસન સંસ્થાની સત્તાવાર વેબસાઇટ નથી. અમે ટિકિટ વેચતા નથી અને બુકિંગ કરતા નથી.',
          en: 'Gujarat Travel Assistant is not the official website of any government, temple trust or tourism body. We do not sell tickets or make bookings.',
        },
      ],
    },
    {
      h: { gu: 'સલામતી અને આરોગ્ય', en: 'Safety and health' },
      p: [
        {
          gu: 'પ્રવાસમાં હવામાન, દરિયો, ધોધ, જંગલ કે ભીડ જેવા જોખમ હોઈ શકે છે. સ્થાનિક સૂચનાઓ અને સત્તાવાર માર્ગદર્શન અનુસરો. આ સાઇટ તબીબી, કાનૂની કે સલામતી અંગેની વ્યાવસાયિક સલાહ નથી.',
          en: 'Travel can involve risks from weather, sea, waterfalls, forests or crowds. Please follow local instructions and official guidance. This site is not professional medical, legal or safety advice.',
        },
      ],
    },
    {
      h: { gu: 'બહારની વેબસાઇટ્સ', en: 'External websites' },
      p: [
        {
          gu: 'અમે બહારની વેબસાઇટ્સની લિંક આપીએ છીએ, પરંતુ તેમની સામગ્રી, ઉપલબ્ધતા કે સેવાઓ માટે જવાબદાર નથી.',
          en: 'We link to outside websites, but we are not responsible for their content, availability or services.',
        },
      ],
    },
    {
      h: { gu: 'જવાબદારીની મર્યાદા', en: 'Limits of responsibility' },
      p: [
        {
          gu: 'આ સાઇટ પરની માહિતી પર આધાર રાખીને લીધેલા નિર્ણયો, મુસાફરી, ખર્ચ કે નુકસાન માટે અમે કાયદા દ્વારા મંજૂર હદ સુધી જવાબદાર નથી. માહિતી તમારા પોતાના જોખમે વાપરો.',
          en: 'To the extent permitted by law, we are not responsible for decisions, trips, costs or losses that result from relying on information on this site. Please use it at your own risk.',
        },
      ],
    },
  ];

  return (
    <>
      <Banner
        title={tx({ gu: 'અસ્વીકરણ', en: 'Disclaimer' })}
        subtitle={tx({ gu: 'મુસાફરી પહેલાં આટલું જાણી લો.', en: 'Please read this before you travel.' })}
      />
      <div className="wrap pg-legal" style={{ padding: '30px 16px', maxWidth: 760 }}>
        {sections.map((s) => (
          <section key={s.h.en} className="card stack" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: 0 }}>{tx(s.h)}</h2>
            {s.p.map((para) => (
              <p key={para.en} style={{ margin: 0 }}>{tx(para)}</p>
            ))}
          </section>
        ))}

        <section className="card stack">
          <h2 style={{ margin: 0 }}>{tx({ gu: 'ભૂલ મળી?', en: 'Found a mistake?' })}</h2>
          <p style={{ margin: 0 }}>
            {tx({ gu: 'કોઈ માહિતી ખોટી કે જૂની લાગે તો સ્ત્રોત સાથે અમને જણાવો:', en: 'If something looks wrong or out of date, please tell us, with a source if you have one:' })}{' '}
            {email ? <a href={`mailto:${email}`}>{email}</a> : tx({ gu: 'Contact પેજ જુઓ.', en: 'see the Contact page.' })}
          </p>
        </section>
      </div>
    </>
  );
}

export function AboutPage() {
  const { tx } = useLang();

  const sections = [
    {
      h: { gu: 'આ સાઇટ શું છે', en: 'What this site is' },
      p: [
        {
          gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ ગુજરાત માટેની ગુજરાતી-અંગ્રેજી પ્રવાસ માર્ગદર્શિકા છે, જેની શરૂઆત સુરત અને દક્ષિણ ગુજરાતથી થઈ છે. તે સ્થળોની માહિતી, ટ્રિપ પ્લાન અને ખર્ચનો અંદાજ એક જ જગ્યાએ આપે છે, જેથી પ્રવાસ ગોઠવવો સરળ બને.',
          en: 'Gujarat Travel Assistant is a Gujarati and English travel guide for Gujarat, starting with Surat and South Gujarat. It brings place information, trip plans and cost estimates together, so planning a trip is easier.',
        },
      ],
    },
    {
      h: { gu: 'તમે અહીં શું કરી શકો', en: 'What you can do here' },
      list: [
        { gu: 'સ્થળો જુઓ અને પોતાની “My Trip” યાદી બનાવો.', en: 'Browse places and build your own “My Trip” list.' },
        { gu: 'તૈયાર ટ્રિપ પ્લાનમાંથી પ્રવાસ પસંદ કરો.', en: 'Pick a journey from ready-made trip plans.' },
        { gu: 'બજેટ કેલ્ક્યુલેટરથી ખર્ચનો અંદાજ કાઢો.', en: 'Estimate costs with the budget calculator.' },
        { gu: 'ખોરાક, સુવિધાઓ અને મુસાફરી સલામતીની માહિતી જુઓ.', en: 'Read about food, facilities and travel safety.' },
      ],
    },
    {
      h: { gu: 'અમે માહિતી કેવી રીતે તપાસીએ છીએ', en: 'How we check information' },
      p: [
        {
          gu: 'સ્થળ પેજ પર સ્ત્રોતની લિંક અને છેલ્લી તપાસની તારીખ બતાવવામાં આવે છે. શક્ય હોય ત્યાં અમે સત્તાવાર સ્ત્રોતનો ઉપયોગ કરીએ છીએ. ટિકિટ કે સમય જેવી વિગતો બદલાઈ શકે છે, તેથી મુસાફરી પહેલાં સત્તાવાર સ્ત્રોતથી ખાતરી કરો.',
          en: 'Place pages show a source link and the date they were last checked. Where possible we use official sources. Details such as tickets and timings can change, so please confirm with the official source before you travel.',
        },
      ],
    },
    {
      h: { gu: 'અમે શું નથી', en: 'What we are not' },
      p: [
        {
          gu: 'અમે કોઈ સરકારી કે સત્તાવાર પ્રવાસન સંસ્થા નથી. અમે ટિકિટ વેચતા નથી કે બુકિંગ કરતા નથી.',
          en: 'We are not a government or official tourism body. We do not sell tickets or make bookings.',
        },
      ],
    },
  ];

  const showMaker = Boolean(maker.name);

  return (
    <>
      <Banner
        title={tx({ gu: 'અમારા વિશે', en: 'About' })}
        subtitle={tx({ gu: 'ગુજરાત માટેની પ્રવાસ માર્ગદર્શિકા, સુરત અને દક્ષિણ ગુજરાતથી શરૂઆત.', en: 'A travel guide for Gujarat, starting with Surat and South Gujarat.' })}
      />
      <div className="wrap pg-legal" style={{ padding: '30px 16px', maxWidth: 760 }}>
        {sections.map((s) => (
          <section key={s.h.en} className="card stack" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: 0 }}>{tx(s.h)}</h2>
            {s.p && s.p.map((para) => <p key={para.en} style={{ margin: 0 }}>{tx(para)}</p>)}
            {s.list && (
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {s.list.map((li) => <li key={li.en}>{tx(li)}</li>)}
              </ul>
            )}
          </section>
        ))}

        {showMaker && (
          <section className="card stack" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: 0 }}>{tx({ gu: 'આ સાઇટ કોણે બનાવી', en: 'Who built this' })}</h2>
            <p style={{ margin: 0 }}>
              <strong>{maker.name}</strong>
              {(maker.roleEn || maker.roleGu) && <> · {tx({ gu: maker.roleGu || maker.roleEn, en: maker.roleEn || maker.roleGu })}</>}
            </p>
            {(maker.storyEn || maker.storyGu) && (
              <p style={{ margin: 0 }}>{tx({ gu: maker.storyGu || maker.storyEn, en: maker.storyEn || maker.storyGu })}</p>
            )}
          </section>
        )}

        <section className="card stack">
          <h2 style={{ margin: 0 }}>{tx({ gu: 'સુધારો કે સૂચન', en: 'Corrections and suggestions' })}</h2>
          <p style={{ margin: 0 }}>
            {tx({
              gu: 'કોઈ માહિતી ખોટી લાગે અથવા નવા સ્થળનું સૂચન હોય તો અમને જણાવો.',
              en: 'If something looks wrong, or you want to suggest a new place, let us know.',
            })}{' '}
            <Link href={paths.contact}>{tx({ gu: 'સંપર્ક કરો', en: 'Contact us' })}</Link>
            {email && <> · <a href={`mailto:${email}`}>{email}</a></>}
          </p>
        </section>
      </div>
    </>
  );
}

// Normal button: opens a chat with you.
// share={true}: opens WhatsApp so the visitor can send the current page to anyone.
export function WhatsAppButton({ share = false, label }) {
  const { tx } = useLang();
  const pathname = usePathname();

  if (!share && !links.whatsapp) return null;

  const pageUrl = SITE ? `${SITE.replace(/\/$/, '')}${pathname}` : '';
  const text = share
    ? `${tx({ gu: 'ગુજરાત ટ્રાવેલ આસિસ્ટન્ટ પર આ જુઓ:', en: 'Have a look at this on Gujarat Travel Assistant:' })} ${pageUrl}`.trim()
    : tx({ gu: 'નમસ્તે, મને ગુજરાત પ્રવાસ વિશે પૂછવું છે.', en: 'Hello, I would like to ask about a Gujarat trip.' });

  const href = share
    ? `https://wa.me/?text=${encodeURIComponent(text)}`
    : `https://wa.me/${links.whatsapp}?text=${encodeURIComponent(text)}`;

  const defaultLabel = share
    ? { gu: 'WhatsApp પર શેર કરો', en: 'Share on WhatsApp' }
    : { gu: 'WhatsApp પર સંદેશ મોકલો', en: 'Message us on WhatsApp' };

  return (
    <a className="btn out" href={href} target="_blank" rel="noopener noreferrer">
      {tx(label || defaultLabel)}
    </a>
  );
}

export function SocialLinks() {
  const { tx } = useLang();

  const items = [
    { key: 'instagram', url: links.instagram, label: 'Instagram' },
    { key: 'facebook', url: links.facebook, label: 'Facebook' },
    { key: 'youtube', url: links.youtube, label: 'YouTube' },
  ].filter((i) => i.url);

  if (items.length === 0) return null;

  return (
    <nav aria-label={tx({ gu: 'સોશિયલ મીડિયા', en: 'Social media' })} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {items.map((i) => (
        <a key={i.key} href={i.url} target="_blank" rel="noopener noreferrer">
          {i.label}
        </a>
      ))}
    </nav>
  );
}
