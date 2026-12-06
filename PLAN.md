# Plan – Musik Maus

Responsiv sajt i ren HTML + CSS (plus en liten JS-fil för overlays och formulär), byggd utifrån Figma-filen **Musik Maus**, *Page 1*. Sajten ska följa designen exakt.

## Underlag från Figma

| Vad | Värde |
| --- | --- |
| Sidor | Home, About me, Book a session, Prices, Contact |
| Språk | Engelska (EN) och tyska (DE), en frame per språk |
| Desktop-frames | 1440 px breda (Home 1024 hög, undersidor 908 hög) |
| Mobil-frames | 402 px breda (Home 874 hög, undersidor 812 hög) |
| Typsnitt | Indie Flower Regular (rubriker, nav, språkväxlare, fält) och Clash Grotesk Light (brödtext, priser, kontaktuppgifter) |
| Textstorlekar (desktop / mobil) | Titel 64/36, H2 48/32, H3 + nav 32/24, undertitel + språkväxlare 24/16, brödtext 20/16, fält 16 px |
| Färger | Text `#030303` / svart, inaktivt språk `rgba(3,3,3,0.6)`, bakgrund `#FFFFFF` |
| Grid Home (desktop) | 6 kolumner × 3 rader, gap 88 px, padding 36/64/80/64 px |
| Grafik | Handritade SVG:er: mus med radio, ikoner (tavla, kalender, mus med mynt, kuvert), klotter i bakgrunden, avdelare, metronom m.fl. |
| Animation (Home) | Intro 1,7 s (mobil 2 s), en gång: bakgrundsklottret glider upp, står still, glider ner igen. Sedan tonas hero, navigation och språkväxlare in |

Alla mått, texter och filer per frame finns i [DESIGN.md](DESIGN.md).

## Beslut

