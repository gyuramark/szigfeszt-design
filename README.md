# SZIG Feszt 2027 website (design template)

This is the finished front-end design of the SZIG Feszt website, ready to go on **szigfeszt.sk** with the taggin.io ticketing system.

**Live preview:** https://gyuramark.github.io/szigfeszt-design/

**Download:** green **Code** button at the top of this page, then **Download ZIP**.

It is plain static HTML, CSS and JavaScript. There is no framework, build step or server code. Open `index.html` in a browser, or serve the folder with any static web server, and it works.

## What's inside

```
index.html            the one-page site (all sections, Hungarian text)
assets/css/           tokens.css (colours, fonts, spacing), base.css, style.css
assets/js/main.js     interactions + the settings block at the top (CONFIG)
assets/js/i18n.js     Slovak and English translations
assets/js/theme.js    light / dark theme (runs in <head> to avoid a flash)
assets/img/           logo, favicons, ticket banner, gallery, share image
assets/video/         hero aftermovie (540p for mobile, 720p for desktop) + poster
```

Fonts (Unbounded, Manrope) load from Google Fonts.

## Where the ticketing goes

The ticket section is `<section id="jegyek">` in `index.html` (marked with a `TAGGIN` comment).

- **Buy buttons.** Every "Megveszem" (Buy) button has the class `js-ticket-link`. Each one gets its link from `CONFIG.TICKET_URL` at the top of `assets/js/main.js`, which is now a placeholder (`#jegyek`). Set it to your shop or checkout URL. The navigation's ticket button scrolls to this section.
- **Embedded widget.** If you would rather embed your shop, it can go inside the same section, in place of or under the three ticket cards.
- **Ticket cards.** There are three: Christmas Early Bird, Normal (€25) and At the gate (€30, not sold online). Prices are written in the HTML.
  - Set the Early Bird price in `CONFIG.EARLY_BIRD_PRICE`. While it is `null`, the card says "Akciós ár" (sale price).
  - `CONFIG.XMAS_MODE` turns the Christmas card, the badge and the snow effect on or off.
- **Ticket wording.** The ticket section text and the FAQ say that buyers can pay by card, Apple Pay or Google Pay and that the ticket arrives by e-mail. Please change this wording if your system works differently. The Hungarian text is in `index.html`. The Slovak and English versions are in `assets/js/i18n.js`, under the keys `tickets.lead`, `faq.a1` and `faq.a4`.

## Languages

Hungarian is the default and is written directly in `index.html`. Slovak and English come from `assets/js/i18n.js`. Any element with `data-i18n="key"` is swapped when the visitor changes the language (HU / SK / EN in the header). If you add new text, give it a `data-i18n` key and add that key to both languages in `i18n.js`.

## Other settings (top of `assets/js/main.js`)

- `EVENT_START`: the countdown target, 13 August 2027.
- `EMAIL`, `FACEBOOK_URL`: optional. When they are empty, those contact items are hidden.

## Please keep

- The look: colours, fonts, the orange and magenta waves, and the video hero.
- The HU / SK / EN language switcher and the light / dark theme.
- The page works on mobile and desktop and respects reduced-motion settings. Please test both after adding the shop.
