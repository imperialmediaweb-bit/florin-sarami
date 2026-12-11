/**
 * Datele ofertei de comunicate de presă (landing page /comunicat-presa).
 *
 * Cifrele rețelei sunt măsurate (Google Analytics, Google Search Console,
 * statistici Meta) la data din `MASURAT_LA`. Când se actualizează, se schimbă
 * aici într-un singur loc și se reflectă peste tot în pagină.
 */

export const PRET = '500';
export const PRET_CAZINO = '1.000';
export const MASURAT_LA = '26 noiembrie 2026';

export type Ziar = { nume: string; judet?: string; url: string; da: number };
export type Regiune = { titlu: string; ziare: Ziar[] };

export const REGIUNI: Regiune[] = [
  {
    titlu: 'Publicații naționale',
    ziare: [
      { nume: 'AcuNews', url: 'https://acunews.ro/', da: 36 },
      { nume: 'Diaspora News', url: 'https://diasporanews.ro/', da: 36 },
      { nume: 'Epoch Daily', url: 'https://epochdaily.ro/', da: 37 },
      { nume: 'Legio News', url: 'https://legionews.ro/', da: 35 },
      { nume: 'Lider News', url: 'https://lidernews.ro/', da: 37 },
      { nume: 'Metro News', url: 'https://metronews.ro/', da: 37 },
      { nume: 'Point News', url: 'https://pointnews.ro/', da: 37 },
      { nume: 'România Expres', url: 'https://romaniaexpres.ro/', da: 37 },
      { nume: 'România Leak', url: 'https://romanialeak.ro/', da: 37 },
    ],
  },
  {
    titlu: 'Regiunea Moldova',
    ziare: [
      { nume: 'Bacău Expres', judet: 'Bacău', url: 'https://bacauexpress.ro/', da: 36 },
      { nume: 'Botoșani Expres', judet: 'Botoșani', url: 'https://botosaniexpres.ro/', da: 37 },
      { nume: 'Brăila Expres', judet: 'Brăila', url: 'https://brailaexpres.ro/', da: 35 },
      { nume: 'Buzău Expres', judet: 'Buzău', url: 'https://buzauexpres.ro/', da: 36 },
      { nume: 'Galați Expres', judet: 'Galați', url: 'https://galatiexpres.ro/', da: 36 },
      { nume: 'Iași Expres', judet: 'Iași', url: 'https://iasiexpres.ro/', da: 36 },
      { nume: 'Neamț Expres', judet: 'Neamț', url: 'https://neamtexpres.ro/', da: 36 },
      { nume: 'Suceava Expres', judet: 'Suceava', url: 'https://suceavaexpres.ro/', da: 38 },
      { nume: 'Vaslui Expres', judet: 'Vaslui', url: 'https://vasluiexpres.ro/', da: 37 },
      { nume: 'Vrancea Expres', judet: 'Vrancea', url: 'https://vranceaexpres.ro/', da: 37 },
    ],
  },
  {
    titlu: 'Regiunea Transilvania',
    ziare: [
      { nume: 'Alba Expres', judet: 'Alba', url: 'https://albaexpres.ro/', da: 36 },
      { nume: 'Bihor Expres', judet: 'Bihor', url: 'https://bihorexpres.ro/', da: 35 },
      { nume: 'Bistrița Expres', judet: 'Bistrița-Năsăud', url: 'https://bistrita-nasaudexpres.ro/', da: 36 },
      { nume: 'Brașov Expres', judet: 'Brașov', url: 'https://brasovexpress.ro/', da: 36 },
      { nume: 'Cluj Expres', judet: 'Cluj', url: 'https://clujexpres.ro/', da: 37 },
      { nume: 'Covasna Expres', judet: 'Covasna', url: 'https://covasnaexpres.ro/', da: 35 },
      { nume: 'Harghita Expres', judet: 'Harghita', url: 'https://harghitaexpres.ro/', da: 37 },
      { nume: 'Hunedoara Expres', judet: 'Hunedoara', url: 'https://hunedoaraexpres.ro/', da: 35 },
      { nume: 'Maramureș Expres', judet: 'Maramureș', url: 'https://maramuresexpres.ro/', da: 37 },
      { nume: 'Mureș Expres', judet: 'Mureș', url: 'https://muresexpres.ro/', da: 37 },
      { nume: 'Satu Mare Expres', judet: 'Satu Mare', url: 'https://satu-marexpres.ro/', da: 35 },
      { nume: 'Sălaj Expres', judet: 'Sălaj', url: 'https://salajexpress.ro/', da: 36 },
    ],
  },
  {
    titlu: 'Regiunea Muntenia',
    ziare: [
      { nume: 'Argeș Expres', judet: 'Argeș', url: 'https://argesexpress.ro/', da: 36 },
      { nume: 'București Expres', judet: 'București', url: 'https://bucurestiexpres.ro/', da: 36 },
      { nume: 'Călărași Expres', judet: 'Călărași', url: 'https://calarasiexpres.ro/', da: 36 },
      { nume: 'Constanța Expres', judet: 'Constanța', url: 'https://xn--constanaexpres-mbf.ro/', da: 34 },
      { nume: 'Dâmbovița Expres', judet: 'Dâmbovița', url: 'https://dambovitaexpress.ro/', da: 36 },
      { nume: 'Giurgiu Expres', judet: 'Giurgiu', url: 'https://giurgiuexpres.ro/', da: 37 },
      { nume: 'Ialomița Expres', judet: 'Ialomița', url: 'https://ialomitaexpres.ro/', da: 35 },
      { nume: 'Ilfov Expres', judet: 'Ilfov', url: 'https://ilfovexpres.ro/', da: 36 },
      { nume: 'Prahova Expres', judet: 'Prahova', url: 'https://prahovaexpres.ro/', da: 37 },
      { nume: 'Teleorman Expres', judet: 'Teleorman', url: 'https://teleormanexpres.ro/', da: 35 },
      { nume: 'Tulcea Expres', judet: 'Tulcea', url: 'https://tulceaexpres.ro/', da: 37 },
    ],
  },
  {
    titlu: 'Regiunea Banat și Oltenia',
    ziare: [
      { nume: 'Arad Expres', judet: 'Arad', url: 'https://aradexpres.ro/', da: 36 },
      { nume: 'Caraș-Severin Expres', judet: 'Caraș-Severin', url: 'https://caras-severinexpres.ro/', da: 36 },
      { nume: 'Dolj Expres', judet: 'Dolj', url: 'https://doljexpres.ro/', da: 37 },
      { nume: 'Gorj Expres', judet: 'Gorj', url: 'https://gorjexpres.ro/', da: 36 },
      { nume: 'Mehedinți Expres', judet: 'Mehedinți', url: 'https://mehedintiexpres.ro/', da: 35 },
      { nume: 'Olt Expres', judet: 'Olt', url: 'https://oltexpres.ro/', da: 37 },
      { nume: 'Timiș Expres', judet: 'Timiș', url: 'https://xn--timiexpres-xxd.ro/', da: 33 },
      { nume: 'Vâlcea Expres', judet: 'Vâlcea', url: 'https://valceaexpres.ro/', da: 20 },
    ],
  },
];

