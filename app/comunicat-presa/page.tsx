import type { Metadata } from 'next';
import Link from 'next/link';
import { getSettings } from '@/lib/settings';
import { ArrowIcon } from '@/components/Visuals';
import Faq from '@/components/Faq';
import BriefForm from '@/components/BriefForm';
import LpSticky from '@/components/LpSticky';
import PresaGalerie from '@/components/PresaGalerie';
import {
  PRET, PRET_CAZINO, MASURAT_LA, REGIUNI, TOTAL_ZIARE,
  CIFRE, INCLUDE, PASI, FOLOSESTE, NU_PROMITEM, FAQ, ZIARE_FB,
} from '@/lib/presa';

// datele firmei și numărul de WhatsApp se schimbă din admin → Setări
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: '/comunicat-presa/' },
  // layout-ul adaugă deja „— Sarami Media” prin template
  title: `Comunicat de presă în ${TOTAL_ZIARE} de ziare — ${PRET} lei`,
  description:
    `Publicăm articolul firmei tale în ${TOTAL_ZIARE} de ziare online din toată România, în maximum 12 ore lucrătoare. ` +
    `Text diferit pe fiecare publicație, linkuri permanente, raport PDF cu toate aparițiile. ${PRET} lei, factură prin ordin de plată.`,
  keywords: [
    'comunicat de presă', 'distribuție comunicate de presă', 'advertorial',
    'articol în ziare', 'apariții în presă', 'publicare comunicat presă România',
    'campanie PR', 'presa despre noi', 'advertorial online', 'promovare firmă în presă',
  ],
  openGraph: {
    title: `Articolul firmei tale în ${TOTAL_ZIARE} de ziare — ${PRET} lei`,
    description: `Publicare în maximum 12 ore lucrătoare. Text diferit pe fiecare ziar. Raport cu toate linkurile. Factură prin ordin de plată.`,
    url: '/comunicat-presa/',
    type: 'website',
  },
};

