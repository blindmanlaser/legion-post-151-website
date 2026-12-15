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

  // In Memoriam (in-memoriam.html). Members who have passed, newest first:
  // { name: "John Smith", branch: "U.S. Army", service: "Vietnam", date: "October 2026" },
  // branch, service and date are optional.
  inMemoriam: [
  ]
};
