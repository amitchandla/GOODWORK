/* =========================================================================
   GOLDEN PIZZA CAFE — SITE CONFIGURATION
   Edit anything in this file to update the whole site. Nothing else in
   the codebase needs to change.
   ========================================================================= */

const RESTAURANT = {
  name: "Golden Pizza Cafe",
  tagline: "Hot & Delicious Pizza in Bahal",
  phone: "7027218194",
  whatsapp: "917027218194", // country code + number, no + or spaces
  email: "goldenpizzamgmt@gmail.com",
  instagram: "https://www.instagram.com/golden_pizza_bahal/",
  instagramHandle: "@golden_pizza_bahal",
  addressLines: [
    "Golden Pizza Cafe, Pilani Road",
    "Near Parshuram Dharamshala / Nagori Mirch Masala",
    "Bahal, District Bhiwani, Haryana – 127028"
  ],
  googleMaps: "https://maps.app.goo.gl/1PE2WAi36FpqREQa7",
  hours: "9:00 AM – 9:00 PM, all week",

  /* Restaurant location for delivery-distance calculation.
     NOTE: These are Bahal town-centre coordinates (verified via public
     records) used as a default. Replace with the exact pin from your
     Google Maps listing for precise distance calculation:
     Google Maps → your location → Share → the lat/lng in the URL. */
  location: { lat: 28.6297, lng: 75.6178 },

  delivery: {
    freeUpToKm: 5,
    perKmChargeAfter: 10, // ₹10 per additional km, rounded UP
  },

  upiId: "vamit3421-3@okaxis",

  offer: {
    title: "FREE Cold Coffee with Ice Cream",
    subtitle: "On every order of ₹200 or more",
    minOrder: 200,
  },

  combos: [
    { price: 199, items: "1 Pizza + 1 Sandwich + 1 Burger + 1 Cold Coffee with Ice Cream" },
    { price: 399, items: "1 Medium Pizza + 2 Sandwich + 2 Burger + 2 Cold Coffee with Ice Cream" },
    { price: 499, items: "1 Large Pizza + 2 Burger + 2 Sandwich + 2 Cold Coffee with Ice Cream" },
  ],
};
