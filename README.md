# ReflectionTalks

Site-ul ReflectionTalks (Sabina Oulham), refăcut în React 19 + TypeScript + Vite.
Codul aplicației e în [`reflection_talks/`](reflection_talks/) — vezi README-ul de acolo
pentru structură și rulare locală.

## Deploy

La fiecare push pe `main`, workflow-ul `.github/workflows/deploy.yml` face build și
publică site-ul pe GitHub Pages: https://ochianiulian.github.io/ReflectionTalks/

Variantele de design stau pe ramuri `varianta-<nume>` și se publică lângă site, la
`https://ochianiulian.github.io/ReflectionTalks/<nume>/` (ex. `varianta-lumina` → `/lumina/`).
Pages acceptă publicări doar de pe `main`, așa că un push pe o variantă repornește publicarea
de pe `main`, care construiește site-ul și toate variantele odată.

O singură dată, în repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
