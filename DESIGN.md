# Designunderlag – Musik Maus

Mått och texter hämtade från Figma (fil *Musik Maus*, *Page 1*) i steg 1. Används som referens i resten av bygget.

## Frames

| Sida | Desktop EN | Desktop DE | Mobil EN | Mobil DE |
| --- | --- | --- | --- | --- |
| Home | 2:2 (1440×1024) | 42:75 | 7:16 (402×874) | 42:219 |
| About me | 9:24 (1440×908) | 42:138 | 36:919 (402×812) | 42:284 |
| Book a session | 12:77 | 42:203 | 39:964 | 42:294 |
| Prices | 9:52 | 42:148 | 40:994 | 42:310 |
| Contact | 13:155 | 42:181 | 40:1042 | 42:330 |

DE-framesen har samma layout och grafik som EN, bara andra texter.

## Typografi

| Stil | Typsnitt | Desktop | Mobil |
| --- | --- | --- | --- |
| Titel ”musik maus” | Indie Flower 400, lh 1 | 64 | 36 |
| H2 (undersidans rubrik) | Indie Flower 400, lh normal | 48 | 32 |
| H3 (nav, ”email me”, ”piano and singing”) | Indie Flower 400 | 32 | 24 |
| Undertitel, språkväxlare | Indie Flower 400 | 24 | 16 |
| Fält-platshållare | Indie Flower 400 i Figma; på sidan **Clash Grotesk Light 300** och samma storlek som brödtexten | 16 (sidan: 20) | 16 |
| Brödtext, pristabell, kontaktuppgifter | **Clash Grotesk Light 300** | 20 | 16 |

`line-height: normal` överallt utom titeln (`1`).

## Färger

- Text `#000` (språkväxlarens aktiva språk `#030303`, inaktivt `rgba(3,3,3,0.6)`)
- Bakgrund `#fff`
- Undersidornas ram: `#3B3B3B`, 2 px på desktop, 1 px på mobil
- Avdelare i språkväxlaren `#070707`, 2 px (desktop) / 1 px (mobil)
- Fältkanter och tabellinje `#000`

## Home – desktop (1440×1024)

- Grid: 6 kolumner × 3 lika höga rader, gap 88, padding 36 / 64 / 80 / 64.
- **Språkväxlare:** kolumn 6, rad 1, högerställd, överst. Två länkar med padding 16, gap 25, avdelare 46 px hög (lodrät).
- **Hero:** kolumn 3–4, rad 2, botten av raden, 384 bred, gap 16. Mus med radio 384×290 (SVG). Titel-block 338 brett, centrerat.
- **Navigation:** rad 3, centrerad över alla kolumner, 4 kolumner med gap 200. Ordning: about me (ikon 150×136, gap 15) · book a session (ikon 170×119 i en låda med padding 16/10/10/10, gap 6, 198 brett) · prices (ikon 115×144, gap 7) · contact (ikon 130×136, gap 15). Höjd 205, etikett centrerad.
- **Bakgrundsklotter:** absolut, left −32, top 28, 1443.88×1034.95. Ligger ovanpå allt i Figma (sist i lagerordningen).

## Home – mobil (402×874)

- Grid: 2 kolumner, gap 10/24, ingen padding.
- **Språkväxlare:** kolumn 2, rad 1, padding 0 12, `space-between`, länkar padding 16, avdelare 24 px.
- **Hero:** kolumn 1–2, rad 2–4, padding 56, gap 8. Musbild PNG 1101×815 (bredd 100 %, `aspect-ratio`). Titel 36, undertitel 16 (nowrap).
- **Navigation:** rad 5, 2×2-grid, gap 24. Ikoner: about 116×106, book 137×102, prices 86×108, contact 100×104. Etiketter 24.
- **Bakgrundsklotter:** absolut, left −227, top 308, 790×566 (egen SVG för mobil).

## Intro-animation (Home)

Spelas en gång vid sidladdning.