- **Mapp och repo:** egen mapp `Graphic Design Projects/Musik Maus` med eget git-repo. Commit efter planen och efter varje steg.
- **Språk:** båda språken som separata sidor, `/en/` och `/de/`. Länkarna *deutsch / english* växlar mellan dem. `index.html` i roten skickar vidare till `/en/` (förslag: `/de/` om webbläsaren är tysk, kan ändras).
- **Undersidor:** öppnas som **overlay ovanpå startsidan**, X stänger. Varje overlay får en egen adress (`#about`, `#book`, `#prices`, `#contact`) så att länkar går att dela och bakåtknappen fungerar. Esc stänger, fokus flyttas in i overlayen och tillbaka när den stängs. Utan JavaScript fungerar länkarna ändå som ankare.
  - *Byggt i steg 6:* overlayen täcker hela skärmen (`position: fixed`) och scrollar själv om innehållet är långt. Startsidan bakom blir `inert` och scrollen låses. Har overlayen öppnats med en länk går X/Esc tillbaka i historiken. Om sidan laddades direkt med `#prices` tas `#hash` bort utan ny historikpost. Utan JavaScript styr `:target`.
  - *Skalning* (beslut i steg 7): undersidorna räknar också alla mått i `--u`, som startsidan. Desktop: `min(100vw/1440, 100vh/908)`. Mobil: `min(100vw/402, max(100vh/812, 1.1px))`. Text och teckning behåller då samma förhållande som i Figma på alla skärmar. Radhöjder som i Figma: Clash Grotesk 1,25 och Indie Flower avrundat till hel px (47/70).
  - *Teckningarna* är Figmas stora PNG:er, roterade som i Figma och beskurna av ramen. Desktop: placerade relativt ramen. Mobil: de hänger på en rad efter innehållet, så att längre text skjuter ner teckningen i stället för att hamna under den. Vid 402×812 hamnar de exakt som i Figma.
  - *Ramen* (#3B3B3B, 2 px desktop / 1 px mobil) ritas som ett eget lager ovanpå allt och påverkar inte padding, som en stroke i Figma. Stängknapp och rubrik hamnar då exakt som i Figma (desktop 1328/64 och 64/64, mobil 330/24 och 24/88).
- **Formulär:** bara Book a session har formulär (Contact visar telefon och e-post). Det skickas via **Formspree** (eller liknande gratistjänst). Du skapar kontot själv; jag bygger formulären med en platshållare för adressen och visar ett tack-meddelande utan att sidan laddas om.
- **Typsnitt:** Indie Flower (OFL) och Clash Grotesk (Fontshare, ITF Free Font License) **lagras på sajten** som woff2 i stället för att hämtas från Google/Fontshare. Det undviker GDPR-problemet med externa typsnitt i Tyskland.
- **Grafik:** alla SVG:er laddas ner från Figma och används exakt som de är, på samma plats som i designen.
- **Responsivt:** två designer (402 och 1440 px). Startsidan skalas som scener (se nedan). Undersidornas text skalar mjukt med `clamp()`.
- **Startsidan på desktop är en skalad ”scen”** (beslut i steg 3): hela Figma-framen 1440×1024 byggs med Figmas grid, och alla mått räknas i `--u = min(100vw/1440, 100vh/1024)`. Scenen fyller alltid skärmen på bredden eller höjden och centreras. Musen står då alltid kvar på klottrets båge och navigationen syns utan scroll. Vid 1440×1024 stämmer hero och navigation på pixeln med Figma. Avvikelse: språkväxlaren är 5 px smalare (254 mot 260 px), eftersom Indie Flower-versionen från Google har något smalare tecken än den i Figma. Scenen skalas även upp över 1440 px (t.ex. ×1,05 på 1920×1080).
- **Startsidan på mobil är också en scen** (beslut i steg 4): framen 402×874 med `--u = min(100vw/402, max(100vh/874, 1.1px))`. Telefoner fyller alltid bredden och får scrolla lite om de är korta (320×568, 375×667). Större stående skärmar (iPad 768×1024) begränsas av höjden, och scenen centreras med klottret utstickande åt sidorna. Vid 402×874 stämmer allt med Figma på pixeln. Radhöjden för 16 px-texten är låst till Figmas 23 px.
- **Brytpunkt** (beslut i steg 4): desktop när skärmen är **liggande (bredd ≥ höjd) och minst 500 px hög**, annars mobil: `(min-aspect-ratio: 1/1) and (min-height: 500px)`. Samma villkor står i `<source media>` för bilderna. Telefon liggande (844×390) får alltså mobillayouten och scrollar. Ett smalt och högt webbläsarfönster på datorn får också mobillayouten.
- **Mobil- och desktopgrafik** väljs med `<picture>`: musen, klottret, avdelaren och ikonerna har egna mobilfiler.
- **Animation:** ren CSS `@keyframes` (`css/motion.css`) med Figmas tider och easing-kurvor: 1,7 s på desktop och 2 s på mobil. Förflyttningen på 1000 px räknas i scenens `--u`. **Slutläge** (beslut i steg 5): klottret försvinner som i Figmas animation. Kvar syns bara språkväxlare, hero och navigation. Vid `prefers-reduced-motion` visas slutläget direkt.
- **Introt visas en gång per flik** (beslut i steg 5, avvikelse från Figma): ett litet skript i `<head>` sparar i `sessionStorage` att introt har visats. Efter språkbyte eller omladdning visas sidan direkt, utan att innehållet är dolt i 1,5 s. Introt visas igen i en ny flik. Utan JavaScript visas introt varje gång.
- **Förhandsgranskning:** samma lösning som portfolion: ruby-server mot en kopia i scratchpad. Konfigurationen `musikmaus` (port 8081) ligger i portfolions `.claude/launch.json` (gitignorerad), eftersom sessionen startar där.
- **Textstorlekar:** skalar linjärt med `clamp()` från mobilvärdet vid 402 px till desktopvärdet vid 1440 px (kontrollerat: exakt 36/64, 32/48, 24/32, 16/24, 16/20 px). Indie Flower är latin-subset (räcker för engelska och tyska inkl. äöü ß €).

## Filstruktur

```
index.html            – startsida + overlays på tyska (förstasidan, se "Ändringar efter publicering")
en/index.html         – startsida + overlays på engelska
de/index.html         – skickar vidare till / (gamla länkar)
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
  fonts/              – Indie Flower, Clash Grotesk Light
  img/home/           – mus, klotter, avdelare
  img/icons/          – nav-ikoner (desktop + mobil), stäng, telefon, e-post
  img/pages/          – undersidornas illustrationer
```

## Steg

Varje steg avslutas med en kontroll i webbläsaren mot Figma (402 och 1440 px) och en commit.

- [x] **0. Projektgrund:** mapp, git-repo, `.gitignore`, planen. *(Commit: planen.)*
- [x] **1. Läs in designen:** hämta detaljer för alla 20 frames (mått, typsnitt, textinnehåll EN/DE), ladda ner alla SVG:er till `assets/img/`, notera hover-/fokuslägen om de finns.
- [x] **2. Tokens och bas-CSS:** variabler från Figma, reset, `@font-face`, typografi, `clamp()`-skala, förhandsgranskning igång.
- [x] **3. Startsida desktop (EN):** språkväxlare, mus med radio, titel och undertitel, fyra navigationsikoner, bakgrundsklotter – på 1440 px exakt som i Figma.
- [x] **4. Startsida mobil + mellanlägen:** mobillayouten (402 px, 2×2-navigation), brytpunkt, ingen sidledsscroll 320–2560 px.
- [x] **5. Intro-animation:** klottret glider upp/ner, innehållet tonas in (1,7 s), `prefers-reduced-motion`.
- [x] **6. Overlay-system:** öppna/stänga, X, Esc, hash-adresser, bakåtknapp, fokushantering, scroll-lås.
- [x] **7. About me:** desktop + mobil.
- [x] **8. Prices:** desktop + mobil. Pristabellen är en riktig `<table>` som visas som CSS-grid (med `role`-attribut så att skärmläsare fortfarande läser den som tabell). Texten "30min" utan mellanslag är kvar som i Figma.
- [x] **9. Book a session:** text, e-postfält, textarea, metronom-teckningen – desktop + mobil. Fälten har dolda etiketter för skärmläsare (`visually-hidden`), platshållartexterna som i Figma. Fältstilarna ligger i `css/forms.css`. På desktop är fälten lika breda som platshållaren i Figma (EN 319/594, DE 350/658 via `:lang(de)`), på mobil är meddelandefältet 100 % brett. Ingen skicka-knapp än (steg 11).
- [x] **10. Contact:** telefon (`tel:`) och e-post (`mailto:`) med ikoner – desktop + mobil. Varje rad är en hel länk (ikon + text). Ikonerna har alt-texten "Phone"/"Email" så att skärmläsare säger vad det är. Understrykning vid hover (saknas i Figma). Mikrofonteckningen har en egen mobilfil som väljs med `<picture>`.
- [x] **11. Formulär:** skicka-knapp (saknas i Figma), Formspree-koppling (platshållare tills du har ett konto), validering, tack- och felmeddelande.
  - *Skicka-knappen* ("send") ligger i meddelandefältets tomma nedre högra hörn, i fältens stil (ram, hörnradie 14, Indie Flower). Den blir svart vid hover/fokus. Då ändras inget i Figmas layout.
  - *Formspree* (ursprungligen): ersatt av FormSubmit, se ”Ändringar efter publicering”.
  - *Validering:* egna meddelanden under fälten (tomt fält, ogiltig e-post) med `aria-invalid` och `aria-describedby`. Fokus flyttas till första felet, och felet försvinner när man rättar. Texterna står i formulärets `data-msg-*`, så att varje språk har sina egna.
  - *Tack:* fälten döljs och ett tack visas i H3-stil. *Fel:* ett meddelande med e-postadressen som alternativ.
  - *Avvikelse:* meddelandefältets högerpadding på desktop är 40 i stället för 64, eftersom vår Indie Flower är lite bredare och platshållaren annars bröts på två rader (den står på en rad i Figma).
- [x] **12. Tyska versionen:** `/de/` med texterna från DE-framesen, `lang="de"`, språkväxlaren länkar rätt, rot-`index.html`.
  - `de/index.html` är samma sida som `en/index.html` med tyska texter: rubriker, navigation, formulärets platshållare, etiketter, knapp ("senden"), fel- och tackmeddelanden, tabellrubriker, alt-texter och aria-etiketter ("Sprache", "Hauptmenü", "Schließen"). About me och ingressen är lorem ipsum som i Figma. **Ändringar i HTML:en måste göras på båda sidorna.**
  - DE-framesen har samma layout som EN. Enda skillnaden är formulärfältens bredd (350/658), som redan fanns via `:lang(de)`.
  - *Avvikelse/fix:* den tyska undertiteln på startsidan står på en rad i Figma men bröts hos oss (vår Indie Flower är lite bredare). På desktop bryts den inte längre och centreras: den är 341 px i en 338-box. Hero hamnar exakt som i Figma.
  - Rot-`index.html` skickar till `/de/` om webbläsaren föredrar tyska, annars `/en/`. En `#hash` följer med. Utan JavaScript går den till `/en/`, och sidan har länkar till båda språken.
- [x] **13. Finjustering:** kontroll 320–2560 px, tillgänglighet (rubriker, alt-texter, etiketter, kontrast, tangentbord), favicon, meta-taggar.
  - *Kontroll* av startsidan och alla fyra undersidor på EN och DE vid 320×568, 375×667, 844×390, 768×1024, 1024×768, 1280×800, 1920×1080 och 2560×1440. Ingen sidledsscroll och inget som överlappar. Vid 1440×908 / 402×812 stämmer allt fortfarande med Figma.
  - *Minsta textstorlek:* brödtext, felmeddelanden och tack/fel högst upp aldrig under 14 px. Fälten är aldrig under 16 px, eftersom iPhone annars zoomar in när man skriver. Det påverkar bara små skärmar (under ~402 px bred mobil och desktop under ~1440×908), aldrig Figma-storlekarna.
  - *Radlängd:* på breda mobillägen (telefon liggande, surfplatta) är undersidornas innehåll högst 560 --u brett, så att raderna inte blir över 90 tecken.
  - *Hover/fokus* (saknas i Figma): navigationsikonen lyfter och lutar lite, inaktivt språk blir svart, stängkrysset vrids ett kvarts varv. Hover bara på enheter med mus. Med tangentbordet får samma element en fokusram.
  - *Tillgänglighet:* rubrikordning h1 → h2 → h3. Dekorativa bilder har tom alt. Ikoner som bär betydelse har alt (Phone/Email). Fälten har etiketter och felen kopplas med `aria-describedby`. Pilen framför felmeddelanden läses inte upp. Kontrast: inaktivt språk 5,6:1, övrig text svart på vitt. Tangentbord: Tab, Enter, Esc och fokus tillbaka är testat. Fliktiteln visar öppen undersida ("prices – musik maus").
  - *Favicon:* musens huvud från hero-teckningen med tjockare linjer, `assets/favicon/` (SVG + 32 px PNG + 180 px apple-touch-icon).
  - *Meta:* beskrivning, `theme-color`, Open Graph (titel, beskrivning, språk) och `twitter:card` på båda språken. **`og:image`, `canonical` och absoluta hreflang-adresser kräver sajtens slutliga adress: läggs till i steg 14.**
- [x] **14. GitHub:** publicera repot via GitHub Desktop och ev. GitHub Pages. Lägg sedan till `og:image`, `canonical` och absoluta hreflang-adresser när adressen är känd.
  - *Förberett:* GitHub Pages som portfolion (beslut). Adressen blir **https://baiwilliam.github.io/Musik-Maus/** (repot heter `Musik-Maus`, som GitHub Desktop döper mappen). Den står i `canonical`, absoluta `hreflang` (en, de, x-default), `og:url` och `og:image` på båda språken, i rot-`index.html` och i `404.html`.
  - *Delningsbild* `assets/og/og-image.jpg` (1200×630): hero-musen på vit bakgrund. Ingen genomskinlighet, eftersom den annars blir svart i vissa förhandsvisningar. `twitter:card` är nu `summary_large_image`.
  - `404.html` för adresser som inte finns (båda språken, absoluta länkar). README med struktur, förhandsvisning, Formspree och publicering.
  - *Publicerat:* repot `BaiWilliam/Musik-Maus` (publikt), Pages från `main` / root. Den publicerade sajten är kontrollerad:
    - Roten skickar till `/en/#prices` med undersidan öppen.
    - Båda språken och språkbytet fungerar. Undersidorna öppnas och stängs med X, och adress och titel återställs.
    - Mobilen (402×812) fungerar, och 404-sidan visas för adresser som inte finns.
    - Typsnitt, favicon, delningsbild och meta-adresser laddas (200).

## Ändringar efter publicering

- **Contact, desktop:** mikrofonteckningen är förankrad i högerkanten (`right` i stället för `left`). Den går alltid ut till ramens högra kant, även på breda skärmar. Vid 1440×908 ligger den exakt som i Figma.
- **Krysset** har ingen animation längre (vridningen vid hover/fokus från steg 13 är borttagen).
- **Undersidorna glider upp från botten** när de öppnas (0,5 s, mjuk inbromsning). De stängs direkt. Vid "minska rörelse" visas de utan animation.
- **Undersidorna glider ned igen när de stängs** (X, Esc eller bakåt): samma tid, spegelvänd kurva. Byter man direkt från en undersida till en annan försvinner den gamla utan animation. Utan JavaScript stängs de direkt.
- **Teckningarna på undersidorna laddas direkt** (inte längre `loading="lazy"`), så att de redan finns när undersidan glider upp. Det är fyra små SVG:er, så det kostar lite.
- **Musen med radion är animerad** (Figma-ramen "Animation", 76:169): teckningen utan noter, plus två noter som stiger upp från radion och tonas in och ut, en i taget, i en loop på 2,997 s med Figmas kurvor (not 1 under ungefär 9–42 %, not 2 under 55–88 %, däremellan en paus). Not 2 står på (561, 389) i ramen. Samma teckning på desktop och mobil (den gamla mobilbilden `mouse-radio-mobile.png` är borttagen), skalad efter hero-rutan. Noterna pausas när en undersida är öppen och står still vid "minska rörelse". Keyframes i `css/motion.css`.
- **Introt spelas igen vid språkbyte:** språklänken tar bort markeringen `mm-intro` i `sessionStorage` (js/main.js), så att den andra språksidan spelar introt. Vid omladdning eller bakåt visas sidan fortfarande direkt. (Ersätter beslutet i steg 5 om att introt inte visas efter språkbyte.)
- **Språkväxlaren sitter alltid i högerkanten** av skärmen, även när startsidans scen är smalare än skärmen (breda datorskärmar, surfplattor). Samma avstånd som i Figma: desktop 64 från höger och 36 från scenens topp (`position: fixed`), mobil flyttas ut lika mycket som marginalen. Vid 1440×1024 och på telefoner oförändrad.
- **Tyska är förstasidan, utan /de/ i adressen.** Den tyska sidan ligger nu i rot-`index.html` (https://musikmaus.de/) och engelska kvar under `/en/`. Ingen språkkontroll längre: alla kommer till tyska först. `de/index.html` skickar gamla länkar vidare till `/` (en `#hash` följer med). Språkväxlaren på engelska länkar till `../`.
- **Egen domän musikmaus.de** (`CNAME`, satt av användaren): `canonical`, `hreflang`, `og:url` och `og:image` pekar dit, och `404.html` använder sökvägar från domänens rot i stället för `/Musik-Maus/`. 404-sidan visar tyska först.
- **Mobil: teckningarna står i mitten.** De är förankrade i ramens mitt i stället för i vänsterkanten, så på bredare mobilformat (surfplatta, liggande telefon) står de kvar i mitten. Vid 402 px ligger de exakt som i Figma.
- **Book a session och Prices, desktop:** teckningarna står längre till höger än i Figma, på önskemål: metronomen 100 px (left 867 i stället för 767), osten 60 px (left 396 i stället för 336). Mobil är som i Figma.
- **Ingen fokusram efter en tryckning:** när en undersida stängs med en tryckning eller ett klick får menylänken tillbaka fokus utan synlig ram (`.no-focus-ring`). Med tangentbordet syns ramen som förut. Den grå tryckmarkeringen på länkar (iOS/Android) är borttagen.
- **Jämnare öppning:** undersidan ritas först utanför skärmen med rörelsen pausad och startar en bildruta senare (`.is-preparing`). Den är ett eget lager (`will-change: transform`, `contain: strict`), och teckningarna avkodas i förväg när sidan har laddats.
- **About me och Book a session:** pianot och metronomen är nu också SVG från Figma (egen fil för desktop och mobil) i stället för PNG. Båda är mindre och har nya platser: pianot sitter uppe till höger (desktop box 563/−77) och är roterat −15,47°. Metronomen är inte längre spegelvänd och står nere till höger (desktop 767/150). På tyska mobil ligger metronomen 11 px lägre, som i Figma. Alla undersidor har nu SVG-teckningar. Musen på startsidan (mobil) är fortfarande PNG, som i Figma.
- **Prices:** osten är nu SVG från Figma (`prices.svg` för desktop, `prices-mobile.svg` för mobil) i stället för `prices.png`. Den är mindre och ligger längre ned till höger: desktop box 336/99, mobil 26,5 px utanför vänsterkanten och 100 px under tabellen. Rotationen är −164,03°. Samma på engelska och tyska.

- **Riktiga texter (december 2026):** About me på båda språken (engelskan översatt från tyskan), ingressen på Book a session på båda språken, tyska rubriken och menyn ”probestunde buchen” (på mobil två rader, på desktop centrerad under ikonen).
- **Prices:** fyra tabeller med riktiga priser (regelbunden undervisning, 5er-/10er-kort, enstaka lektioner) i stället för Figmas enda tabell. Tabellen är centrerad på mobil. På desktop är avstånden tätare än i Figma så att allt får plats utan att scrolla.
- **Formulärfälten** har Clash Grotesk Light i samma storlek och radavstånd som brödtexten (Figma: Indie Flower 16).
- **Kontakt:** +49 178 1673433 och musikmausberlin@gmail.com (även i formulärets felmeddelande).
- **Formuläret skickas via FormSubmit** (formsubmit.co) till musikmausberlin@gmail.com i stället för Formspree. Inget konto, men adressen måste aktiveras en gång via länken FormSubmit mejlar efter första meddelandet. Se README.
- **Genomgång (december 2026):** ”Die Musik Maus” / ”The Musik Maus” i brödtext. Engelska rubriken och menyn ”book a trial lesson” (två rader på mobil, centrerad på desktop, som på tyska). ”E-Mail” på tyska. Formuläret har ett telefonfält: e-post eller telefon (minst ett) måste fyllas i. Prices: ”5er-Karte”/”10er-Karte”, tyska priser som ”98 €”, och en rad ”Probestunde – kostenlos” / ”Trial lesson – free”; Mer luft mellan tabellerna: 25 på desktop och 32 på mobil; på desktop är det därför 24 under rubriken och 4 mellan raderna i tabellerna, så att allt får plats.
- **Startsidan, engelska, desktop:** kalenderteckningen vid ”book a trial lesson” är flyttad 17,5 px åt höger, så att själva kalendern (utan pennan) står mitt under texten.

## Öppna frågor för senare

- Skicka-knappen saknas i Figma: nu "send" i meddelandefältets hörn (steg 11) – okej så?
- Formuläret: klicka på FormSubmits aktiveringslänk (mejlas till musikmausberlin@gmail.com efter första meddelandet från musikmaus.de).