export const TOTAL_ZIARE = REGIUNI.reduce((n, r) => n + r.ziare.length, 0);

/**
 * Opțiunile pentru „pe ce ziar vrei promovarea plătită pe Facebook, 3 zile”.
 * Prima variantă e pentru clientul care nu are o preferință.
 */
export const ZIARE_FB: string[] = [
  'Alegeți voi ziarul potrivit',
  ...REGIUNI.flatMap(r => r.ziare.map(z => (z.judet ? `${z.nume} (${z.judet})` : `${z.nume} (național)`))),
];

/**
 * Capturi făcute direct de pe prima pagină a publicațiilor, ca dovadă că
 * sunt ziare active, nu site-uri goale. Fișierele stau în /public/presa.
 */
export type Captura = { fisier: string; nume: string; url: string };

export const CAPTURI: Captura[] = [
  { fisier: 'botosaniexpres', nume: 'Botoșani Expres', url: 'https://botosaniexpres.ro/' },
  { fisier: 'galatiexpres', nume: 'Galați Expres', url: 'https://galatiexpres.ro/' },
  { fisier: 'iasiexpres', nume: 'Iași Expres', url: 'https://iasiexpres.ro/' },
  { fisier: 'bucurestiexpres', nume: 'București Expres', url: 'https://bucurestiexpres.ro/' },
  { fisier: 'brasovexpress', nume: 'Brașov Expres', url: 'https://brasovexpress.ro/' },
  { fisier: 'timisexpres', nume: 'Timiș Expres', url: 'https://xn--timiexpres-xxd.ro/' },
  { fisier: 'constantaexpres', nume: 'Constanța Expres', url: 'https://xn--constanaexpres-mbf.ro/' },
  { fisier: 'suceavaexpres', nume: 'Suceava Expres', url: 'https://suceavaexpres.ro/' },
  { fisier: 'doljexpres', nume: 'Dolj Expres', url: 'https://doljexpres.ro/' },
  { fisier: 'muresexpres', nume: 'Mureș Expres', url: 'https://muresexpres.ro/' },
  { fisier: 'romaniaexpres', nume: 'România Expres', url: 'https://romaniaexpres.ro/' },
  { fisier: 'acunews', nume: 'AcuNews', url: 'https://acunews.ro/' },
  { fisier: 'vranceaexpres', nume: 'Vrancea Expres', url: 'https://vranceaexpres.ro/' },
  { fisier: 'aradexpres', nume: 'Arad Expres', url: 'https://aradexpres.ro/' },
  { fisier: 'prahovaexpres', nume: 'Prahova Expres', url: 'https://prahovaexpres.ro/' },
  { fisier: 'albaexpres', nume: 'Alba Expres', url: 'https://albaexpres.ro/' },
  { fisier: 'bihorexpres', nume: 'Bihor Expres', url: 'https://bihorexpres.ro/' },
  { fisier: 'harghitaexpres', nume: 'Harghita Expres', url: 'https://harghitaexpres.ro/' },
  { fisier: 'maramuresexpres', nume: 'Maramureș Expres', url: 'https://maramuresexpres.ro/' },
  { fisier: 'oltexpres', nume: 'Olt Expres', url: 'https://oltexpres.ro/' },
  { fisier: 'bacauexpress', nume: 'Bacău Expres', url: 'https://bacauexpress.ro/' },
  { fisier: 'neamtexpres', nume: 'Neamț Expres', url: 'https://neamtexpres.ro/' },
  { fisier: 'vasluiexpres', nume: 'Vaslui Expres', url: 'https://vasluiexpres.ro/' },
];

