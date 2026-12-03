# Plan – Musik Maus

Responsiv sajt i ren HTML + CSS (plus en liten JS-fil för overlays och formulär), byggd utifrån Figma-filen **Musik Maus**, *Page 1*. Sajten ska följa designen exakt.

## Underlag från Figma

| Vad | Värde |
| --- | --- |
| Sidor | Home, About me, Book a session, Prices, Contact |
| Språk | Engelska (EN) och tyska (DE), en frame per språk |
| Desktop-frames | 1440 px breda (Home 1024 hög, undersidor 908 hög) |
| Mobil-frames | 402 px breda (Home 874 hög, undersidor 812 hög) |
| Typsnitt | Indie Flower Regular (rubriker, nav, språkväxlare). Brödtext och formulär: kontrolleras i steg 1 |
| Textstorlekar (desktop) | Titel 64 px, nav 32 px, undertitel och språkväxlare 24 px |
| Färger | Text `#030303` / svart, inaktivt språk `rgba(3,3,3,0.6)`, bakgrund `#FFFFFF` |
| Grid Home (desktop) | 6 kolumner × 3 rader, gap 88 px, padding 36/64/80/64 px |
| Grafik | Handritade SVG:er: mus med radio, ikoner (tavla, kalender, mus med mynt, kuvert), klotter i bakgrunden, avdelare, metronom m.fl. |
| Animation (Home) | Intro 1,7 s, en gång: bakgrundsklottret glider upp, står still, glider ner igen. Sedan tonas hero, navigation och språkväxlare in |

## Beslut

- **Mapp och repo:** egen mapp `Graphic Design Projects/Musik Maus` med eget git-repo. Commit efter planen och efter varje steg.
- **Språk:** båda språken som separata sidor, `/en/` och `/de/`. Länkarna *deutsch / english* växlar mellan dem. `index.html` i roten skickar vidare till `/en/` (förslag: `/de/` om webbläsaren är tysk, kan ändras).
- **Undersidor:** öppnas som **overlay ovanpå startsidan**, X stänger. Varje overlay får en egen adress (`#about`, `#book`, `#prices`, `#contact`) så att länkar går att dela och bakåtknappen fungerar. Esc stänger, fokus flyttas in i overlayen och tillbaka när den stängs. Utan JavaScript fungerar länkarna ändå som ankare.
- **Formulär:** Book a session och Contact skickas via **Formspree** (eller liknande gratistjänst). Du skapar kontot själv; jag bygger formulären med en platshållare för adressen och visar ett tack-meddelande utan att sidan laddas om.
- **Typsnitt:** Indie Flower **lagras på sajten** (woff2, fri licens OFL) i stället för att hämtas från Google. Det undviker GDPR-problemet med Google Fonts i Tyskland.
- **Grafik:** alla SVG:er laddas ner från Figma och används exakt som de är, på samma plats som i designen.
- **Responsivt:** två designer (402 och 1440 px). Mellan dem skalar storlekar mjukt med `clamp()`. Brytpunkten där layouten byter från mobil till desktop bestäms i steg 4. Över 1440 px centreras innehållet.
- **Animation:** byggs med ren CSS `@keyframes` med Figmas tider och easing-kurvor. Vid `prefers-reduced-motion` visas slutläget direkt.
- **Förhandsgranskning:** samma lösning som portfolion: ruby-server mot en kopia i scratchpad (`.claude/launch.json`, gitignorerad).

## Filstruktur

```
index.html            – skickar vidare till rätt språk
en/index.html         – startsida + overlays på engelska
de/index.html         – startsida + overlays på tyska
css/
  tokens.css          – variabler från Figma (färg, typografi, storlekar)
  base.css            – reset, @font-face, typografi
  home.css            – startsidan: språkväxlare, hero, navigation, klotter
  overlay.css         – gemensam overlay-ram, X-knapp
  pages.css           – About me, Prices, Book a session, Contact
  forms.css           – fält, textarea, knapp, tack-meddelande
  motion.css          – intro-animationen
js/
  main.js             – overlays (öppna/stänga, hash, Esc, fokus) + formulär
assets/
  fonts/              – Indie Flower (+ ev. brödtextens typsnitt)
  img/                – SVG:er från Figma
```

## Steg

Varje steg avslutas med en kontroll i webbläsaren mot Figma (402 och 1440 px) och en commit.

- [x] **0. Projektgrund:** mapp, git-repo, `.gitignore`, planen. *(Commit: planen.)*
- [ ] **1. Läs in designen:** hämta detaljer för alla 20 frames (mått, typsnitt, textinnehåll EN/DE), ladda ner alla SVG:er till `assets/img/`, notera hover-/fokuslägen om de finns.
- [ ] **2. Tokens och bas-CSS:** variabler från Figma, reset, `@font-face`, typografi, `clamp()`-skala, förhandsgranskning igång.
- [ ] **3. Startsida desktop (EN):** språkväxlare, mus med radio, titel och undertitel, fyra navigationsikoner, bakgrundsklotter – på 1440 px exakt som i Figma.
- [ ] **4. Startsida mobil + mellanlägen:** mobillayouten (402 px, 2×2-navigation), brytpunkt, ingen sidledsscroll 320–2560 px.
- [ ] **5. Intro-animation:** klottret glider upp/ner, innehållet tonas in (1,7 s), `prefers-reduced-motion`.
- [ ] **6. Overlay-system:** öppna/stänga, X, Esc, hash-adresser, bakåtknapp, fokushantering, scroll-lås.
- [ ] **7. About me:** desktop + mobil.
- [ ] **8. Prices:** desktop + mobil.
- [ ] **9. Book a session:** text, e-postfält, textarea, metronom-teckningen – desktop + mobil.
- [ ] **10. Contact:** desktop + mobil.
- [ ] **11. Formulär:** Formspree-koppling (platshållare tills du har ett konto), validering, tack- och felmeddelande.
- [ ] **12. Tyska versionen:** `/de/` med texterna från DE-framesen, `lang="de"`, språkväxlaren länkar rätt, rot-`index.html`.
- [ ] **13. Finjustering:** kontroll 320–2560 px, tillgänglighet (rubriker, alt-texter, etiketter, kontrast, tangentbord), favicon, meta-taggar.
- [ ] **14. GitHub:** publicera repot via GitHub Desktop och ev. GitHub Pages.

## Öppna frågor för senare

- Riktiga texter (Book a session har lorem ipsum i Figma) – kontrolleras i steg 1.
- Formspree-konto och vilken e-post svaren ska gå till.
- Hosting: GitHub Pages som portfolion, eller egen domän?
- Hover-effekter på navigationsikonerna om Figma saknar dem.