export default function ComunicatPresaPage() {
  const s = getSettings();
  // până când CUI / Reg. Com. / sediul sunt completate în admin → Setări,
  // nu afișăm valorile-șablon („ROxxxxxxxx”) pe o pagină de vânzare
  const dateFirmaCompletate = !/x{3,}/i.test(`${s.cui}${s.regcom}${s.adresa}`);
  const wa = s.whatsapp;
  const waHref = (text: string) =>
    wa ? `https://wa.me/${wa}?text=${encodeURIComponent(text)}` : '#comanda';
  const waPrincipal = waHref(
    `Bună ziua! Vreau articolul firmei mele în cele ${TOTAL_ZIARE} de ziare (${PRET} lei). Cum procedăm?`
  );
  const waIntrebare = waHref(
    `Bună ziua! Am o întrebare despre pachetul de ${PRET} lei — articol în ${TOTAL_ZIARE} de ziare.`
  );
  const mailHref =
    `mailto:${s.email}?subject=${encodeURIComponent(`Comandă articol în ${TOTAL_ZIARE} de ziare`)}` +
    `&body=${encodeURIComponent(
      'Bună ziua,\n\nVreau să public un articol în cele 50 de ziare.\n\nFirma: \nCUI: \nSubiectul articolului: \nSite: \n\nMulțumesc!'
    )}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Comunicat de presă în ${TOTAL_ZIARE} de ziare`,
    serviceType: 'Distribuție comunicate de presă',
    provider: { '@type': 'Organization', name: 'Sarami Media', url: 'https://sarami.ro' },
    areaServed: { '@type': 'Country', name: 'România' },
    offers: {
      '@type': 'Offer',
      price: PRET.replace('.', ''),
      priceCurrency: 'RON',
      availability: 'https://schema.org/InStock',
      url: 'https://sarami.ro/comunicat-presa/',
    },
  };
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* ── 1. HERO ─────────────────────────────────────────────── */}
      <section className="pr-hero">
        <div className="pr-aurora" aria-hidden="true">
          <span className="pr-blob b1" /><span className="pr-blob b2" /><span className="pr-blob b3" />
        </div>
        <div className="container pr-hero-in">
          <span className="pr-badge">📰 Comunicate de presă · Distribuție națională</span>
          <h1 className="pr-h1">
            Firma ta, în <span className="pr-num">{TOTAL_ZIARE}</span> de ziare.
            <br />
            <span className="pr-shimmer">{PRET} de lei.</span>
          </h1>
          <p className="pr-lead">
            Advertorial sau comunicat de presă, publicat în presa locală și națională în
            <strong> maximum 12 ore lucrătoare</strong>. Rămâne permanent. Primești lista cu toate
            cele {TOTAL_ZIARE} de linkuri — de pus pe site-ul tău, la „Apariții în presă”.
          </p>

          <div className="pr-trust">
            <span className="pr-dot" /> <strong>173.000+ cititori</strong> în ultimele 30 de zile în rețea
            <em>· date Google Analytics, {MASURAT_LA}</em>
          </div>

          <div className="pr-price-card gradient-ring">
            <div className="pr-price-top">
              <div>
                <span className="pr-price-label">Pachet complet, toate cele {TOTAL_ZIARE} de publicații</span>
                <div className="pr-price-val">
                  <b>{PRET}</b> <span>lei</span>
                </div>
                <span className="pr-price-note">preț final · fără abonament · factură fiscală</span>
              </div>
              <ul className="pr-price-list">
                <li>Publicare în maximum 12 ore lucrătoare</li>
                <li>Text rescris diferit pe fiecare ziar</li>
                <li>Raport PDF și Excel cu toate linkurile</li>
                <li>Promovare 3 zile pe Facebook, inclusă</li>
              </ul>
            </div>
            <div className="pr-cta-row" id="cta-hero">
              <a className="pr-btn pr-btn-wa" href={waPrincipal} target="_blank" rel="noopener noreferrer">
                💬 Comandă pe WhatsApp <ArrowIcon />
              </a>
              <a className="pr-btn pr-btn-ghost" href="#comanda">
                Completează formularul
              </a>
            </div>
            <p className="pr-pay">
              🧾 Plata se face prin <strong>ordin de plată</strong>, pe baza facturii fiscale — ca între firme.
              Nu lucrăm cu plata prin card.
            </p>
          </div>

          <a className="pr-anchor" href="#lista-ziare">
            Vezi cele {TOTAL_ZIARE} de ziare, înainte să comanzi ↓
          </a>
        </div>
      </section>

      {/* ── 2. VIDEO DE PREZENTARE ──────────────────────────────── */}
      <section className="section-tight">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="center" style={{ marginBottom: 20 }}>
            <span className="eyebrow">În 40 de secunde</span>
            <h2 className="h-lg">Cum arată <span className="grad-text">o campanie</span></h2>
          </div>
          <div className="pr-video reveal">
            <video
              src="/video/comunicat-presa.mp4"
              poster="/video/comunicat-presa-poster.jpg"
              controls
              playsInline
              preload="none"
            />
          </div>
        </div>
      </section>

      {/* ── 3. CIFRELE REȚELEI ──────────────────────────────────── */}
      <section className="section-tight">
        <div className="container">
          <div className="center" style={{ marginBottom: 26 }}>
            <span className="eyebrow">Verificabil</span>
            <h2 className="h-lg">Rețeaua, <span className="grad-text">în cifre măsurate</span></h2>
          </div>
          <div className="pr-stats reveal">
            {CIFRE.map(c => (
              <div className="pr-stat" key={c.eticheta}>
                <b data-count={c.val} data-suffix={c.sufix} data-group="">0</b>
                <span>{c.eticheta}</span>
              </div>
            ))}
          </div>
          <p className="pr-source">
            Google Analytics, Google Search Console și statisticile Meta ale publicațiilor, {MASURAT_LA}.
          </p>
        </div>
      </section>

      {/* ── 4. CE INCLUDE ───────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="center" style={{ marginBottom: 30 }}>
            <span className="eyebrow">Ce include</span>
            <h2 className="h-lg">Tot ce primești pentru <span className="grad-text">{PRET} de lei</span></h2>
          </div>
          <div className="pr-grid">
            {INCLUDE.map(i => (
              <div className="pr-card card reveal" key={i.titlu}>
                <span className="pr-ico" aria-hidden="true">{i.icon}</span>
                <h3>{i.titlu}</h3>
                <p>{i.text}</p>
              </div>
            ))}
          </div>
          <div className="pr-jump reveal">
            <span>Tot pachetul, {PRET} de lei. Fără abonament.</span>
            <a className="pr-btn pr-btn-wa" href={waPrincipal} target="_blank" rel="noopener noreferrer">
              💬 Comandă pe WhatsApp
            </a>
            <a className="pr-btn pr-btn-ghost" href="#comanda">Completează formularul</a>
          </div>
        </div>
      </section>

      {/* ── 5. CUM FUNCȚIONEAZĂ ─────────────────────────────────── */}
      <section className="section-tight pr-steps-wrap">
        <div className="container">
          <div className="center" style={{ marginBottom: 30 }}>
            <span className="eyebrow">Cum funcționează</span>
            <h2 className="h-lg">Trei pași până la <span className="grad-text">{TOTAL_ZIARE} de publicări</span></h2>
          </div>
          <div className="pr-steps">
            {PASI.map(p => (
              <div className="pr-step reveal" key={p.n}>
                <b>{p.n}</b>
                <h3>{p.titlu}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. LISTA CELOR 50 DE ZIARE ──────────────────────────── */}
      <section className="section" id="lista-ziare">
        <div className="container">
          <div className="center" style={{ marginBottom: 14 }}>
            <span className="eyebrow">Verifică singur</span>
            <h2 className="h-lg">Sunt <span className="grad-text">ziare adevărate</span></h2>
          </div>
          <p className="pr-intro">
            Fiecare ziar publică zilnic articole despre județul lui: primărie, școli, spital, sport,
            evenimente. Articolul tău apare între aceste știri, iar ziarul îl postează pe pagina lui
            de Facebook, ca pe oricare altul. Nu trebuie să ne crezi pe cuvânt — deschide orice ziar
            din listă și citește ce a apărut azi.
          </p>

          {/* capturi reale, făcute de pe prima pagină a fiecărei publicații */}
          <PresaGalerie />
          <p className="pr-source" style={{ marginBottom: 34 }}>
            Capturi de pe prima pagină a publicațiilor. Treci cu mouse-ul ca să se oprească banda,
            apoi dă click pe oricare ziar ca să-l deschizi.
          </p>

          {/* dovada de audiență, pe cel mai citit ziar din rețea */}
          <div className="pr-fb reveal">
            <div>
              <h3>Cel mai citit ziar din rețea, pe Facebook</h3>
              <p>
                Botoșani Expres, singur, a adunat peste <strong>3,4 milioane de afișări</strong> pe
                Facebook în ultimele 28 de zile. Articolul tău nu merge doar pe el — se distribuie pe
                paginile tuturor celor {TOTAL_ZIARE} de publicații.
              </p>
              <p className="pr-fb-note">
                Sursă: statisticile Meta ale paginii, {MASURAT_LA}.{' '}
                <a href="https://botosaniexpres.ro/" target="_blank" rel="noopener noreferrer nofollow">
                  Vezi ziarul live ↗
                </a>
              </p>
            </div>
            <div>
              <span className="pr-fb-big">3,4 mil.</span>
              <span style={{ color: '#c6dcff', fontSize: '.95rem' }}>
                afișări pe Facebook, în 28 de zile, pe o singură publicație
              </span>
              <div className="pr-fb-cifre">
                <div><b>46</b><span>pagini de Facebook în rețea</span></div>
                <div><b>37.323</b><span>urmăritori, însumat</span></div>
              </div>
            </div>
          </div>

          <div className="pr-jump reveal">
            <span>Vrei firma ta în toate {TOTAL_ZIARE}?</span>
            <a className="pr-btn pr-btn-wa" href={waPrincipal} target="_blank" rel="noopener noreferrer">
              💬 Comandă pe WhatsApp
            </a>
            <a className="pr-btn pr-btn-ghost" href="#comanda">Completează formularul</a>
          </div>

          <h3 className="center" style={{ margin: '44px 0 18px', fontSize: '1.15rem' }}>
            Lista completă a celor {TOTAL_ZIARE} de publicații
          </h3>
          <div className="pr-ziare reveal">
            {REGIUNI.map((r, i) => (
              <details key={r.titlu} open={i === 0}>
                <summary>
                  {r.titlu} <span>({r.ziare.length} publicații)</span>
                </summary>
                <ul>
                  {r.ziare.map(z => (
                    <li key={z.url}>
                      <a href={z.url} target="_blank" rel="noopener noreferrer nofollow">
                        <strong>{z.nume}</strong>
                        {z.judet && <em>{z.judet}</em>}
                        <span>DA {z.da}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="pr-source">
            DA = Domain Authority, scor Moz. Sunt fapte despre domenii, nu o promisiune de poziții în Google.
          </p>
        </div>
      </section>

      {/* ── 7. LA CE FOLOSEȘTE ──────────────────────────────────── */}
      <section className="section-tight">
        <div className="container">
          <div className="center" style={{ marginBottom: 30 }}>
            <span className="eyebrow">La ce folosește</span>
            <h2 className="h-lg">Pentru ce <span className="grad-text">cumpără oamenii</span> asta</h2>
          </div>
          <div className="cards-2">
            {FOLOSESTE.map(f => (
              <div className="card reveal" key={f.titlu}>
                <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>{f.titlu}</h3>
                <p style={{ color: 'var(--text-dim)' }}>{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. CE NU PROMITEM ───────────────────────────────────── */}
      <section className="section-tight">
        <div className="container" style={{ maxWidth: 940 }}>
          <div className="center" style={{ marginBottom: 14 }}>
            <span className="eyebrow">Fără surprize</span>
            <h2 className="h-lg">Ce <span className="grad-text">NU</span> îți promitem</h2>
          </div>
          <p className="pr-intro">
            Preferăm să știi dinainte ce cumperi, decât să afli după. Dacă cineva îți promite mai
            mult decât scrie aici, întreabă-l cum garantează.
          </p>
          <div className="pr-honest reveal">
            {NU_PROMITEM.map(n => (
              <div key={n.titlu}>
                <h3>{n.titlu}</h3>
                <p>{n.text}</p>
              </div>
            ))}
          </div>
          <div className="pr-promise reveal">
            <strong>Ce îți promitem, în schimb:</strong> {TOTAL_ZIARE} de publicații, în maximum 12 ore
            lucrătoare. Rămân permanent. Primești lista cu toate linkurile, în PDF și Excel.
          </div>
        </div>
      </section>

      {/* ── 9. ÎNTREBĂRI ────────────────────────────────────────── */}
      <section className="section-tight" id="intrebari">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="center" style={{ marginBottom: 10 }}>
            <span className="eyebrow">Întrebări</span>
            <h2 className="h-lg">Ce ne <span className="grad-text">întreabă toți</span></h2>
          </div>
          <Faq items={FAQ.map(f => ({ q: f.q, a: f.a }))} />
        </div>
      </section>

      {/* ── 10. COMANDĂ ─────────────────────────────────────────── */}
      <section className="section" id="comanda">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="center" style={{ marginBottom: 10 }}>
            <span className="eyebrow">Comandă</span>
            <h2 className="h-lg">
              {TOTAL_ZIARE} de ziare. 12 ore lucrătoare. <span className="grad-text">{PRET} de lei.</span>
            </h2>
            <p className="lead" style={{ marginTop: 10 }}>
              Completezi formularul, îți trimitem factura, plătești prin ordin de plată și publicăm.
              Sau, dacă îți e mai la îndemână, <a href={waPrincipal} target="_blank" rel="noopener noreferrer"><strong>scrie-ne direct pe WhatsApp</strong></a>.
            </p>
          </div>
          <div id="brief">
            <BriefForm
              formular="Comandă comunicat presă"
              serviciu={`Articol în ${TOTAL_ZIARE} de ziare — ${PRET} lei`}
              mesajLabel="Subiectul articolului *"
              mesajPlaceholder="Despre ce vrei să fie articolul? Dacă ai textul scris, îl poți trimite după, pe email sau WhatsApp."
              canalLabel="Cum vrei să te contactăm? *"
              canalPlaceholder="Alege cum ținem legătura"
              submitLabel={`Trimite comanda — ${PRET} lei`}
              succesTitlu="Comanda ta a ajuns la noi!"
              nota="* câmpuri obligatorii. Îți trimitem factura fiscală pe email, de obicei în aceeași zi lucrătoare. Plata se face prin ordin de plată."
              fields={[
                { name: 'firma', label: 'Denumirea firmei *', type: 'text', required: true, placeholder: 'ex. Exemplu Construct S.R.L.' },
                { name: 'cui', label: 'CUI *', type: 'text', required: true, placeholder: 'ex. 46466484' },
                { name: 'site', label: 'Site-ul firmei', type: 'text', placeholder: 'https://...' },
                {
                  name: 'ritm', label: 'În cât timp vrei să apară *', type: 'select', required: true,
                  options: [
                    'Rapid — în 12 ore lucrătoare',
                    'Întins pe 3 zile — ca un flux de presă',
                    'Întins pe 2 săptămâni — pentru SEO',
                  ],
                },
                {
                  name: 'articol', label: 'Articolul *', type: 'select', required: true,
                  options: ['Îl am scris, îl trimit eu', 'Scrieți-l voi, pe baza temei (inclus în preț)'],
                },
                {
                  name: 'ziarFb', label: 'Pe ce ziar vrei promovarea pe Facebook (3 zile, inclusă) *',
                  type: 'select', required: true, full: true,
                  options: ZIARE_FB,
                },
                {
                  name: 'optiuni', label: 'Opțiuni', type: 'checkboxes', full: true,
                  options: [
                    'Vreau linkurile marcate rel="sponsored"',
                    'NU vreau distribuire pe paginile de Facebook',
                    `Articolul e despre cazino, pariuri sau iGaming (tarif ${PRET_CAZINO} lei)`,
                  ],
                },
              ]}
            />
          </div>

          <div className="pr-alt">
            <span>Preferi altfel?</span>
            <a className="pr-btn pr-btn-wa" href={waIntrebare} target="_blank" rel="noopener noreferrer">
              💬 Scrie-ne pe WhatsApp
            </a>
            <a className="pr-btn pr-btn-ghost" href={mailHref}>
              ✉️ Trimite-ne un email
            </a>
          </div>

          <div className="pr-firma">
            <h3>Firma care emite factura</h3>
            {dateFirmaCompletate ? (
              <dl>
                <div><dt>Denumire</dt><dd>{s.firma}</dd></div>
                <div><dt>CUI</dt><dd>{s.cui}</dd></div>
                <div><dt>Reg. Com.</dt><dd>{s.regcom}</dd></div>
                <div><dt>Sediu</dt><dd>{s.adresa}</dd></div>
              </dl>
            ) : (
              <dl><div><dt>Denumire</dt><dd>{s.firma}</dd></div></dl>
            )}
            <p>
              Plata se face exclusiv prin ordin de plată, pe baza facturii fiscale.
              Vezi și <Link href="/termeni-si-conditii">termenii și condițiile</Link>.
            </p>
          </div>
        </div>
      </section>

      <LpSticky label={`Comandă — ${PRET} lei`} href="#comanda" />
    </>
  );
}
