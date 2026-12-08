export const mallData = {
  mallInfo: {
    name: "Smart Mall",
    tagline: "Shop Smart. Dine Well. Experience More.",
    address: "450 Horizon Boulevard, Downtown Tech District",
    phone: "+91 80 4567 8900",
    supportEmail: "support@smartmall.com",
    timings: {
      shopping: "10:00 AM – 10:00 PM (Daily, Monday to Sunday)",
      foodCourt: "10:30 AM – 11:30 PM (Daily)",
      cinemaAndEntertainment: "9:30 AM – 12:30 AM (Daily)",
      customerSupportDesk: "10:00 AM – 10:00 PM (Daily)"
    }
  },

  floors: [
    { level: "Basement B1 & B2", summary: "Parking, EV Charging Bays, and Valet Drop-off" },
    { level: "Ground Floor", summary: "Flagship Fashion, Footwear, Café, ATMs, First Aid & Customer Support Desk" },
    { level: "1st Floor", summary: "Clothing, Electronics & Tech Flagships, Watches, Baby Care Room" },
    { level: "2nd Floor", summary: "Electronics Superstore, Kids Apparel, Accessories, Audio Lounge, Prayer Room" },
    { level: "3rd Floor", summary: "SkyDine Food Court, Fine Dining Restaurants, PVR Luxe Cinema & FunZone Arcade" }
  ],

  stores: [
    // Clothing
    {
      id: "zara-studio",
      name: "Zara Studio",
      category: "Clothing",
      floor: "Ground Floor",
      location: "North Wing, Unit G-12",
      description: "Contemporary men's and women's fashion, outerwear, and seasonal collections.",
      offer: "Winter Style Fest: Flat 30% off on winter jackets & knitwear (valid till Dec 31)."
    },
    {
      id: "hm-urban",
      name: "H&M Urban",
      category: "Clothing",
      floor: "Ground Floor",
      location: "South Wing, Unit G-24",
      description: "Trendy everyday wear, denim, casual basics, and sustainable fashion.",
      offer: "Winter Style Fest: Up to 40% off on selected sweaters and coats."
    },
    {
      id: "uniqlo-essentials",
      name: "Uniqlo Essentials",
      category: "Clothing",
      floor: "1st Floor",
      location: "North Wing, Unit F1-08",
      description: "Japanese LifeWear, HeatTech thermals, linen shirts, and minimalist essentials.",
      offer: "Winter Style Fest: Up to 35% off on Ultra Light Down jackets."
    },
    {
      id: "fabindia-heritage",
      name: "FabIndia Heritage",
      category: "Clothing",
      floor: "1st Floor",
      location: "Central Atrium, Unit F1-15",
      description: "Handcrafted ethnic wear, kurtas, sarees, and organic cotton apparel.",
      offer: null
    },
    {
      id: "kidsland-apparel",
      name: "KidsLand Apparel",
      category: "Clothing",
      floor: "2nd Floor",
      location: "South Wing, Unit F2-19",
      description: "Comfortable and playful clothing for infants, toddlers, and kids up to age 14.",
      offer: "Buy 2 Get 1 Free on kids' winter sleepwear."
    },

    // Electronics
    {
      id: "iplanet-apple",
      name: "iPlanet (Apple Authorized Reseller)",
      category: "Electronics",
      floor: "1st Floor",
      location: "North Wing, Unit F1-02",
      description: "Latest iPhones, MacBooks, iPads, Apple Watch, and certified accessories.",
      offer: "Up to ₹8,000 instant bank discount on select MacBooks & iPads."
    },
    {
      id: "samsung-experience",
      name: "Samsung Experience Store",
      category: "Electronics",
      floor: "1st Floor",
      location: "South Wing, Unit F1-22",
      description: "Galaxy smartphones, tablets, OLED TVs, and smart home demonstrations.",
      offer: "Tech Upgrade Week: Up to 15% cashback + no-cost EMI on Galaxy flagship devices."
    },
    {
      id: "croma-tech-hub",
      name: "Croma Tech Hub",
      category: "Electronics",
      floor: "2nd Floor",
      location: "North Wing, Unit F2-05",
      description: "Multi-brand electronics superstore for laptops, cameras, appliances, and gaming gear.",
      offer: "Tech Upgrade Week: Up to 15% cashback + flat 20% off on computer accessories."
    },
    {
      id: "bose-sound-lounge",
      name: "Bose Sound Lounge",
      category: "Electronics",
      floor: "2nd Floor",
      location: "Central Atrium, Unit F2-11",
      description: "Noise-cancelling headphones, portable Bluetooth speakers, and home soundbars.",
      offer: "Tech Upgrade Week: 10% off on QuietComfort headphones."
    },

    // Footwear & Accessories
    {
      id: "nike-flagship",
      name: "Nike Flagship",
      category: "Footwear & Accessories",
      floor: "Ground Floor",
      location: "North Wing, Unit G-05",
      description: "Running shoes, lifestyle sneakers, sports bags, and athletic gear.",
      offer: "Step-Up Footwear Deal: Buy 1 Get 1 at 40% off on select sneakers."
    },
    {
      id: "aldo-shoes",
      name: "Aldo Shoes & Bags",
      category: "Footwear & Accessories",
      floor: "Ground Floor",
      location: "South Wing, Unit G-19",
      description: "Dress shoes, heels, loafers, handbags, and sunglasses.",
      offer: "Step-Up Footwear Deal: Buy 1 Get 1 at 40% off on handbags & footwear."
    },
    {
      id: "helios-watch-studio",
      name: "Helios Watch Studio",
      category: "Footwear & Accessories",
      floor: "1st Floor",
      location: "Central Atrium, Unit F1-18",
      description: "Curated luxury, classic, and smartwatches from global watchmakers.",
      offer: null
    },
    {
      id: "accessorize-london",
      name: "Accessorize London",
      category: "Footwear & Accessories",
      floor: "2nd Floor",
      location: "South Wing, Unit F2-24",
      description: "Fashion jewelry, hair accessories, scarves, totes, and travel pouches.",
      offer: "Flat 25% off on winter scarves and jewelry sets."
    },

    // Restaurants & Food Court
    {
      id: "skydine-food-court",
      name: "SkyDine Food Court",
      category: "Food & Dining",
      floor: "3rd Floor",
      location: "Central Zone, Unit F3-01",
      description: "Spacious 650-seat food court featuring 10 cuisines: Masala Express, Wok & Roll, Taco Fiesta, Burger Barn, Pizza Craft, Dosa Junction, Kebab Mahal, Salad Bar Co., Smoothie Hub, and Sweet Tooth.",
      offer: "Weekday Lunch Combo: ₹299 meal combos (Monday–Friday, 12:00 PM – 3:30 PM)."
    },
    {
      id: "olive-bistro",
      name: "Olive Bistro & Kitchen",
      category: "Food & Dining",
      floor: "3rd Floor",
      location: "North Terrace, Unit F3-14",
      description: "Sit-down Mediterranean and wood-fired Italian dining with terrace seating.",
      offer: null
    },
    {
      id: "spice-route",
      name: "Spice Route Fine Dining",
      category: "Food & Dining",
      floor: "3rd Floor",
      location: "South Terrace, Unit F3-18",
      description: "Modern Indian cuisine, regional curries, and chef's tasting platters.",
      offer: null
    },
    {
      id: "brew-and-bean",
      name: "Brew & Bean Café",
      category: "Food & Dining",
      floor: "Ground Floor",
      location: "Central Atrium, Unit G-01",
      description: "Artisanal espresso, cold brews, fresh croissants, and grab-and-go sandwiches.",
      offer: "15% off for students with a valid student ID (Monday–Friday)."
    },
    {
      id: "gelato-artisans",
      name: "Gelato Artisans",
      category: "Food & Dining",
      floor: "2nd Floor",
      location: "Central Atrium, Unit F2-14",
      description: "Handcrafted Italian gelato, sorbets, and Belgian waffles.",
      offer: null
    },

    // Entertainment
    {
      id: "pvr-luxe-cinema",
      name: "PVR Luxe 6-Screen Cinema",
      category: "Entertainment",
      floor: "3rd Floor",
      location: "West Wing, Unit F3-25",
      description: "6-screen multiplex featuring recliner seating and Dolby Atmos sound.",
      offer: "Free Movie Parking Perk: Show a same-day movie ticket at B1 Exit for 2 hours free parking."
    },
    {
      id: "funzone-arcade",
      name: "FunZone Arcade & Bowling",
      category: "Entertainment",
      floor: "3rd Floor",
      location: "East Wing, Unit F3-28",
      description: "6-lane bowling alley, VR arena, and family arcade games.",
      offer: "Bonus ₹500 game credits when you load a ₹1,500 FunCard."
    }
  ],

  offers: [
    {
      id: "winter-style-fest",
      title: "Winter Style Fest",
      badge: "Seasonal Sale",
      discount: "30% – 50% OFF",
      details: "Flat 30%–50% off on winter jackets, sweaters & knitwear at Zara Studio, H&M Urban, and Uniqlo Essentials.",
      validity: "Valid till December 31"
    },
    {
      id: "tech-upgrade-week",
      title: "Tech Upgrade Week",
      badge: "Electronics Offer",
      discount: "Up to 15% Cashback",
      details: "Up to 15% bank cashback + no-cost EMI on select smartphones, laptops & audio gear at Croma Tech Hub, Samsung Experience Store, and Bose Sound Lounge.",
      validity: "Valid this week"
    },
    {
      id: "step-up-footwear",
      title: "Step-Up Footwear & Bags",
      badge: "BOGO Offer",
      discount: "Buy 1 Get 1 @ 40% Off",
      details: "Buy 1 Get 1 at 40% off on select sneakers, footwear, and handbags at Nike Flagship and Aldo Shoes & Bags.",
      validity: "Limited-time in-store offer"
    },
    {
      id: "weekday-dining",
      title: "Weekday Lunch & Student Perks",
      badge: "Dining Deal",
      discount: "₹299 Combos / 15% Off",
      details: "₹299 lunch combos at SkyDine Food Court (Mon–Fri, 12:00 PM – 3:30 PM) and 15% off for students with valid ID at Brew & Bean Café.",
      validity: "Monday to Friday"
    }
  ],

  facilities: [
    {
      name: "Parking & EV Charging",
      location: "Basement Levels B1 & B2 (1,200+ car bays, 500 two-wheeler bays). EV fast-charging bays at B1 Zone C. Valet drop-off at Gate 1 (Main Entrance).",
      details: "Charges: First 30 mins free. Cars: ₹50 for first 2 hours, ₹30/hr after (Weekends: flat ₹120 up to 4 hours). Two-wheelers: ₹20 for first 2 hours, ₹10/hr after. Valet: ₹100 flat. Same-day PVR Luxe cinema ticket holders get 2 hours free parking at B1 Exit."
    },
    {
      name: "Restrooms & Baby Care",
      location: "Every floor (Ground, 1st, 2nd, and 3rd Floors) in both the North Corridor and South Corridor.",
      details: "Wheelchair-accessible restrooms on every floor. Dedicated Baby Care / Nursing Rooms on the 1st Floor and 3rd Floor."
    },
    {
      name: "ATMs",
      location: "Ground Floor Central Atrium near Gate 1 (HDFC, ICICI, SBI) and 3rd Floor near SkyDine Food Court entrance (Axis, Kotak).",
      details: "Open during all mall operating hours."
    },
    {
      name: "Elevators & Escalators",
      location: "4 glass elevators in the Central Atrium (B2 to 3rd Floor); dual escalators in North Wing & South Wing; wide stroller/wheelchair lifts in the South Corridor.",
      details: "All floors and parking basements are step-free and wheelchair accessible."
    },
    {
      name: "Customer Support & Lost-and-Found",
      location: "Ground Floor Central Atrium, next to Gate 1.",
      details: "Open 10:00 AM – 10:00 PM daily. Call +91 80 4567 8900 or email support@smartmall.com. Complimentary wheelchairs and baby strollers available with valid ID."
    },
    {
      name: "Food Court & Entertainment",
      location: "3rd Floor (SkyDine Food Court in Central Zone, PVR Luxe Cinema in West Wing, FunZone Arcade & Bowling in East Wing).",
      details: "Food Court open until 11:30 PM; Cinema & Entertainment open until 12:30 AM."
    },
    {
      name: "Wi-Fi, First Aid & Prayer Room",
      location: "First Aid Room: Ground Floor South Corridor. Prayer/Quiet Room: 2nd Floor South Corridor.",
      details: "Free high-speed Wi-Fi network: 'SmartMall_FreeWiFi' available throughout the mall."
    }
  ]
};
