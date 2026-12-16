'use client';

// Informational pages. Contact and AI actions remain explicitly gated until configured.
import { useState } from 'react';
import Link from './L';
import { useLang } from '../lib/i18n';
import { paths } from '../lib/paths';
import { cats } from '../data/home';
import { Banner } from './ui';
import { extraArticles } from '../data/blog-articles';
import { WhatsAppButton, SocialLinks } from './extra-pages';

const articles = [
  {
    cat: 'planning',
    title: { gu: 'પ્રવાસ પહેલાંની તૈયારીની યાદી', en: 'A practical pre-trip checklist' },
    intro: { gu: 'પ્રવાસની તારીખ, મુસાફરો, બજેટ અને જરૂરી દસ્તાવેજો અગાઉથી ગોઠવો.', en: 'Organise your dates, travellers, budget and essential documents before you leave.' },
    points: {
      gu: ['પ્રવાસની તારીખ અને દરેક સ્થળની હાલની સ્થિતિ તપાસો.', 'રહેઠાણ અને પરિવહન માટે સીધી પુષ્ટિ મેળવો.', 'હવામાન પ્રમાણે કપડાં, દવા અને જરૂરી સામાન રાખો.', 'મહત્વના દસ્તાવેજોની ડિજિટલ નકલ સુરક્ષિત રાખો.'],
      en: ['Check your travel dates and current conditions at each destination.', 'Confirm accommodation and transport directly with providers.', 'Pack clothing, medication and essentials for the forecast.', 'Keep secure digital copies of important documents.'],
    },
  },
  {
    cat: 'safety',
    title: { gu: 'જવાબદાર અને સુરક્ષિત પ્રવાસ', en: 'Travel responsibly and safely' },
    intro: { gu: 'સ્થાનિક નિયમોનું પાલન કરો અને પ્રકૃતિ તથા સ્થાનિક સમુદાયનું સન્માન કરો.', en: 'Follow local rules and respect nature and the communities you visit.' },
    points: {
      gu: ['કચરો યોગ્ય જગ્યાએ જ નાખો અને પ્લાસ્ટિક ઓછું વાપરો.', 'વન્યજીવોને ખવડાવશો નહીં કે તેમની નજીક જશો નહીં.', 'સ્થાનિક સૂચનાઓ અને અધિકારીઓની સલાહનું પાલન કરો.', 'એકલા અજાણ્યા અથવા પ્રતિબંધિત વિસ્તારોમાં ન જશો.'],
      en: ['Dispose of waste properly and reduce single-use plastic.', 'Never feed wildlife or approach animals.', 'Follow local notices and instructions from authorities.', 'Avoid entering unfamiliar or restricted areas alone.'],
    },
  },
  {
    cat: 'weather',
    title: { gu: 'હવામાન પ્રમાણે પ્રવાસનું આયોજન', en: 'Plan around the weather' },
    intro: { gu: 'હવામાન અને રસ્તાની સ્થિતિ બદલાઈ શકે છે; નીકળતા પહેલાં ફરી તપાસો.', en: 'Weather and road conditions can change; check them again before setting out.' },
    points: {
      gu: ['પ્રવાસ પહેલાં સત્તાવાર હવામાન ચેતવણીઓ જુઓ.', 'ભારે વરસાદ કે ખરાબ રસ્તાની સ્થિતિમાં મુસાફરી મુલતવી રાખો.', 'પાણી, ચાર્જ કરેલો ફોન અને જરૂરી સંપર્કો સાથે રાખો.', 'સ્થળ પરના સુરક્ષા સૂચનોને પ્રાથમિકતા આપો.'],
      en: ['Check official weather alerts before travelling.', 'Postpone travel during severe rain or unsafe road conditions.', 'Carry water, a charged phone and essential contacts.', 'Prioritise safety instructions issued at the destination.'],
    },
  },
];

const allArticles = [...articles, ...extraArticles];