| | Desktop | Mobil |
| --- | --- | --- |
| Längd | 1,7 s | 2,0 s |
| Klotter in (`translateY` 1000 → 0) | 0 → 29,4 % · `cubic-bezier(0, 0, 0.147, 0.981)` | 0 → 25 % |
| Klotter står still | 29,4 → 59,1 % | 25 → 50,2 % |
| Klotter ut (0 → 1000) | 59,1 → 88,5 % · `cubic-bezier(0.776, 0.011, 0.725, 1.002)` | 50,2 → 75,2 % |
| Innehåll tonas in (opacity 0 → 1, ease-out) | 88,2 → 100 % | 75,2 → 85,2 % |

Slutläge enligt animationen: klottret är **utanför skärmen** och innehållet syns. Figmas statiska frames visar klottret på plats. → Beslut i steg 5: klottret försvinner, som i animationen.

## Undersidor – desktop (1440×908)

Gemensamt: vit bakgrund, ram 2 px `#3B3B3B`, padding 64, `space-between` mellan innehåll och stängknapp (48×48, X med 2 px linje). Stor illustration absolut placerad, roterad, delvis utanför ramen (beskärs).

| Sida | Innehåll | Illustration |
| --- | --- | --- |
| About me | bredd 589, gap 36. H2 + två stycken brödtext (gap 24) | `about.svg` (piano), 1009×943.6, rotate −15.47°, box left 563 top −77 (1224.1×1178.6) |
| Prices | bredd 490, gap 64. H2, sedan block 185 brett, gap 18 (på sidan 24): H3 ”piano and singing” + pristabell | `prices.svg` (ost), 1055.8×768.7, `scaleY(-1) rotate(-164.03°)`, box left 336 top 99 (1226.6×1029.5). Mobil: `prices-mobile.svg`, 390.2×284.1, box left −26.5 top 514.5 (453.3×380.5) |
| Book a session | gap 64. Header 489 brett (H2 + ingress, gap 36), formulär gap 24: H3 ”email me”, fält gap 18 | `book.svg` (metronom), 706×844, ej roterad, left 767 top 150 |
| Contact | bredd 489, gap 36. H2 + uppgifter (252 brett, gap 36): ikon + text, gap 36 | `contact.svg` (mikrofon), 1627×767, `scaleY(-1) rotate(154.94°)`, box left −17 top 75 (1799×1384) |

**Pristabell i Figma:** grid 2 kolumner (fit-content), gap 120 / 24, padding 0 48. Rubrikrad över båda kolumnerna med linje 1 px under (0,5 px på mobil), padding 8 0, `space-between`. Rader: 30min · 25€, 45 min · 45€, 60 min · 55€.

**Pristabeller på sidan (riktiga priser):** fyra tabeller under ”piano and singing”: regelbunden undervisning (98 / 138 / 178 € i månaden för 30 / 45 / 60 min i veckan), 5er-Karte (175 / 212 / 250 €), 10er-Karte (350 / 425 / 500 €) och enstaka lektioner (provlektion gratis, 40 / 55 / 65 €). Priserna skrivs ”98 €” på tyska och ”€98” på engelska. Varje tabell: rubrikrad med linje under (10 mellan rubriken och linjen, 10 mellan linjen och första raden), längd till vänster, pris högerställt, radavstånd 6 (desktop 4), padding 0 48 (mobil 0 24, så att de står i mitten). Mellan tabellerna 25 på desktop, 32 på mobil. På desktop är det 24 under ”preise”/”prices” (Figma 64) så att allt får plats utan att scrolla.

**Fält:** kant 1 px svart, radie 14. E-post: padding 5 200 5 10. Meddelande: padding 5 64 120 10.

**Kontaktrader:** telefon-ikon 19.9×19.9, e-post-ikon 24×24.

## Undersidor – mobil (402×812)

Gemensamt: ram 1 px, padding 24, grid 2 kolumner (gap 10/16). Stängknapp kolumn 2, rad 1, högerställd. Innehållet från rad 2 över båda kolumnerna. H2 32, H3/H4 24, brödtext 16.