/** Cifre măsurate ale rețelei de publicații. */
export const CIFRE = [
  { val: 173030, sufix: '', eticheta: 'cititori în ultimele 30 de zile' },
  { val: 15460, sufix: '+', eticheta: 'articole publicate pe lună' },
  { val: 46, sufix: '', eticheta: 'pagini de Facebook, 37.323 urmăritori' },
  { val: 515, sufix: '', eticheta: 'articole noi pe zi în rețea' },
];

export const INCLUDE = [
  {
    icon: '📰',
    titlu: '50 de publicații, dintr-o singură comandă',
    text: '41 de ziare locale, câte unul pentru fiecare județ, plus 9 publicații naționale. Un singur articol, trimis o singură dată.',
  },
  {
    icon: '♾️',
    titlu: 'Rămâne permanent',
    text: 'Nu expiră ca o reclamă plătită. Peste doi ani articolul e la aceeași adresă și linkurile funcționează la fel.',
  },
  {
    icon: '✍️',
    titlu: 'Text diferit pe fiecare ziar',
    text: 'Nu 50 de copii și nici 10 cuvinte schimbate: fiecare publicație primește articolul rescris complet, cu alt titlu, cu același mesaj și aceleași date de contact.',
  },
  {
    icon: '🔗',
    titlu: 'Până la 3 linkuri către site-ul tău',
    text: 'Din fiecare articol, cu textul ales de tine. Permanente și fără atribute care le anulează. La cerere, marcate rel="sponsored", cum recomandă Google.',
  },
  {
    icon: '📄',
    titlu: 'Raport cu toate linkurile',
    text: 'Primești pe email toate cele 50 de adrese, în PDF și Excel. Le pui pe site la „Apariții în presă” sau le trimiți partenerilor.',
  },
  {
    icon: '📱',
    titlu: 'Distribuire pe Facebook',
    text: 'Publicațiile își postează articolul pe paginile lor de Facebook, fără cost suplimentar. Poți refuza distribuirea, dacă vrei doar publicarea pe site.',
  },
  {
    icon: '🚀',
    titlu: 'Promovat 3 zile pe Facebook',
    text: 'Pe lângă postarea de pe pagina ziarului, articolul primește și reclamă plătită timp de 3 zile, pe ziarul pe care îl alegi tu. Inclus în preț.',
  },
  {
    icon: '🖼️',
    titlu: 'Până la 3 poze',
    text: 'Trimiți până la 3 imagini, dintre care una devine imaginea principală a articolului. Dacă nu ai, publicăm fără.',
  },
  {
    icon: '⏱️',
    titlu: 'În 12 ore lucrătoare — sau în ritmul ales de tine',
    text: 'Implicit, maximum 12 ore lucrătoare de la confirmarea plății. Dacă e pentru SEO, alegi să apară întins pe 3 zile sau pe 2 săptămâni.',
  },
];

