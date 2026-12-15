// ============================================================
//  SITE CONTENT: edit this file to update the website.
//  Everything the Post changes week to week lives here:
//  hours, specials, menu, events and announcements.
//  Keep the quotes and commas as they are when you edit.
// ============================================================

window.SITE = {
  name: "American Legion Cowle Post 151",
  city: "Conneaut, Ohio",
  address: "272 Broad St, Conneaut, OH 44030",
  phone: "440-593-2205",
  email: "info@conneautlegionpost151.org",
  // Emblems for the Post, Sons and Auxiliary (files in images/emblems). Leave "" to hide one.
  emblems: { legion: "images/emblems/legion.png", sons: "images/emblems/sons.png", auxiliary: "images/emblems/auxiliary.png" },
  facebook: "https://www.facebook.com/p/American-Legion-Post-151-Conneaut-OH-61566798598965/",

  // Building / social room hours. Day 0 = Sunday ... 6 = Saturday.
  // Times use 24-hour "HH:MM". Use "24:00" (or "00:00") for midnight. A close time past midnight (like 01:00) is fine.
  hours: [
    { day: 0, label: "Sunday",    open: "12:00", close: "21:00" },
    { day: 1, label: "Monday",    open: "12:00", close: "22:00" },
    { day: 2, label: "Tuesday",   open: "12:00", close: "22:00" },
    { day: 3, label: "Wednesday", open: "12:00", close: "22:00" },
    { day: 4, label: "Thursday",  open: "12:00", close: "22:00" },
    { day: 5, label: "Friday",    open: "12:00", close: "24:00" },
    { day: 6, label: "Saturday",  open: "12:00", close: "24:00" }
  ],

  kitchenHours: [
    { days: "Mon, Tue, Wed, Fri, Sat", time: "3:00 – 8:00 pm", note: "Full menu. Last orders 7:45 pm." },
    { days: "Thursday", time: "4:00 – 7:00 pm", note: "Pizza & stromboli, until sold out." },
    { days: "Sunday", time: "Closed", note: "" }
  ],

  // Daily specials, one per weekday. Leave "item" empty to show "Ask your bartender".
  specials: [
    { day: 0, item: "Kitchen Closed", price: "", note: "The bar is open noon – 9 pm." },
    { day: 1, item: "Burger Monday", price: "", note: "See Bar for Mondays Specials" },
    { day: 2, item: "Taco Tuesday", price: "", note: "" },
    { day: 3, item: "Wing Night", price: "$0.60 wings", note: "Dine-In Only" },
    { day: 4, item: "Pizza & Stromboli Night", price: "", note: "4 – 7 pm, until sold out" },
    { day: 5, item: "Dinner Special", price: "$13.00", note: "Fried Cod w/ Mac & Cheese & Salad" },
    { day: 6, item: "Dinner Special", price: "$20.00", note: "StockYard Sirloin Steak w/ Baby Potatoes, Green Beans, & Salad" }
  ],

  // Club drawings, one row per day. Times only. "daily" is the Daily & Dollar Daily drawing,
  // "weekly" is the Weekly drawing (leave "" on days without one). Leave both "" for no drawing that day.
  // On a day with an event marked "noDrawing: true" (club closed), the site shows No Drawing.
  drawingSchedule: [
    { day: 0, daily: "4:00 PM", weekly: "4:15 PM" },
    { day: 1, daily: "8:00 PM", weekly: "" },
    { day: 2, daily: "8:00 PM", weekly: "8:15 PM" },
    { day: 3, daily: "8:00 PM", weekly: "" },
    { day: 4, daily: "8:00 PM", weekly: "" },
    { day: 5, daily: "9:00 PM", weekly: "9:15 PM" },
    { day: 6, daily: "7:00 PM", weekly: "" }
  ],

  // Menu sections. Items look like:
  //   { name: "Burger", desc: "", price: "7.50", options: [{ label: "Add Cheese", price: "1.25" }] }
  // Leave price empty for items that only have options (like "with Crispy Chicken").
  // "featured: true" gives a section the highlighted box.
  menuNote: "Available Monday, Tuesday, Wednesday, Friday and Saturday, 3:00 – 8:00 pm. Last order taken at 7:45 pm.",
  menuFooter: "See the media board for our daily specials. Consumer advisory: consuming raw or undercooked meats, poultry, seafood, shellfish or eggs may increase your risk of foodborne illness.",
  menu: [
    { section: "New Appetizer Features", featured: true, items: [
      { name: "Bacon Cheese Potato Kegs (5)", price: "5.00" },
      { name: "Spinach Arancini Balls (2)", price: "4.00" },
      { name: "Hot Pepper Sausage Roll (1)", price: "2.50" },
      { name: "Crab Rangoon Bites (4)", price: "5.00" },
      { name: "Nacho Chips", desc: "Served with your choice of dip", options: [
        { label: "Salsa", price: "3.50" },
        { label: "Pimento Cheese", price: "6.00" },
        { label: "Mexican Street Corn Dip", price: "7.00" }
      ] }
    ] },
    { section: "Appetizers", note: "Sauces for tenders and boneless wings are listed under Wings.", items: [
      { name: "Chicken Tenders (3)", desc: "Served with celery, carrots and dip", price: "4.75", options: [{ label: "with Fries", price: "6.25" }] },
      { name: "Boneless Wings (10)", desc: "Served with celery, carrots and dip", price: "6.50" },
      { name: "Shrimp Basket", price: "4.75", options: [{ label: "with Fries", price: "6.25" }] },
      { name: "Large Fries", price: "3.25" },
      { name: "Sweet Potato Fries", price: "3.25" },
      { name: "Tater Tots", price: "3.00" },
      { name: "Onion Rings", price: "3.25" },
      { name: "Veggie Basket", price: "3.75" },
      { name: "Gouda Bacon Mac 'n' Cheese Bites (10)", price: "5.25" },
      { name: "Broccoli Cheese Bites (5)", price: "4.00" },
      { name: "Cheese Sticks (5)", price: "4.25" },
      { name: "Mini Tacos (10)", price: "3.75" },
      { name: "Mozzarella Wedges (4)", price: "5.25" },
      { name: "Fried Zucchini Planks", price: "5.25" },
      { name: "Fried Pickle Spears (4)", price: "5.25" },
      { name: "Mini Empanadas (4)", price: "6.25" },
      { name: "Pizza Logs (each)", price: "1.75" },
      { name: "Taco Logs (each)", price: "1.75" },
      { name: "Cod Nuggets (6)", price: "5.25" },
      { name: "Pretzel Poppers (15)", price: "4.50" },
      { name: "Veggie Egg Roll (each)", price: "2.00" },
      { name: "Pork Egg Roll (each)", price: "1.75" },
      { name: "Jalapeño Poppers (5)", price: "4.25" },
      { name: "JoJos", price: "3.00" },
      { name: "Raspberry Cheesecake Logs (2)", price: "5.25" },
      { name: "Apple Pie Logs (3)", price: "5.25" },
      { name: "Additional Dips (each)", desc: "Sour cream, salsa, ranch, blue cheese, BBQ, cocktail sauce, honey mustard, hot sauce, taco sauce, tartar sauce, sweet chili, hot honey", price: "0.50" },
      { name: "Extra Veggies", price: "1.00" }
    ] },
    { section: "Wraps & Salads", footnote: "Cheese choices: Hot Pepper Jack, Provolone, American, Swiss. Add fries, onion rings or sweet potato fries for $2.00.", items: [
      { name: "Crispy Chicken Wrap", desc: "Lettuce, tomato, cheddar cheese and ranch", price: "5.75" },
      { name: "Grilled Chicken Wrap", desc: "Lettuce, tomato, cheddar cheese and ranch", price: "6.75" },
      { name: "Chicken Bacon Ranch Wrap", desc: "Lettuce, tomato, cheese, bacon and ranch", options: [
        { label: "with Crispy Chicken", price: "6.50" }, { label: "with Grilled Chicken", price: "7.50" }] },
      { name: "Spicy Chicken Wrap", desc: "Lettuce, tomato, cheddar cheese, hot sauce and ranch", options: [
        { label: "with Crispy Chicken", price: "6.00" }, { label: "with Grilled Chicken", price: "7.00" }] },
      { name: "Chicken Caesar Wrap", desc: "Lettuce, tomato, Caesar dressing and parmesan cheese", options: [
        { label: "with Crispy Chicken", price: "6.00" }, { label: "with Grilled Chicken", price: "7.00" }] },
      { name: "Tossed Salad", price: "2.50", options: [
        { label: "Add Chicken", price: "1.50" }, { label: "Add Bacon", price: "0.75" }, { label: "Add Cheese", price: "1.25" }] }
    ] },
    { section: "Sandwiches", items: [
      { name: "Burger*", price: "7.50", options: [{ label: "Add Cheese", price: "1.25" }] },
      { name: "BLT", price: "5.50" },
      { name: "Cheese Quesadilla", price: "5.50", options: [{ label: "with Chicken", price: "6.50" }] },
      { name: "Fish Sandwich", desc: "Lettuce and tartar sauce", price: "6.50" },
      { name: "Meatball and Cheese Sub", desc: "4 meatballs, marinara, provolone and parmesan cheese", price: "7.25" },
      { name: "Chicken Sandwich", desc: "Lettuce, tomato and mayo", options: [
        { label: "with Crispy Chicken", price: "6.25" }, { label: "with Grilled Chicken", price: "5.25" }] },
      { name: "Chicken Club", desc: "Bacon, cheese, lettuce, tomato and mayo", options: [
        { label: "with Crispy Chicken", price: "7.25" }, { label: "with Grilled Chicken", price: "6.25" }] }
    ] },
    { section: "Wings", items: [
      { name: "Dine In (each)", price: "0.80" },
      { name: "To-Go (each)", price: "0.90" }
    ], lists: [
      { title: "Sauces", items: ["Plain", "Hot", "Mild Hot", "Hot Garlic Parm", "BBQ", "Hot BBQ", "Honey BBQ", "Carolina", "Honey Mustard", "Hot Honey Parm", "Butter Garlic", "Hawaiian", "Butter Garlic Parm", "Cajun", "Taco", "Mango Habanero", "Sweet Chili", "Crazy Sauce", "Lemon Pepper", "Teriyaki", "NEW Spicy Peach"] },
      { title: "Dry Rubs", items: ["Dry Ranch", "Dry Applewood Rub", "Dry Mango Habanero", "NEW Tropical Chili Dry Rub"] }
    ] },
    { section: "Pizza & Stromboli", note: "Thursdays only, 4:00 – 7:00 pm, until sold out.", items: [] }
  ],

  // Announcements show at the top of the Home and Events pages. Newest first.
  // "link" is optional and adds a "Learn more" link.
  announcements: [
    { title: "Classic CaTz 8", body: "The Classic CaTz 8 will be at the Post", link: "events.html" },
    { title: "Children's Christmas Party",
      body: "Sun Dec. 13th 11am - 1pm\nSign-up by Tues Dec. 1st\nSanta, Gifts, and Treats await the Kids",
      link: "signup.html?event=2026-12-13-children-s-christmas-party" },
    { title: "Post Closes @ 5PM", body: "Sun Dec. 13th Post will be Closing at 5PM" },
    { title: "Post Closes @ 5PM", body: "Sun Dec. 20th Post will be Closing at 5PM" },
    { title: "Post Will Be Closed", body: "Post will be Closed For Christmas" }
  ],

  // One-time events. Dates are "YYYY-MM-DD". Past events hide automatically.
  // "image" (optional) is a file in the images folder.
  events: [
    { date: "2026-12-05",
      time: "6:00 PM",
      title: "Hair Nation",
      image: "images/hair-nation-2026-12-04.jpg",
      body: "Hair Nation is a Cleveland-based '80s hard rock and hair metal tribute band playing hits from Bon Jovi, Def Leppard, Cinderella, AC/DC, Dio, and more across Ohio and nearby states. You can check out their lineup, setlist, and booking info on Hair Nation or follow updates on Hair Nation on Facebook." },
    { date: "2026-12-12",
      time: "6:00 PM",
      title: "Classic CaTz 8",
      image: "images/classic-catz-8-2026-12-04.jpg",
      body: "Classic CaTz 8 is a local live band playing classic rock, country, blues, and oldies." },
    { date: "2026-12-13",
      title: "Post Closes @ 5PM",
      image: "images/post-closes-5-00-pm-2026-12-04.jpg",
      body: "Post will be Closing @ 5:00 PM" },
    { date: "2026-12-13",
      time: "11:00 am – 1:00 pm",
      title: "Children's Christmas Party",
      body: "Open to all members' children and grandchildren, ages 0 to 12.",
      tickets: "You can also sign up on the sheet at the Post.",
      signup: "bar-manager",
      signupBy: "2026-12-01",
      signupKids: true,
      kidsMaxAge: "12",
      image: "images/children-s-christmas-party-2026-12-04.jpg" },
    { date: "2026-12-20",
      title: "Post Closes @ 5PM",
      image: "images/post-closes-5pm-2026-12-04.jpg",
      body: "Post will be Closing @ 5PM" },
    { date: "2026-12-24",
      title: "Post Closes @ 6PM",
      drawingChange: "Daily & Dollar Daily 5:00 PM",
      image: "images/post-closes-6pm-2026-12-04.jpg",
      body: "Post will be Closing @ 6PM" },
    { date: "2026-12-25",
      title: "Post Will Be Closed",
      noDrawing: true,
      image: "images/post-will-be-closed-2026-12-04.jpg",
      body: "Post will be Closed for Christmas! Merry Christmas to All!! Happy Holidays!!" },
    { date: "2026-12-31",
      time: "6:00 PM",
      title: "The Light of Day & New Year's Eve Party",
      image: "images/the-light-of-day-new-year-s-eve-party-2026-12-04.jpg",
      body: "The Light of Day Band is a high-energy funk, R&B, soul, jazz, reggae, and Top 40 band based in the Cleveland and Northeast Ohio area.\nCome see Light of Day and Celebrate the New Year with Us at the Post!" }
  ],

  // Recurring meetings. week = which Tuesday etc. of the month (1-4), weekday 0-6.
  meetings: [
    { group: "Sons of the American Legion (SAL)", week: 2, weekday: 3, time: "7:00 pm" },
    { group: "American Legion Auxiliary",         week: 3, weekday: 2, time: "7:00 pm" },
    { group: "Legion General Meeting",            week: 4, weekday: 2, time: "7:30 pm",
      note: "Home Co. 6:00 · Finance 6:15 · Executive 6:30 · Honor Guard 7:00" }
  ],

  // Officers on the About page. One line per officer: { title: "Commander", name: "Jane Doe" },
  // Leave a list empty to show "Officer list coming soon."

  // American Legion Post 151
  officers: [
    { title: "Commander", name: "Kirk Jennings" },
    { title: "1st Vice Commander", name: "Scott Carpetner" },
    { title: "2nd Vice Commander", name: "Rick Heinly" },
    { title: "Finance Officer", name: "Brenda Durkins" },
    { title: "Adjutant", name: "Dave Cox" },
    { title: "Chaplain", name: "Kevin Jury" },
    { title: "Sergeant-at-Arms", name: "Kevin Jury" },
    { title: "Member at Large", name: "Mike Keller" },
    { title: "Member at Large", name: "Romey Bryant" },
    { title: "Member at Large", name: "Adam Dixon" },
    { title: "Member at Large", name: "Rich Luce" }
  ],

  // Sons of the American Legion
  sonsOfficers: [
    { title: "Commander", name: "Mike Miller" },
    { title: "1st Vice Commander", name: "Corky Erdman" },
    { title: "2nd Vice Commander", name: "Fred Kapen" },
    { title: "Adjutant", name: "George Sabo" },
    { title: "Sergeant-at-Arms", name: "Nick Colby" },
    { title: "Historian", name: "Dennis Rought Sr." },
    { title: "Chaplain", name: "Dennis Rought Jr." }
  ],

  // American Legion Auxiliary
  auxiliaryOfficers: [
    { title: "President", name: "Renee Unruh" },
    { title: "1st Vice President", name: "Nicole Unruh" },
    { title: "2nd Vice President", name: "Sandi Seegert" },
    { title: "Treasurer / Membership", name: "Tina Betts" },
    { title: "Secretary", name: "Mary Halman" }
  ],

  // Membership page (join.html). Dues are per year.
  membership: [
    { group: "The American Legion",
      emblem: "legion",
      dues: "$40",
      contact: "Adjutant",
      who: "Veterans who served at least one day of active federal duty in the U.S. Armed Forces since December 7, 1941, and were honorably discharged or are still serving." },
    { group: "Sons of the American Legion",
      emblem: "sons",
      dues: "$35",
      contact: "Adjutant",
      who: "Sons, grandsons, great-grandsons, adopted sons and stepsons of Legion members, or of veterans who would have been eligible for the Legion." },
    { group: "American Legion Auxiliary",
      emblem: "auxiliary",
      dues: "$40",
      contact: "Treasurer / Membership",
      who: "Spouses, parents, children, grandchildren, great-grandchildren and siblings of Legion members or Legion-eligible veterans." }
  ],

  // Hall rental page (hall-rental.html). Leave price, booking or capacity as "" to show "Call for details".
  hallRental: {
    price: "$30 per hour (3 hours max)",
    booking: "$30 due when you book",
    capacity: "",
    features: [
      "Open to everyone. You don't need to be a member to rent the hall.",
      "Full-service bar. Guests order drinks from the Post bar.",
      "Food catered by the Post kitchen, or bring in the outside caterer of your choice.",
      "Great for birthdays, showers, graduations, reunions, celebrations of life and meetings."
    ],
    note: "Call or send us a message with your date and the number of guests, and we'll let you know if it's available."
  },

  // Hometown Hero banner map (banner-map.html). One line per banner on a pole:
  // { name: "John Smith", branch: "U.S. Army", years: "1965 – 1968", era: "Vietnam",
  //   where: "Broad St, in front of the Post", spot: "41.94681, -80.55430", photo: "images/heroes/john-smith.jpg" },
  // spot is the pole's latitude, longitude (right-click the spot in Google Maps to copy it,
  // or use "Use my location" in the site editor while standing at the pole).
  // sample: true marks made-up pins; delete those once the real banners are in.
  heroBanners: [
    { name: "Richard (Dick) Gross",
      branch: "U.S. Navy",
      years: "1945 - 1952",
      era: "Korea",
      where: "Broad St, on the Pole by the Park",
      spot: "41.959279, -80.553711",
      photo: "images/richard-dick-gross-2026-10-22.jpg" }
  ],

  // Banner season. down: true while the banners are off the poles for the winter: the map hides
  // and the Banner Map page shows the message and an honor roll of this year's heroes instead.
  bannerSeason: {
    down: false,
    message: "Our Hometown Hero banners are down for the winter. They go back up for Memorial Day, and the map will fill back in as each one goes up.\n\nYou can still search below for this year's heroes. Want to honor someone next year? Order a banner on the Hometown Heroes page."
  },

  // Photo gallery (gallery.html). Put photos in the images/gallery folder, then add a line:
  // { file: "images/gallery/fish-fry.jpg", caption: "Fish fry, Lent 2026" },
  gallery: [
    { file: "images/gallery/img-2181-2026-11-02.jpg", caption: "Big in Japan in Action!" },
    { file: "images/gallery/img-2178-2026-11-02.jpg", caption: "The Lovely Bartenders" },
    { file: "images/gallery/hometown-hero-banner-01.jpg" },
    { file: "images/gallery/hometown-hero-banner-02.jpg" },
    { file: "images/gallery/hometown-hero-banner-03.jpg" },
    { file: "images/gallery/hometown-hero-banner-04.jpg" },
    { file: "images/gallery/hometown-hero-banner-05.jpg" },
    { file: "images/gallery/hometown-hero-banner-06.jpg" },
    { file: "images/gallery/hometown-hero-banner-07.jpg" },
    { file: "images/gallery/hometown-hero-banner-08.jpg" },
    { file: "images/gallery/hometown-hero-banner-09.jpg" },
    { file: "images/gallery/hometown-hero-banner-10.jpg" },
    { file: "images/gallery/hometown-hero-banner-11.jpg" },
    { file: "images/gallery/hometown-hero-banner-12.jpg" },
    { file: "images/gallery/hometown-hero-banner-13.jpg" },
    { file: "images/gallery/hometown-hero-banner-14.jpg" },
    { file: "images/gallery/hometown-hero-banner-15.jpg" },
    { file: "images/gallery/hometown-hero-banner-16.jpg" },
    { file: "images/gallery/hometown-hero-banner-17.jpg" },
    { file: "images/gallery/hometown-hero-banner-18.jpg" },
    { file: "images/gallery/hometown-hero-banner-19.jpg" },
    { file: "images/gallery/hometown-hero-banner-20.jpg" },
    { file: "images/gallery/hometown-hero-banner-21.jpg" },
    { file: "images/gallery/hometown-hero-banner-22.jpg" },
    { file: "images/gallery/hometown-hero-banner-23.jpg" },
    { file: "images/gallery/hometown-hero-banner-24.jpg" },
    { file: "images/gallery/hometown-hero-banner-25.jpg" },
    { file: "images/gallery/hometown-hero-banner-26.jpg" },
    { file: "images/gallery/hometown-hero-banner-27.jpg" },
    { file: "images/gallery/hometown-hero-banner-28.jpg" },
    { file: "images/gallery/hometown-hero-banner-29.jpg" },
    { file: "images/gallery/hometown-hero-banner-30.jpg" },
    { file: "images/gallery/hometown-hero-banner-31.jpg" },
    { file: "images/gallery/hometown-hero-banner-32.jpg" },
    { file: "images/gallery/hometown-hero-banner-33.jpg" },
    { file: "images/gallery/hometown-hero-banner-34.jpg" },
    { file: "images/gallery/hometown-hero-banner-35.jpg" },
    { file: "images/gallery/memorial-plaque-36.jpg", caption: "Installing the memorial plaque for Richard & Sandra Nelson" },
    { file: "images/gallery/memorial-plaque-37.jpg", caption: "In loving memory of Richard & Sandra Nelson" },
    { file: "images/gallery/memorial-plaque-38.jpg", caption: "The Nelsons' memorial plaque in place" }
  ],

  // The Sentinel newsletter (sentinel.html). Put PDFs in the downloads folder, newest first:
  // { title: "The Sentinel", date: "November 2026", file: "downloads/sentinel-2026-11.pdf" },
  sentinel: [
  ],

  // Draft of the next Sentinel, written in the site editor's "Write The Sentinel" tab.
  sentinelDraft: {
    issue: "November 2, 2026",
    preheader: "Legion Post 151: The Sentinel",
    coverImage: "",
    coverCaption: "Halloween Party",
    commanderMessage: "I would like to Thank everyone for their help with the Halloween Decorating.",
    commanderSign: "Kirk Jennings, Commander, Cowle Post 151",
    spotlightTitle: "The Halloween Party!!",
    spotlightBody: "The Halloween Party and The Band \"Big in Japan\" was a great time!!\nThank you to all the People that helped make this a true success.\nThank you to the Bartenders and Staff for making it a fun time for everyone.",
    includeHours: true,
    includeEvents: true,
    eventDays: "14",
    includeSpecials: true,
    includeDrawings: true,
    kitchenNews: "",
    includeHeroes: true,
    auxNews: "",
    sonsNews: "",
    communityTitle: "",
    communityBody: "",
    newMembers: "",
    drawings: "",
    taps: "",
    includeOfficers: true,
    memberNotice: ""
  },

  // Emails the forms send back to the person, and the thank-you messages shown on screen.
  // Edit these in the site editor (Form Emails tab). {name}, {veteran}, {date}, {topic} and {act} fill in automatically.
  // Leave an email's text empty to stop sending it. (Read by the .php forms too, so keep this exact layout.)
  formEmails: {
    orderSubject: "Your Hometown Hero Flag Order",
    orderBody: "Hello {name},\n\nThank you for ordering a Hometown Hero Flag for {veteran}. American Legion Post 151 has received your order.\n\nNext steps:\n1. Send your $200 payment (cash or check made out to Sons of the American Legion Post 151). Drop it off at the Post, or mail it to: Conneaut American Legion, Attn: Hometown Hero Banners, 272 Broad St., Conneaut, OH 44030.\n2. We will contact you to review a proof of the flag before printing.\n\nQuestions? Email hero-banners@conneautlegionpost151.org.\n\nAmerican Legion Cowle Post 151",
    contactSubject: "We got your message",
    contactBody: "Hello {name},\n\nThank you for contacting American Legion Post 151. Your message about \"{topic}\" has been passed to the right people, and someone will get back to you soon.\n\nIf it's urgent, please call the Post at 440-593-2205.\n\nAmerican Legion Cowle Post 151\n272 Broad St, Conneaut, OH 44030",
    honorsSubject: "Funeral Honors Request Received",
    honorsBody: "Hello {name},\n\nWe are sorry for your loss. Your request for Funeral Honors for {veteran} on {date} has been sent to the Post 151 Honor Guard, and someone will contact you to confirm.\n\nIf the service is in the next two days, please also call the Post at 440-593-2205.\n\nWith gratitude for {veteran}'s service,\nAmerican Legion Cowle Post 151",
    contactThanks: "Thank you! Your message has been sent. Someone from the Post will get back to you soon.",
    honorsThanks: "Thank you. Your request has been sent to the Honor Guard, and someone from the Post will contact you to confirm. For a service in the next two days, please also call the Post.",
    sentinelThanks: "You're signed up! The Sentinel will come to your inbox.",
    performSubject: "Thanks for your interest in playing at Post 151",
    performBody: "Hello {name},\n\nThank you for telling us about {act}. Our entertainment committee will review it and contact you about dates that fit.\n\nAmerican Legion Cowle Post 151\n272 Broad St, Conneaut, OH 44030",
    performThanks: "Thank you! Your information has been sent to our entertainment committee, and someone will be in touch.",
    signupSubject: "You're signed up: {event}",
    signupBody: "Hello {name},\n\nThank you for signing up for {event} ({date}) at American Legion Post 151. We look forward to seeing you!\n\nIf your plans change, please call the Post at 440-593-2205.\n\nAmerican Legion Cowle Post 151\n272 Broad St, Conneaut, OH 44030",
    signupThanks: "Thank you! You're signed up for {event}. See you there!"
  },

  // Post history (post-history.html), oldest first. A row with no year is an intro paragraph at the top.
  // { year: "1919", title: "Post chartered", body: "Text. Leave a blank line between paragraphs.", image: "" },
  history: [
    { body: "American Legion Cowle Post 151 has served veterans and their families in Conneaut, Ohio for generations. The American Legion was chartered by Congress in 1919 as a patriotic veterans organization devoted to mutual helpfulness, and Post 151 has carried that mission on in our community ever since." }
  ],

  // Past Commanders page (past-commanders.html), oldest first (the editor sorts by years when you save).
  // { years: "1919", name: "Hugh Marcy" }, or years: "1985-86". check: a note for whoever is editing; it never shows on the website.
  // Legion and Auxiliary lists were copied from the plaques at the Post (Dec 2026).
  pastCommanders: [
    { years: "1919", name: "Hugh Marcy" },
    { years: "1920", name: "George Loomis" },
    { years: "1921", name: "Ben Carr" },
    { years: "1922", name: "Dr. Harold Wilson" },
    { years: "1923", name: "Vern Neil" },
    { years: "1924", name: "Floyd Kimball" },
    { years: "1925", name: "Bernard Merrill" },
    { years: "1926", name: "Harry Seith", check: "Spelling: plate looks like SEITH (could be Smith)" },
    { years: "1927", name: "George McCoulf", check: "Spelling: plate reads Mc COULF" },
    { years: "1928", name: "Ralph Stone" },
    { years: "1929", name: "Lee Cook" },
    { years: "1930", name: "Rhaul Reger", check: "Spelling: plate reads RHAUL REGER" },
    { years: "1931", name: "William Banfield" },
    { years: "1932", name: "John Miller" },
    { years: "1933", name: "Frank Allen" },
    { years: "1934", name: "Henry Carlson" },
    { years: "1935", name: "Edward Rist" },
    { years: "1936", name: "Ara Pitcher" },
    { years: "1937", name: "Luther Gilmore" },
    { years: "1938", name: "George Brown" },
    { years: "1939", name: "Clyde Smith" },
    { years: "1940", name: "Gilbert Myers" },
    { years: "1941", name: "James L. Davis" },
    { years: "1942", name: "Robert W. Halliday" },
    { years: "1943", name: "Mabel Marcy", check: "Two plates say 1943 (Mabel Marcy and John L. Snyder)" },
    { years: "1943", name: "John L. Snyder", check: "Two plates say 1943 (Mabel Marcy and John L. Snyder)" },
    { years: "1944", name: "Glenn Kimball" },
    { years: "1945", name: "Harold C. House" },
    { years: "1946", name: "Myles L. Horton" },
    { years: "1947", name: "Howard Kingdom" },
    { years: "1948", name: "Charles Marcy" },
    { years: "1949", name: "Fred A. Bartone" },
    { years: "1950", name: "Ralph S. Wright" },
    { years: "1951", name: "Clinton W. Funk" },
    { years: "1952", name: "Robert F. Naylor" },
    { years: "1953", name: "Jack J. Gruey", check: "Spelling: plate reads GRUEY" },
    { years: "1954", name: "Henry M. Brooks" },
    { years: "1955", name: "Stanley Robertson" },
    { years: "1956", name: "Dean Brauch" },
    { years: "1957", name: "Floyd Swanson" },
    { years: "1958", name: "Roy Pratt" },
    { years: "1959", name: "William Pennell" },
    { years: "1960", name: "George Collar" },
    { years: "1961", name: "Robert Allshouse" },
    { years: "1962", name: "George Wojtowicz" },
    { years: "1963", name: "Edward Kacso" },
    { years: "1964", name: "Arnold Laine" },
    { years: "1965", name: "Frank J. Lengyel" },
    { years: "1966", name: "Paul Gary" },
    { years: "1967", name: "Russell D. J. Merlene", check: "Spelling: plate reads RUSSELL D. J. MERLENE" },
    { years: "1968", name: "Albert A. Colby" },
    { years: "1969", name: "Lester E. Plank" },
    { years: "1970", name: "Lawrence Eller" },
    { years: "1971", name: "M. Strawbridge", check: "Plate shows only the first initial" },
    { years: "1972", name: "Richard Fortune" },
    { years: "1973", name: "A. Malinowski", check: "Plate shows only the first initial" },
    { years: "1974", name: "Robert E. Manniko", check: "Plate is worn: last name hard to read" },
    { years: "1975", name: "Emil D. Bartone" },
    { years: "1976", name: "Raymond T. Morris" },
    { years: "1977", name: "Robert H. Seavey" },
    { years: "1978", name: "Herbert H. Hopkins" },
    { years: "1979", name: "Jack Stolson" },
    { years: "1980", name: "Otis Osborne" },
    { years: "1981", name: "Dick Metcalf" },
    { years: "1982-83", name: "George R. Laituri", check: "The 83 looks scratched in by hand" },
    { years: "1984", name: "Robert K. Rossick" },
    { years: "1985-86", name: "Orlando E. Mucciarone" },
    { years: "1986-1987", name: "Ron Nelson" },
    { years: "1987-88", name: "Alfred L. Champlin" },
    { years: "1988", name: "Roger Bowers" },
    { years: "1989-1990", name: "Robert Graf" },
    { years: "1991", name: "Frank Cole, Sr." },
    { years: "1992-1993", name: "Alfred Champlin", check: "Plate could read 1992-1998; 1993 fits the order" },
    { years: "1994-1995", name: "Robert Johnston" },
    { years: "1996-1997", name: "James Winslow" },
    { years: "1997-1998", name: "Kenneth Keidel", check: "Spelling: plate reads KEIDEL" },
    { years: "1998-1999", name: "Robert Johnston" },
    { years: "1999-2000", name: "Howard Campbell" },
    { years: "2000-2001", name: "Howard Campbell" },
    { years: "2002-2003", name: "Anthony N. Bartone" },
    { years: "2003-2004", name: "William R. Chiarelli", check: "Small worn plate: check spelling" },
    { years: "2004-2009", name: "Tom Udell" },
    { years: "2009-2010", name: "Charles L. Hawn" },
    { years: "2010-2011", name: "Paul E. Nelson Sr." }
  ],

  // Sons of the American Legion past commanders. The Sons section shows on the page once a name is added.
  pastSonsCommanders: [
  ],

  // American Legion Auxiliary past presidents
  pastAuxPresidents: [
    { years: "1921-1925", name: "Bess C. Johnson", check: "Worn plate: check middle initial" },
    { years: "1926-1927, 1937", name: "Letha S. Sloan", check: "Plate reads 1926-1927-1937" },
    { years: "1928-1929", name: "Mabel H. Marcy" },
    { years: "1930-1931", name: "Leafy W. Germond", check: "Spelling: plate looks like LEAFY W. GERMOND" },
    { years: "1932", name: "Rosemary W. Metcalf" },
    { years: "1933", name: "Cora W. English" },
    { years: "1934", name: "Gertrude C. Slocum" },
    { years: "1935", name: "Erma M. Eaton" },
    { years: "1936", name: "Sara C. Carlson", check: "Worn plate: check middle initial" },
    { years: "1938", name: "Rhea S. Hazeltine" },
    { years: "1939", name: "Marjorie A. Stone" },
    { years: "1940", name: "Frances Cody Gaugh", check: "Spelling: plate reads GAUGH" },
    { years: "1941", name: "Clara B. Crombie" },
    { years: "1942", name: "Mildred A. Davis" },
    { years: "1943", name: "Helen W. Cook" },
    { years: "1944", name: "Pearl K. Smith" },
    { years: "1945", name: "Viola D. Marcy" },
    { years: "1946", name: "Dee Johnson" },
    { years: "1947", name: "Ida H. Ross" },
    { years: "1948", name: "Alice S. Meredith" },
    { years: "1949", name: "Cora M. Wright" },
    { years: "1950", name: "Dorothy M. Morris" },
    { years: "1951, 1964", name: "Lois E. Funk", check: "Plate reads 1951-1964; 1964 is otherwise missing, so likely two terms" },
    { years: "1952", name: "Ruth H. Marcy" },
    { years: "1953", name: "Alene Sauerwine" },
    { years: "1954", name: "Edna L. Swanson" },
    { years: "1955", name: "Malvina C. Yesso" },
    { years: "1956", name: "Harriett D. Ross" },
    { years: "1957", name: "Jean Lyke" },
    { years: "1958", name: "Lillian Atkinson" },
    { years: "1959", name: "Shirley Berus Collar" },
    { years: "1960", name: "Pearl Y. Ross" },
    { years: "1961", name: "Josephine Osborne" },
    { years: "1962", name: "Virginia Thompson" },
    { years: "1963", name: "Mary Mucciarone" },
    { years: "1965", name: "Katherine Byron" },
    { years: "1966", name: "Margaret Wojtowicz" },
    { years: "1967", name: "Louise Di Placido", check: "Two plates say 1967 (Louise Di Placido and Doris Roberts)" },
    { years: "1967", name: "Doris Roberts", check: "Two plates say 1967 (Louise Di Placido and Doris Roberts)" },
    { years: "1968-1969", name: "Virginia L. Gary" },
    { years: "1970", name: "Edna L. Kacso" },
    { years: "1971", name: "Marian H. Plank" },
    { years: "1972", name: "Ruth E. Colby" },
    { years: "1973", name: "Helen Laine" },
    { years: "1974", name: "Ruth Manniko" },
    { years: "1975-1976", name: "Marian Plank" },
    { years: "1977", name: "Josephine Osborne" },
    { years: "1978", name: "Delores Harkabus" },
    { years: "1979", name: "Hazel Seavey" },
    { years: "1980-1982", name: "Doris Williams" },
    { years: "1982-83", name: "Elizabeth Greenwood" },
    { years: "1983-85", name: "Vera Champlin", check: "Plate could read 1988-85; 1983 fits the order" },
    { years: "1985-86", name: "Delores Harkabus", check: "Worn plate: check years" },
    { years: "1986-87", name: "Charlene Champlin" },
    { years: "1987-90", name: "Ila Bower" },
    { years: "1990-1991", name: "Jo Ann Humalainen" },
    { years: "1991-92", name: "Rose Marie Garcia", check: "Worn plate: years hard to read, and nobody is listed again until 2004" },
    { years: "2004-2007", name: "Margaret Lowery" },
    { years: "2007-2008", name: "Celina Martin", check: "Spelling: could be Gelina" },
    { years: "2008-2012", name: "Susan I. Hawn" },
    { years: "2012-2015", name: "Terrie J. Pongrass" }
  ],

  // In Memoriam (in-memoriam.html). Members who have passed, newest first:
  // { name: "John Smith", branch: "U.S. Army", service: "Vietnam", date: "October 2026" },
  // branch, service and date are optional.
  inMemoriam: [
  ]
};
