# Iceland Property — demo website

A pitch demo for Iceland Property (Instagram: icelandproperty). Static HTML, CSS and JavaScript, no build step.
Open `index.html` or deploy the folder as it is (Vercel: framework "Other", no build command).

## What is in it

- Opening intro (once per visit): the mark draws on blue, the name rises, the tagline follows.
- Home: their headline "Property problem? We have solutions." on a blue-washed photo, a Buy / Rent /
  Sell-or-rent-out search, latest listings, "We buy. We solve. We close.", a listing of the week,
  a list-your-property form, and a map of where the listings are.
- Properties: filters for buy / rent, type, location and budget, sorting, and a saved shortlist (hearts).
- A page per listing: photos with a lightbox, the Price | Location | Facility bar, facts, a plot panel
  and diagram for land, viewing and WhatsApp buttons.
- About us and Contact us.
- Every form opens WhatsApp on +961 70 333 333 with the message already written.
- Arabic and English, switched from the header.

## Files

- `assets/js/data.js` — photos, listings and contact details. This is the file to edit.
- `assets/js/i18n.js` — the Arabic text.
- `assets/js/site.js` — the engine (routing, cards, filters, forms, map, lightbox).
- `assets/css/site.css` — the design.

## To replace before going live

1. **Prices and sizes.** The nine listings come from their Instagram posts. Only two posts give a price
   (Ajaltoun apartment $125,000; Dora $3,500 / month). The others show "Price on request", and three
   show "Size on request" (Kleiat duplex, Achrafieh clinic, Achrafieh apartment). Fill them in
   `data.js` (`price`, `area`).
2. **Photos.** Every photo is a stock placeholder and each land picture is a drawn illustration, not the
   real plot. Each listing page says so. Swap in their own photos in `assets/media/` and register
   them in `IP_MEDIA`.
3. **"Rez-de-jardin".** Their Ajaltoun post is written "Red Jardin"; the site reads it as rez-de-jardin
   (a garden-floor apartment). Confirm with them.
4. **Logo.** The mark is a redraw as lines. Put their logo file in when they send it.
5. **Text.** The "We buy / We solve / We close" paragraphs, the About text and the four services were
   written for the demo from their bio ("Investments, Acquisitions, Solutions").
6. **Map pins** are approximate. Kfarabida is north of the map and is shown as a note.
7. **Facebook link.** Set to facebook.com/icelandproperty from the handle on their posts; check it opens their page.
