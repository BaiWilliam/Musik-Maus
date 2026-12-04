# Musik Maus

Sajt för musiklektioner online och i Berlin. Den är byggd i ren HTML och CSS, plus lite JavaScript för undersidorna (overlays) och formuläret, utifrån Figma-filen *Musik Maus*. Tyska är startsidan (`/`) och engelska ligger under `/en/`.

**Adress:** https://musikmaus.de/ (egen domän via `CNAME`; https://baiwilliam.github.io/Musik-Maus/ skickar dit)

Hela planen, besluten och avvikelserna från Figma finns i [PLAN.md](PLAN.md). Mått och texter från Figma finns i [DESIGN.md](DESIGN.md).

## Struktur

```
index.html          – startsida + undersidor på tyska (förstasidan)
en/index.html       – samma sida på engelska (ändringar görs på båda)
de/index.html       – skickar gamla länkar till /de/ vidare till / (#hash följer med)
404.html            – sida för adresser som inte finns (GitHub Pages)
css/tokens.css      – färger, typsnitt och storlekar från Figma
css/base.css        – typsnitt (@font-face), reset, typografi, fokusram
css/home.css        – startsidan (skalad "scen" 1440×1024 / 402×874)
css/motion.css      – intro-animationen
css/overlay.css     – undersidornas ram, stängknapp och skalning
css/pages.css       – About me, Book a session, Prices, Contact
css/forms.css       – formulärfält, skicka-knapp och meddelanden
js/main.js          – undersidor (öppna/stänga, #adress, Esc, fokus) och formulär
assets/fonts/       – Indie Flower och Clash Grotesk (lagras på sajten, inga externa typsnitt)
assets/img/         – teckningar och ikoner från Figma
assets/favicon/     – favicon och hemskärmsikon
assets/og/          – bild för förhandsvisning när sajten delas
```

## Förhandsvisa lokalt

Öppna sajten via en lokal webbserver (inte direkt som fil, då fungerar inte allt). Till exempel med Ruby, som finns på macOS:

```bash
ruby -run -e httpd . -p 8081
```

Gå sedan till http://localhost:8081.

## Formulär (Formspree)

Formuläret på *book a session* skickas via [Formspree](https://formspree.io). Skapa ett formulär där och byt sedan `YOUR_FORM_ID` i formulärets `action` i **både** `index.html` (tyska) och `en/index.html`. Tills dess visar formuläret ett felmeddelande med e-postadressen.

## Publicering

Sajten publiceras med GitHub Pages från grenen `main`, mappen `/` (root). `.nojekyll` gör att GitHub visar filerna som de är.

Domänen `musikmaus.de` står i `CNAME` och i `canonical`, `hreflang`, `og:url` och `og:image` i `index.html`, `en/index.html` och `de/index.html`. `404.html` använder sökvägar från domänens rot (`/css/…`). Byter sajten domän behöver de uppdateras.