export const PASI = [
  {
    n: '1',
    titlu: 'Ne scrii pe WhatsApp sau completezi formularul',
    text: 'Ne spui datele firmei, subiectul articolului și pozele. Nu ai articol scris? Îl scriem noi, inclus în preț — îl citești și îl poți modifica înainte de publicare.',
  },
  {
    n: '2',
    titlu: 'Primești factura și plătești prin ordin de plată',
    text: `Îți trimitem factura fiscală pe email. Plătești prin bancă, ca între firme — fără card, fără abonament. ${PRET} lei, preț final.`,
  },
  {
    n: '3',
    titlu: 'Publicăm și primești raportul',
    text: 'În maximum 12 ore lucrătoare de la încasare, articolul e live în toate cele 50 de ziare. Primești lista cu fiecare link, în PDF și Excel.',
  },
];

export const FOLOSESTE = [
  {
    titlu: 'Dosare de finanțare și licitații',
    text: 'Unde se cere „apariții în presă”, ai 50 — fiecare cu link către articol.',
  },
  {
    titlu: 'Pagina „Presa despre noi”',
    text: '50 de apariții de pus pe site-ul tău. Cântărește altfel decât ce scrii singur despre tine.',
  },
  {
    titlu: 'Credibilitate în fața băncilor și partenerilor',
    text: 'Când cineva îți caută firma înainte să semneze, găsește articole în publicații, nu doar site-ul tău.',
  },
  {
    titlu: 'Lansări, deschideri, aniversări',
    text: 'Un anunț care rămâne consemnat undeva, nu doar o postare care coboară în feed.',
  },
];