| Sida | Illustration (mobil) |
| --- | --- |
| About me | `about-mobile.svg`, 306.9×287, rotate −15.47°, box left 14.5 top 529.5 (372.4×358.5) |
| Prices | `prices-mobile.svg`, 390.2×284.1, `scaleY(-1) rotate(-164.03°)`, box left −26.5 top 514.5 (453.3×380.5). Innehåll gap 36, block gap 24. |
| Book a session | `book-mobile.svg`, 242×289, ej roterad, left 79.5 top 581.5 (DE: top 592.5). Meddelandefältet är 100 % brett |
| Contact | `contact-mobile.svg`, 671.5×316.5, `scaleY(-1) rotate(154.94°)`, box left −179.5 top 421.5 (742.4×571.2) |

## Texter

| | EN | DE |
| --- | --- | --- |
| Undertitel | Music lessons online and in Berlin | Musikunterricht online und in Berlin |
| Nav | about me · book a trial lesson (Figma: book a session) · prices · contact | über mich · probestunde buchen · preise · kontakt |
| Språk | deutsch · english | deutsch · english |
| Prices H3 | piano and singing | klavier und gesang |
| Tabellrubriker | Length · Price | Dauer · Preis |
| Book H3 | email me | schreib mir |
| E-postfält | Enter your email (Figma: enter your email) | Deine E-Mail-Adresse (Figma: deine e-mail-adresse) |
| Telefonfält (inte i Figma) | Enter your phone number | Deine Telefonnummer |
| Meddelandefält | Describe what you want to learn, your current level and when you are available. | Beschreibe, was du lernen möchtest, wie dein aktuelles Niveau ist und wann du Zeit hast. |
| Kontakt | +49 178 1673433 · musikmausberlin@gmail.com (Figma: +45 235682984 · musikmaus@gmail.com) | samma |

About me har riktig text på båda språken (engelskan översatt från tyskan). Book a session har riktig ingress på båda språken. Rubriken och menyn heter ”probestunde buchen” / ”book a trial lesson”. På mobil bryts menyetiketten på två rader (”probestunde” / ”buchen”, ”book a” / ”trial lesson”) med radavstånd 1,1; på desktop står den centrerad under ikonen. I brödtext heter sajten ”Die Musik Maus” / ”The Musik Maus”, som namn ”musik maus”.

## Grafik (`assets/img/`)

| Fil | Används i |
| --- | --- |
| `home/mouse-radio.svg` | Hero: musen med radion utan noter (384×290, desktop och mobil), från ramen "Animation" (76:169) |
| `home/note-1.svg`, `home/note-2.svg` | De två animerade noterna (44×33 och 19×27) |
| `home/doodles.svg`, `doodles-mobile.svg` | Bakgrundsklotter desktop / mobil |
| `home/divider.svg`, `divider-mobile.svg` | Språkväxlarens avdelare |
| `icons/{about,book,prices,contact}.svg` | Nav-ikoner desktop |
| `icons/{about,book,prices,contact}-mobile.svg` | Nav-ikoner mobil (något tjockare linje, 0,5 px kontur) |
| `icons/close.svg` | Stängknapp (samma på alla undersidor) |
| `icons/phone.svg`, `icons/email.svg` | Contact |
| `pages/about.svg`, `about-mobile.svg` | About me-illustrationen |
| `pages/book.svg`, `book-mobile.svg` | Book a session-illustrationen |
| `pages/prices.svg`, `prices-mobile.svg` | Prices-illustrationen |
| `pages/contact.svg`, `contact-mobile.svg` | Contact-illustrationen |

## Saknas i designen

- **Skicka-knapp** i Book a session-formuläret.
- **Formulär på Contact:** finns inte. Contact visar bara telefon och e-post. Bara Book a session har formulär.
- **Hover-/fokuslägen** för navigation, språkväxlare, stängknapp och fält.
- **Tack- och felmeddelande** för formuläret.
- **Läge mellan 402 och 1440 px** (surfplatta).