const blogCats = [
  { id: 'planning', label: { gu: 'પ્રવાસ આયોજન', en: 'Trip planning' }, links: [['plans', { gu: 'ટ્રિપ પ્લાન જુઓ', en: 'See trip plans' }], ['budget', { gu: 'બજેટ કેલ્ક્યુલેટર', en: 'Budget calculator' }]] },
  { id: 'safety', label: { gu: 'સલામતી અને જવાબદાર પ્રવાસ', en: 'Safety and responsible travel' }, links: [['safety', { gu: 'પ્રવાસ સલામતી', en: 'Travel safety' }]] },
  { id: 'weather', label: { gu: 'હવામાન અને ઋતુ', en: 'Weather and seasons' }, links: [['destinations', { gu: 'સ્થળો જુઓ', en: 'Browse destinations' }]] },
];

export function BlogPage() {
  const { t, tx, txs } = useLang();
  return (
    <>
      <Banner title={t('blog')} subtitle={t('blogPageSub')} />
      <div className="wrap stack" style={{ padding: '30px 16px' }}>
        <p className="muted">{tx({ gu: 'ગુજરાત પ્રવાસ માટે સામાન્ય આયોજન અને જવાબદાર પ્રવાસ અંગેની માર્ગદર્શિકા. સ્થળ-વિશેષ વિગતો માટે સંબંધિત સત્તાવાર સ્ત્રોત તપાસો.', en: 'General guidance for planning a Gujarat trip and travelling responsibly. Check relevant official sources for destination-specific details.' })}</p>
        {blogCats.map((c) => (
          <section key={c.id} className="stack" aria-labelledby={'blog-' + c.id}>
            <h2 id={'blog-' + c.id}>{tx(c.label)}</h2>
            <div className="grid">
              {allArticles.filter((x) => x.cat === c.id).map((article) => (
                <article className="card" key={article.title.en}>
                  <h3>{tx(article.title)}</h3>
                  <p>{tx(article.intro)}</p>
                  <ul>{txs(article.points).map((point) => <li key={point}>{point}</li>)}</ul>
                </article>
              ))}
            </div>
            <p>
              {c.links.map(([k, label]) => (
                <span key={k}><Link className="btn out" href={paths[k]}>{tx(label)}</Link>{' '}</span>
              ))}
            </p>
          </section>
        ))}
      </div>
    </>
  );
}

export function ContactPage() {
  const { t, tx } = useLang();
  const [sent, setSent] = useState(false);
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  function submit(e) {
    e.preventDefault();
    if (!email) return;
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get('subject') || 'Gujarat Travel Assistant enquiry'));
    const body = encodeURIComponent(String(data.get('message') || ''));
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  }
  return (
    <>
      <Banner title={t('contactTitle')} subtitle={t('contactSub')} />
      <div className="wrap" style={{ padding: '30px 16px', maxWidth: 760 }}>
        <div className="card stack" style={{ marginBottom: 18 }}>
          <h2 style={{ margin: 0 }}>{tx({ gu: 'તમે શું મોકલી શકો', en: 'What you can send us' })}</h2>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li>{tx({ gu: 'કોઈ માહિતીમાં સુધારો (સ્ત્રોત સાથે હોય તો વધુ સારું).', en: 'A correction to any information (with a source, if you have one).' })}</li>
            <li>{tx({ gu: 'નવા સ્થળ કે પ્રવાસ આયોજન માટે સૂચન.', en: 'A suggestion for a new place or trip plan.' })}</li>
            <li>{tx({ gu: 'સાઇટ વિશે પ્રશ્ન કે સમસ્યા.', en: 'A question or a problem with the site.' })}</li>
          </ul>
        </div>
        {email ? (
          <form className="card stack" onSubmit={submit}>
            <label>{tx({ gu: 'વિષય', en: 'Subject' })}<input name="subject" required maxLength={120} /></label>
            <label>{tx({ gu: 'તમારો સંદેશ', en: 'Your message' })}<textarea name="message" required maxLength={5000} rows={6} /></label>
            <button className="btn" type="submit">{tx({ gu: 'ઈમેલ એપમાં મોકલો', en: 'Continue in email app' })}</button>
            <p className="note">{tx({ gu: 'અથવા સીધો ઈમેલ કરો:', en: 'Or email us directly:' })} <a href={`mailto:${email}`}>{email}</a></p>
            {sent ? <p className="note" role="status">{tx({ gu: 'તમારી ઈમેલ એપ ખોલવાનો પ્રયાસ કર્યો છે. મોકલવા માટે ત્યાંથી પુષ્ટિ કરો.', en: 'Your email app should open. Confirm sending there to complete the message.' })}</p> : null}
          </form>
        ) : (
          <div className="card">
            <p>{tx({ gu: 'સંપર્ક સુવિધા હજી ચાલુ થઈ નથી. ચાલુ થશે ત્યારે આ પેજ પર ફોર્મ અને ઈમેલ સરનામું દેખાશે.', en: 'The contact option is not switched on yet. When it is, the form and email address will appear on this page.' })}</p>
            <p className="note">{tx({ gu: 'ત્યાં સુધી સાઇટ પર કોઈ ફોન નંબર કે ઈમેલ બતાવવામાં આવતો નથી.', en: 'Until then, no phone number or email address is shown on the site.' })}</p>
          </div>
        )}
        <p><WhatsAppButton /></p>
        <SocialLinks />
      </div>
    </>
  );
}

