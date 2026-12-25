# ReflectionTalks — Sabina Oulham

Recreare în React a site-ului [reflectiontalks.my.canva.site](https://reflectiontalks.my.canva.site/),
construită cu **React 19 + TypeScript + Vite + React Router**.

Direcția vizuală este „de la întuneric la lumină”: fiecare pagină începe în seară (maro închis)
și trece în lumină (ivory). Titluri drepte în Cormorant Garamond, text în Figtree, butoane
calme (maro pe deschis, crem pe închis), poze dreptunghiulare decupate strâns ca pe Canva,
fără gradiente decorative și fără litere înclinate.

**Conceptul: râul.** Site-ul e o călătorie de la seară la dimineață, nu o colecție de pagini cu meniu:

- Home: peisajul → cele 3 întrebări ale Sabinei, toate deodată, lângă peisaj → răspunsul ei, în lumină
  → cele 4 opriri ca 4 carduri mari, cu râul curgând printre ele → primul pas, apelul gratuit;
  derularea e normală peste tot, nimic nu blochează pagina;
- animațiile, puține și discrete: GSAP (ScrollTrigger, SplitText) și Lenis pentru derularea fină; fără ele când
  vizitatorul a cerut mișcare redusă;
- în loc de meniu, „The river” deschide harta site-ului, cu „You are here”;
- la click pe o oprire, poza ei crește în primul ecran al paginii noi (View Transitions;
  în browserele fără ele, pagina se schimbă simplu);
- fiecare pagină se termină cu „Next on the river”;
- butonul „Book a free call” stă mereu jos în dreapta și deschide o fereastră peste pagină.

**Programările** se configurează în `booking`, în `src/data/content.ts`: linkul de Calendly pentru
apelul gratuit și ID-urile formularelor Tally pentru Destiny și pentru trajectoriile 1:1. Cât timp
sunt goale, fereastra oferă email-ul. Textele de confirmat cu Sabina sunt marcate cu ⚠️ în același fișier.

## Pagini

| Rută         | Pagina                      |
| ------------ | --------------------------- |
| `/`          | Home (Welcome)              |
| `/gifts`     | My Gifts to You (1:1)       |
| `/destiny`   | Your Next Destiny           |
| `/community` | Our Community               |
| `/story`     | My Story (My Lifepath)      |
| `/podcast`   | My PodcastTalks (subsol)    |
| `/contact`   | Get in Touch (subsol)       |

## Rulare locală

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # verifică tipurile și generează build-ul în dist/
npm run preview  # servește local build-ul din dist/
npm run lint     # rulează oxlint
```

## Structura proiectului

```
src/
  data/content.ts     ← TOT conținutul: texte, prețuri, emailuri, imagini (cu focus/zoom)
  components/         ← Header, Footer, PageHero, CheckInBand, Spiral (logo SVG), PhotoImg
  pages/              ← câte o componentă pe pagină
  index.css           ← paletă, tonuri de secțiune, butoane, animații
  App.css             ← stilurile componentelor + responsive
public/
  images/             ← pozele site-ului (WebP) și semnătura (PNG)
```

## Deploy

Site-ul se publică automat pe GitHub Pages la fiecare push pe `main`
(`.github/workflows/deploy.yml` din rădăcina repo-ului). Workflow-ul setează `VITE_BASE`
la `/<repo>/`, iar build-ul copiază `index.html` în `404.html`, ca linkurile directe
(ex. `/ReflectionTalks/gifts`) să funcționeze. Local, `VITE_BASE` lipsește și site-ul
rulează de la `/`.

Ramurile `varianta-<nume>` se publică și ele, la `/<repo>/<nume>/`: un push pe una dintre
ele repornește publicarea de pe `main`, care le construiește pe toate (vezi README-ul din rădăcină).

## Înainte de lansare

- **Datele din Destiny Program** („We take off in January”, early-bird până la 1 December)
  sunt preluate ca atare — actualizează-le în `content.ts`.
- **Rezervările** se deschid într-o fereastră pe pagină: Calendly pentru apelul gratuit, Tally
  pentru înscrieri. Pune linkurile în `booking` din `content.ts`; până atunci fereastra arată
  pașii și un link de email.
