# Food photos — drop-in guide

Right now the menu shows a clean branded placeholder (icon + dish name)
for every item, because this file is empty. The moment you add a real
photo here with the **exact filename** listed below, it appears on the
site automatically — no code editing needed.

## Why placeholders and not AI photos
I can't generate true photorealistic food photography, and I won't
hot-link photos I find on the web into your site — those belong to
other photographers/food blogs and using them on a commercial site
without a licence is a real legal risk for your business. The two safe
options are:

1. **Best result: your own photos.** Shoot each dish on your counter
   (natural light near the window works well), square-ish crop,
   consistent angle. This is also what real brands like Domino's and
   La Pino'z do — their menu photos are their own studio shots.
2. **Quick fill-in: licensed stock photos.** Sites like
   [Unsplash](https://unsplash.com) and [Pexels](https://pexels.com)
   offer free-for-commercial-use photos. Search the dish name (e.g.
   "paneer pizza", "cold coffee glass"), download, rename to match the
   filename below, and drop it into this folder.

Images should be roughly **4:3**, at least 800px wide, `.jpg` or `.jpeg`.
The site will crop/fit them automatically.

## Filenames needed (grouped by category)

**Pizza:** pizza-tomato, pizza-capsicum, pizza-onion, pizza-corn,
pizza-onion-capsicum, pizza-corn-tomato, pizza-jalapeno-corn,
pizza-paneer-corn, pizza-paneer-onion, pizza-margherita,
pizza-fresh-veggie, pizza-tandoori-paneer, pizza-farmhouse,
pizza-peppy-paneer, pizza-paneer-makhni, pizza-exotica,
pizza-paneer-chipotle, pizza-family-special, pizza-yam-dum,
pizza-extra-vanzza

**Sandwich:** sandwich-veg, sandwich-american, sandwich-tandoori-paneer,
sandwich-paneer-makhni, sandwich-paneer-chipotle, sandwich-golden-special

**Burger:** burger-veg, burger-aloo-tikki, burger-veg-tikki,
burger-paneer, burger-tandoori, burger-makhni

**Noodles:** noodles-chinese, noodles-paneer, manchurian, chilli-potato

**Momos:** momos-steam, momos-fried, momos-gravy

**Pasta:** pasta-white-sauce, pasta-red-sauce, pasta-mix-sauce,
pasta-makhni, pasta-tandoori

**Maggie:** maggie-plain, maggie-veg, maggie-spice-tadka, maggie-mania

**Starters:** fries-french, fries-piri-piri, fries-cheese

**Shakes:** shake-banana, shake-strawberry, shake-blueberry,
shake-butterscotch, shake-oreo

**Coffee:** coffee-hot, coffee-cold, coffee-cold-icecream

**Mojito/Mocktail:** mocktail-strawberry, mojito-mint, mojito-green-apple,
lemon-tea

All filenames take a `.jpg` extension, e.g. `pizza-margherita.jpg`.
The exact list also lives in `/js/menu-data.js` next to each item's
`img:` field, so you can cross-check there too.
