// All trip content lives here. Edit this file to update the site.
// Items marked "idea" are suggestions to confirm (hours/availability change in winter).
window.TRIP = {
  title: "Colorado",
  year: 2026,
  base: "Florissant, CO",
  start: "2026-12-19T00:00:00",
  end: "2026-12-23T23:59:59",
  dateLabel: "December 19 – 23, 2026",
  tagline: "A cozy cabin, fresh snow, and a very good day on the 21st.",
  elevation: "8,200 ft",
  home: { lat: 38.9889, lng: -105.283 },
  lodging: { name: "Airbnb", address: "52 Matagutsy Court, Florissant, CO", checkin: "After 11:00 am", from: "Round Rock, TX" },

  // Pit stops. "mile" is approximate distance from Round Rock along the likely route
  // (I-35 N, US-287 through Amarillo, US-87 to Raton, I-25 N). Verify in Maps and adjust.
  road: {
    from: "Round Rock, TX",
    to: "Florissant, CO",
    stops: [
      { name: "Round Rock, TX", mile: 0, tz: "CT", min: 0, kinds: [], note: "Leave with a full tank, snacks and a cooler.", ret: "Home!" },
      { name: "Hillsboro, TX (I-35)", mile: 130, tz: "CT", q: 8, min: 15, kinds: [], note: "Quick switch, restroom, coffee. Fuel is optional if you filled up at home.", ret: "Quick switch, restroom, coffee. Arrive at Round Rock from here." },
      { name: "Wichita Falls, TX (US-287)", mile: 285, tz: "CT", q: 15, min: 25, kinds: ["fuel"], note: "First fuel stop. Top off here.", ret: "Fuel stop. Top off before the final push home." },
      { name: "Childress, TX (US-287)", mile: 400, tz: "CT", q: 8, min: 15, kinds: [], note: "Quick switch. Towns get small from here, so use the restroom.", ret: "Quick switch and restroom." },
      { name: "Amarillo, TX", mile: 520, tz: "CT", q: 20, min: 45, kinds: ["fuel", "meal"], note: "Lunch and fill up. Don't skip fuel: stations thin out after here.", ret: "Lunch and fill up. Don't skip fuel." },
      { name: "Clayton, NM (US-87)", mile: 670, tz: "MT", q: 8, min: 15, kinds: ["fuel?"], note: "Remote stretch. Fuel here if you're below half a tank. Colorado and New Mexico are on Mountain Time (1 hr behind Texas).", ret: "Fuel here if below half a tank. Switching back to Central Time soon." },
      { name: "Trinidad, CO (I-25)", mile: 780, tz: "MT", q: 15, min: 25, kinds: ["fuel"], note: "Fuel up after Raton Pass. Check I-25 and Raton Pass conditions before continuing. Overnight here is the Plan B in bad weather.", ret: "Fuel up before Raton Pass. Check conditions first." },
      { name: "Colorado Springs, CO", mile: 915, tz: "MT", q: 20, min: 50, kinds: ["fuel", "grocery"], note: "Fill up before Ute Pass. Groceries here (Costco, Whole Foods, Trader Joe's, Safeway) only work if you arrive before closing; on a full-day drive you may land after 8 pm, and many stores close 8:30–10 pm, so check hours. Safeway or Walmart usually stay open latest. Backup: do the big shop on Sun 12/20 on the license trip.", ret: "Last fuel stop in a big city. Fill up before heading out." },
      { name: "Florissant, CO (Airbnb)", mile: 955, tz: "MT", min: 0, kinds: [], note: "Ute Pass on US-24 for the last stretch. Take it slowly if it's dark or icy.", ret: "Check-out, then start the drive." }
    ]
  },

  days: [
    {
      id: "d19", short: "Sat 12/19", name: "Arrival", date: "2026-12-19", icon: "bi-car-front",
      blurb: "Drive in, stock the kitchen, and settle in. Nothing scheduled after check-in.",
      items: [
        { time: "~4:30–5:00 am CT", title: "Leave Round Rock", note: "About 950 miles, roughly 14.5+ hours of driving before stops (confirm in Maps). See the Road Trip tab for the stop-by-stop plan. Likely route: Amarillo, then Raton NM / Trinidad CO, I-25 north to Colorado Springs, then US-24 west to Florissant. Colorado is one hour behind Texas, which helps." },
        { time: "En route", title: "Fuel + food stops", note: "Plan fuel at Amarillo and again in Raton or Trinidad. Fill up in Colorado Springs before the climb. Pack snacks and a cooler so stops stay short." },
        { time: "Roads", title: "Check winter road conditions", note: "Check cotrip.org (CO) and nmroads.com (NM) the night before and that morning. Colorado's Traction Law can be activated on mountain highways in storms. Your winter-rated tires should satisfy it, but check the tread and markings. Raton Pass and Ute Pass can ice over, and arriving after dark means doing Ute Pass in the dark. Consider an overnight in Trinidad or Colorado Springs if the weather is bad.", link: "https://www.cotrip.org" },
        { time: "Evening", title: "Big grocery run on the way in", note: "You'll likely arrive in the evening, so stock up in Colorado Springs (Costco, Whole Foods, Trader Joe's, Safeway) on the way, or Woodland Park (Safeway, Walmart Supercenter, ~20 min from Florissant). Confirm closing times. Buy everything for the stay: breakfasts, dinners, snacks, drinks, cocoa.", place: "grocery" },
        { time: "Arrival", title: "Check in at the Airbnb", note: "Check-in is after 11:00 am, so no rush. Confirm the door code, heat/fireplace and hot tub instructions, and the driveway snow plan. Message the host if you'll arrive after dark.", place: "home" },
        { time: "Night", title: "Easy dinner in + first hot tub soak", note: "Keep it simple (or grab food on the way in), hydrate, and take it easy at altitude after a long drive." }
      ]
    },
    {
      id: "d20", short: "Sun 12/20", name: "License + Scenic Hike", date: "2026-12-20", icon: "bi-file-earmark-heart",
      blurb: "Pick up the marriage license in Colorado Springs, then head back for a hike and the cozy part.",
      items: [
        { time: "Morning", title: "Early breakfast + head out", note: "Leave Florissant around 7:30–8:00 am (about an hour to Colorado Springs, via US-24 over Ute Pass; check road conditions first). Bring both photo IDs.", link: "https://www.cotrip.org" },
        { time: "8:00 am – 1:00 pm", title: "Pick up the marriage license: El Paso County Clerk & Recorder, North – Union Town Center branch", note: "HEADS UP: 12/20 is a Sunday, and county clerk offices are usually closed on weekends, so confirm this branch is actually open that day. The license has to be issued BEFORE the ceremony, so if it is closed, the safest plan is picking it up Monday 12/21 morning and holding the ceremony that afternoon. Aim to arrive early in the window so there's slack. Bring both IDs and any required info or payment, and confirm beforehand whether both of you must be present, whether it's walk-in or appointment, and what forms of payment they take. Keep the license safe and bring it on 12/21 for the officiant and photographer.", place: "clerk" },
        { time: "After the clerk", title: "Trader Joe's for flowers (and snacks)", note: "Pick up the bouquet and any extra flowers for tomorrow here; pick the Trader Joe's closest to the clerk's office (confirm the address and hours). Selection varies and they don't do custom orders, so go early and have a backup (a grocery-store floral counter or a local florist). Ask for fresh stock, keep the stems in water, and keep them out of the cold car trunk. Trim and rest them in water at the Airbnb tonight.", place: "tj" },
        { time: "Midday", title: "Lunch + top-up groceries in Colorado Springs", note: "You're already in the city, so grab lunch and any groceries you forgot (Whole Foods, Trader Joe's, Safeway, Costco)." },
        { time: "Afternoon", title: "Scenic hike: Mueller State Park (Outlook Ridge)", note: "On the way back (~25 min from Florissant). Ridge views toward Pikes Peak and the Sangre de Cristos. Sunset is around 4:40 pm, so start by ~1:30–2:00 pm and keep it short. Pack microspikes, water, and a thermos. A Colorado State Parks pass is needed. If the license errand runs long or the weather is bad, move the hike to Tue 12/22 or do an easy loop at Florissant Fossil Beds instead.", place: "mueller" },
        { time: "Evening", title: "Hot tub + movie, then cook dinner", note: "See the Cozy tab for the menu plan. Early night before the big day. Lay out outfits and rings." }
      ]
    },
    {
      id: "d21", short: "Mon 12/21", name: "Elopement Day", date: "2026-12-21", icon: "bi-heart-fill", highlight: true,
      blurb: "The winter solstice, with a photographer. Details below are placeholders to fill in.",
      items: [
        { time: "Morning", title: "Getting ready", note: "Hair, outfits, rings, flowers. Slow and unhurried. Warm the car beforehand." },
        { time: "TBD", title: "Photographer arrives", note: "Add name, phone number, arrival time and shot list here. Ask about winter light and where they like to shoot." },
        { time: "TBD", title: "Ceremony + photos", note: "Location: TBD. Sunset near Pikes Peak is roughly 4:40 pm on the solstice, so aim for the golden hour before. Bring a warm layer to wear over outfits, boots to walk in, and a thermos.", place: "ceremony" },
        { time: "After", title: "Celebration dinner", note: "Reservation or an in-cabin feast. Confirm the license/legal steps if you haven't yet." },
        { time: "Night", title: "Hot tub + stargazing", note: "Dark skies out here. Champagne in the tub under the stars." }
      ]
    },
    {
      id: "d22", short: "Tue 12/22", name: "Scenic Adventure", date: "2026-12-22", icon: "bi-compass",
      blurb: "One scenic outing, then home for the last full cozy evening.",
      items: [
        { time: "Option A", title: "Garden of the Gods + Manitou Springs", note: "Snow on red rock, free entry, short paved loops, then shops and mineral springs. About 1 hr 15 min from Florissant. Easiest and most reliably open.", place: "gotg" },
        { time: "Option B", title: "Royal Gorge Bridge & Park", note: "Walk across America's highest suspension bridge, 956 ft over the Arkansas River. About 1 hr 30 min. Check winter hours and which attractions run in December.", place: "gorge" },
        { time: "Option C", title: "Wilkerson Pass + South Park overlook", note: "Quick, free scenic drive just west of Florissant with huge open views. Good if weather is iffy.", place: "wilkerson" },
        { time: "Afternoon", title: "Back for hot tub + movie marathon", note: "Leave enough daylight to be home before dark; mountain roads ice at night." },
        { time: "Evening", title: "Last cozy dinner", note: "Finish the groceries, so there's less to pack up." }
      ]
    },
    {
      id: "d23", short: "Wed 12/23", name: "Departure", date: "2026-12-23", icon: "bi-box-arrow-right",
      blurb: "One last slow morning before the drive home.",
      items: [
        { time: "Morning", title: "Breakfast + pack up", note: "Strip beds if required, empty the fridge, check every drawer and the hot tub cover." },
        { time: "Check-out", title: "Check out", note: "Confirm the Airbnb checkout time and any leave-it-clean rules (trash, hot tub cover, thermostat)." },
        { time: "Early", title: "Drive home to Round Rock", note: "Same ~950 miles / 14+ hours (see the Road Trip tab), so plan an early start (Texas is an hour ahead, so you arrive late). Check cotrip.org and nmroads.com first and fill up in Colorado Springs. Consider leaving 12/22 evening or splitting the drive at Amarillo if conditions look rough." }
      ]
    }
  ],

  places: {
    home:     { name: "Our Airbnb · 52 Matagutsy Court", lat: 38.9889, lng: -105.283, q: "52 Matagutsy Court, Florissant, CO", type: "base", note: "Approximate pin (Florissant town center). Check-in after 11:00 am." },
    grocery:  { name: "Woodland Park groceries", lat: 38.9939, lng: -105.0569, type: "town", note: "Closest large grocery stores (Safeway, Walmart), ~20 min. Confirm hours." },
    fossil:   { name: "Florissant Fossil Beds NM", lat: 38.9143, lng: -105.286, type: "activity", note: "Flat winter walks, petrified redwood stumps. Confirm winter hours." },
    mueller:  { name: "Mueller State Park", lat: 38.8727, lng: -105.1837, type: "activity", note: "Winter hiking and snowshoeing, elk. State parks pass required." },
    wilkerson:{ name: "Wilkerson Pass Overlook", lat: 39.0, lng: -105.5156, type: "activity", note: "Big open views over South Park, on US-24 west of Florissant." },
    manitou:  { name: "Manitou Springs", lat: 38.8597, lng: -104.9172, type: "town", note: "Shops, mineral springs, and a short drive to Garden of the Gods." },
    gotg:     { name: "Garden of the Gods", lat: 38.8783, lng: -104.8697, type: "activity", note: "Free park; snow on red rock is a postcard." },
    gorge:    { name: "Royal Gorge Bridge & Park", lat: 38.4616, lng: -105.3253, type: "activity", note: "Suspension bridge over the Arkansas River. Confirm winter hours." },
    clerk:    { name: "El Paso County Clerk & Recorder: North (Union Town Center)", lat: null, lng: null, q: "El Paso County Clerk and Recorder Union Town Center Colorado Springs", type: "activity", note: "Marriage license pickup, 12/20, 8 am–1 pm. Confirm address and hours." },
    tj:       { name: "Trader Joe's (Colorado Springs)", lat: null, lng: null, q: "Trader Joe's Colorado Springs CO", type: "town", note: "Flowers for the ceremony, 12/20. Confirm which location and hours.", },
    cripple:  { name: "Cripple Creek", lat: 38.7466, lng: -105.1783, type: "town", note: "Historic mining town with wide mountain views." },
    ceremony: { name: "Ceremony location (TBD)", lat: null, lng: null, type: "base", note: "Add coordinates once decided." }
  },

  ideas: [
    { cat: "Do", name: "Mueller State Park hike", where: "mueller", detail: "The Sun 12/20 scenic hike. Ridge views, elk, quiet trails. Bring traction." },
    { cat: "Do", name: "Garden of the Gods", where: "gotg", detail: "Snow on red rock, free entry, short paved loops." },
    { cat: "Do", name: "Royal Gorge Bridge", where: "gorge", detail: "Dramatic scenic adventure if the weather is good. Check winter hours." },
    { cat: "Do", name: "Wilkerson Pass overlook", where: "wilkerson", detail: "Easy, free, wide-open views, right down the road." },
    { cat: "Do", name: "Florissant Fossil Beds", where: "fossil", detail: "Flat and quiet. A backup walk if the hike gets canceled." },
    { cat: "Do", name: "Cripple Creek", where: "cripple", detail: "Old gold-rush streets and views." },
    { cat: "Do", name: "Trader Joe's flowers + snacks", where: "tj", detail: "Sun 12/20 after the license pickup. Bouquet for the ceremony, plus easy cozy-night snacks." },
    { cat: "Eat", name: "Stock-up grocery run", where: "grocery", detail: "Safeway / Walmart in Woodland Park on arrival day. Plan every meal first." },
    { cat: "Eat", name: "Manitou Springs dinner", where: "manitou", detail: "Optional night out on Tue 12/22 if you don't feel like cooking." },
    { cat: "Eat", name: "Elopement dinner", where: "home", detail: "Decide: reservation, caterer, private chef, or cook at the cabin." },
    { cat: "Stay", name: "Hot tub nights", where: "home", detail: "Every evening: soak, snow falling, stars out." },
    { cat: "Stay", name: "Movie marathon", where: "home", detail: "Blankets, fire, and the watchlist on the Cozy tab." }
  ],

  budget: [
    { id: "lodging", name: "Lodging", amount: 0, paid: false, note: "5 nights" },
    { id: "gas", name: "Gas + tolls", amount: 0, paid: false, note: "Round Rock ⇄ Florissant, ~1,900 mi round trip" },
    { id: "photo", name: "Photographer", amount: 0, paid: false, note: "" },
    { id: "officiant", name: "Officiant", amount: 0, paid: false, note: "" },
    { id: "license", name: "Marriage license (El Paso County)", amount: 0, paid: false, note: "Pick up Sun 12/20, 8 am–1 pm. Confirm fee, accepted payment, and requirements with the clerk." },
    { id: "flowers", name: "Flowers / bouquet", amount: 0, paid: false, note: "Trader Joe's, Colorado Springs, Sun 12/20" },
    { id: "dinner", name: "Celebration dinner", amount: 0, paid: false, note: "" },
    { id: "groceries", name: "Groceries + drinks", amount: 0, paid: false, note: "Woodland Park run" },
    { id: "activities", name: "Activities / park fees", amount: 0, paid: false, note: "State park pass, Royal Gorge, etc." }
  ],

  packing: {
    "Cold weather": ["Insulated winter coat", "Base layers", "Warm socks (wool)", "Waterproof boots with grip", "Gloves + beanie", "Scarf / neck gaiter", "Hand + toe warmers"],
    "Hiking": ["Hiking boots", "Microspikes / traction", "Daypack + water", "Thermos for hot drinks", "Trekking poles (optional)", "Sunglasses"],
    "Elopement": ["Outfits (+ warm layer to wear over)", "Rings", "Both photo IDs (for the license pickup 12/20)", "Marriage license (pick up 12/20)", "Dress shoes (and boots to walk in)", "Bouquet / boutonniere", "Vows", "Steamer or travel iron"],
    "Cozy + hot tub": ["Swimsuits", "Slippers", "Robes / big towels", "Pajamas", "Books / downloads", "Speaker + playlist", "Cooking basics (spices, favorite knife)", "Drinks for the tub"],
    "Altitude + skin": ["Refillable water bottle", "Lip balm with SPF", "Moisturizer", "Sunscreen", "Pain reliever", "Saline nasal spray"],
    "Car": ["Cooler for the drive + groceries", "Ice scraper + brush", "Phone mounts + chargers", "Offline maps downloaded", "Snacks + water", "Emergency kit + blanket", "Tires: winter-rated (mountain-snowflake or M+S marking) with at least 3/16\" tread (Colorado Traction Law)", "Volvo is FWD: go slow on Raton and Ute Pass, keep the tank over half, cold-rated washer fluid", "Traction mats (cheap backup if stuck)", "Know where the Off Road mode button is (check the owner's manual for when to use it)"]
  },

  looks: [
    { id: "ceremony", title: "Ceremony look", note: "Layers that photograph well in snow: add a wrap, cape, or coat for warmth." },
    { id: "dinner", title: "Celebration dinner", note: "" },
    { id: "casual", title: "Cabin days", note: "Knit sweaters, flannels, slippers." }
  ],

  cozy: {
    meals: [
      { id: "m19", day: "Sat 12/19", note: "Easy arrival dinner (pasta, pizza kit, soup)" },
      { id: "m20", day: "Sun 12/20", note: "Big cooking night: something slow and comforting" },
      { id: "m21", day: "Mon 12/21", note: "Celebration dinner" },
      { id: "m22", day: "Tue 12/22", note: "Last cozy dinner / use up leftovers" },
      { id: "mb", day: "Breakfasts", note: "Pancakes, eggs, coffee, lots of cocoa" }
    ],
    movies: ["Home Alone", "Love Actually", "The Holiday", "Elf", "Little Women"]
  }
};
