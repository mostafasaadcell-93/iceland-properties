/**
 * Iceland Property: site data.
 *
 * MEDIA: every photo registered once by id. src = full WebP, thumb = small WebP for cards,
 * lqip = tiny blurred preview shown while it loads. Photos are stock placeholders; map-* are drawn illustrations.
 */
window.IP_MEDIA = {
  "hero-harbour": {"src":"assets/media/hero-harbour.webp","thumb":"assets/media/hero-harbour-sm.webp","width":1500,"height":1000,"alt":"Green hills and a harbour town on a bright blue coast","lqip":"data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAACwBACdASoYABAAPu1iqU2ppaOiMAgBMB2JbACdMoGvgAMr+xCwuvufFT/aF7sAAP4ja5frpQInreqI0bCnNvEX2tgATJ206pj7Cnemq72nbQ2JBbWddjyKUO/af2PEjdVvbdf8Wvo0H1Z5L2m5+to8Foj8rRedXrhFrSVIe0yldBJmlN7zCNy+2GlD91rPGVh7ppKe+1bjDAXRJOiBjlTCn1x8Lyf2b9vVKXDBhPSDGQdISQEoFf7H/wAAAA=="},
  "night-peaks": {"src":"assets/media/night-peaks.webp","thumb":"assets/media/night-peaks-sm.webp","width":1440,"height":960,"alt":"Mountain ridge under a blue night sky","lqip":"data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADQAwCdASoYABAAPu1kq04ppaQiMAgBMB2JQBOgBDv3XnJpnR3HW6AA/uvSOQPrFAyFXRWNlXpxLqWTyfEs6u/95WG/sKCOEwuXZY7ilhX7ds94yEz0bzQAAAA="},
  "bright-living": {"src":"assets/media/bright-living.webp","thumb":"assets/media/bright-living-sm.webp","width":2000,"height":1074,"alt":"Bright living room with white sofas and floor-to-ceiling windows","lqip":"data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAAAQBACdASoYAA0APu1iqU2ppaOiMAgBMB2JQBadMYibr6Oz0xePw/v0gAD+7XtmEwuzS8uv9gkc5MgZQcqU0YXEcJ97UaE09rvAEUnmwfWBsFb7ZgvG/wb26zR+ZaIzunut2fxSDLkQixVxSfVNXn9THaU1C/GQxEC5Mrp5+dHEOxeBgAA="},
  "glass-tower": {"src":"assets/media/glass-tower.webp","thumb":"assets/media/glass-tower-sm.webp","width":1920,"height":1440,"alt":"Glass office tower seen from below","lqip":"data:image/webp;base64,UklGRtYAAABXRUJQVlA4IMoAAAAQBQCdASoYABIAPu1qrFEppaQiqAqpMB2JZAC7MxgBuGyU51ZBrSG+pxKRV0cXsaZwAP7l9NPaYHTHDcf8FpcWrORNnJBhir15DLybZrhj9zFU3Z4y4YdG9U49a7WAYP97MJlnouJFzO+pLLBA78DpJ4iVic/TbhUSvS/GI/+smC7+otyA/P9KyI3AeErmIETVZvsBaduBjLZrM6ReO0Fob+gYcyBNFqjbf6aC+f7rh3oTlpcLPqbi9onK581GA0B2uaypgDaAAAAA"},
  "brick-duplex": {"src":"assets/media/brick-duplex.webp","thumb":"assets/media/brick-duplex-sm.webp","width":1920,"height":1152,"alt":"Modern brick and black-clad residential building","lqip":"data:image/webp;base64,UklGRqYAAABXRUJQVlA4IJoAAACQBACdASoYAA4APu1iqU2ppaOiMAgBMB2JagCdMoAlphOcrTufTzxgEaTX7wAA/ucj7P9PFQyVqgben8adnFQhodWxoRqEgKJLqAS+7s4KmJP//beF7/9lqaDGwVQpPGH6X6rJuBsFO5OSkfQE8XOPu6sNA6qPcgLFjY+CvQ/UUrFP/p5p0T2lIgn8tWkwhoR5YJLIjmk4AAAA"},
  "white-kitchen": {"src":"assets/media/white-kitchen.webp","thumb":"assets/media/white-kitchen-sm.webp","width":1420,"height":730,"alt":"White kitchen with an island and timber stools","lqip":"data:image/webp;base64,UklGRpoAAABXRUJQVlA4II4AAADwAwCdASoYAAwAPu1iqU2ppaOiMAgBMB2JYgCdAB6wMTbiJBk/s4AAAP5YHka5YFJ+E6atvH9k5AOkRduZQCj9YdLEVrsxFyemKhYgSGhVhJHAx1Ccl6f96ZvXI+Qkja8msAy9JQKCN75/ctWFdkdzxrVUtxN+SncIK/wVzWN4PblCvJksrnLdcI0TZkAA"},
  "flower-terrace": {"src":"assets/media/flower-terrace.webp","thumb":"assets/media/flower-terrace-sm.webp","width":1920,"height":1031,"alt":"Terrace with bougainvillea, lanterns and outdoor seating","lqip":"data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAACQBACdASoYAA0APu1iqU2ppaQiMAgBMB2JbACdMoR3ACPdmeF30aJGpkQ/W4AA/kRExapUjrGKp4qBP86K0lSAjgY4uN+CghoRQTFMXSQtL9grmUGNsuRb4RVAOb4AT1ozGzmrXR0ZT5+/3IWISUw9tAZHb9vmGvcT83I9u4I3sFbM2McHe4804aAXrLlZ+0NlS84tjn/cYbXp0w5pixv643+D/gV66vtTpVuBIlQVknFzAAA="},
  "grey-lounge": {"src":"assets/media/grey-lounge.webp","thumb":"assets/media/grey-lounge-sm.webp","width":1435,"height":745,"alt":"Open lounge with a grey sectional and garden doors","lqip":"data:image/webp;base64,UklGRp4AAABXRUJQVlA4IJIAAADwAwCdASoYAAwAPu1iqU2ppaQiMAgBMB2JZQDCgBZ2XMKvbbyAn2UAAP7QX0SDj7qhhJpfvhYyOPtvNhWPriMoXl9gFAHK41COtXTCyO+zgmIyDrmhcJ09w7pVNd/m3C19tBKbxpvjMQrindMd/vzor8hC5me0V4x4qGhngt7ek1Pg4WTRcik+5uhk2dW7AAAAAA=="},
  "soft-bedroom": {"src":"assets/media/soft-bedroom.webp","thumb":"assets/media/soft-bedroom-sm.webp","width":1340,"height":740,"alt":"Bedroom with layered bedding and a reading corner","lqip":"data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JQBYdhHuEfN9Gjk1ZzASgAM49dOs7qAGLdqvNwd6UZx9RPmw1pKm/qIfnNvqBSKQgWLXG8HsjhAts2xU0R8s28KlEsCcK7JUI5VSad1XTLh/qISv2bZh6vb//HwXJnI5lX9f4+E9Fs5nsnhCfgHRAAAA="},
  "velvet-living": {"src":"assets/media/velvet-living.webp","thumb":"assets/media/velvet-living-sm.webp","width":1420,"height":730,"alt":"Living room with a green velvet sofa and wall panelling","lqip":"data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAAAQBACdASoYAAwAPu1iqk2ppaQiMAgBMB2JZwDA3CK5lvG3JzLtkX2AAAD+yLuoJscoV7R88tv/azB92lhwlq8nZeVZr1m4Y9TY2BNlJmjZJUHPoEJtu//XlJhW/eJpScDkbML30pYqwUWNc5JuaSLKEZxEl0fHLyVSOxQMVJZTDyDnUt1wQAAA"},
  "dining": {"src":"assets/media/dining.webp","thumb":"assets/media/dining-sm.webp","width":1340,"height":740,"alt":"Dining table with grey chairs beside tall windows","lqip":"data:image/webp;base64,UklGRpYAAABXRUJQVlA4IIoAAADwAwCdASoYAA0APu1iqU2ppaOiMAgBMB2JYwAAPBqvsyFYNKXUGV1EAP7q5WHRIx2xGWyib0vqQfPj+AXiMv32lueJW0b/dEUKA3X4g0Wpr0SyxOtULMNVF+FKu7q0nc3xLHgCakbrRafAbnvDX9QrlWjm9NmV2hW/iZD/tlTUmB38r7afxRAAAAA="},
  "glass-bedroom": {"src":"assets/media/glass-bedroom.webp","thumb":"assets/media/glass-bedroom-sm.webp","width":1420,"height":730,"alt":"Bedroom with a timber bed frame and a glass partition","lqip":"data:image/webp;base64,UklGRowAAABXRUJQVlA4IIAAAAAwBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYwAAYZyBh+ShBKT8qA5JewAA9r2L/dg4i6Xb7aIJJRG9AfvELf2js+jqho/F5KTPKQdyoCaXp/4zG6/DxO/h116Uft5JX1kgDDmvtahAUPkJivogWb69NSd4CPMNgnteNbZczAQAAA=="},
  "leather-corner": {"src":"assets/media/leather-corner.webp","thumb":"assets/media/leather-corner-sm.webp","width":2000,"height":939,"alt":"Leather armchair and plants in a bright corner","lqip":"data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAACwBACdASoYAAsAPu1kqU2ppaQiMAgBMB2JYgCxDCd0AdP+A8TOoxDAH4OhQHv4AP7tSBpHJGOJIbokua1YVszRcssh1bBofqDMlMKrOXutJoUBJkcLy7wOORi9L+rXsiLpXnTYXYL4AlzmB7fwpahT0vBbUW29xbIhj488ZwOkRC4XiaV07Xw/rCJiCx9jrAA="},
  "art-living": {"src":"assets/media/art-living.webp","thumb":"assets/media/art-living-sm.webp","width":1420,"height":730,"alt":"Living room with framed art, plants and a grey sofa","lqip":"data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAAAQBACdASoYAAwAPu1iqU2ppaOiMAgBMB2JYgCdMoACD08fKtInrT6kAADNxCicJrMvI+YeS0BtKSt20eOwfZVnT8zKYEJw6oomzfLLO2rjv/N82dzHRt/z0bXyE5M9tO0KO0VCcnW+5+dIHOaWTwjjrSEfpw7mqW0g+UJs/0iUNzB4Xa8eMGVYQQXN/FgqKBowAAAA"},
  "orange-lounge": {"src":"assets/media/orange-lounge.webp","thumb":"assets/media/orange-lounge-sm.webp","width":1340,"height":740,"alt":"Living room with an orange sectional and arched mirror","lqip":"data:image/webp;base64,UklGRpIAAABXRUJQVlA4IIYAAADQAwCdASoYAA0APu1iqU2ppaQiMAgBMB2JZACw7B92MgeYdspd9wgA+xmEgrIfN47hyIYmUVracOIKzWh+mo9ffZy9Q2ZbvI1vBhkX7hybzWWj/Ov8PMeT4bz18cSk3WdyFUSoaaIQYes5dSfvCJXpsr+xrpJywej+1wEOPLDVt4G3w2K4AA=="},
  "map-faqra": {"src":"assets/media/map-faqra.webp","thumb":"assets/media/map-faqra-sm.webp","width":1500,"height":1725,"alt":"Illustrated map of the plot","lqip":"data:image/webp;base64,UklGRsAAAABXRUJQVlA4ILQAAACwBQCdASoYABwAPu1iqE2ppaOiMAgBMB2JQBhQBPpht/IO/RTdLFsh283tnbgqT6LXCPwp7PAA/R+7JLm1gcRlhWcuFfE/8N4h+ttaQ+8MRhSEIlmni+o0VRL3dxk6tEU24gkbwzhxFRvcr3zK1yb7Z7gu/6h+Z0Y6ii9AZWuA+RcjNWd9d213agnnGjwZremmQmTM+S7DM3XY+BMsP64XR7lKriGk6YpgyooFnxUk0IngAAA="},
  "map-ajaltoun": {"src":"assets/media/map-ajaltoun.webp","thumb":"assets/media/map-ajaltoun-sm.webp","width":1500,"height":1725,"alt":"Illustrated map of the plot","lqip":"data:image/webp;base64,UklGRroAAABXRUJQVlA4IK4AAABQBQCdASoYABwAPu1mqk2ppaQiMAgBMB2JYgCo+bJxlslQWsyVuJYb2ltL4my5UHvoiAAA/i5FjH2w4QwJra9LWdvkJ8xcLLksSrv7tWrk+1lpmlpb7Y2BtoJGN3EwLFhu0XFwc2qd9fJJQ0JI/tuZ5LgqixGYfCHR0E4pBq7Kv68GI/Lmgtt4f+ZLLrdGIUFGpRGf4bMrIzvzmbrokZPVnx1gedDVWCZk7McgAAA="},
  "map-kfarabida": {"src":"assets/media/map-kfarabida.webp","thumb":"assets/media/map-kfarabida-sm.webp","width":1500,"height":1725,"alt":"Illustrated map of the plot","lqip":"data:image/webp;base64,UklGRtwAAABXRUJQVlA4INAAAABwBQCdASoYABwAPu1orlCppaQiqAqpMB2JbACsM1XBSUa4LiOgVMBQBho4LZ+C77qierfAAP7p8/dqf0cC3NBw3RK25D3XURA9LdmzXgVre4w6ePyuijRFyDmsTmgf1+B3NBTxW2LAbjnsYK8Av2IWKokJ3AsKXSMHTA2xAbE8zN3dHZjO3+aOsvlJlK8Z2LMJ4i3nLiEYZasma9zgbe+BCdkioUm5WiDd+YcJW66CLYm8kgUPLeGssBYF81T30QIgvU4Q2btH9dNBsFkAAAAA"}
};

