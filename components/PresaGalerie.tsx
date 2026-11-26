import { CAPTURI } from '@/lib/presa';

/**
 * Banda cu capturi reale ale publicațiilor, făcute de pe site-urile lor.
 * Două rânduri care curg în sens opus; se opresc la hover, ca să se poată
 * da click pe oricare ziar. Pe telefon animația e oprită și banda se
 * derulează cu degetul.
 */
export default function PresaGalerie() {
  const jumatate = Math.ceil(CAPTURI.length / 2);
  const randuri = [CAPTURI.slice(0, jumatate), CAPTURI.slice(jumatate)];

  return (
    <div className="pr-marquee-wrap">
      {randuri.map((rand, i) => (
        <div className={`pr-marquee${i === 1 ? ' rev' : ''}`} key={i}>
          {/* lista e dublată, ca banda să curgă fără întrerupere */}
          <div className="pr-marquee-track">
            {[...rand, ...rand].map((z, k) => (
              <a
                className="pr-shot"
                key={`${z.fisier}-${k}`}
                href={z.url}
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-hidden={k >= rand.length ? true : undefined}
                tabIndex={k >= rand.length ? -1 : undefined}
              >
                <img
                  src={`/presa/${z.fisier}.jpg`}
                  alt={`Prima pagină a publicației ${z.nume}`}
                  width={560}
                  height={317}
                  loading="lazy"
                />
                <span className="pr-shot-bar">
                  <b>{z.nume}</b>
                  <em>deschide ziarul ↗</em>
                </span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
