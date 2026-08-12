/* =========================================================================
   GOLDEN PIZZA CAFE — MENU DATA
   Every price below is copied exactly from the uploaded menu boards
   (Menu A, Menu B, Menu C, Value Menu). Nothing invented, nothing removed.
   If you ever change a price on your printed board, change it here too —
   the whole site (cards, cart, checkout, WhatsApp message) reads from
   this one file.

   IMAGES: img points to assets/food/<file>. Drop a real photo in with the
   exact filename and it appears automatically — no code changes needed.
   See /assets/food/README.md for the full shopping list of filenames.
   ========================================================================= */

const MENU_DATA = [

  /* ---------------- PIZZA — single topping (flat price) ---------------- */
  { id: "p01", name: "Tomato Pizza", category: "pizza", desc: "Classic base topped with fresh tomato.", price: 59, img: "assets/food/pizza-tomato.jpg" },
  { id: "p02", name: "Capsicum Pizza", category: "pizza", desc: "Simple and fresh, loaded with capsicum.", price: 59, img: "assets/food/pizza-capsicum.jpg" },
  { id: "p03", name: "Onion Pizza", category: "pizza", desc: "A classic favourite with double onion.", price: 59, img: "assets/food/pizza-onion.jpg" },
  { id: "p04", name: "Sweet Corn Pizza", category: "pizza", desc: "Cheesy base loaded with sweet corn.", price: 59, img: "assets/food/pizza-corn.jpg" },

  /* ---------------- PIZZA — double topping (S / M / L) ---------------- */
  { id: "p05", name: "Onion + Capsicum Pizza", category: "pizza", desc: "Onion and capsicum on a cheesy base.", sizes: { S: 79, M: 149, L: 240 }, img: "assets/food/pizza-onion-capsicum.jpg" },
  { id: "p06", name: "Corn + Tomato Pizza", category: "pizza", desc: "Sweet corn and juicy tomato.", sizes: { S: 79, M: 149, L: 240 }, img: "assets/food/pizza-corn-tomato.jpg" },
  { id: "p07", name: "Jalapeno + Corn Pizza", category: "pizza", desc: "Spicy jalapeno with sweet corn.", sizes: { S: 79, M: 149, L: 240 }, img: "assets/food/pizza-jalapeno-corn.jpg" },
  { id: "p08", name: "Paneer + Corn Pizza", category: "pizza", desc: "Soft paneer cubes with sweet corn.", sizes: { S: 99, M: 179, L: 259 }, img: "assets/food/pizza-paneer-corn.jpg" },
  { id: "p09", name: "Paneer + Onion Pizza", category: "pizza", desc: "Paneer cubes with fresh onion.", sizes: { S: 99, M: 179, L: 259 }, img: "assets/food/pizza-paneer-onion.jpg" },

  /* ---------------- PIZZA — veg mix (S / M / L) ---------------- */
  { id: "p10", name: "Cheese Margherita", category: "pizza", desc: "Extra cheese, the timeless classic.", sizes: { S: 99, M: 149, L: 249 }, img: "assets/food/pizza-margherita.jpg", tag: "Bestseller" },
  { id: "p11", name: "Fresh Veggie", category: "pizza", desc: "Onion, capsicum and tomato.", sizes: { S: 120, M: 179, L: 279 }, img: "assets/food/pizza-fresh-veggie.jpg" },
  { id: "p12", name: "Tandoori Paneer", category: "pizza", desc: "Onion, capsicum, corn, tomato, paneer and black olives, tandoori style.", sizes: { S: 149, M: 199, L: 299 }, img: "assets/food/pizza-tandoori-paneer.jpg", tag: "Chef's Pick" },
  { id: "p13", name: "Farm House", category: "pizza", desc: "Onion, capsicum, corn and mushroom.", sizes: { S: 149, M: 199, L: 349 }, img: "assets/food/pizza-farmhouse.jpg" },
  { id: "p14", name: "Peppy Paneer", category: "pizza", desc: "Onion, capsicum, paneer and red paprika.", sizes: { S: 149, M: 199, L: 349 }, img: "assets/food/pizza-peppy-paneer.jpg" },
  { id: "p15", name: "Paneer Makhni", category: "pizza", desc: "Onion, capsicum and paneer in makhni sauce.", sizes: { S: 149, M: 199, L: 349 }, img: "assets/food/pizza-paneer-makhni.jpg" },
  { id: "p16", name: "Exotica", category: "pizza", desc: "Tomato, corn, jalapeno, black olives and capsicum.", sizes: { S: 149, M: 220, L: 349 }, img: "assets/food/pizza-exotica.jpg" },
  { id: "p17", name: "Paneer Chipotle", category: "pizza", desc: "Onion, capsicum and paneer, chipotle style.", sizes: { S: 149, M: 199, L: 349 }, img: "assets/food/pizza-paneer-chipotle.jpg" },
  { id: "p18", name: "Family Special", category: "pizza", desc: "Onion, capsicum, tomato, jalapeno, black olives and paneer.", sizes: { S: 149, M: 199, L: 349 }, img: "assets/food/pizza-family-special.jpg", tag: "Bestseller" },
  { id: "p19", name: "Yam Dum Extra Cheese", category: "pizza", desc: "Onion, capsicum, tomato, corn and jalapeno, loaded with extra cheese.", sizes: { S: 149, M: 220, L: 399 }, img: "assets/food/pizza-yam-dum.jpg" },
  { id: "p20", name: "Veg Extra Vanzza", category: "pizza", desc: "Onion, capsicum, tomato, jalapeno and black olives, extra topping.", sizes: { S: 149, M: 220, L: 399 }, img: "assets/food/pizza-extra-vanzza.jpg" },

  /* ---------------- SANDWICH ---------------- */
  { id: "sw01", name: "Veg Sandwich", category: "sandwich", desc: "Grilled classic with fresh vegetables.", price: 69, img: "assets/food/sandwich-veg.jpg" },
  { id: "sw02", name: "American Veg Sandwich", category: "sandwich", desc: "Loaded veg sandwich, American style.", price: 79, img: "assets/food/sandwich-american.jpg" },
  { id: "sw03", name: "Tandoori Paneer Sandwich", category: "sandwich", desc: "Grilled sandwich with tandoori paneer.", price: 99, img: "assets/food/sandwich-tandoori-paneer.jpg" },
  { id: "sw04", name: "Paneer Makhni Sandwich", category: "sandwich", desc: "Paneer in makhni sauce, grilled.", price: 120, img: "assets/food/sandwich-paneer-makhni.jpg" },
  { id: "sw05", name: "Paneer Chipotle Sandwich", category: "sandwich", desc: "Smoky chipotle paneer, grilled.", price: 120, img: "assets/food/sandwich-paneer-chipotle.jpg" },
  { id: "sw06", name: "Golden Pizza Special Sandwich", category: "sandwich", desc: "Our signature loaded sandwich.", price: 130, img: "assets/food/sandwich-golden-special.jpg", tag: "Signature" },

  /* ---------------- BURGER ---------------- */
  { id: "b01", name: "Veg Burger", category: "burger", desc: "Classic veg patty burger.", price: 39, img: "assets/food/burger-veg.jpg" },
  { id: "b02", name: "Aloo Tikki Burger", category: "burger", desc: "Spiced potato tikki patty.", price: 49, img: "assets/food/burger-aloo-tikki.jpg" },
  { id: "b03", name: "Veg Tikki Burger", category: "burger", desc: "Crisp vegetable tikki patty.", price: 59, img: "assets/food/burger-veg-tikki.jpg" },
  { id: "b04", name: "Paneer Burger", category: "burger", desc: "Grilled paneer patty burger.", price: 69, img: "assets/food/burger-paneer.jpg" },
  { id: "b05", name: "Tandoori Burger", category: "burger", desc: "Smoky tandoori-spiced patty.", price: 69, img: "assets/food/burger-tandoori.jpg" },
  { id: "b06", name: "Makhni Burger", category: "burger", desc: "Rich makhni sauce loaded burger.", price: 79, img: "assets/food/burger-makhni.jpg" },

  /* ---------------- NOODLES ---------------- */
  { id: "n01", name: "Chinese Noodle", category: "noodles", desc: "Classic wok-tossed noodles.", price: 59, img: "assets/food/noodles-chinese.jpg" },
  { id: "n02", name: "Paneer Noodles", category: "noodles", desc: "Noodles tossed with paneer cubes.", price: 79, img: "assets/food/noodles-paneer.jpg" },
  { id: "n03", name: "Manchurian", category: "noodles", desc: "Veg Manchurian in tangy sauce.", price: 79, img: "assets/food/manchurian.jpg" },
  { id: "n04", name: "Chilli Potato", category: "noodles", desc: "Crispy potato tossed in chilli sauce.", price: 89, img: "assets/food/chilli-potato.jpg" },

  /* ---------------- MOMOS ---------------- */
  { id: "m01", name: "Steam Momos", category: "momos", desc: "Soft steamed veg momos.", price: 59, img: "assets/food/momos-steam.jpg" },
  { id: "m02", name: "Fried Momos", category: "momos", desc: "Crispy pan-fried veg momos.", price: 69, img: "assets/food/momos-fried.jpg" },
  { id: "m03", name: "Gravy Momos", category: "momos", desc: "Momos tossed in spicy gravy.", price: 99, img: "assets/food/momos-gravy.jpg" },

  /* ---------------- PASTA ---------------- */
  { id: "pa01", name: "White Sauce Pasta", category: "pasta", desc: "Creamy white sauce pasta.", price: 79, img: "assets/food/pasta-white-sauce.jpg" },
  { id: "pa02", name: "Red Sauce Pasta", category: "pasta", desc: "Classic tangy red sauce pasta.", price: 89, img: "assets/food/pasta-red-sauce.jpg" },
  { id: "pa03", name: "Mix Sauce Pasta", category: "pasta", desc: "Best of both — red and white sauce.", price: 120, img: "assets/food/pasta-mix-sauce.jpg" },
  { id: "pa04", name: "Makhni Sauce Pasta", category: "pasta", desc: "Rich makhni sauce pasta.", price: 149, img: "assets/food/pasta-makhni.jpg" },
  { id: "pa05", name: "Tandoori Sauce Pasta", category: "pasta", desc: "Smoky tandoori sauce pasta.", price: 149, img: "assets/food/pasta-tandoori.jpg" },

  /* ---------------- MAGGIE ---------------- */
  { id: "mg01", name: "Plain Maggie", category: "maggie", desc: "Simple and comforting.", price: 39, img: "assets/food/maggie-plain.jpg" },
  { id: "mg02", name: "Veg Maggie", category: "maggie", desc: "Loaded with fresh vegetables.", price: 49, img: "assets/food/maggie-veg.jpg" },
  { id: "mg03", name: "Spice Tadka Maggie", category: "maggie", desc: "Extra spicy tadka style.", price: 59, img: "assets/food/maggie-spice-tadka.jpg" },
  { id: "mg04", name: "Maggie Mania", category: "maggie", desc: "Our fully loaded special Maggie.", price: 69, img: "assets/food/maggie-mania.jpg" },

  /* ---------------- STARTER ---------------- */
  { id: "st01", name: "French Fries", category: "starter", desc: "Crispy golden fries.", price: 69, img: "assets/food/fries-french.jpg" },
  { id: "st02", name: "Piri Piri Fries", category: "starter", desc: "Fries tossed in piri piri seasoning.", price: 79, img: "assets/food/fries-piri-piri.jpg" },
  { id: "st03", name: "Cheese Fries", category: "starter", desc: "Loaded with melted cheese.", price: 99, img: "assets/food/fries-cheese.jpg" },

  /* ---------------- SHAKE ---------------- */
  { id: "sh01", name: "Banana Shake", category: "shake", desc: "Fresh banana milkshake.", price: 49, img: "assets/food/shake-banana.jpg" },
  { id: "sh02", name: "Strawberry Shake", category: "shake", desc: "Creamy strawberry milkshake.", price: 59, img: "assets/food/shake-strawberry.jpg" },
  { id: "sh03", name: "Blue Berry Shake", category: "shake", desc: "Rich blueberry milkshake.", price: 69, img: "assets/food/shake-blueberry.jpg" },
  { id: "sh04", name: "Butter Scotch Shake", category: "shake", desc: "Classic butterscotch milkshake.", price: 69, img: "assets/food/shake-butterscotch.jpg" },
  { id: "sh05", name: "Oreo Shake", category: "shake", desc: "Loaded with crushed Oreo cookies.", price: 79, img: "assets/food/shake-oreo.jpg", tag: "Bestseller" },

  /* ---------------- COFFEE ---------------- */
  { id: "cf01", name: "Hot Coffee", category: "coffee", desc: "Freshly brewed hot coffee.", price: 39, img: "assets/food/coffee-hot.jpg" },
  { id: "cf02", name: "Cold Coffee", category: "coffee", desc: "Chilled and frothy cold coffee.", price: 59, img: "assets/food/coffee-cold.jpg" },
  { id: "cf03", name: "Cold Coffee + Ice Cream", category: "coffee", desc: "Cold coffee topped with ice cream.", price: 79, img: "assets/food/coffee-cold-icecream.jpg" },

  /* ---------------- MOCKTAIL / MOJITO ---------------- */
  { id: "mj01", name: "Strawberry Mocktail", category: "mojito", desc: "Refreshing strawberry mocktail.", price: 49, img: "assets/food/mocktail-strawberry.jpg" },
  { id: "mj02", name: "Mint Mojito", category: "mojito", desc: "Classic minty mojito.", price: 59, img: "assets/food/mojito-mint.jpg" },
  { id: "mj03", name: "Green Apple Mojito", category: "mojito", desc: "Crisp green apple mojito.", price: 69, img: "assets/food/mojito-green-apple.jpg" },
  { id: "mj04", name: "Lemon Tea", category: "mojito", desc: "Refreshing chilled lemon tea.", price: 69, img: "assets/food/lemon-tea.jpg" },

  /* ---------------- QUICK BITES / VALUE MENU (separate board pricing) ---------------- */
  { id: "vq01", name: "Simple Burger", category: "combo", desc: "Value menu — basic veg burger.", price: 25, img: "assets/food/burger-veg.jpg" },
  { id: "vq02", name: "Aloo Tikki Burger (Mini)", category: "combo", desc: "Value menu — mini potato tikki burger.", price: 30, img: "assets/food/burger-aloo-tikki.jpg" },
  { id: "vq03", name: "Fingerchips", category: "combo", desc: "Value menu — half or full finger chips.", sizes: { Half: 30, Full: 50 }, img: "assets/food/fries-french.jpg" },
  { id: "vq04", name: "Chowmin", category: "combo", desc: "Value menu — half or full chowmin.", sizes: { Half: 30, Full: 50 }, img: "assets/food/noodles-chinese.jpg" },
  { id: "vq05", name: "Momos (Value)", category: "combo", desc: "Value menu — half or full momos.", sizes: { Half: 30, Full: 60 }, img: "assets/food/momos-steam.jpg" },
];

/* Category display metadata */
const CATEGORY_META = {
  all:      { label: "All",       icon: "fa-utensils" },
  pizza:    { label: "Pizza",     icon: "fa-pizza-slice" },
  burger:   { label: "Burger",    icon: "fa-burger" },
  sandwich: { label: "Sandwich",  icon: "fa-bread-slice" },
  pasta:    { label: "Pasta",     icon: "fa-bowl-food" },
  momos:    { label: "Momos",     icon: "fa-dumpling" },
  noodles:  { label: "Noodles",   icon: "fa-bowl-rice" },
  maggie:   { label: "Maggie",    icon: "fa-fire-burner" },
  shake:    { label: "Shakes",    icon: "fa-blender" },
  coffee:   { label: "Coffee",    icon: "fa-mug-hot" },
  mojito:   { label: "Mojito",    icon: "fa-martini-glass-citrus" },
  starter:  { label: "Starters",  icon: "fa-fries" },
  combo:    { label: "Value Menu",icon: "fa-tags" },
};