/**
 * LISTINGS: order here = order on the site. All nine come from Iceland Property's Instagram posts.
 *   deal: "sale" | "rent"            also: the other deal when a post offers both ("For sale / rent")
 *   price: USD (per month for rent), or null to show "Price on request"
 *   area: sqm, or null to show "Size on request". areaText replaces it for a range.
 *   zoning: [ground %, total %] for land, as written on the post ("Zone 25/50")
 *   pin: [lat, lon] for the map, approximate. Leave it out for a place beyond the map.
 *   mapLabel: false hides the name on the map when two pins share a place
 * Photos are stock placeholders and the land maps are illustrations: swap them for the real ones.
 */
window.IP_LISTINGS = [
  {
    slug: "ajaltoun-rez-de-jardin", title: "Rez-de-jardin apartment in Ajaltoun", deal: "sale", type: "Apartment",
    price: 125000, area: 120, beds: 2, location: "Ajaltoun", region: "Keserwan", facility: "2 bedrooms, garden floor",
    summary: "A 120 sqm two-bedroom apartment on the garden floor, with a beautiful rez-de-jardin.",
    description: "A two-bedroom apartment of 120 sqm in Ajaltoun, on the garden floor of the building, with its own beautiful rez-de-jardin to sit out in.",
    features: ["120 sqm", "2 bedrooms", "Beautiful rez-de-jardin", "Garden floor"],
    coverId: "flower-terrace", galleryIds: ["flower-terrace", "grey-lounge", "soft-bedroom"], pin: [33.968, 35.69]
  },
  {
    slug: "dora-shops-and-offices", title: "Shops and offices in Dora", deal: "rent", also: "sale", type: "Commercial",
    price: 3500, area: 330, location: "Dora", region: "Metn", facility: "Shops, offices, parking",
    summary: "330 sqm on three levels: ground-floor shops, upper-floor offices and a lower level, with parking in front.",
    description: "A 330 sqm commercial property in Dora, for sale or for rent. It has ground-floor shops, offices on the upper floor and a lower level, with parking spaces in front of the shops. Ideal for a showroom, offices, clinics or as an investment.",
    features: ["330 sqm in total", "Level -1: 130 sqm", "Ground-floor shops: 100 sqm", "Upper-floor offices: 100 sqm", "Front parking spaces for the shops", "Ideal for a showroom, offices, clinics or investment"],
    coverId: "glass-tower", galleryIds: ["glass-tower"], pin: [33.897, 35.553]
  },
  {
    slug: "faqra-land", title: "Land in Faqra", deal: "sale", type: "Land",
    price: null, area: 1140, zoning: [25, 50], location: "Faqra", region: "Keserwan", facility: "Sea and mountain view",
    summary: "A 1,140 sqm plot in Faqra with an amazing sea and mountain view. Zone 25/50.",
    description: "A 1,140 sqm plot of land in Faqra with an amazing view of the sea and the mountains. The land is in zone 25/50.",
    features: ["1,140 sqm", "Amazing sea and mountain view", "Zone 25/50"],
    coverId: "map-faqra", galleryIds: ["map-faqra"], pin: [33.992, 35.805]
  },
  {
    slug: "antelias-project", title: "Antelias project: 7 apartments", deal: "sale", type: "Apartment",
    price: null, area: null, areaText: "145 to 250 sqm", location: "Antelias", region: "Metn", facility: "7 apartments available",
    summary: "Seven apartments available in a project in Antelias, from 145 to 250 sqm.",
    description: "A residential project in Antelias with seven apartments available, in sizes from 145 to 250 sqm. Ask us for the floor plans and the price of each apartment.",
    features: ["7 apartments available", "Sizes from 145 to 250 sqm", "Floor plans on request"],
    coverId: "brick-duplex", galleryIds: ["brick-duplex", "bright-living", "white-kitchen"], pin: [33.916, 35.592]
  },
  {
    slug: "kleiat-furnished-duplex", title: "Fully furnished duplex in Kleiat", deal: "rent", type: "Duplex",
    price: null, area: null, location: "Kleiat", region: "Keserwan", facility: "Fully furnished",
    summary: "A fully furnished duplex for rent in Kleiat.",
    description: "A fully furnished duplex for rent in Kleiat, in the Keserwan mountains. Ask us for the size, the rent and a viewing.",
    features: ["Duplex on two floors", "Fully furnished"],
    coverId: "velvet-living", galleryIds: ["velvet-living", "dining", "glass-bedroom"], pin: [33.985, 35.716]
  },
  {
    slug: "kfarabida-land", title: "Land in Kfarabida", deal: "sale", type: "Land",
    price: null, area: 1000, location: "Kfarabida", region: "Batroun", facility: "Land for sale",
    summary: "A 1,000 sqm plot of land for sale in Kfarabida, on the Batroun coast.",
    description: "A 1,000 sqm plot of land for sale in Kfarabida, on the Batroun coast. Ask us for the zoning, the price and a visit.",
    features: ["1,000 sqm", "Batroun coast"],
    coverId: "map-kfarabida", galleryIds: ["map-kfarabida"]
  },
  {
    slug: "achrafieh-clinic", title: "Clinic next to Hôtel-Dieu, Achrafieh", deal: "rent", type: "Commercial",
    price: null, area: null, location: "Achrafieh", region: "Beirut", facility: "Next to Hôtel-Dieu",
    summary: "A clinic for rent in Achrafieh, next to Hôtel-Dieu hospital.",
    description: "A clinic for rent in Achrafieh, right next to Hôtel-Dieu hospital. Ask us for the size, the rent and a viewing.",
    features: ["Clinic space", "Next to Hôtel-Dieu hospital"],
    coverId: "leather-corner", galleryIds: ["leather-corner"], pin: [33.882, 35.519]
  },
  {
    slug: "achrafieh-two-bedroom-apartment", title: "Two-bedroom apartment in Achrafieh", deal: "sale", type: "Apartment",
    price: null, area: null, beds: 2, location: "Achrafieh", region: "Beirut", facility: "2 bedrooms",
    summary: "A two-bedroom apartment for sale in Achrafieh.",
    description: "A two-bedroom apartment for sale in Achrafieh, Beirut. Ask us for the size, the price and a viewing.",
    features: ["2 bedrooms", "In Achrafieh, Beirut"],
    coverId: "art-living", galleryIds: ["art-living", "orange-lounge"], pin: [33.89, 35.527], mapLabel: false
  },
  {
    slug: "ajaltoun-land", title: "Land in Ajaltoun", deal: "sale", type: "Land",
    price: null, area: 1200, location: "Ajaltoun", region: "Keserwan", facility: "Land for sale",
    summary: "A 1,200 sqm plot of land for sale in Ajaltoun.",
    description: "A 1,200 sqm plot of land for sale in Ajaltoun, in the Keserwan mountains. Ask us for the zoning, the price and a visit.",
    features: ["1,200 sqm", "Keserwan mountains"],
    coverId: "map-ajaltoun", galleryIds: ["map-ajaltoun"], pin: [33.958, 35.703], mapLabel: false
  }
];

window.IP_CONTACT = {
  phone: { display: "+961 70 333 333", wa: "96170333333" },
  instagram: [{ handle: "icelandproperty", url: "https://instagram.com/icelandproperty" }],
  facebook: "https://facebook.com/icelandproperty"
};