export const NU_PROMITEM = [
  {
    titlu: 'Nu-ți promitem prima pagină în Google',
    text: 'Trimitem articolele la indexare în ziua publicării, dar când și dacă apar în căutări decide Google. Cine îți garantează poziții nu spune adevărul.',
  },
  {
    titlu: 'Nu-ți promitem mii de vizitatori',
    text: 'Un articol de presă aduce notorietate, nu trafic — la fel și la publicațiile care cer 4.500 de lei. Dacă ce cauți sunt vizitatori pe site, ai nevoie de o campanie de reclamă, și ți-o spunem din start.',
  },
  {
    titlu: 'Nu-ți promitem clienți sau vânzări',
    text: 'Ne obligăm să publicăm articolul în cele 50 de publicații și să-ți dăm lista cu toate linkurile — atât. Nu promitem poziții în Google, nici creșterea vreunui indicator SEO.',
  },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: 'Cum plătesc și primesc factură?',
    a: `Prin ordin de plată, ca între firme. După ce stabilim comanda, îți trimitem factura fiscală pe email, iar contabilitatea ta plătește pe baza ei. Nu lucrăm cu plata prin card. ${PRET} lei este prețul final.`,
  },
  {
    q: 'E același articol copiat pe toate ziarele?',
    a: 'Nu e copiat și nu schimbăm doar câteva cuvinte. Fiecare ziar primește articolul rescris complet: alt titlu, altă introducere, altă formulare și altă ordine a paragrafelor, altă adresă. Rămân neschimbate doar lucrurile care trebuie: mesajul, numele, cifrele, prețurile, citatele, datele de contact și linkurile către site-ul tău. Dacă vrei textul identic peste tot (comunicat oficial, text aprobat juridic), ne spui și îl publicăm neschimbat.',
  },
  {
    q: 'Sunt ziare reale sau site-uri fantomă?',
    a: 'Fiecare publică zilnic articole despre județul lui — peste 15.460 de articole pe lună în toată rețeaua — plus pagina de Facebook unde își postează articolele: 46 de pagini, cu 37.323 de urmăritori. Cel mai simplu e să verifici singur: lista completă e mai sus, deschide orice ziar și citește ce a apărut azi.',
  },
  {
    q: 'Sunt ziare tipărite sau site-uri online?',
    a: 'Online — 50 de site-uri de știri, câte unul pentru fiecare județ, plus cele naționale. Avantajul față de tipărit: un articol din ziarul de hârtie se citește o zi și dispare, pe când al tău rămâne online permanent, la aceeași adresă, și poate fi arătat oricând.',
  },
  {
    q: 'Îmi aduce vizitatori pe site?',
    a: 'Puțini, și îți spunem asta dinainte. Un advertorial nu aduce trafic — nici la noi, nici la o publicație națională de 4.500 de lei. Aduce prezență: apari, rămâi, poți arăta. În plus, promovăm postarea cu articolul tău 3 zile prin reclamă pe Facebook, pe ziarul ales de tine.',
  },
  {
    q: 'Primesc backlinkuri? Mă ajută la SEO?',
    a: 'Primești până la 3 linkuri către site-ul tău din fiecare articol, de pe 50 de publicații de presă diferite — permanente și fără atribute care le anulează. Textul linkului variază de la un ziar la altul, iar articolele pot apărea întinse pe 2 săptămâni, nu toate în aceeași zi. Ce nu-ți promitem sunt poziții în Google: asta o decide Google, nu noi.',
  },
  {
    q: 'Pot cere linkuri marcate „sponsored”, după regulile Google?',
    a: 'Da. Ne spui la comandă și toate linkurile către site-ul tău, pe toate cele 50 de ziare, primesc eticheta rel="sponsored", cum recomandă Google pentru articolele plătite. Cititorii nu văd nicio diferență.',
  },
  {
    q: 'Pot alege în cât timp apar articolele?',
    a: 'Da. Rapid, în 12 ore lucrătoare, pentru comunicate, evenimente și lansări. Întins pe 3 zile, pentru prezență în presă. Sau întins pe 2 săptămâni, dacă e pentru SEO și linkuri. Prețul e același.',
  },
  {
    q: 'Pot să-mi scriu eu articolul?',
    a: 'Da, iar asta e varianta recomandată. Trimiți textul tău, până la 3 poze și până la 3 linkuri. Dacă preferi, îl redactăm noi pe baza temei tale, fără cost suplimentar — îl citești și îl poți modifica înainte de publicare.',
  },
  {
    q: 'Articolele sunt scrise cu AI?',
    a: 'Rescrierea pentru fiecare ziar se face cu ajutorul AI, sub coordonare umană — de aceea fiecare publicație primește altă variantă, nu aceeași copiată de 50 de ori. Google nu penalizează un text pentru că a fost scris cu AI; spune explicit că nu contează cum a fost făcut, ci ce este.',
  },
  {
    q: 'Ce fel de conținut acceptați?',
    a: 'Conținut comercial legal: lansări de produs, comunicate, advertoriale, articole de brand. Nu publicăm articole despre cauzele sau tratarea bolilor — inclusiv cancer sau afecțiuni grave — nici produse sau terapii prezentate ca alternativă la tratamentul medical, și nici atacuri la persoană.',
  },
  {
    q: 'Cât costă pentru cazino, pariuri sau iGaming?',
    a: `Conținutul din zona iGaming are cerințe suplimentare de conformitate (ONJN, mențiuni despre joc responsabil) și un risc editorial mai mare pentru publicații. Tariful este ${PRET_CAZINO} lei. Ne spui din start dacă articolul intră în această categorie.`,
  },
  {
    q: 'Ce se întâmplă dacă articolul nu poate fi publicat?',
    a: 'Dacă îl refuzăm noi la verificare, din alt motiv decât o declarație falsă, primești banii înapoi integral în 3 zile lucrătoare.',
  },
  {
    q: 'Articolele rămân online permanent?',
    a: 'Da. Nu se șterg după o perioadă, nu expiră și nu plătești nimic ca să rămână. Linkurile din raport funcționează și peste ani.',
  },
  {
    q: 'E legal? Trebuie să scrie undeva că e publicitate?',
    a: 'Da, e perfect legal — este publicitate în presă, cum cumpără orice firmă. Articolul apare ca material redacțional, nu ca banner. Pentru conținutul care trebuie marcat prin lege (politic, iGaming) punem mențiunea cerută. Emitem factură fiscală și, la cerere, contract de prestări servicii.',
  },
  {
    q: 'Cât durează de când plătesc până apar articolele?',
    a: 'Maximum 12 ore lucrătoare de la confirmarea încasării și de la primirea materialelor. La plata prin ordin de plată, cronometrul pornește după ce vedem banii în extras — câteva ore lucrătoare, în funcție de bancă. Comanda trimisă seara sau în weekend intră a doua zi lucrătoare.',
  },
  {
    q: 'Pot vedea un exemplu înainte să plătesc?',
    a: 'Da. Lista celor 50 de publicații e chiar pe această pagină — deschide oricare ziar și citește ce a apărut azi. Dacă vrei să vezi și un articol publicat, sau cum arată raportul final, scrie-ne pe WhatsApp și ți le trimitem înainte să comanzi.',
  },
  {
    q: 'Ce se întâmplă dacă nu-mi place textul scris de voi?',
    a: 'Îl citești înainte de publicare și ne spui ce vrei schimbat. Nu publicăm nimic fără acordul tău. O rundă de corecturi e inclusă, iar la ajustările mici de după livrare te ajutăm oricum.',
  },
  {
    q: 'Trebuie să plătesc tot înainte?',
    a: 'Da, publicarea pornește după încasare. Primești factura fiscală pe email imediat ce stabilim comanda, iar contabilitatea ta plătește pe baza ei. Nu-ți cerem nimic înainte să ai factura în mână.',
  },
  {
    q: 'Sunt agenție. Pot comanda pentru clientul meu?',
    a: 'Da, și o fac multe agenții. Factura o emitem pe firma ta, raportul îl primești tu și îl trimiți mai departe sub numele tău. Dacă ai mai mulți clienți pe lună, scrie-ne — discutăm un tarif pe volum.',
  },
  {
    q: 'Pot publica doar pe un singur ziar, nu pe toate 50?',
    a: 'Da, se poate. Scrie-ne pe WhatsApp ce județ te interesează și îți spunem tariful pentru o singură publicație. Pachetul de pe această pagină acoperă însă toate cele 50 și iese mult mai ieftin pe publicație.',
  },
  {
    q: 'Ce date îmi trebuie ca să comand?',
    a: 'Denumirea firmei și CUI-ul, pentru factură. Apoi articolul sau tema lui, până la 3 poze și până la 3 linkuri către site-ul tău. Atât — restul facem noi.',
  },
];