export function AssistantPage() {
  const { tx } = useLang();
  const c = cats.find((x) => x.id === 'assistant');
  return (
    <>
      <Banner title={tx(c?.label || { gu: 'AI સહાયક', en: 'AI Assistant' })} />
      <div className="wrap" style={{ padding: '30px 16px', maxWidth: 760 }}>
        <div className="card stack">
          <h2>{tx({ gu: 'AI પ્રવાસ સહાયક', en: 'AI travel assistant' })}</h2>
          <p><strong>{tx({ gu: 'સ્થિતિ: હજી ચાલુ નથી', en: 'Status: not activated yet' })}</strong></p>
          <p>{tx({ gu: 'આ ઇન્ટરફેસ તૈયાર છે, પરંતુ જવાબ આપતી AI સેવા હજી જોડાયેલી નથી. તેથી અહીં પ્રશ્ન પૂછી શકાતો નથી અને કોઈ જવાબ બતાવવામાં આવતો નથી.', en: 'This interface is prepared, but an AI service has not been connected yet. You cannot ask questions here for now, and no answers are shown.' })}</p>
          <label>{tx({ gu: 'તમારો પ્રવાસ સંબંધિત પ્રશ્ન', en: 'Your travel question' })}
            <textarea rows={4} disabled placeholder={tx({ gu: 'AI સેવા ગોઠવાયા પછી અહીં પ્રશ્ન લખી શકશો.', en: 'Questions will be available here after the AI service is configured.' })} />
          </label>
          <button className="btn" type="button" disabled aria-disabled="true">{tx({ gu: 'હાલ ઉપલબ્ધ નથી', en: 'Not available yet' })}</button>
          <h3>{tx({ gu: 'ત્યાં સુધી આ પેજ ઉપયોગી થશે', en: 'Until then, these pages can help' })}</h3>
          <ul style={{ margin: 0, paddingLeft: 20 }}>
            <li><Link href={paths.destinations}>{tx({ gu: 'સ્થળો', en: 'Destinations' })}</Link></li>
            <li><Link href={paths.plans}>{tx({ gu: 'ટ્રિપ પ્લાન', en: 'Trip plans' })}</Link></li>
            <li><Link href={paths.food}>{tx({ gu: 'ફૂડ ફાઇન્ડર', en: 'Food Finder' })}</Link></li>
            <li><Link href={paths.safety}>{tx({ gu: 'પ્રવાસ સલામતી', en: 'Travel safety' })}</Link></li>
          </ul>
        </div>
      </div>
    </>
  );
}

export function NotFoundView() {
  const { t } = useLang();
  return (
    <>
      <Banner title={t('notFoundTitle')} />
      <div className="wrap" style={{ padding: '30px 16px' }}>
        <Link className="btn" href={paths.home}>{t('goHome')}</Link>
      </div>
    </>
  );
}
