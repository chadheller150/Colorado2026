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

  // Pit stops: the exact stops planned in Google Maps. legMin = Google's drive time from the previous stop (minutes).
  // min = relaxed stop length, q = quick stop length, rmin = stop length on the return trip.
  // Add a "where" (town) to each stop once you know it.
  contacts: { airbnbHost: "", callie: "", clerk: "" },
  road: {
    from: "Round Rock, TX",
    to: "Florissant, CO",
    stops: [
      { id: "", name: "Round Rock, TX (home)", legMin: 0, tz: "CT", min: 0, kinds: [], nolink: true, note: "Leave with a full tank, cooler and snacks.", ret: "Home!" },
      { id: "A", name: "Buc-ee's", where: "", legMin: 111, tz: "CT", min: 15, q: 12, kinds: [], note: "Restroom, snacks and a quick driver switch.", ret: "Restroom, snacks, quick switch. Almost home." },
      { id: "B", name: "Casey's", where: "", legMin: 189, tz: "CT", min: 20, q: 15, kinds: ["fuel"], note: "First fuel stop: fill up. This is a long leg (over 3 hours), so swap drivers at a rest stop partway if you can.", ret: "Fuel stop. Fill up for the last long leg home." },
      { id: "C", name: "Pak-A-Sak", where: "", legMin: 56, tz: "CT", min: 15, q: 10, kinds: [], note: "Quick switch and restroom.", ret: "Quick switch and restroom." },
      { id: "D", name: "Buc-ee's", where: "", legMin: 103, tz: "CT", min: 35, q: 20, kinds: ["fuel", "meal"], note: "Meal and fill-up. Don't skip fuel: stations thin out after here.", ret: "Meal and fill-up." },
      { id: "E", name: "Toot'n Totum", where: "", legMin: 131, tz: "MT", min: 15, q: 10, kinds: ["fuel?"], note: "Fuel if you're below half a tank. Colorado and New Mexico are on Mountain Time (1 hr behind Texas).", ret: "Fuel if below half a tank. Back to Central Time soon." },
      { id: "F", name: "Safeway Fuel Station", where: "", legMin: 99, tz: "MT", min: 20, q: 15, kinds: ["fuel"], note: "Fuel up before the final stretch. Check I-25 conditions before continuing.", ret: "Fuel up before the long run through New Mexico and Texas." },
      { id: "G", name: "Union Town Center: marriage license", where: "Colorado Springs, CO", q2: "El Paso County Clerk and Recorder Union Town Center Colorado Springs", legMin: 130, tz: "MT", min: 60, q: 60, kinds: ["license"], skipRet: true, note: "North Office, Saturdays 8 am – 1 pm. Bring both IDs, $30 (cash or card), and your online application confirmation.", ret: "" },
      { id: "H", name: "Trader Joe's", where: "Colorado Springs, CO", q2: "Trader Joe's Colorado Springs CO", legMin: 12, tz: "MT", min: 25, q: 25, kinds: ["flowers"], skipRet: true, note: "Flowers and champagne.", ret: "" },
      { id: "I", name: "Safeway", where: "", legMin: 31, tz: "MT", min: 40, q: 35, rmin: 15, kinds: ["grocery", "fuel?"], note: "Groceries for the week (see the Shopping tab). Check if this Safeway has fuel; otherwise fill up before Ute Pass.", ret: "Quick stop. Fuel if below half a tank." },
      { id: "J", name: "Airbnb: 52 Matagutsy Ct", where: "Florissant, CO", q2: "52 Matagutsy Court, Florissant, CO", legMin: 20, tz: "MT", min: 0, kinds: [], note: "Check in after 11 am. Unpack, rest, hot tub.", ret: "Check out, then start the drive." }
    ]
  },

  days: [
    {
      id: "d18", short: "Fri 12/18", name: "Night Drive", date: "2026-12-18", icon: "bi-moon-stars",
      blurb: "Rest up, pack, and leave around 9 pm Central for the overnight drive to Colorado Springs.",
      items: [
        { time: "Afternoon", title: "Nap or rest", note: "You'll be up all night, so both drivers should sleep or lie down in the afternoon." },
        { time: "Before you leave (required)", title: "Complete the online marriage application", note: "El Paso County requires ALL couples to finish the online marriage application before coming in for the license. Do it before the trip, and screenshot or print the confirmation. Also print and fill out the Affidavit Concerning Social Security Number (and the Absentee Affidavit if it applies) from the clerk's Forms Library to save time at the counter. Bring both photo IDs and $30 (cash or card).", link: "https://clerk.elpasoco.com/marriage-licenses/", linkLabel: "Clerk's marriage page" },
        { time: "Evening", title: "Final pack + car check", note: "Full tank, tire pressure, cold-rated washer fluid, ice scraper, traction mats, cooler, snacks, phone chargers. Pack IDs, rings, outfits, and downloaded maps and movies." },
        { time: "~9:00 pm CT", title: "Leave Round Rock", note: "Your Google Maps stops (A to J) are on the Road Trip tab, with swap points, fuel stops and times. Leaving at 9 pm gets you to the clerk around 11:45 am Mountain; leaving at 10 pm cuts the cushion before the 1 pm close to about 15 minutes, so aim for 9 or earlier. The overnight miles are flat Texas highway; you reach Raton Pass mid-morning, in daylight.", link: "https://www.cotrip.org" }
      ]
    },
    {
      id: "d19", short: "Sat 12/19", name: "License + Arrival", date: "2026-12-19", icon: "bi-file-earmark-heart",
      blurb: "Arrive in Colorado Springs, pick up the license, grab flowers and groceries, then check in and rest.",
      items: [
        { time: "Overnight to morning", title: "Driving + driver switches", note: "Check cotrip.org and nmroads.com at stops E and F before Raton Pass and the I-25 stretch. Keep fuel above a quarter tank and eat at the Amarillo stop.", link: "https://www.cotrip.org" },
        { time: "Est. ~11:45 am MT", title: "Arrive at the clerk (stop G)", note: "An estimate from Google's drive times for a 9 pm start; the Road Trip tab recalculates if you change the departure time. Plan to be at the clerk by noon at the latest." },
        { time: "8:00 am – 1:00 pm (Saturdays)", title: "Pick up the marriage license: El Paso County Clerk & Recorder, North Office (Union Town Center)", note: "Confirmed on the clerk's website: the North Office issues licenses on Saturdays 8:00 am – 1:00 pm. No appointment needed, but you must have completed the online marriage application beforehand (see Fri 12/18). Fee is $30, cash or debit/credit card only. Limit your party to four. The license is valid on issue and must be used in Colorado within 35 days. Keep it safe and bring it on 12/21. Fallback: the main office is open Mon–Fri 8:00 am – 4:30 pm (until 4:00 pm Fridays), so Mon 12/21 morning works too.", place: "clerk", link: "https://clerk.elpasoco.com/marriage-licenses/", linkLabel: "Clerk's marriage page" },
        { time: "After the clerk", title: "Trader Joe's for flowers (and snacks)", note: "Pick up the bouquet and any extra flowers for the ceremony; choose the Trader Joe's closest to the clerk's office (confirm the address and hours). Selection varies and they don't do custom orders, so have a backup (a grocery-store floral counter or a local florist). Keep stems in water and out of the cold trunk, and trim and rest them in fresh water at the Airbnb.", place: "tj" },
        { time: "Midday", title: "Fuel + groceries", note: "Fill up before Ute Pass. Shop in Colorado Springs (Whole Foods, Safeway, Costco) or in Woodland Park (Safeway, Walmart), which is closest to Florissant (~20 min). Confirm hours. Use the Shopping tab for the list.", place: "grocery" },
        { time: "~2:00 – 3:00 pm", title: "Check in at the Airbnb", note: "Check-in is after 11 am. Unpack groceries, confirm the door code and hot tub and heat instructions, and message the host.", place: "home" },
        { time: "Evening", title: "Nap, hot tub, easy dinner", note: "You'll be wiped out. Keep dinner simple, hydrate (8,200 ft), and sleep early." }
      ]
    },
    {
      id: "d20", short: "Sun 12/20", name: "Scenic Hike", date: "2026-12-20", icon: "bi-tree",
      blurb: "A well-rested morning, one scenic hike, then the cozy part.",
      items: [
        { time: "Morning", title: "Slow breakfast", note: "Coffee by the window, and check the forecast and trail conditions." },
        { time: "Late morning", title: "Scenic hike: Mueller State Park (Outlook Ridge)", note: "Closest great winter hike (~25 min). Ridge views toward Pikes Peak and the Sangre de Cristos. Pack microspikes, water, and a thermos. A Colorado State Parks pass is needed. Sunset is around 4:40 pm, so be off the trail by mid-afternoon. Backup: an easy loop at Florissant Fossil Beds.", place: "mueller" },
        { time: "Afternoon", title: "Hot tub + movie", note: "Soak, then blankets and the first movie of the trip." },
        { time: "~2:30 – 3:00 pm", title: "Scout the ceremony spot", note: "Walk around the Airbnb at the same time as tomorrow's ceremony (2:45 pm) and see where the light and the views are best. Check footing and snow, wind, and a warm backup spot (porch or a window). Text Callie photos so she can plan.", place: "ceremony" },
        { time: "Evening", title: "Cook a real dinner", note: "See the Cozy tab for the menu plan. Early night before the big day. Lay out outfits and rings, and put the flowers in fresh water." }
      ]
    },
    {
      id: "d21", short: "Mon 12/21", name: "Elopement Day", date: "2026-12-21", icon: "bi-heart-fill", highlight: true,
      blurb: "The winter solstice, with a photographer. This is the rough timeline, so adjust times as plans firm up.",
      items: [
        { time: "Morning", title: "Slow morning", note: "Breakfast, coffee, steam outfits, and set up the space for photos (clear counters, open curtains, flowers in water). Keep the license, rings, and vows together in one spot." },
        { time: "1:30 pm", title: "Callie (photographer) arrives at the Airbnb", note: "Send Callie the address (52 Matagutsy Court), parking and driveway notes, and your phone number a day ahead. Make sure the walkway and steps are shoveled or salted.", place: "home" },
        { time: "1:45 pm", title: "Detail photos", note: "Rings, flowers, invitations or vows, outfits, shoes, and the cozy details of the cabin." },
        { time: "2:15 pm", title: "Getting ready", note: "Final touches. Keep a warm layer and boots by the door." },
        { time: "2:45 pm", title: "Ceremony", note: "Somewhere on or near the Airbnb: pick a spot with good light and a view (a clearing, the porch, or by a window). Sign the license right after, with the county, location, date, and officiant details filled in; photograph it before it goes in the mail.", place: "ceremony" },
        { time: "3:00 pm", title: "Couples photos", note: "Golden hour is roughly 3:45–4:40 pm. Have a thermos, a coat to throw over outfits, and plan the outdoor shots first while there is light." },
        { time: "4:42 pm", title: "Sunset", note: "Solar sunset is about 4:42 pm. Mountains to the west may end direct light sooner, so shoot the sunset frames a little early. Civil twilight lasts until about 5:12 pm." },
        { time: "After", title: "Coffee together indoors", note: "Warm up, change into cozy clothes, and take a quiet moment." },
        { time: "TBD", title: "Offsite in Florissant?", note: "Undecided: a nearby dinner or a drive to a spot in town. Decide by 12/20 and book if it needs a reservation. Otherwise: celebration dinner at the Airbnb." },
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
        { time: "Within 63 days", title: "Send the signed license back", note: "After the ceremony, the completed license must reach the El Paso County Recording Department within 63 days (a late fee applies after that). Mail it to: El Paso County Recording Department, P.O. Box 2007, Colorado Springs, CO 80901-2007, or drop it at the clerk's office on the way home. It needs the county and location of the ceremony, the date, and the officiant's signature and title (confirm what applies if you self-solemnize). Photograph it before mailing and consider tracked mail." },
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
    clerk:    { name: "El Paso County Clerk & Recorder: North (Union Town Center)", lat: null, lng: null, q: "El Paso County Clerk and Recorder Union Town Center Colorado Springs", type: "activity", note: "Marriage license pickup, Sat 12/19, 8 am–1 pm (North Office). Online application must be done first. $30." },
    tj:       { name: "Trader Joe's (Colorado Springs)", lat: null, lng: null, q: "Trader Joe's Colorado Springs CO", type: "town", note: "Flowers for the ceremony, Sat 12/19. Confirm which location and hours.", },
    cripple:  { name: "Cripple Creek", lat: 38.7466, lng: -105.1783, type: "town", note: "Historic mining town with wide mountain views." },
    ceremony: { name: "Ceremony: at or near the Airbnb (spot TBD)", lat: null, lng: null, q: "52 Matagutsy Court, Florissant, CO", type: "base", note: "Exact spot to be decided; scout it on 12/20 around 2:45 pm to see the light." }
  },

  ideas: [
    { cat: "Do", name: "Mueller State Park hike", where: "mueller", detail: "The Sun 12/20 scenic hike. Ridge views, elk, quiet trails. Bring traction." },
    { cat: "Do", name: "Garden of the Gods", where: "gotg", detail: "Snow on red rock, free entry, short paved loops." },
    { cat: "Do", name: "Royal Gorge Bridge", where: "gorge", detail: "Dramatic scenic adventure if the weather is good. Check winter hours." },
    { cat: "Do", name: "Wilkerson Pass overlook", where: "wilkerson", detail: "Easy, free, wide-open views, right down the road." },
    { cat: "Do", name: "Florissant Fossil Beds", where: "fossil", detail: "Flat and quiet. A backup walk if the hike gets canceled." },
    { cat: "Do", name: "Cripple Creek", where: "cripple", detail: "Old gold-rush streets and views." },
    { cat: "Do", name: "Trader Joe's flowers + snacks", where: "tj", detail: "Sat 12/19 after the license pickup. Bouquet for the ceremony, plus easy cozy-night snacks." },
    { cat: "Eat", name: "Stock-up grocery run", where: "grocery", detail: "Safeway / Walmart in Woodland Park on arrival day. Plan every meal first." },
    { cat: "Eat", name: "Manitou Springs dinner", where: "manitou", detail: "Optional night out on Tue 12/22 if you don't feel like cooking." },
    { cat: "Eat", name: "Elopement dinner", where: "home", detail: "Decide: reservation, caterer, private chef, or cook at the cabin." },
    { cat: "Stay", name: "Hot tub nights", where: "home", detail: "Every evening: soak, snow falling, stars out." },
    { cat: "Stay", name: "Movie marathon", where: "home", detail: "Blankets, fire, and the watchlist on the Cozy tab." }
  ],

  budget: [
    { id: "lodging", name: "Lodging", amount: 0, paid: false, note: "5 nights" },
    { id: "gas", name: "Gas + tolls", amount: 0, paid: false, note: "2022 Volvo XC60 B5 Inscription · Round Rock ⇄ Florissant, ~1,900 mi round trip" },
    { id: "photo", name: "Photographer (Callie)", amount: 0, paid: false, note: "Callie, 12/21 from 1:30 pm" },
    { id: "officiant", name: "Officiant", amount: 0, paid: false, note: "" },
    { id: "license", name: "Marriage license (El Paso County)", amount: 30, paid: false, note: "Pick up Sat 12/19, 8 am–1 pm (confirm Saturday hours). Confirm fee, accepted payment, and requirements with the clerk." },
    { id: "flowers", name: "Flowers / bouquet", amount: 0, paid: false, note: "Trader Joe's, Colorado Springs, Sat 12/19" },
    { id: "dinner", name: "Celebration dinner", amount: 0, paid: false, note: "" },
    { id: "groceries", name: "Groceries + drinks", amount: 0, paid: false, note: "Woodland Park run" },
    { id: "activities", name: "Activities / park fees", amount: 0, paid: false, note: "State park pass, Royal Gorge, etc." }
  ],

  packing: {
    "Cold weather": ["Insulated winter coat", "Base layers", "Warm socks (wool)", "Waterproof boots with grip", "Gloves + beanie", "Scarf / neck gaiter", "Hand + toe warmers"],
    "Hiking": ["Hiking boots", "Microspikes / traction", "Daypack + water", "Thermos for hot drinks", "Trekking poles (optional)", "Sunglasses"],
    "Elopement": ["Outfits (+ warm layer to wear over)", "Rings", "Both photo IDs (for the license pickup 12/19)", "Marriage license (pick up 12/19)", "Online marriage application confirmation + SSN affidavit (printed)", "$30 for the license (cash or card)", "Dress shoes (and boots to walk in)", "Bouquet / boutonniere", "Vows", "Steamer or travel iron"],
    "Cozy + hot tub": ["Swimsuits", "Slippers", "Robes / big towels", "Pajamas", "Books / downloads", "Speaker + playlist", "Cooking basics (spices, favorite knife)", "Drinks for the tub"],
    "Altitude + skin": ["Refillable water bottle", "Lip balm with SPF", "Moisturizer", "Sunscreen", "Pain reliever", "Saline nasal spray"],
    "Car": ["Cooler for the drive + groceries", "Ice scraper + brush", "Phone mounts + chargers", "Offline maps downloaded", "Snacks + water", "Emergency kit + blanket", "Tires: winter-rated (mountain-snowflake or M+S marking) with at least 3/16\" tread (Colorado Traction Law)", "Volvo is FWD: go slow on Raton and Ute Pass, keep the tank over half, cold-rated washer fluid", "Traction mats (cheap backup if stuck)", "Know where the Off Road mode button is (check the owner's manual for when to use it)"]
  },

  looks: [
    { id: "ceremony", title: "Ceremony look", note: "Layers that photograph well in snow: add a wrap, cape, or coat for warmth." },
    { id: "dinner", title: "Celebration dinner", note: "" },
    { id: "casual", title: "Cabin days", note: "Knit sweaters, flannels, slippers." }
  ],

  shopping: {
    stores: ["Before we leave", "Trader Joe's", "Grocery store"],
    cats: ["Flowers + ceremony", "Drive snacks", "Breakfast", "Dinners", "Snacks + cozy", "Drinks", "Kitchen + house basics"],
    items: [
      { id: "s1", cat: "Flowers + ceremony", store: "Trader Joe's", name: "Main bouquet" },
      { id: "s2", cat: "Flowers + ceremony", store: "Trader Joe's", name: "Extra flowers + greenery (for the table / photos)" },
      { id: "s3", cat: "Flowers + ceremony", store: "Trader Joe's", name: "Boutonniere(s) or small flowers" },
      { id: "s4", cat: "Flowers + ceremony", store: "Trader Joe's", name: "Champagne or sparkling wine for the toast" },
      { id: "s5", cat: "Flowers + ceremony", store: "Grocery store", name: "Small cake or dessert for 12/21" },
      { id: "s6", cat: "Flowers + ceremony", store: "Grocery store", name: "Candles + lighter" },
      { id: "s7", cat: "Flowers + ceremony", store: "Before we leave", name: "Vase or jar for the flowers (check the Airbnb has one)" },

      { id: "s10", cat: "Drive snacks", store: "Before we leave", name: "Cooler + ice packs" },
      { id: "s11", cat: "Drive snacks", store: "Before we leave", name: "Water bottles" },
      { id: "s12", cat: "Drive snacks", store: "Before we leave", name: "Caffeine (energy drinks, cold brew, coffee thermos)" },
      { id: "s13", cat: "Drive snacks", store: "Before we leave", name: "Nuts, jerky, fruit, granola bars" },
      { id: "s14", cat: "Drive snacks", store: "Before we leave", name: "Sandwiches / wraps for the road" },
      { id: "s15", cat: "Drive snacks", store: "Before we leave", name: "Gum, mints, wipes, napkins" },

      { id: "s20", cat: "Breakfast", store: "Grocery store", name: "Eggs" },
      { id: "s21", cat: "Breakfast", store: "Grocery store", name: "Bacon or sausage" },
      { id: "s22", cat: "Breakfast", store: "Grocery store", name: "Pancake mix + syrup" },
      { id: "s23", cat: "Breakfast", store: "Grocery store", name: "Bread / bagels + butter" },
      { id: "s24", cat: "Breakfast", store: "Grocery store", name: "Coffee + creamer" },
      { id: "s25", cat: "Breakfast", store: "Grocery store", name: "Fruit (berries, bananas) + yogurt" },
      { id: "s26", cat: "Breakfast", store: "Grocery store", name: "Orange juice" },

      { id: "s30", cat: "Dinners", store: "Grocery store", name: "Sat 12/19: easy arrival dinner (pasta + sauce, or a pizza kit)" },
      { id: "s31", cat: "Dinners", store: "Grocery store", name: "Sun 12/20: big cooking night ingredients (decide the menu on the Cozy tab)" },
      { id: "s32", cat: "Dinners", store: "Grocery store", name: "Mon 12/21: celebration dinner (ingredients, or book a reservation)" },
      { id: "s33", cat: "Dinners", store: "Grocery store", name: "Tue 12/22: last dinner / use up leftovers" },
      { id: "s34", cat: "Dinners", store: "Grocery store", name: "Salad, veggies, bread for the week" },

      { id: "s40", cat: "Snacks + cozy", store: "Trader Joe's", name: "Cheese + crackers" },
      { id: "s41", cat: "Snacks + cozy", store: "Trader Joe's", name: "Chips + dip" },
      { id: "s42", cat: "Snacks + cozy", store: "Grocery store", name: "Popcorn for movie nights" },
      { id: "s43", cat: "Snacks + cozy", store: "Grocery store", name: "Chocolate + sweets" },
      { id: "s44", cat: "Snacks + cozy", store: "Grocery store", name: "Hot cocoa mix + marshmallows" },
      { id: "s45", cat: "Snacks + cozy", store: "Trader Joe's", name: "Frozen apps for easy nights" },

      { id: "s50", cat: "Drinks", store: "Trader Joe's", name: "Wine" },
      { id: "s51", cat: "Drinks", store: "Grocery store", name: "Beer / seltzers (cans, no glass near the hot tub)" },
      { id: "s52", cat: "Drinks", store: "Grocery store", name: "Spirits + mixers" },
      { id: "s53", cat: "Drinks", store: "Grocery store", name: "Sparkling water + soda" },
      { id: "s54", cat: "Drinks", store: "Grocery store", name: "Tea" },
      { id: "s55", cat: "Drinks", store: "Grocery store", name: "Ice" },

      { id: "s60", cat: "Kitchen + house basics", store: "Grocery store", name: "Olive oil, salt, pepper, spices (if the Airbnb has none)" },
      { id: "s61", cat: "Kitchen + house basics", store: "Grocery store", name: "Paper towels + trash bags" },
      { id: "s62", cat: "Kitchen + house basics", store: "Grocery store", name: "Dish soap + sponge" },
      { id: "s63", cat: "Kitchen + house basics", store: "Grocery store", name: "Foil + zip bags" },
      { id: "s64", cat: "Kitchen + house basics", store: "Grocery store", name: "Firewood or fire starters (check the Airbnb first)" },
      { id: "s65", cat: "Kitchen + house basics", store: "Grocery store", name: "Coffee filters (match the Airbnb's machine)" }
    ]
  },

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
