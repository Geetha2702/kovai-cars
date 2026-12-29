const defaults = [
  {
    id: "kv01",
    name: "Mercedes-Benz C-Class",
    brand: "Mercedes-Benz",
    brandStarted: 1926,
    model: "C 200",
    year: 2023,
    price: 4850000,
    km: "18,000 km",
    fuel: "Petrol",
    variants: ["Petrol", "Diesel", "Hybrid", "EV"],
    range: "Petrol/Diesel: approx. 700–900 km; EV: model-dependent",
    mileage: "Petrol: approx. 12–14 km/l; Diesel: approx. 15–18 km/l",
    features: ["Leather seats", "Panoramic sunroof", "360-degree camera"],
    latestFeatures: ["MBUX infotainment", "Wireless smartphone integration", "Adaptive cruise control"],
    transmission: "Automatic",
    body: "Sedan",
    tag: "Featured",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
    desc: "A refined executive sedan combining responsive performance with a beautifully appointed cabin."
  },
  {
    id: "kv02",
    name: "Toyota Fortuner",
    brand: "Toyota",
    brandStarted: 1937,
    model: "Legender",
    year: 2022,
    price: 3890000,
    km: "32,000 km",
    fuel: "Diesel",
    variants: ["Petrol", "Diesel", "Hybrid"],
    range: "Approx. 650–850 km depending on fuel type and tank",
    mileage: "Petrol: approx. 10–12 km/l; Diesel: approx. 12–15 km/l",
    features: ["Seven seats", "Touchscreen", "Automatic climate control"],
    latestFeatures: ["360-degree camera", "Connected services", "Toyota Safety Sense"],
    transmission: "Automatic",
    body: "SUV",
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80",
    desc: "A commanding SUV with excellent road presence and versatile seating."
  },
  {
    id: "kv03",
    name: "BMW 3 Series",
    brand: "BMW",
    brandStarted: 1916,
    model: "330i Sport",
    year: 2023,
    price: 5290000,
    km: "12,500 km",
    fuel: "Petrol",
    variants: ["Petrol", "Diesel", "Hybrid", "EV"],
    range: "Petrol/Diesel: approx. 700–900 km; EV: model-dependent",
    mileage: "Petrol: approx. 11–14 km/l; Diesel: approx. 15–18 km/l",
    features: ["Sport seats", "Digital cockpit", "Navigation"],
    latestFeatures: ["BMW curved display", "Wireless Apple CarPlay/Android Auto", "Driver assistance"],
    transmission: "Automatic",
    body: "Sedan",
    tag: "New",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
    desc: "Driver-focused luxury with sharp handling and premium technology."
  },
  {
    id: "kv04",
    name: "Mahindra XUV700",
    brand: "Mahindra",
    brandStarted: 1945,
    model: "AX7",
    year: 2023,
    price: 2150000,
    km: "21,000 km",
    fuel: "Diesel",
    variants: ["Petrol", "Diesel", "EV"],
    range: "Approx. 600–800 km depending on fuel tank",
    mileage: "Petrol: approx. 12–15 km/l; Diesel: approx. 14–17 km/l",
    features: ["Panoramic sunroof", "Six airbags", "Wireless charging"],
    latestFeatures: ["ADAS", "Dual HD screens", "Connected-car technology"],
    transmission: "Automatic",
    body: "SUV",
    tag: "Featured",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=900&q=80",
    desc: "A feature-rich, spacious SUV for modern families."
  },
  {
    id: "kv05",
    name: "Hyundai Creta",
    brand: "Hyundai",
    brandStarted: 1967,
    model: "SX(O)",
    year: 2022,
    price: 1650000,
    km: "27,500 km",
    fuel: "Petrol",
    variants: ["Petrol", "Diesel", "Hybrid", "EV"],
    range: "Approx. 550–750 km depending on fuel type",
    mileage: "Petrol: approx. 14–17 km/l; Diesel: approx. 18–21 km/l",
    features: ["Panoramic sunroof", "Ventilated seats", "Connected navigation"],
    latestFeatures: ["ADAS", "360-degree camera", "Over-the-air updates"],
    transmission: "Automatic",
    body: "SUV",
    tag: "Popular",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80",
    desc: "A stylish compact SUV with a comfortable cabin."
  },
  {
    id: "kv06",
    name: "Audi A4",
    brand: "Audi",
    brandStarted: 1909,
    model: "Premium Plus",
    year: 2021,
    price: 3950000,
    km: "29,000 km",
    fuel: "Petrol",
    variants: ["Petrol", "Diesel", "Hybrid", "EV"],
    range: "Approx. 700–850 km depending on variant",
    mileage: "Petrol: approx. 10–13 km/l; Diesel: approx. 16–19 km/l",
    features: ["Virtual cockpit", "Leather upholstery", "Navigation"],
    latestFeatures: ["Audi connect", "Matrix LED lighting", "Advanced driver assistance"],
    transmission: "Automatic",
    body: "Sedan",
    tag: "Premium",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=900&q=80",
    desc: "Elegant proportions and a composed premium drive."
  },
  {
    id: "kv07",
    name: "Kia Seltos",
    brand: "Kia",
    brandStarted: 1944,
    model: "GTX+",
    year: 2023,
    price: 1790000,
    km: "14,800 km",
    fuel: "Diesel",
    variants: ["Petrol", "Diesel", "Hybrid", "EV"],
    range: "Approx. 600–800 km depending on fuel type",
    mileage: "Petrol: approx. 14–18 km/l; Diesel: approx. 18–21 km/l",
    features: ["Ventilated seats", "Connected infotainment", "Sunroof"],
    latestFeatures: ["ADAS", "360-degree camera", "OTA software support"],
    transmission: "Automatic",
    body: "SUV",
    tag: "New",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80",
    desc: "Bold design and practical technology in a connected SUV."
  },
  {
    id: "kv08",
    name: "Honda City",
    brand: "Honda",
    brandStarted: 1948,
    model: "ZX",
    year: 2022,
    price: 1240000,
    km: "35,000 km",
    fuel: "Petrol",
    variants: ["Petrol", "Diesel", "Hybrid", "EV"],
    range: "Approx. 650–850 km depending on fuel type",
    mileage: "Petrol: approx. 16–18 km/l; Diesel: approx. 22–26 km/l",
    features: ["Sunroof", "Connected infotainment", "Rear camera"],
    latestFeatures: ["Honda Sensing", "Wireless phone integration", "LaneWatch or lane assistance"],
    transmission: "Manual",
    body: "Sedan",
    tag: "Value",
    image: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=900&q=80",
    desc: "Efficient, spacious and dependable."
  }
];

const brandData = {
  "Mercedes-Benz": { started: 1926, models: ["C-Class", "E-Class", "S-Class", "GLA", "GLC", "GLE"] },
  BMW: { started: 1916, models: ["3 Series", "5 Series", "7 Series", "X1", "X3", "X5"] },
  Audi: { started: 1909, models: ["A3", "A4", "A6", "Q3", "Q5", "Q7"] },
  Jaguar: { started: 1922, models: ["XF", "XE", "F-Pace", "E-Pace", "I-Pace"] },
  "Land Rover": { started: 1948, models: ["Defender", "Discovery", "Discovery Sport", "Range Rover", "Range Rover Sport", "Range Rover Evoque"] },
  Volvo: { started: 1927, models: ["XC40", "XC60", "XC90", "S60", "S90"] },
  Lexus: { started: 1989, models: ["ES", "NX", "RX", "LX", "LM"] },
  Porsche: { started: 1931, models: ["911", "Panamera", "Macan", "Cayenne", "Taycan"] },
  Toyota: { started: 1937, models: ["Innova", "Fortuner", "Camry", "Glanza", "Urban Cruiser"] },
  Honda: { started: 1948, models: ["City", "Amaze", "Elevate", "Jazz", "WR-V"] },
  Hyundai: { started: 1967, models: ["i20", "Creta", "Venue", "Verna", "Tucson"] },
  Kia: { started: 1944, models: ["Seltos", "Sonet", "Carens", "EV6", "Carnival"] },
  "Maruti Suzuki": { started: 1981, models: ["Swift", "Baleno", "Brezza", "Ertiga", "Grand Vitara", "Jimny"] },
  "Tata Motors": { started: 1945, models: ["Nexon", "Punch", "Harrier", "Safari", "Tiago", "Tigor"] },
  Mahindra: { started: 1945, models: ["Thar", "Scorpio", "Scorpio-N", "XUV700", "XUV 3XO", "XUV400"] },
  Volkswagen: { started: 1937, models: ["Polo", "Virtus", "Taigun", "Tiguan"] },
  Skoda: { started: 1895, models: ["Kushaq", "Slavia", "Kodiaq", "Octavia"] },
  Renault: { started: 1899, models: ["Kwid", "Triber", "Kiger"] },
  Nissan: { started: 1933, models: ["Magnite", "X-Trail"] },
  MG: { started: 1924, models: ["Astor", "Hector", "Comet EV", "ZS EV", "Gloster"] },
  Jeep: { started: 1941, models: ["Compass", "Meridian", "Wrangler", "Grand Cherokee"] },
  BYD: { started: 1995, models: ["Atto 3", "e6", "Seal"] }
};

const FALLBACK_IMG = "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=900&q=80";

const icons = {
  arrow: `<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  fuel: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="22" x2="15" y2="22"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.83a2 2 0 0 0-.59-1.42L18 5"/></svg>`,
  gear: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>`,
  car: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 17H3v-5l2-5h14l2 5v5h-2"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  fileText: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
  compare: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
  share: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.86 9.86 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`
};

const $ = s => document.querySelector(s);
const app = $("#app");
const modal = $("#modal");
const toastWrap = $("#toastWrap");

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[ch]);
}

function store(k, v) {
  if (v === undefined) {
    try {
      return JSON.parse(localStorage.getItem(k) || "null");
    } catch {
      return null;
    }
  }
  localStorage.setItem(k, JSON.stringify(v));
}

if (!store("Kovai Cars")) store("Kovai Cars", defaults);

const cars = () => {
  const saved = store("Kovai Cars") || defaults;
  return saved.map(c => {
    const base = defaults.find(d => d.id === c.id) || {};
    return { ...base, ...c };
  });
};

const money = n => "₹" + (Number(n || 0) / 100000).toFixed(Number(n || 0) % 100000 ? 2 : 0) + " L";
const inr = n => "₹" + Math.round(Number(n || 0)).toLocaleString("en-IN");

function calcMonthlyEmi(price, downPct = 20, months = 60, annualRate = 9.5) {
  const principal = Number(price || 0) * (1 - downPct / 100);
  const r = annualRate / 12 / 100;
  return principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
}

function getSavedIds() {
  const list = store("Kovai Saved");
  return Array.isArray(list) ? list : [];
}

function isSaved(id) {
  return getSavedIds().includes(id);
}

function toggleSaved(id) {
  const ids = getSavedIds();
  const idx = ids.indexOf(id);
  let nowSaved = false;
  if (idx >= 0) {
    ids.splice(idx, 1);
  } else {
    ids.push(id);
    nowSaved = true;
  }
  store("Kovai Saved", ids);
  return nowSaved;
}

function getCompareIds() {
  const list = store("Kovai Compare");
  return Array.isArray(list) ? list : [];
}

function isCompared(id) {
  return getCompareIds().includes(id);
}

function toggleCompare(id) {
  const ids = getCompareIds();
  const idx = ids.indexOf(id);
  if (idx >= 0) {
    ids.splice(idx, 1);
    store("Kovai Compare", ids);
    renderCompareTray();
    return false;
  }
  if (ids.length >= 3) {
    toast("You can compare up to 3 cars at once", "info");
    return null;
  }
  ids.push(id);
  store("Kovai Compare", ids);
  renderCompareTray();
  return true;
}

function recordRecentCar(id) {
  const ids = store("Kovai Recent");
  const list = Array.isArray(ids) ? ids.filter(x => x !== id) : [];
  list.unshift(id);
  store("Kovai Recent", list.slice(0, 6));
}

function renderCompareTray() {
  const tray = $("#compareTray");
  const itemsEl = $("#compareTrayItems");
  if (!tray || !itemsEl) return;
  const all = cars();
  const selected = getCompareIds().map(id => all.find(c => c.id === id)).filter(Boolean);
  tray.classList.toggle("open", selected.length > 0);
  itemsEl.innerHTML = selected.map(c => `
    <span class="compare-pill">
      <img src="${esc(c.image)}" alt="" onerror="this.src='${FALLBACK_IMG}'">
      <span>${esc(c.name)}</span>
      <button type="button" data-compare-remove="${esc(c.id)}" aria-label="Remove ${esc(c.name)}">&times;</button>
    </span>
  `).join("");
  const openBtn = $("#openCompareBtn");
  if (openBtn) openBtn.textContent = `Compare (${selected.length}/3)`;
}

function openCompareModal() {
  const all = cars();
  const list = getCompareIds().map(id => all.find(c => c.id === id)).filter(Boolean);
  if (list.length < 2) {
    toast("Select at least 2 cars to compare", "info");
    return;
  }
  const minPrice = Math.min(...list.map(c => Number(c.price || 0)));
  const maxYear = Math.max(...list.map(c => Number(c.year || 0)));
  const rows = [
    ["Price", c => Number(c.price) === minPrice ? `<span class="best-val">${money(c.price)} · Best Price</span>` : `<strong>${money(c.price)}</strong>`],
    ["Est. EMI (5 yrs)", c => `${inr(calcMonthlyEmi(c.price))}/mo`],
    ["Model Year", c => Number(c.year) === maxYear ? `<span class="best-val">${esc(c.year)} · Newest</span>` : esc(c.year)],
    ["Brand", c => esc(c.brand)],
    ["Model", c => esc(c.model || "—")],
    ["Driven", c => esc(c.km)],
    ["Fuel Type", c => esc(c.fuel)],
    ["Transmission", c => esc(c.transmission)],
    ["Body Type", c => esc(c.body)],
    ["Ownership", c => esc(c.ownership || "First Owner")],
    ["Condition", c => esc(c.condition || "Used")],
    ["Colour", c => esc(c.colour || "—")],
    ["Efficiency", c => esc(c.mileage || "—")],
    ["Key Features", c => `${(c.features || []).length + (c.latestFeatures || []).length} listed`]
  ];

  modal.classList.add("dialog-wide");
  modal.querySelector("#modalContent").innerHTML = `
    <div class="modal-inner">
      <span class="eyebrow">Side-by-side</span>
      <h2>Compare vehicles</h2>
      <p class="modal-sub">Comparing ${list.length} selected vehicles from your shortlist.</p>
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Spec</th>
              ${list.map(c => `
                <td>
                  <div class="compare-head-card">
                    <img src="${esc(c.image)}" alt="${esc(c.name)}" onerror="this.src='${FALLBACK_IMG}'">
                    <strong>${esc(c.name)}</strong>
                    <a class="text-link" href="#car/${esc(c.id)}" data-close-modal="1">View details ${icons.arrow}</a>
                  </div>
                </td>
              `).join("")}
            </tr>
          </thead>
          <tbody>
            ${rows.map(([label, renderVal]) => `
              <tr>
                <th>${esc(label)}</th>
                ${list.map(c => `<td>${renderVal(c)}</td>`).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
  modal.showModal();
}

function exportCsv(filename, rows, fields, heads) {
  if (!rows.length) {
    toast("No records to export", "info");
    return;
  }
  const csvCell = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [
    heads.map(csvCell).join(","),
    ...rows.map(r => fields.map(f => csvCell(Array.isArray(r[f]) ? r[f].join("; ") : r[f])).join(","))
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast(`Exported ${filename}`);
}

function shareCar(car) {
  const url = `${location.origin}${location.pathname}#car/${car.id}`;
  const text = `${car.name} (${car.year}) — ${money(car.price)} at Kovai Cars, Coimbatore`;
  if (navigator.share) {
    navigator.share({ title: car.name, text, url }).catch(() => {});
    return;
  }
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(`${text}\n${url}`)
      .then(() => toast("Car link copied to clipboard!"))
      .catch(() => toast("Unable to copy link", "error"));
  } else {
    toast("Share URL: " + url, "info");
  }
}

function toast(text, type = "success") {
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  const icon = type === "error" ? icons.alert : type === "info" ? icons.spark : icons.check;
  el.innerHTML = `${icon}<span>${esc(text)}</span>`;
  toastWrap.append(el);
  setTimeout(() => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 220);
  }, 2800);
}

function syncLoginLabel() {
  const user = store("Kovai LoggedInUser");
  const label = $("#loginBtnLabel");
  if (label) {
    label.textContent = user ? (user.name || "Account") : "Sign in";
  }
}

function tagClass(tag = "") {
  const t = tag.toLowerCase();
  if (t.includes("new")) return "tag-new";
  if (t.includes("premium")) return "tag-premium";
  if (t.includes("value")) return "tag-value";
  if (t.includes("popular")) return "tag-popular";
  return "";
}

const card = c => {
  const saved = isSaved(c.id);
  const compared = isCompared(c.id);
  const emi = calcMonthlyEmi(c.price);
  return `
  <article class="car-card">
    <div class="card-image">
      <a class="card-link-stretched" href="#car/${esc(c.id)}" aria-label="View ${esc(c.name)} details">
        <span class="tag ${tagClass(c.tag)}">${esc(c.tag || "Available")}</span>
        <img src="${esc(c.image)}" alt="${esc(c.name)}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'">
      </a>
      <button class="qv-btn" type="button" data-quickview="${esc(c.id)}">Quick view</button>
      <div class="card-top-right">
        <span class="year-pill">${esc(c.year)}</span>
        <button class="wish-btn${saved ? " saved" : ""}" type="button" data-save="${esc(c.id)}" aria-label="${saved ? "Remove from saved" : "Save car"}" aria-pressed="${saved}">
          ${icons.heart}
        </button>
      </div>
    </div>
    <div class="car-body">
      <div class="card-meta-row">
        <div class="car-meta-brand">${esc(c.brand)} · ${esc(c.model || c.body)}</div>
        <button class="compare-btn${compared ? " active" : ""}" type="button" data-compare="${esc(c.id)}" aria-pressed="${compared}">
          ${icons.compare}<span>${compared ? "Added" : "Compare"}</span>
        </button>
      </div>
      <div class="car-top">
        <h3>${esc(c.name)}</h3>
        <span class="price">${money(c.price)}</span>
      </div>
      <p class="car-sub">${esc(c.km)} driven · ${esc(c.ownership || "First Owner")}</p>
      <div class="specs">
        <span class="spec-chip">${icons.fuel}${esc(c.fuel)}</span>
        <span class="spec-chip">${icons.gear}${esc(c.transmission)}</span>
        <span class="spec-chip">${icons.car}${esc(c.body)}</span>
      </div>
      <div class="card-emi">
        <span>Est. EMI (5 yrs)</span>
        <strong>${inr(emi)}/mo</strong>
      </div>
      <div class="card-footer">
        <a class="text-link" href="#car/${esc(c.id)}">View details ${icons.arrow}</a>
        <button class="btn btn-outline btn-sm" type="button" data-testdrive="${esc(c.name)}">Test drive</button>
      </div>
    </div>
  </article>
`;
};

/* ---------- Pages ---------- */

let heroTimer = null;

function stopHeroSlider() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

function home() {
  const list = cars();
  const brands = [...new Set(list.map(c => c.brand))];
  const brandSlides = [];
  const seenBrands = new Set();
  for (const item of list) {
    if (!seenBrands.has(item.brand)) {
      seenBrands.add(item.brand);
      brandSlides.push(item);
    }
  }
  const showcaseCar = brandSlides[0];
  const tickerItems = [
    "150-Point Inspected Vehicles",
    "Verified Ownership History",
    "Book Instant Test Drives",
    "Transparent Financing Support",
    "Hassle-Free RC Transfer",
    "Curated Coimbatore Showroom"
  ];
  const tickerMarkup = tickerItems.map(item => `<span class="ticker-item"><span class="ticker-dot"></span>${item}</span>`).join("");

  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow lime">Coimbatore's curated garage</span>
        <h1>Find a car.<br><em>Own the road.</em></h1>
        <p>Handpicked automobiles with verified history, crystal-clear pricing, and a local team dedicated to helping you drive home with total confidence.</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#inventory">Explore inventory ${icons.arrow}</a>
          <button class="btn btn-lime" id="testHero" type="button">${icons.calendar} Book test drive</button>
        </div>
        <div class="hero-metrics">
          <div class="hero-metric">
            <strong>${list.length}+</strong>
            <span>Curated vehicles</span>
          </div>
          <div class="hero-metric">
            <strong>150-Pt</strong>
            <span>Quality inspection</span>
          </div>
          <div class="hero-metric">
            <strong>4.9 / 5</strong>
            <span>Buyer satisfaction</span>
          </div>
        </div>
      </div>

      <div class="hero-image" id="heroStage">
        <div class="hero-slides" aria-live="polite">
          ${brandSlides.map((c, i) => `
            <figure class="hero-slide${i === 0 ? " active" : ""}" data-slide="${i}">
              <img src="${esc(c.image)}" alt="${esc(c.brand)} — ${esc(c.name)}" onerror="this.src='${FALLBACK_IMG}'">
            </figure>
          `).join("")}
        </div>

        ${brandSlides.length > 1 ? `
          <div class="hero-counter" id="heroCounter">
            <span class="hero-counter-dot" aria-hidden="true"></span>
            <span id="heroCounterText">${esc(showcaseCar.brand)} · 1 / ${brandSlides.length}</span>
          </div>
        ` : ""}

        ${showcaseCar ? `
          <div class="hero-float-wrap">
            <a class="hero-float" id="heroCard" href="#car/${esc(showcaseCar.id)}">
              <div class="hero-float-info">
                <small id="heroCardEyebrow">${esc(showcaseCar.brand)} · ${esc(showcaseCar.year)}</small>
                <strong id="heroCardName">${esc(showcaseCar.name)}</strong>
                <span class="hero-float-meta" id="heroCardMeta">${esc(showcaseCar.fuel)} · ${esc(showcaseCar.transmission)} · ${esc(showcaseCar.km)}</span>
              </div>
              <span class="hero-float-badge" id="heroCardPrice">${money(showcaseCar.price)}</span>
            </a>

            ${brandSlides.length > 1 ? `
              <div class="hero-slider-controls">
                <div class="hero-dots" role="tablist" aria-label="Featured car brands">
                  ${brandSlides.map((c, i) => `
                    <button class="hero-dot${i === 0 ? " active" : ""}" type="button" data-go-slide="${i}" role="tab" aria-selected="${i === 0}" aria-label="Show ${esc(c.brand)} ${esc(c.name)}"></button>
                  `).join("")}
                </div>
                <div class="hero-arrows">
                  <button class="hero-arrow-btn" type="button" id="heroPrev" aria-label="Previous brand">&lsaquo;</button>
                  <button class="hero-arrow-btn" type="button" id="heroNext" aria-label="Next brand">&rsaquo;</button>
                </div>
              </div>
            ` : ""}
          </div>
        ` : ""}
      </div>
    </section>

    <div class="ticker" aria-hidden="true">
      <div class="ticker-track">
        <div class="ticker-group">${tickerMarkup}</div>
        <div class="ticker-group">${tickerMarkup}</div>
      </div>
    </div>

    <div class="brand-strip" aria-label="Browse by brand">
      <span class="brand-strip-label">Popular brands</span>
      ${brands.map(b => `<button class="brand-chip" type="button" data-quick-brand="${esc(b)}">${esc(b)}</button>`).join("")}
    </div>

    <section>
      <div class="section-head">
        <div>
          <span class="eyebrow">Editor's choice</span>
          <h2>Featured automobiles</h2>
          <p>Fresh arrivals and buyer favourites, ready for a viewing in Ganapathy.</p>
        </div>
        <a class="text-link" href="#inventory">View full inventory ${icons.arrow}</a>
      </div>
      <div class="car-grid">${list.slice(0, 3).map(card).join("")}</div>
    </section>

    <section class="search-section">
      <div class="search-panel">
        <div class="search-panel-head">
          <div>
            <span class="eyebrow lime">Quick Finder</span>
            <h2>Where should we start?</h2>
          </div>
          <p>Filter ${list.length} verified cars by budget, fuel, or transmission.</p>
        </div>
        <div class="search-row">
          <div class="field-group">
            <label for="hs">Make or model</label>
            <input id="hs" placeholder="e.g. Creta, BMW, Fortuner">
          </div>
          <div class="field-group">
            <label for="hb">Budget</label>
            <select id="hb">
              <option value="">Any budget</option>
              <option value="10">Under ₹10L</option>
              <option value="20">₹10L–₹20L</option>
              <option value="40">₹20L–₹40L</option>
              <option value="41">Above ₹40L</option>
            </select>
          </div>
          <div class="field-group">
            <label for="hf">Fuel type</label>
            <select id="hf">
              <option value="">Any fuel</option>
              <option>Petrol</option>
              <option>Diesel</option>
              <option>Electric</option>
              <option>Hybrid</option>
              <option>CNG</option>
            </select>
          </div>
          <div class="field-group">
            <label for="ht">Transmission</label>
            <select id="ht">
              <option value="">Any transmission</option>
              <option>Automatic</option>
              <option>Manual</option>
            </select>
          </div>
          <button class="btn btn-lime" id="homeGo" type="button">${icons.search} Search</button>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="section-head">
        <div>
          <span class="eyebrow">Shop your way</span>
          <h2>Browse by budget &amp; style</h2>
          <p>Jump straight into pre-filtered picks built for how you drive.</p>
        </div>
      </div>
      <div class="quick-tiles">
        <button class="quick-tile" type="button" data-tile-filter='${JSON.stringify({ b: "20" })}'>
          <div><small>Value Picks</small><strong>₹10L – ₹20L</strong></div>
          <span class="qt-count">${list.filter(c => c.price >= 1000000 && c.price < 2000000).length} cars</span>
        </button>
        <button class="quick-tile" type="button" data-tile-filter='${JSON.stringify({ b: "40" })}'>
          <div><small>Family Upgrade</small><strong>₹20L – ₹40L</strong></div>
          <span class="qt-count">${list.filter(c => c.price >= 2000000 && c.price < 4000000).length} cars</span>
        </button>
        <button class="quick-tile" type="button" data-tile-filter='${JSON.stringify({ b: "41" })}'>
          <div><small>Luxury Garage</small><strong>Above ₹40L</strong></div>
          <span class="qt-count">${list.filter(c => c.price >= 4000000).length} cars</span>
        </button>
        <button class="quick-tile" type="button" data-tile-filter='${JSON.stringify({ f: "Diesel" })}'>
          <div><small>Highway Cruisers</small><strong>Diesel Engines</strong></div>
          <span class="qt-count">${list.filter(c => c.fuel === "Diesel").length} cars</span>
        </button>
        <button class="quick-tile" type="button" data-tile-filter='${JSON.stringify({ t: "Automatic" })}'>
          <div><small>City Comfort</small><strong>Automatic Drive</strong></div>
          <span class="qt-count">${list.filter(c => c.transmission === "Automatic").length} cars</span>
        </button>
        <button class="quick-tile" type="button" data-tile-filter='${JSON.stringify({ f: "Petrol" })}'>
          <div><small>Smooth &amp; Refined</small><strong>Petrol Models</strong></div>
          <span class="qt-count">${list.filter(c => c.fuel === "Petrol").length} cars</span>
        </button>
      </div>
    </section>

    <section class="section-tight">
      <div class="calc-card">
        <div class="calc-top">
          <div>
            <span class="eyebrow lime">Running Cost Tool</span>
            <h2>Compare monthly fuel cost</h2>
          </div>
          <div class="calc-slider-box">
            <label for="dailyKmSlider">Daily driving distance <strong id="dailyKmLabel">40 km/day</strong></label>
            <input id="dailyKmSlider" type="range" min="10" max="150" step="5" value="40">
          </div>
        </div>
        <div class="fuel-bars" id="fuelBars"></div>
      </div>
    </section>

    <section class="split">
      <div class="split-media">
        <img src="https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1200&q=85" alt="Kovai Cars showroom" loading="lazy">
        <div class="split-badge">
          <div class="split-badge-icon">${icons.shield}</div>
          <div>
            <strong>Ganapathy Showroom</strong>
            <small>Inspected & road-ready stock</small>
          </div>
        </div>
      </div>

      <div class="split-copy">
        <span class="eyebrow">Why Kovai Cars</span>
        <h2>Less guesswork.<br>More confidence.</h2>
        <p>We make buying and selling an automobile feel refreshingly straightforward — honest documentation, clean cars, and zero pushy sales talk.</p>
        <div class="feature-row">
          <div class="feature">
            <b>01</b>
            <h3>Quality selection</h3>
            <p>Carefully handpicked vehicles inspected end-to-end.</p>
          </div>
          <div class="feature">
            <b>02</b>
            <h3>Clear details</h3>
            <p>Complete specifications and pricing without jargon.</p>
          </div>
          <div class="feature">
            <b>03</b>
            <h3>Human support</h3>
            <p>Guidance from test drive through RC paperwork.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-band-wrap">
      <div class="cta-band">
        <div>
          <span class="eyebrow lime">Sell or upgrade</span>
          <h2>Ready to sell your current car?</h2>
          <p>Share your vehicle details in under a minute and receive a fair valuation request callback from our Coimbatore team.</p>
        </div>
        <div class="cta-band-actions">
          <a class="btn btn-lime" href="#sell">Get valuation ${icons.arrow}</a>
          <a class="btn btn-outline-light" href="#contact">Talk to us</a>
        </div>
      </div>
    </section>

    <section>
      <div class="section-head">
        <div>
          <span class="eyebrow">Google Reviews</span>
          <h2>Trusted by Coimbatore drivers</h2>
          <p>Verified buyer feedback from our Ganapathy showroom customers.</p>
        </div>
      </div>

      <div class="google-summary">
        <div class="google-score-col">
          ${googleGIcon("google-g")}
          <div class="google-score-meta">
            <span class="google-score-num">4.9</span>
            <div class="review-stars" aria-label="4.9 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <small id="googleCountLabel">Based on Google &amp; buyer reviews</small>
          </div>
        </div>
        <div class="google-bars">
          <div class="g-bar-row"><span>5★</span><div class="g-bar-track"><i class="g-bar-fill" style="width:92%"></i></div><span>92%</span></div>
          <div class="g-bar-row"><span>4★</span><div class="g-bar-track"><i class="g-bar-fill" style="width:6%"></i></div><span>6%</span></div>
          <div class="g-bar-row"><span>3★</span><div class="g-bar-track"><i class="g-bar-fill" style="width:2%"></i></div><span>2%</span></div>
          <div class="g-bar-row"><span>2★</span><div class="g-bar-track"><i class="g-bar-fill" style="width:0%"></i></div><span>0%</span></div>
          <div class="g-bar-row"><span>1★</span><div class="g-bar-track"><i class="g-bar-fill" style="width:0%"></i></div><span>0%</span></div>
        </div>
        <div class="google-cta-col">
          <a class="btn btn-outline btn-sm" href="https://www.google.com/maps/search/?api=1&query=11.043203989122398,76.9817841740933" target="_blank" rel="noopener noreferrer">View on Google</a>
          <button class="btn btn-primary btn-sm" type="button" id="writeReviewBtn">${icons.plus} Write a review</button>
        </div>
      </div>

      <div class="reviews-grid" id="reviewsGrid"></div>
    </section>

    <section class="faq-wrap">
      <div class="section-head">
        <div>
          <span class="eyebrow">Good to know</span>
          <h2>Frequently asked questions</h2>
          <p>Quick answers about inspections, test drives, financing, and selling your car.</p>
        </div>
      </div>
      <div class="faq-list">
        <details class="faq-item" open>
          <summary>Are all vehicles inspected before listing?</summary>
          <div class="faq-body">Yes. Every car listed at Kovai Cars goes through a multi-point check covering engine health, transmission, suspension, body panels, electronics, and document verification.</div>
        </details>
        <details class="faq-item">
          <summary>Can I book a test drive before deciding?</summary>
          <div class="faq-body">Absolutely. Click "Test drive" on any car card or detail page to choose your preferred date and time at our Ganapathy showroom.</div>
        </details>
        <details class="faq-item">
          <summary>Do you help with financing and trade-in exchange?</summary>
          <div class="faq-body">Yes. Use the EMI estimator and trade-in calculator on any vehicle detail page to preview monthly payments, and our team can assist with loan paperwork and upgrading your current car.</div>
        </details>
        <details class="faq-item">
          <summary>How long does RC ownership transfer take?</summary>
          <div class="faq-body">We handle the documentation checklist and guide both buyer and seller through the transfer process at Coimbatore RTOs so handover stays hassle-free.</div>
        </details>
      </div>
    </section>
  `;

  $("#testHero").onclick = () => testDriveModal();
  $("#homeGo").onclick = () => {
    sessionStorage.setItem("kcFilters", JSON.stringify({
      q: $("#hs").value,
      b: $("#hb").value,
      f: $("#hf").value,
      t: $("#ht").value
    }));
    location.hash = "#inventory";
  };

  $("#hs").addEventListener("keydown", e => {
    if (e.key === "Enter") $("#homeGo").click();
  });

  document.querySelectorAll("[data-quick-brand]").forEach(btn => {
    btn.onclick = () => {
      sessionStorage.setItem("kcFilters", JSON.stringify({ brand: btn.dataset.quickBrand }));
      location.hash = "#inventory";
    };
  });

  document.querySelectorAll("[data-tile-filter]").forEach(btn => {
    btn.onclick = () => {
      sessionStorage.setItem("kcFilters", btn.dataset.tileFilter);
      location.hash = "#inventory";
    };
  });

  const kmSlider = $("#dailyKmSlider");
  const renderFuelCosts = () => {
    const kmDay = Number(kmSlider?.value || 40);
    const kmMonth = kmDay * 30;
    const lbl = $("#dailyKmLabel");
    if (lbl) lbl.textContent = `${kmDay} km/day (${kmMonth.toLocaleString("en-IN")} km/mo)`;
    const modes = [
      { label: "Petrol", rate: 103 / 14, note: "~₹103/L · 14 km/l est." },
      { label: "Diesel", rate: 95 / 17.5, note: "~₹95/L · 17.5 km/l est." },
      { label: "Hybrid", rate: 103 / 23, note: "~₹103/L · 23 km/l est." },
      { label: "Electric", rate: 8 / 6.5, note: "~₹8/kWh · 6.5 km/kWh est." }
    ].map(m => ({ ...m, cost: Math.round(m.rate * kmMonth) }));
    const bestCost = Math.min(...modes.map(m => m.cost));
    const bars = $("#fuelBars");
    if (bars) {
      bars.innerHTML = modes.map(m => `
        <div class="fuel-stat${m.cost === bestCost ? " best" : ""}">
          <small>${m.label}${m.cost === bestCost ? " · Lowest" : ""}</small>
          <strong>${inr(m.cost)}</strong>
          <span>/ month · ${m.note}</span>
        </div>
      `).join("");
    }
  };
  if (kmSlider) {
    kmSlider.oninput = renderFuelCosts;
    renderFuelCosts();
  }

  renderReviews();
  $("#writeReviewBtn")?.addEventListener("click", openReviewModal);

  if (brandSlides.length > 1) {
    let slideIndex = 0;
    const slides = [...document.querySelectorAll(".hero-slide")];
    const dots = [...document.querySelectorAll(".hero-dot")];
    const brandChips = [...document.querySelectorAll("[data-quick-brand]")];
    const cardEl = $("#heroCard");
    const counterText = $("#heroCounterText");
    const eyebrowEl = $("#heroCardEyebrow");
    const nameEl = $("#heroCardName");
    const metaEl = $("#heroCardMeta");
    const priceEl = $("#heroCardPrice");
    const stageEl = $("#heroStage");
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function syncBrandChip(brand) {
      brandChips.forEach(chip => chip.classList.toggle("active", chip.dataset.quickBrand === brand));
    }

    function showSlide(nextIdx) {
      slideIndex = (nextIdx + brandSlides.length) % brandSlides.length;
      const car = brandSlides[slideIndex];
      slides.forEach((el, i) => el.classList.toggle("active", i === slideIndex));
      dots.forEach((el, i) => {
        const active = i === slideIndex;
        el.classList.remove("active");
        if (active) {
          void el.offsetWidth;
          el.classList.add("active");
        }
        el.setAttribute("aria-selected", String(active));
      });
      if (counterText) counterText.textContent = `${car.brand} · ${slideIndex + 1} / ${brandSlides.length}`;
      if (cardEl) {
        cardEl.href = `#car/${car.id}`;
        cardEl.classList.remove("swap");
        void cardEl.offsetWidth;
        cardEl.classList.add("swap");
      }
      if (eyebrowEl) eyebrowEl.textContent = `${car.brand} · ${car.year}`;
      if (nameEl) nameEl.textContent = car.name;
      if (metaEl) metaEl.textContent = `${car.fuel} · ${car.transmission} · ${car.km}`;
      if (priceEl) priceEl.textContent = money(car.price);
      syncBrandChip(car.brand);
    }

    function startTimer() {
      stopHeroSlider();
      if (prefersReduced) return;
      heroTimer = setInterval(() => {
        if (!document.body.contains(stageEl)) {
          stopHeroSlider();
          return;
        }
        showSlide(slideIndex + 1);
      }, 3800);
    }

    dots.forEach(dot => {
      dot.onclick = () => {
        showSlide(Number(dot.dataset.goSlide));
        startTimer();
      };
    });
    $("#heroPrev").onclick = () => {
      showSlide(slideIndex - 1);
      startTimer();
    };
    $("#heroNext").onclick = () => {
      showSlide(slideIndex + 1);
      startTimer();
    };
    stageEl.addEventListener("mouseenter", () => {
      stageEl.classList.add("paused");
      stopHeroSlider();
    });
    stageEl.addEventListener("mouseleave", () => {
      stageEl.classList.remove("paused");
      startTimer();
    });

    syncBrandChip(brandSlides[0].brand);
    startTimer();
  }
}

function inventory() {
  const allCars = cars();
  const brands = [...new Set(allCars.map(c => c.brand))];
  const bodies = ["All", ...new Set(allCars.map(c => c.body))];

  app.innerHTML = `
    <div class="page-title">
      <div class="page-title-inner">
        <span class="eyebrow lime">Curated inventory</span>
        <h1>Find your next car</h1>
        <p>Explore ${allCars.length} inspected vehicles available in Coimbatore. Filter by brand, budget, fuel, or body style.</p>
      </div>
    </div>

    <div class="filter-shell">
      <div class="filter-bar">
        <input id="q" placeholder="Search name, brand or model" aria-label="Search cars">
        <select id="brand" aria-label="Filter by brand">
          <option value="">All brands</option>
          ${brands.map(x => `<option value="${esc(x)}">${esc(x)}</option>`).join("")}
        </select>
        <select id="fuel" aria-label="Filter by fuel">
          <option value="">All fuel</option>
          <option>Petrol</option>
          <option>Diesel</option>
          <option>Electric</option>
          <option>Hybrid</option>
          <option>CNG</option>
        </select>
        <select id="trans" aria-label="Filter by transmission">
          <option value="">All transmission</option>
          <option>Automatic</option>
          <option>Manual</option>
        </select>
        <select id="budget" aria-label="Filter by budget">
          <option value="">Any budget</option>
          <option value="10">Under ₹10L</option>
          <option value="20">₹10L–₹20L</option>
          <option value="40">₹20L–₹40L</option>
          <option value="41">Above ₹40L</option>
        </select>
        <button class="btn btn-dark" id="reset" type="button">Reset</button>
      </div>
    </div>

    <div class="inventory-controls">
      <div class="body-chips" id="bodyChips" role="group" aria-label="Filter by body type">
        ${bodies.map((b, i) => `<button class="chip-btn${i === 0 ? " active" : ""}" type="button" data-body="${b === "All" ? "" : esc(b)}">${esc(b)}</button>`).join("")}
        <button class="chip-btn saved-chip" type="button" id="savedChip" aria-pressed="false">${icons.heart} Saved (<span id="savedCount">${getSavedIds().length}</span>)</button>
      </div>
      <div class="count-row">
        <span class="count-badge" id="count"></span>
        <select id="sort" aria-label="Sort vehicles">
          <option value="default">Recommended</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
          <option value="year">Newest year</option>
        </select>
      </div>
    </div>

    <section class="inventory-grid">
      <div class="car-grid" id="grid"></div>
    </section>

    <section class="recent-strip" id="recentSection" hidden>
      <div class="section-head" style="margin-bottom:16px">
        <div>
          <span class="eyebrow">History</span>
          <h2 style="font-size:26px;letter-spacing:-0.8px">Recently viewed</h2>
        </div>
      </div>
      <div class="recent-grid" id="recentGrid"></div>
    </section>
  `;

  const recentIds = Array.isArray(store("Kovai Recent")) ? store("Kovai Recent") : [];
  const recentCars = recentIds.map(id => allCars.find(c => c.id === id)).filter(Boolean);
  if (recentCars.length) {
    $("#recentSection").hidden = false;
    $("#recentGrid").innerHTML = recentCars.map(c => `
      <a class="recent-card" href="#car/${esc(c.id)}">
        <img src="${esc(c.image)}" alt="${esc(c.name)}" onerror="this.src='${FALLBACK_IMG}'">
        <div>
          <strong>${esc(c.name)}</strong>
          <small>${money(c.price)} · ${esc(c.year)}</small>
        </div>
      </a>
    `).join("");
  }

  let activeBody = "";
  let savedOnly = false;
  const f = JSON.parse(sessionStorage.getItem("kcFilters") || "{}");
  if (f.q) $("#q").value = f.q;
  if (f.brand) $("#brand").value = f.brand;
  if (f.b) $("#budget").value = f.b;
  if (f.f) $("#fuel").value = f.f;
  if (f.t) $("#trans").value = f.t;

  function budgetMatch(p, b) {
    const l = p / 100000;
    return !b ||
      (b === "10" && l < 10) ||
      (b === "20" && l >= 10 && l < 20) ||
      (b === "40" && l >= 20 && l < 40) ||
      (b === "41" && l >= 40);
  }

  function resetAll() {
    $(".filter-bar").querySelectorAll("input, select").forEach(e => { e.value = ""; });
    activeBody = "";
    savedOnly = false;
    const sc = $("#savedChip");
    if (sc) {
      sc.classList.remove("active");
      sc.setAttribute("aria-pressed", "false");
    }
    document.querySelectorAll("#bodyChips [data-body]").forEach((b, i) => b.classList.toggle("active", i === 0));
    sessionStorage.removeItem("kcFilters");
    render();
  }

  function render() {
    const q = $("#q").value.trim().toLowerCase();
    const savedIds = getSavedIds();
    const scEl = $("#savedCount");
    if (scEl) scEl.textContent = String(savedIds.length);
    const list = cars().filter(c =>
      (c.name + " " + c.brand + " " + (c.model || "")).toLowerCase().includes(q) &&
      (!$("#brand").value || c.brand === $("#brand").value) &&
      (!$("#fuel").value || c.fuel === $("#fuel").value) &&
      (!$("#trans").value || c.transmission === $("#trans").value) &&
      (!activeBody || c.body === activeBody) &&
      (!savedOnly || savedIds.includes(c.id)) &&
      budgetMatch(c.price, $("#budget").value)
    );

    const s = $("#sort").value;
    if (s === "low") list.sort((a, b) => a.price - b.price);
    if (s === "high") list.sort((a, b) => b.price - a.price);
    if (s === "year") list.sort((a, b) => b.year - a.year);

    $("#count").innerHTML = `Showing <strong>${list.length}</strong> vehicle${list.length === 1 ? "" : "s"}`;
    $("#grid").innerHTML = list.length
      ? list.map(card).join("")
      : `<div class="empty-state">
          ${icons.search}
          <h3>No matching cars found</h3>
          <p>Try adjusting your filters or clearing them to view all available vehicles.</p>
          <button class="btn btn-primary" type="button" id="emptyReset">Reset all filters</button>
        </div>`;

    const emptyReset = $("#emptyReset");
    if (emptyReset) emptyReset.onclick = resetAll;
  }

  $(".filter-bar").onchange = render;
  $("#q").oninput = render;
  $("#sort").onchange = render;
  $("#reset").onclick = resetAll;

  $("#bodyChips").onclick = e => {
    const savedBtn = e.target.closest("#savedChip");
    if (savedBtn) {
      savedOnly = !savedOnly;
      savedBtn.classList.toggle("active", savedOnly);
      savedBtn.setAttribute("aria-pressed", String(savedOnly));
      render();
      return;
    }
    const btn = e.target.closest("[data-body]");
    if (!btn) return;
    activeBody = btn.dataset.body;
    document.querySelectorAll("#bodyChips [data-body]").forEach(b => b.classList.toggle("active", b === btn));
    render();
  };

  window.kcRefreshInventory = render;
  render();
}

function detail(id) {
  const allCars = cars();
  const c = allCars.find(x => x.id === id) || allCars[0];
  if (!c) {
    app.innerHTML = `<section><div class="empty-state"><h3>Vehicle not found</h3><a class="btn btn-primary" href="#inventory">Back to inventory</a></div></section>`;
    return;
  }
  recordRecentCar(c.id);
  const waMsg = encodeURIComponent(`Hi Kovai Cars, I'm interested in the ${c.name} (${c.year}) priced at ${money(c.price)}. Is it available for a test drive?`);
  const savedNow = isSaved(c.id);
  const comparedNow = isCompared(c.id);

  const variants = (c.variants || [c.fuel]).join(", ");
  const features = (c.features || []).map(x => `<li>${icons.check}${esc(x)}</li>`).join("");
  const latestFeatures = (c.latestFeatures || []).map(x => `<li class="latest">${icons.spark}${esc(x)}</li>`).join("");
  const related = allCars.filter(x => x.id !== c.id).slice(0, 3);

  app.innerHTML = `
    <section class="section-tight">
      <a class="detail-back" href="#inventory">${icons.back} Back to inventory</a>

      <div class="detail-layout">
        <div class="detail-media">
          <div class="detail-image-frame">
            <span class="tag ${tagClass(c.tag)}">${esc(c.tag || "Available")}</span>
            <img src="${esc(c.image)}" alt="${esc(c.name)}" onerror="this.src='${FALLBACK_IMG}'">
          </div>
          <div class="detail-highlights">
            <div class="highlight-box"><small>Year</small><strong>${esc(c.year)}</strong></div>
            <div class="highlight-box"><small>Driven</small><strong>${esc(c.km)}</strong></div>
            <div class="highlight-box"><small>Fuel</small><strong>${esc(c.fuel)}</strong></div>
            <div class="highlight-box"><small>Gearbox</small><strong>${esc(c.transmission)}</strong></div>
          </div>

          <div class="inspect-banner">
            <div class="inspect-score">
              <div class="inspect-ring">${getInspectionScore(c)}</div>
              <div>
                <strong>150-Point Verified Report</strong>
                <small>Passed engine, body, safety &amp; RC checks</small>
              </div>
            </div>
            <button class="btn btn-outline btn-sm" type="button" id="openReportBtn">View report</button>
          </div>
        </div>

        <div class="detail-panel">
          <span class="eyebrow">${esc(c.brand)} · ${esc(c.model || c.body)}</span>
          <h1>${esc(c.name)}</h1>
          <div class="detail-price-row">
            <div class="big-price">${money(c.price)}</div>
            <span class="detail-price-note">${inr(c.price)} · Est. ex-showroom</span>
          </div>
          <p class="detail-desc">${esc(c.desc)}</p>

          <div class="detail-actions">
            <button class="btn btn-primary" id="bookDetail" type="button">${icons.calendar} Request test drive</button>
            <a class="btn btn-whatsapp" href="https://wa.me/919600495307?text=${waMsg}" target="_blank" rel="noopener noreferrer">${icons.whatsapp} WhatsApp</a>
          </div>
          <div class="detail-util-row">
            <button class="btn btn-outline btn-sm" type="button" data-save="${esc(c.id)}" aria-pressed="${savedNow}">${icons.heart} ${savedNow ? "Saved" : "Save car"}</button>
            <button class="btn btn-outline btn-sm" type="button" data-compare="${esc(c.id)}" aria-pressed="${comparedNow}">${icons.compare} <span>${comparedNow ? "Comparing" : "Compare"}</span></button>
            <button class="btn btn-outline btn-sm" type="button" id="shareDetail">${icons.share} Share</button>
            <a class="btn btn-outline btn-sm" href="#contact">Enquire</a>
          </div>

          <h2 class="detail-section-title">Key Specifications</h2>
          <div class="detail-grid">
            <div class="spec-cell"><small>Brand</small><strong>${esc(c.brand)}</strong></div>
            <div class="spec-cell"><small>Brand started</small><strong>${esc(c.brandStarted || "—")}</strong></div>
            <div class="spec-cell"><small>Model</small><strong>${esc(c.model || "—")}</strong></div>
            <div class="spec-cell"><small>Body type</small><strong>${esc(c.body)}</strong></div>
            <div class="spec-cell"><small>Condition</small><strong>${esc(c.condition || "Used")}</strong></div>
            <div class="spec-cell"><small>Ownership</small><strong>${esc(c.ownership || "First Owner")}</strong></div>
            <div class="spec-cell"><small>Colour</small><strong>${esc(c.colour || "—")}</strong></div>
            <div class="spec-cell"><small>Variant types</small><strong>${esc(variants)}</strong></div>
            <div class="spec-cell full"><small>Estimated range</small><strong>${esc(c.range || "—")}</strong></div>
            <div class="spec-cell full"><small>Efficiency (Petrol / Diesel)</small><strong>${esc(c.mileage || "—")}</strong></div>
          </div>

          <h2 class="detail-section-title">Standard Features</h2>
          <ul class="feature-pills">${features || "<li>Not specified</li>"}</ul>

          <h2 class="detail-section-title">Latest Technology</h2>
          <ul class="feature-pills">${latestFeatures || "<li>Not specified</li>"}</ul>

          <div class="emi-card">
            <div class="emi-head">
              <h3>Quick EMI Estimator</h3>
              <div class="emi-result">
                <strong id="emiMonthly">—</strong>
                <span>estimated / month</span>
              </div>
            </div>
            <div class="emi-controls">
              <div>
                <label for="emiDown">Down payment (%)</label>
                <select id="emiDown">
                  <option value="10">10%</option>
                  <option value="20" selected>20%</option>
                  <option value="30">30%</option>
                  <option value="40">40%</option>
                </select>
              </div>
              <div>
                <label for="emiTenure">Tenure</label>
                <select id="emiTenure">
                  <option value="36">3 Years</option>
                  <option value="48">4 Years</option>
                  <option value="60" selected>5 Years</option>
                  <option value="84">7 Years</option>
                </select>
              </div>
              <div>
                <label for="emiRate">Interest (%)</label>
                <input id="emiRate" type="number" min="5" max="20" step="0.25" value="9.5">
              </div>
            </div>
            <div class="emi-tradein">
              <label for="emiTradeIn">Optional trade-in value (₹)</label>
              <input id="emiTradeIn" type="number" min="0" step="25000" value="0" placeholder="e.g. 300000">
            </div>
            <div class="emi-tradein-note" id="emiLoanNote"></div>
          </div>

          <div class="price-breakdown">
            <div class="price-breakdown-head">
              <h3>Est. On-Road Breakdown</h3>
              <button class="btn btn-outline btn-sm" type="button" id="copyQuoteBtn">Copy quote</button>
            </div>
            <div class="pb-row"><span>Listed vehicle price</span><strong>${inr(c.price)}</strong></div>
            <div class="pb-row"><span>Est. RC transfer &amp; documentation</span><strong>${inr(Math.round(c.price * 0.012))}</strong></div>
            <div class="pb-row"><span>Est. comprehensive insurance (1 yr)</span><strong>${inr(Math.round(c.price * 0.022))}</strong></div>
            <div class="pb-row"><span>Detailing &amp; delivery inspection</span><strong>${inr(4999)}</strong></div>
            <div class="pb-row total"><span>Est. Drive-Away Total</span><strong>${inr(c.price + Math.round(c.price * 0.012) + Math.round(c.price * 0.022) + 4999)}</strong></div>
          </div>

          <p class="detail-disclaimer">Vehicle specifications, EMI, on-road breakdown, and efficiency/range figures are sample estimates. Please confirm exact details with our team or manufacturer.</p>
        </div>
      </div>
    </section>

    ${related.length ? `
      <section>
        <div class="section-head">
          <div>
            <span class="eyebrow">Keep browsing</span>
            <h2>More cars to explore</h2>
          </div>
          <a class="text-link" href="#inventory">See all ${icons.arrow}</a>
        </div>
        <div class="car-grid">${related.map(card).join("")}</div>
      </section>
    ` : ""}
  `;

  $("#bookDetail").onclick = () => testDriveModal(c.name);
  $("#shareDetail").onclick = () => shareCar(c);
  $("#openReportBtn").onclick = () => openInspectionModal(c);
  $("#copyQuoteBtn").onclick = () => {
    const rto = Math.round(c.price * 0.012);
    const ins = Math.round(c.price * 0.022);
    const total = c.price + rto + ins + 4999;
    const text = `Kovai Cars Quote — ${c.name} (${c.year})\nListed Price: ${inr(c.price)}\nEst. RC Transfer: ${inr(rto)}\nEst. Insurance (1 yr): ${inr(ins)}\nDetailing & Check: ${inr(4999)}\nEst. Drive-Away Total: ${inr(total)}\nCall: +91 96004 95307`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => toast("Price quote copied to clipboard!")).catch(() => toast("Could not copy quote", "error"));
    }
  };

  function updateEmi() {
    const downPct = Number($("#emiDown").value) || 20;
    const months = Number($("#emiTenure").value) || 60;
    const annualRate = Math.max(0.1, Number($("#emiRate").value) || 9.5);
    const tradeIn = Math.max(0, Number($("#emiTradeIn").value) || 0);
    const effectivePrice = Math.max(0, Number(c.price || 0) - tradeIn);
    const principal = effectivePrice * (1 - downPct / 100);
    const r = annualRate / 12 / 100;
    const emi = principal <= 0 ? 0 : principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
    $("#emiMonthly").textContent = inr(emi);
    const note = $("#emiLoanNote");
    if (note) {
      note.textContent = tradeIn > 0
        ? `After ${inr(tradeIn)} trade-in · Net loan principal: ${inr(principal)}`
        : `Loan principal (${100 - downPct}%): ${inr(principal)}`;
    }
  }

  $("#emiDown").onchange = updateEmi;
  $("#emiTenure").onchange = updateEmi;
  $("#emiRate").oninput = updateEmi;
  $("#emiTradeIn").oninput = updateEmi;
  updateEmi();
}

function sell() {
  app.innerHTML = `
    <div class="page-title">
      <div class="page-title-inner">
        <span class="eyebrow lime">Sell with Kovai Cars</span>
        <h1>Tell us about your car</h1>
        <p>Share a few details for a quick, fair valuation request from our Coimbatore team.</p>
      </div>
    </div>

    <section>
      <div class="contact-layout">
        <div>
          <span class="eyebrow">Simple 3-step process</span>
          <h2 style="font:800 clamp(28px,3.2vw,40px)/1.06 Manrope;letter-spacing:-1.2px;margin:12px 0 12px">A fair first step.</h2>
          <p style="line-height:1.7;color:var(--muted);margin:0">Skip endless classified messages. Submit your car details once and let our specialists handle evaluation and paperwork.</p>

          <div class="steps-rail">
            <div class="step-card">
              <div class="step-num">01</div>
              <div>
                <h4>Share car details</h4>
                <p>Brand, model, year, fuel type, and your expected price.</p>
              </div>
            </div>
            <div class="step-card">
              <div class="step-num">02</div>
              <div>
                <h4>Quick inspection</h4>
                <p>Our team schedules a convenient viewing at our showroom or your location.</p>
              </div>
            </div>
            <div class="step-card">
              <div class="step-num">03</div>
              <div>
                <h4>Transparent offer</h4>
                <p>Receive a clear offer with smooth ownership transfer assistance.</p>
              </div>
            </div>
          </div>

          <div class="valuation-box">
            <small>Instant Estimate</small>
            <div class="valuation-range" id="valRange">Enter brand &amp; year</div>
            <p id="valNote">Type your car brand, year, and fuel type to preview an indicative resale range before submitting.</p>
            <button class="btn btn-lime btn-sm" type="button" id="useEstimateBtn" hidden>Use mid-point price</button>
          </div>
        </div>

        <div class="form-card">
          <h3>Vehicle Valuation Form</h3>
          <p>All fields marked below help us prepare an accurate callback.</p>
          <form class="form" id="sellForm">
            <div class="form-row">
              <div>
                <label for="sellName">Full name</label>
                <input id="sellName" name="name" placeholder="Your name" required>
              </div>
              <div>
                <label for="sellPhone">Phone number</label>
                <input id="sellPhone" name="phone" placeholder="10-digit mobile number" required pattern="[0-9]{10}">
              </div>
            </div>
            <div class="form-row">
              <div>
                <label for="sellBrand">Car brand</label>
                <input id="sellBrand" name="brand" placeholder="e.g. Hyundai, Honda" required>
              </div>
              <div>
                <label for="sellModel">Model</label>
                <input id="sellModel" name="model" placeholder="e.g. Creta SX(O)" required>
              </div>
            </div>
            <div class="form-row">
              <div>
                <label for="sellYear">Manufacturing year</label>
                <input id="sellYear" name="year" type="number" min="1990" max="2026" placeholder="e.g. 2022" required>
              </div>
              <div>
                <label for="sellFuel">Fuel type</label>
                <select id="sellFuel" name="fuel">
                  <option>Petrol</option>
                  <option>Diesel</option>
                  <option>Electric</option>
                  <option>Hybrid</option>
                  <option>CNG</option>
                </select>
              </div>
            </div>
            <div>
              <label for="sellPrice">Expected price (₹)</label>
              <input id="sellPrice" name="price" type="number" min="50000" placeholder="e.g. 1250000" required>
            </div>
            <button class="btn btn-primary" type="submit">Submit sell request ${icons.arrow}</button>
          </form>
        </div>
      </div>
    </section>
  `;

  let midEstimate = 0;
  function updateValuation() {
    const brand = ($("#sellBrand")?.value || "").trim().toLowerCase();
    const year = Number($("#sellYear")?.value || 0);
    const fuel = $("#sellFuel")?.value || "Petrol";
    if (!brand || year < 1990 || year > 2026) {
      $("#valRange").textContent = "Enter brand & year";
      $("#valNote").textContent = "Type your car brand, year, and fuel type to preview an indicative resale range before submitting.";
      $("#useEstimateBtn").hidden = true;
      return;
    }
    const luxury = /mercedes|bmw|audi|jaguar|land rover|volvo|lexus|porsche/.test(brand);
    const upper = /toyota|jeep|mg|byd|skoda|volkswagen/.test(brand);
    const base = luxury ? 5200000 : upper ? 2400000 : 1450000;
    const age = Math.max(0, 2026 - year);
    const dep = Math.pow(0.88, Math.min(age, 15));
    const fuelFactor = fuel === "Diesel" ? 1.07 : fuel === "Hybrid" ? 1.1 : fuel === "Electric" ? 0.96 : 1.0;
    const mid = Math.round((base * dep * fuelFactor) / 25000) * 25000;
    const low = Math.max(100000, Math.round((mid * 0.9) / 25000) * 25000);
    const high = Math.max(low + 50000, Math.round((mid * 1.1) / 25000) * 25000);
    midEstimate = mid;
    $("#valRange").textContent = `${money(low)} – ${money(high)}`;
    $("#valNote").textContent = `Indicative range for a ${year} ${fuel} vehicle. Final quote depends on physical inspection and condition.`;
    $("#useEstimateBtn").hidden = false;
  }
  $("#sellBrand").oninput = updateValuation;
  $("#sellYear").oninput = updateValuation;
  $("#sellFuel").onchange = updateValuation;
  $("#useEstimateBtn").onclick = () => {
    if (midEstimate > 0) {
      $("#sellPrice").value = String(midEstimate);
      toast(`Filled estimated price: ${money(midEstimate)}`);
    }
  };

  $("#sellForm").onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    d.id = "SR" + Date.now();
    d.status = "Pending";
    const x = store("Kovai SellRequests") || [];
    x.push(d);
    store("Kovai SellRequests", x);
    e.target.reset();
    updateValuation();
    toast("Sell request submitted. Our team will call you soon!");
  };
}

function contact() {
  app.innerHTML = `
    <div class="page-title">
      <div class="page-title-inner">
        <span class="eyebrow lime">Get in touch</span>
        <h1>How can we help?</h1>
        <p>Questions about a vehicle, financing, or scheduling a private viewing? Reach out to our Ganapathy team.</p>
      </div>
    </div>

    <section>
      <div class="contact-layout">
        <div class="contact-info">
          <span class="eyebrow lime">Showroom</span>
          <h2>Kovai Cars</h2>
          <p>Drop in for a coffee and browse our latest curated arrivals in person.</p>
          <div class="info-list">
            <div class="info-item">
              <div class="info-icon">${icons.mapPin}</div>
              <div>
                <small>Address</small>
                <strong>Near ICICI Bank, Sri Laxmi Nagar, Ganapathy,<br>Coimbatore, Tamil Nadu 641006</strong>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">${icons.phone}</div>
              <div>
                <small>Phone</small>
                <strong>+91 96004 95307</strong>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">${icons.mail}</div>
              <div>
                <small>Email</small>
                <strong>hello@kovaicars.in</strong>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">${icons.clock}</div>
              <div>
                <small>Hours</small>
                <strong>Monday – Saturday<br>9:00 AM – 7:00 PM</strong>
                ${getShowroomLiveStatus()}
              </div>
            </div>
          </div>
          <div style="margin-top:24px;position:relative;z-index:2">
            <button class="btn btn-lime btn-sm" type="button" id="callbackBtn">${icons.phone} Request quick callback</button>
          </div>
        </div>

        <div class="form-card">
          <h3>Send an enquiry</h3>
          <p>We typically respond within one business day.</p>
          <form class="form" id="contactForm">
            <div class="form-row">
              <div>
                <label for="cName">Name</label>
                <input id="cName" name="name" placeholder="Your full name" required>
              </div>
              <div>
                <label for="cEmail">Email</label>
                <input id="cEmail" name="email" type="email" placeholder="you@example.com" required>
              </div>
            </div>
            <div>
              <label for="cPhone">Phone</label>
              <input id="cPhone" name="phone" placeholder="+91 96004 95307" required>
            </div>
            <div>
              <label for="cMsg">Message</label>
              <textarea id="cMsg" name="message" placeholder="Tell us which car you're interested in or how we can help..." required></textarea>
            </div>
            <button class="btn btn-primary" id="contactSubmit" type="submit">Send enquiry ${icons.arrow}</button>
          </form>
        </div>
      </div>
    </section>
  `;

  $("#callbackBtn")?.addEventListener("click", openCallbackModal);
  $("#contactForm").onsubmit = async e => {
    e.preventDefault();
    const btn = $("#contactSubmit");
    const orig = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner"></span> Sending...`;

    const d = Object.fromEntries(new FormData(e.target));
    d.id = "EQ" + Date.now();
    d.date = new Date().toLocaleString();
    const x = store("Kovai Enquiries") || [];
    x.push(d);
    store("Kovai Enquiries", x);

    try {
      const response = await fetch("/api/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: "New Kovai Cars enquiry",
          replyTo: d.email,
          fields: {
            Name: d.name,
            Email: d.email,
            Phone: d.phone,
            Message: d.message
          }
        })
      });
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "Email could not be sent");
      }
      e.target.reset();
      toast("Enquiry sent. Thank you!");
    } catch (err) {
      toast(`Saved locally: ${err.message || "email could not be sent"}`, "info");
    } finally {
      btn.disabled = false;
      btn.innerHTML = orig;
    }
  };
}

function services() {
  const items = [
    ["01", icons.search, "Car discovery", "Explore a focused, handpicked inventory with smart filters by budget, brand, fuel, and body style."],
    ["02", icons.fileText, "Vehicle information", "Review transparent specifications, variants, efficiency estimates, and ownership history."],
    ["03", icons.shield, "Buying assistance", "End-to-end guidance from shortlisting your ideal car through paperwork and delivery."],
    ["04", icons.tag, "Sell your car", "Request a quick valuation and convenient inspection with fair, market-aligned offers."],
    ["05", icons.calendar, "Test drives", "Book a scheduled viewing and test drive at a date and time that works for you."],
    ["06", icons.users, "Customer support", "Speak directly with a responsive Coimbatore team before and after your purchase."]
  ];

  app.innerHTML = `
    <div class="page-title">
      <div class="page-title-inner">
        <span class="eyebrow lime">What we do</span>
        <h1>Services built around you</h1>
        <p>Everything you need to buy, evaluate, or sell your car without the usual friction.</p>
      </div>
    </div>

    <section>
      <div class="services-grid">
        ${items.map(([num, icon, title, desc]) => `
          <article class="service">
            <div class="service-top">
              <div class="service-icon">${icon}</div>
              <span class="service-num">${num}</span>
            </div>
            <h3>${title}</h3>
            <p>${desc}</p>
          </article>
        `).join("")}
      </div>
    </section>

    <section class="cta-band-wrap">
      <div class="cta-band">
        <div>
          <span class="eyebrow lime">Need help choosing?</span>
          <h2>Speak with a Kovai Cars specialist.</h2>
          <p>Tell us your budget and driving style — we'll help shortlist the best matches in our current stock.</p>
        </div>
        <div class="cta-band-actions">
          <a class="btn btn-lime" href="#inventory">Browse cars ${icons.arrow}</a>
          <a class="btn btn-outline-light" href="#contact">Contact showroom</a>
        </div>
      </div>
    </section>
  `;
}

function about() {
  app.innerHTML = `
    <div class="page-title">
      <div class="page-title-inner">
        <span class="eyebrow lime">Our story</span>
        <h1>Automobiles, with clarity.</h1>
        <p>Thoughtfully curated vehicles and honest guidance for drivers across Coimbatore.</p>
      </div>
    </div>

    <section class="split">
      <div class="split-media">
        <img src="https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=85" alt="Performance automobile" loading="lazy">
        <div class="split-badge">
          <div class="split-badge-icon">${icons.spark}</div>
          <div>
            <strong>Sri Laxmi Nagar, Ganapathy, Coimbatore</strong>
            <small>Curated pre-owned dealership</small>
          </div>
        </div>
      </div>

      <div class="split-copy">
        <span class="eyebrow">Built locally</span>
        <h2>Made for Coimbatore.</h2>
        <p>Kovai Cars brings a thoughtful, people-first approach to buying and selling automobiles. Every vehicle in our collection is selected for condition, dependability, and value — presented clearly so you can decide with confidence.</p>

        <div class="mv-grid">
          <div class="mv-card">
            <h3>Our mission</h3>
            <p>Make every vehicle discovery simple, transparent, and genuinely enjoyable from first browse to handover.</p>
          </div>
          <div class="mv-card">
            <h3>Our vision</h3>
            <p>Be the region's most trusted automobile partner known for integrity, quality stock, and personal service.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

/* ---------- Modals ---------- */

function authModal() {
  const currentUser = store("Kovai LoggedInUser");
  if (currentUser) {
    const all = cars();
    const savedList = getSavedIds().map(id => all.find(c => c.id === id)).filter(Boolean);
    const myDrives = (store("Kovai TestDrives") || []).filter(t => String(t.email || "").toLowerCase() === String(currentUser.email || "").toLowerCase());
    modal.querySelector("#modalContent").innerHTML = `
      <div class="modal-inner">
        <span class="eyebrow">My Garage</span>
        <h2>${esc(currentUser.name || "Your Account")}</h2>
        <p class="modal-sub">${esc(currentUser.email)}${currentUser.phone ? ` · ${esc(currentUser.phone)}` : ""}</p>

        <div class="acct-section">
          <h4>Saved Shortlist (${savedList.length})</h4>
          <div class="acct-list">
            ${savedList.length
              ? savedList.map(c => `<a class="acct-item" href="#car/${esc(c.id)}" data-close-modal="1"><span>${esc(c.name)}</span><strong>${money(c.price)}</strong></a>`).join("")
              : `<div class="acct-item" style="color:var(--muted)">No saved cars yet. Tap the heart icon on any vehicle.</div>`}
          </div>
        </div>

        <div class="acct-section">
          <h4>My Test Drives (${myDrives.length})</h4>
          <div class="acct-list">
            ${myDrives.length
              ? myDrives.map(d => `<div class="acct-item"><span>${esc(d.car)} · ${esc(d.date)}</span><span class="status-pill${String(d.status).toLowerCase() === "completed" ? " done" : ""}">${esc(d.status || "Pending")}</span></div>`).join("")
              : `<div class="acct-item" style="color:var(--muted)">No test drive bookings yet.</div>`}
          </div>
        </div>

        <div style="display:grid;gap:10px;margin-top:20px">
          <a class="btn btn-dark" href="#inventory" id="acctBrowse">Browse inventory</a>
          <button class="btn btn-outline" type="button" id="userLogout">${icons.logout} Sign out</button>
        </div>
      </div>
    `;
    modal.showModal();
    $("#acctBrowse").onclick = () => modal.close();
    $("#userLogout").onclick = () => {
      localStorage.removeItem("Kovai LoggedInUser");
      syncLoginLabel();
      modal.close();
      toast("Signed out", "info");
    };
    return;
  }

  let mode = "signin"; // "signin" | "signup" | "admin"
  modal.querySelector("#modalContent").innerHTML = `
    <div class="modal-inner">
      <span class="eyebrow">Welcome</span>
      <h2 id="authTitle">Sign in</h2>
      <p class="modal-sub" id="authSub">Access your Kovai Cars account.</p>

      <div class="auth-tabs" role="tablist" aria-label="Account options">
        <button class="auth-tab active" type="button" data-mode="signin">Sign in</button>
        <button class="auth-tab" type="button" data-mode="signup">Register</button>
        <button class="auth-tab" type="button" data-mode="admin">Admin</button>
      </div>

      <form class="form" id="authForm">
        <div id="nameField" style="display:none">
          <label for="authName">Full name</label>
          <div class="input-icon-wrap">
            <span class="field-icon">${icons.user}</span>
            <input id="authName" name="name" placeholder="Your full name" autocomplete="name">
          </div>
        </div>
        <div id="phoneField">
          <label for="authPhone" id="phoneLabel">Contact number</label>
          <div class="input-icon-wrap">
            <span class="field-icon">${icons.phone}</span>
            <input id="authPhone" name="phone" type="tel" pattern="[0-9+\\s-]{10,15}" placeholder="e.g. 96004 95307" autocomplete="tel">
          </div>
        </div>
        <div>
          <label for="authEmail" id="emailLabel">Email</label>
          <div class="input-icon-wrap">
            <span class="field-icon">${icons.mail}</span>
            <input id="authEmail" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
          </div>
        </div>
        <div>
          <label for="authPass">Password</label>
          <div class="input-icon-wrap has-toggle">
            <span class="field-icon">${icons.lock}</span>
            <input id="authPass" name="password" type="password" minlength="6" placeholder="Minimum 6 characters" autocomplete="current-password" required>
            <button class="pass-toggle" type="button" id="authPassToggle" aria-label="Show password" aria-pressed="false">${icons.eye}</button>
          </div>
        </div>
        <div id="confirmPassField" style="display:none">
          <label for="authConfirmPass">Confirm password</label>
          <div class="input-icon-wrap has-toggle">
            <span class="field-icon">${icons.lock}</span>
            <input id="authConfirmPass" name="confirmPassword" type="password" minlength="6" placeholder="Re-enter your password" autocomplete="new-password">
            <button class="pass-toggle" type="button" id="authConfirmToggle" aria-label="Show confirm password" aria-pressed="false">${icons.eye}</button>
          </div>
          <small class="field-hint" id="passMatchHint" aria-live="polite"></small>
        </div>
        <button class="btn btn-primary" id="authSubmit" type="submit">Sign in</button>
      </form>
    </div>
  `;
  modal.showModal();

  const wirePassToggle = (input, toggle, label) => {
    toggle.onclick = () => {
      const showing = input.type === "password";
      input.type = showing ? "text" : "password";
      toggle.innerHTML = showing ? icons.eyeOff : icons.eye;
      toggle.setAttribute("aria-label", showing ? `Hide ${label}` : `Show ${label}`);
      toggle.setAttribute("aria-pressed", String(showing));
    };
  };

  const passInput = $("#authPass");
  const confirmInput = $("#authConfirmPass");
  const matchHint = $("#passMatchHint");
  wirePassToggle(passInput, $("#authPassToggle"), "password");
  wirePassToggle(confirmInput, $("#authConfirmToggle"), "confirm password");

  const updateMatchHint = () => {
    if (mode !== "signup" || !confirmInput.value) {
      matchHint.textContent = "";
      matchHint.className = "field-hint";
      return;
    }
    const matches = passInput.value === confirmInput.value;
    matchHint.textContent = matches ? "Passwords match" : "Passwords do not match";
    matchHint.className = `field-hint ${matches ? "ok" : "err"}`;
  };
  passInput.addEventListener("input", updateMatchHint);
  confirmInput.addEventListener("input", updateMatchHint);

  const renderMode = () => {
    document.querySelectorAll(".auth-tab").forEach(tab => tab.classList.toggle("active", tab.dataset.mode === mode));
    $("#authTitle").textContent = mode === "admin" ? "Administrator" : mode === "signup" ? "Create account" : "Sign in";
    $("#authSub").textContent = mode === "admin"
      ? "Manage inventory, enquiries, and test drive requests."
      : mode === "signup"
        ? "Create a customer account with your contact number, email & password."
        : "Sign in with your contact number, email, and password.";
    $("#nameField").style.display = mode === "signup" ? "block" : "none";
    $("#authName").required = mode === "signup";
    $("#phoneField").style.display = mode === "admin" ? "none" : "block";
    $("#phoneLabel").textContent = mode === "signup" ? "Contact number" : "Contact number (optional)";
    $("#authPhone").required = mode === "signup";
    $("#confirmPassField").style.display = mode === "signup" ? "block" : "none";
    confirmInput.required = mode === "signup";
    if (mode !== "signup") confirmInput.value = "";
    updateMatchHint();
    $("#authPass").setAttribute("autocomplete", mode === "signup" ? "new-password" : "current-password");
    $("#authSubmit").textContent = mode === "admin" ? "Admin sign in" : mode === "signup" ? "Create account" : "Sign in";
  };
  renderMode();

  document.querySelectorAll(".auth-tab").forEach(tab => {
    tab.onclick = () => {
      mode = tab.dataset.mode;
      renderMode();
    };
  });

  $("#authForm").onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    d.email = String(d.email || "").trim().toLowerCase();
    d.phone = String(d.phone || "").trim();
    const normPhone = p => String(p || "").replace(/\D/g, "").slice(-10);

    if (mode === "admin") {
      if (d.email === "admin@kovaicars.in" && d.password === "admin123") {
        store("Kovai AdminLoggedIn", true);
        modal.close();
        location.hash = "#admin";
        toast("Welcome back, Admin");
      } else {
        toast("Invalid admin credentials", "error");
      }
    } else if (mode === "signup") {
      if (d.password !== d.confirmPassword) {
        updateMatchHint();
        confirmInput.focus();
        toast("Passwords do not match", "error");
        return;
      }
      const u = store("Kovai Users") || [];
      if (u.some(x => String(x.email || "").toLowerCase() === d.email)) {
        toast("Email already registered", "error");
        return;
      }
      if (d.phone && u.some(x => x.phone && normPhone(x.phone) === normPhone(d.phone))) {
        toast("Contact number already registered", "error");
        return;
      }
      delete d.confirmPassword;
      u.push(d);
      store("Kovai Users", u);
      toast("Account created! Please sign in.");
      mode = "signin";
      renderMode();
    } else {
      const u = (store("Kovai Users") || []).find(x =>
        String(x.email || "").toLowerCase() === d.email &&
        x.password === d.password &&
        (!d.phone || !x.phone || normPhone(x.phone) === normPhone(d.phone))
      );
      if (u) {
        store("Kovai LoggedInUser", u);
        syncLoginLabel();
        modal.close();
        toast(`Welcome back, ${u.name || "Driver"}`);
      } else {
        toast("Invalid login details", "error");
      }
    }
  };
}

function testDriveModal(car = "") {
  const user = store("Kovai LoggedInUser") || {};
  modal.querySelector("#modalContent").innerHTML = `
    <div class="modal-inner">
      <span class="eyebrow">Plan a drive</span>
      <h2>Request test drive</h2>
      <p class="modal-sub">Choose your preferred date and time at our Sri Laxmi Nagar, Ganapathy showroom.</p>
      <form class="form" id="tdForm">
        <div class="form-row">
          <div>
            <label for="tdName">Name</label>
            <input id="tdName" name="name" value="${esc(user.name || "")}" placeholder="Your full name" required>
          </div>
          <div>
            <label for="tdPhone">Phone</label>
            <input id="tdPhone" name="phone" placeholder="+91 96004 95307" required>
          </div>
        </div>
        <div>
          <label for="tdEmail">Email</label>
          <input id="tdEmail" name="email" type="email" value="${esc(user.email || "")}" placeholder="you@example.com" required>
        </div>
        <div>
          <label for="tdCar">Selected car</label>
          <input id="tdCar" name="car" value="${esc(car)}" placeholder="e.g. BMW 3 Series" required>
        </div>
        <div class="form-row">
          <div>
            <label for="tdDate">Preferred date</label>
            <input id="tdDate" name="date" type="date" required>
          </div>
          <div>
            <label for="tdTime">Preferred time</label>
            <input id="tdTime" name="time" type="time" required>
          </div>
        </div>
        <button class="btn btn-primary" type="submit">Submit request ${icons.arrow}</button>
      </form>
    </div>
  `;
  modal.showModal();

  $("#tdForm").onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    d.id = "TD" + Date.now();
    d.status = "Pending";
    d.submitted = new Date().toLocaleString();
    const x = store("Kovai TestDrives") || [];
    x.push(d);
    store("Kovai TestDrives", x);
    modal.close();
    toast("Test drive request submitted!");
  };
}

/* ---------- Admin Dashboard ---------- */

function table(rows, fields, heads, actions = false, leadKey = "") {
  if (!rows.length) {
    return `<div class="table-empty">No records yet.</div>`;
  }
  return `
    <div class="table-scroll">
      <table class="admin-table">
        <thead>
          <tr>
            ${heads.map(h => `<th>${esc(h)}</th>`).join("")}
            ${actions || leadKey ? "<th>Actions</th>" : ""}
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              ${fields.map(f => {
                if (f === "name" && r.image) {
                  return `<td><div class="admin-car-cell"><img class="admin-thumb" src="${esc(r.image)}" alt="" onerror="this.src='${FALLBACK_IMG}'"><strong>${esc(r[f] || "—")}</strong></div></td>`;
                }
                if (f === "price") return `<td><strong>${money(r[f])}</strong></td>`;
                if (f === "status") {
                  const s = String(r[f] || "Pending");
                  return `<td><span class="status-pill${s.toLowerCase() === "completed" ? " done" : ""}">${esc(s)}</span></td>`;
                }
                return `<td>${esc(r[f] || "—")}</td>`;
              }).join("")}
              ${actions ? `
                <td>
                  <div class="action-group">
                    <button class="edit" type="button" data-edit="${esc(r.id)}">Edit</button>
                    <button class="danger" type="button" data-delete="${esc(r.id)}">Delete</button>
                  </div>
                </td>` : leadKey ? `
                <td>
                  <div class="action-group">
                    ${leadKey !== "Kovai Enquiries" ? `<button class="status-toggle" type="button" data-lead-toggle="${esc(leadKey)}" data-lead-id="${esc(r.id)}">${String(r.status || "Pending").toLowerCase() === "completed" ? "Reopen" : "Complete"}</button>` : ""}
                    <button class="danger" type="button" data-lead-delete="${esc(leadKey)}" data-lead-id="${esc(r.id)}">Delete</button>
                  </div>
                </td>` : ""}
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function admin() {
  if (!store("Kovai AdminLoggedIn")) {
    location.hash = "#home";
    setTimeout(authModal, 50);
    return;
  }

  app.innerHTML = `
    <div class="admin">
      <aside class="admin-nav">
        <div class="admin-nav-brand">
          <h3>KOVAI / ADMIN</h3>
          <small>Dealer console</small>
        </div>
        <button class="active" type="button" data-tab="overview">${icons.grid} Overview</button>
        <button type="button" data-tab="vehicles">${icons.car} Vehicles</button>
        <button type="button" data-tab="enquiries">${icons.mail} Enquiries</button>
        <button type="button" data-tab="testdrives">${icons.calendar} Test drives</button>
        <button type="button" data-tab="sells">${icons.tag} Sell requests</button>
        <button type="button" data-tab="callbacks">${icons.phone} Callbacks</button>
        <button id="adminLogout" type="button">${icons.logout} Logout</button>
      </aside>
      <div class="admin-main" id="adminMain"></div>
    </div>
  `;

  function render(tab) {
    document.querySelectorAll(".admin-nav [data-tab]").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
    const m = $("#adminMain");

    if (tab === "overview") {
      const all = cars();
      const totalVal = all.reduce((sum, c) => sum + Number(c.price || 0), 0);
      const avgVal = all.length ? totalVal / all.length : 0;
      const brandCounts = Object.entries(all.reduce((acc, c) => {
        acc[c.brand] = (acc[c.brand] || 0) + 1;
        return acc;
      }, {})).sort((a, b) => b[1] - a[1]);
      const maxBrand = Math.max(1, ...brandCounts.map(x => x[1]));
      m.innerHTML = `
        <div class="admin-header">
          <h2>Dashboard overview</h2>
          <button class="btn btn-primary btn-sm" id="quickAddCar" type="button">${icons.plus} Add vehicle</button>
        </div>
        <div class="stats">
          <div class="stat"><span class="stat-label">Vehicles</span><b>${all.length}</b></div>
          <div class="stat accent-lime"><span class="stat-label">Enquiries</span><b>${(store("Kovai Enquiries") || []).length}</b></div>
          <div class="stat accent-ink"><span class="stat-label">Test drives</span><b>${(store("Kovai TestDrives") || []).length}</b></div>
          <div class="stat accent-green"><span class="stat-label">Callbacks</span><b>${(store("Kovai Callbacks") || []).length}</b></div>
        </div>
        <div class="analytics-grid">
          <div class="chart-card">
            <h3>Stock distribution by brand</h3>
            <div class="bar-list">
              ${brandCounts.map(([brand, count]) => `
                <div class="bar-item">
                  <span class="bar-name">${esc(brand)}</span>
                  <div class="bar-track"><div class="bar-fill" style="width:${Math.round((count / maxBrand) * 100)}%"></div></div>
                  <strong>${count}</strong>
                </div>
              `).join("")}
            </div>
          </div>
          <div class="kpi-stack">
            <div class="kpi-mini">
              <small>Total Inventory Value</small>
              <strong>₹${(totalVal / 10000000).toFixed(2)} Cr</strong>
            </div>
            <div class="kpi-mini">
              <small>Average Vehicle Price</small>
              <strong>${money(avgVal)}</strong>
            </div>
            <div class="kpi-mini">
              <small>Sell Requests</small>
              <strong>${(store("Kovai SellRequests") || []).length}</strong>
            </div>
          </div>
        </div>
        <div class="table-card">
          <div class="table-card-head">
            <h3>Recent inventory</h3>
            <button class="btn btn-outline btn-sm" type="button" id="viewAllVehicles">Manage all</button>
          </div>
          ${table(all.slice(0, 5), ["name", "brand", "year", "price"], ["Vehicle", "Brand", "Year", "Price"])}
        </div>
      `;
      $("#quickAddCar").onclick = () => carEditor();
      $("#viewAllVehicles").onclick = () => render("vehicles");
    } else if (tab === "vehicles") {
      const all = cars();
      m.innerHTML = `
        <div class="admin-header">
          <h2>Vehicle management</h2>
          <div class="admin-toolbar">
            <input class="admin-search" id="adminCarSearch" placeholder="Search vehicles...">
            <button class="btn btn-outline btn-sm" id="exportVehicles" type="button">${icons.download} Export CSV</button>
            <button class="btn btn-lime btn-sm" id="addCar" type="button">${icons.plus} Add vehicle</button>
          </div>
        </div>
        <div class="table-card" id="adminVehicleTable">
          ${table(all, ["name", "brand", "year", "price"], ["Vehicle", "Brand", "Year", "Price"], true)}
        </div>
      `;
      $("#addCar").onclick = () => carEditor();
      $("#exportVehicles").onclick = () => exportCsv("kovai-vehicles.csv", cars(), ["id", "name", "brand", "model", "year", "price", "km", "fuel", "transmission", "body"], ["ID", "Name", "Brand", "Model", "Year", "Price", "KM", "Fuel", "Transmission", "Body"]);
      $("#adminCarSearch").oninput = e => {
        const q = e.target.value.trim().toLowerCase();
        const filtered = cars().filter(x => `${x.name} ${x.brand} ${x.model || ""} ${x.fuel}`.toLowerCase().includes(q));
        $("#adminVehicleTable").innerHTML = table(filtered, ["name", "brand", "year", "price"], ["Vehicle", "Brand", "Year", "Price"], true);
      };
    } else {
      const map = {
        enquiries: ["Kovai Enquiries", ["name", "email", "phone", "message"], ["Name", "Email", "Phone", "Message"], "Customer enquiries"],
        testdrives: ["Kovai TestDrives", ["name", "phone", "car", "date", "status"], ["Name", "Phone", "Car", "Date", "Status"], "Test drive requests"],
        sells: ["Kovai SellRequests", ["name", "brand", "model", "year", "status"], ["Name", "Brand", "Model", "Year", "Status"], "Sell requests"],
        callbacks: ["Kovai Callbacks", ["name", "phone", "time", "status"], ["Name", "Phone", "Preferred time", "Status"], "Callback requests"]
      };
      const [k, f, h, title] = map[tab];
      const rows = store(k) || [];
      m.innerHTML = `
        <div class="admin-header">
          <h2>${title}</h2>
          <div class="admin-toolbar">
            <button class="btn btn-outline btn-sm" id="exportLeads" type="button">${icons.download} Export CSV</button>
          </div>
        </div>
        <div class="table-card">
          ${table(rows, f, h, false, k)}
        </div>
      `;
      $("#exportLeads").onclick = () => exportCsv(`kovai-${tab}.csv`, store(k) || [], f, h);
    }
  }
  window.kcAdminRender = render;

  $(".admin-nav").onclick = e => {
    const btn = e.target.closest("[data-tab]");
    if (btn) render(btn.dataset.tab);
  };
  $("#adminLogout").onclick = () => {
    store("Kovai AdminLoggedIn", false);
    location.hash = "#home";
    toast("Admin signed out", "info");
  };
  render("overview");
}

function carEditor(id) {
  const c = id
    ? cars().find(x => x.id === id)
    : {
        id: "kv" + Date.now(),
        name: "",
        brand: "",
        brandStarted: "",
        model: "",
        year: new Date().getFullYear(),
        price: "",
        km: "",
        fuel: "Petrol",
        variants: ["Petrol", "Diesel", "EV", "Hybrid"],
        range: "",
        mileage: "",
        features: [""],
        latestFeatures: [""],
        transmission: "Automatic",
        body: "Sedan",
        condition: "Used",
        ownership: "First Owner",
        colour: "White",
        tag: "New",
        image: "",
        desc: ""
      };

  const brands = Object.keys(brandData);
  const founderYears = [...new Set([1895, 1899, ...Array.from({ length: 101 }, (_, i) => 1926 + i)])].sort((a, b) => a - b);
  const modelYears = Array.from({ length: 101 }, (_, i) => 1926 + i);
  const option = (value, label = value, selected = false) =>
    `<option value="${esc(value)}" ${String(value) === String(selected) ? "selected" : ""}>${esc(label)}</option>`;
  const initialModels = brandData[c.brand]?.models || [c.model].filter(Boolean);

  modal.querySelector("#modalContent").innerHTML = `
    <div class="modal-inner">
      <span class="eyebrow">Inventory</span>
      <h2>${id ? "Edit" : "Add"} vehicle</h2>
      <p class="modal-sub">Fill in the vehicle details below to update your showroom listing.</p>
      <form class="form" id="carForm">
        <div>
          <label for="edName">Display name</label>
          <input id="edName" name="name" value="${esc(c.name || "")}" placeholder="e.g. BMW 3 Series" required>
        </div>
        <div class="form-row">
          <div>
            <label for="carBrand">Brand</label>
            <select name="brand" id="carBrand" required>
              <option value="">Select brand</option>
              ${brands.map(x => option(x, x, c.brand)).join("")}
            </select>
          </div>
          <div>
            <label for="brandStarted">Brand started year</label>
            <select name="brandStarted" id="brandStarted" required>
              ${founderYears.map(y => option(y, y, c.brandStarted || brandData[c.brand]?.started)).join("")}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div>
            <label for="carModel">Model</label>
            <select name="model" id="carModel" required>
              ${initialModels.map(x => option(x, x, c.model)).join("")}
            </select>
          </div>
          <div>
            <label for="edYear">Model year</label>
            <select id="edYear" name="year" required>
              ${modelYears.map(y => option(y, y, c.year)).join("")}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div>
            <label for="edPrice">Price (₹)</label>
            <input id="edPrice" name="price" type="number" value="${esc(c.price || "")}" required>
          </div>
          <div>
            <label for="edKm">Kilometres</label>
            <input id="edKm" name="km" value="${esc(c.km || "")}" placeholder="e.g. 18,000 km" required>
          </div>
        </div>
        <div class="form-row">
          <div>
            <label for="edFuel">Fuel</label>
            <select id="edFuel" name="fuel">
              ${["Petrol", "Diesel", "Electric", "Hybrid", "CNG"].map(x => option(x, x, c.fuel)).join("")}
            </select>
          </div>
          <div>
            <label for="edTrans">Transmission</label>
            <select id="edTrans" name="transmission">
              ${["Manual", "Automatic"].map(x => option(x, x, c.transmission)).join("")}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div>
            <label for="edBody">Body type</label>
            <select id="edBody" name="body">
              ${["Sedan", "SUV", "Hatchback", "Coupe", "MUV"].map(x => option(x, x, c.body)).join("")}
            </select>
          </div>
          <div>
            <label for="edCond">Condition</label>
            <select id="edCond" name="condition">
              ${["New", "Used"].map(x => option(x, x, c.condition)).join("")}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div>
            <label for="edOwn">Ownership</label>
            <select id="edOwn" name="ownership">
              ${["First Owner", "Second Owner", "Third Owner"].map(x => option(x, x, c.ownership)).join("")}
            </select>
          </div>
          <div>
            <label for="edCol">Colour</label>
            <select id="edCol" name="colour">
              ${["Black", "White", "Red", "Blue", "Silver", "Grey"].map(x => option(x, x, c.colour)).join("")}
            </select>
          </div>
        </div>
        <div>
          <label for="edVar">Variants (comma-separated)</label>
          <input id="edVar" name="variants" value="${esc((c.variants || []).join(", "))}">
        </div>
        <div>
          <label for="edRange">Range</label>
          <input id="edRange" name="range" value="${esc(c.range || "")}">
        </div>
        <div>
          <label for="edMile">Petrol / diesel efficiency (km/l)</label>
          <input id="edMile" name="mileage" value="${esc(c.mileage || "")}">
        </div>
        <div>
          <label for="edFeat">Features (comma-separated)</label>
          <input id="edFeat" name="features" value="${esc((c.features || []).join(", "))}">
        </div>
        <div>
          <label for="edLatest">Latest features (comma-separated)</label>
          <input id="edLatest" name="latestFeatures" value="${esc((c.latestFeatures || []).join(", "))}">
        </div>
        <div>
          <label for="edImage">Image URL</label>
          <input id="edImage" name="image" value="${esc(c.image || "")}" placeholder="https://..." required>
        </div>
        <div class="editor-preview">
          <img id="edPreviewImg" src="${esc(c.image || FALLBACK_IMG)}" alt="Vehicle preview" onerror="this.src='${FALLBACK_IMG}'">
          <span>Live image preview updates as you paste a URL.</span>
        </div>
        <button class="btn btn-primary" type="submit">Save vehicle</button>
      </form>
    </div>
  `;
  modal.showModal();

  const brandSelect = $("#carBrand");
  const modelSelect = $("#carModel");
  const startedSelect = $("#brandStarted");
  brandSelect.onchange = () => {
    const data = brandData[brandSelect.value];
    startedSelect.value = data?.started || "";
    modelSelect.innerHTML = data
      ? data.models.map(x => option(x, x)).join("")
      : '<option value="">Select brand first</option>';
  };

  $("#edImage").oninput = e => {
    $("#edPreviewImg").src = e.target.value.trim() || FALLBACK_IMG;
  };

  $("#carForm").onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    d.id = c.id;
    d.tag = c.tag || "New";
    d.price = Number(d.price);
    d.year = Number(d.year);
    d.brandStarted = Number(d.brandStarted) || "";
    d.variants = d.variants.split(",").map(x => x.trim()).filter(Boolean);
    d.features = d.features.split(",").map(x => x.trim()).filter(Boolean);
    d.latestFeatures = d.latestFeatures.split(",").map(x => x.trim()).filter(Boolean);
    d.desc = c.desc || "A carefully selected vehicle available through Kovai Cars.";
    const list = cars();
    const i = list.findIndex(x => x.id === d.id);
    if (i >= 0) list[i] = d;
    else list.push(d);
    store("Kovai Cars", list);
    modal.close();
    toast(id ? "Vehicle updated" : "Vehicle added to inventory");
    admin();
  };
}

/* ---------- Events & Routing ---------- */

document.addEventListener("click", e => {
  const del = e.target.closest("[data-delete]");
  if (del && confirm("Delete this vehicle?")) {
    store("Kovai Cars", cars().filter(c => c.id !== del.dataset.delete));
    toast("Vehicle removed", "info");
    admin();
    return;
  }
  const ed = e.target.closest("[data-edit]");
  if (ed) {
    carEditor(ed.dataset.edit);
    return;
  }
  const td = e.target.closest("[data-testdrive]");
  if (td) {
    testDriveModal(td.dataset.testdrive);
    return;
  }
  const sv = e.target.closest("[data-save]");
  if (sv) {
    const nowSaved = toggleSaved(sv.dataset.save);
    sv.classList.toggle("saved", nowSaved);
    sv.setAttribute("aria-pressed", String(nowSaved));
    sv.setAttribute("aria-label", nowSaved ? "Remove from saved" : "Save car");
    const scEl = $("#savedCount");
    if (scEl) scEl.textContent = String(getSavedIds().length);
    toast(nowSaved ? "Saved to your shortlist" : "Removed from shortlist", nowSaved ? "success" : "info");
    if (location.hash === "#inventory" && typeof window.kcRefreshInventory === "function" && $("#savedChip")?.classList.contains("active")) {
      window.kcRefreshInventory();
    }
    return;
  }
  const cmp = e.target.closest("[data-compare]");
  if (cmp) {
    const id = cmp.dataset.compare;
    const res = toggleCompare(id);
    if (res !== null) {
      document.querySelectorAll(`[data-compare="${id}"]`).forEach(el => {
        el.classList.toggle("active", res);
        el.setAttribute("aria-pressed", String(res));
        const sp = el.querySelector("span");
        if (sp) sp.textContent = res ? (el.closest(".detail-util-row") ? "Comparing" : "Added") : "Compare";
      });
      toast(res ? "Added to compare tray" : "Removed from comparison", res ? "success" : "info");
    }
    return;
  }
  const cmpRem = e.target.closest("[data-compare-remove]");
  if (cmpRem) {
    const id = cmpRem.dataset.compareRemove;
    toggleCompare(id);
    document.querySelectorAll(`[data-compare="${id}"]`).forEach(el => {
      el.classList.remove("active");
      el.setAttribute("aria-pressed", "false");
      const sp = el.querySelector("span");
      if (sp) sp.textContent = "Compare";
    });
    return;
  }
  const leadToggle = e.target.closest("[data-lead-toggle]");
  if (leadToggle) {
    const key = leadToggle.dataset.leadToggle;
    const id = leadToggle.dataset.leadId;
    const rows = store(key) || [];
    const item = rows.find(r => r.id === id);
    if (item) {
      item.status = String(item.status || "Pending").toLowerCase() === "completed" ? "Pending" : "Completed";
      store(key, rows);
      toast(`Marked as ${item.status}`);
      const activeTab = document.querySelector(".admin-nav .active")?.dataset.tab;
      if (activeTab && typeof window.kcAdminRender === "function") window.kcAdminRender(activeTab);
    }
    return;
  }
  const leadDel = e.target.closest("[data-lead-delete]");
  if (leadDel && confirm("Delete this record?")) {
    const key = leadDel.dataset.leadDelete;
    const id = leadDel.dataset.leadId;
    store(key, (store(key) || []).filter(r => r.id !== id));
    toast("Record deleted", "info");
    const activeTab = document.querySelector(".admin-nav .active")?.dataset.tab;
    if (activeTab && typeof window.kcAdminRender === "function") window.kcAdminRender(activeTab);
    return;
  }
  if (e.target.closest("[data-close-modal]")) {
    modal.close();
    return;
  }
  const qv = e.target.closest("[data-quickview]");
  if (qv) {
    openQuickViewModal(qv.dataset.quickview);
  }
});

modal.addEventListener("close", () => {
  modal.classList.remove("dialog-wide");
});

$("#openCompareBtn")?.addEventListener("click", openCompareModal);
$("#clearCompareBtn")?.addEventListener("click", () => {
  store("Kovai Compare", []);
  renderCompareTray();
  document.querySelectorAll("[data-compare]").forEach(el => {
    el.classList.remove("active");
    el.setAttribute("aria-pressed", "false");
    const sp = el.querySelector("span");
    if (sp) sp.textContent = "Compare";
  });
  toast("Comparison cleared", "info");
});

modal.addEventListener("click", e => {
  if (e.target === modal) modal.close();
});

function updateActiveNav(h) {
  const key = h.startsWith("car/") ? "inventory" : h;
  document.querySelectorAll("#nav a").forEach(a => {
    const active = a.dataset.route === key;
    a.classList.toggle("active", active);
    if (active) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function initScrollReveals() {
  const targets = document.querySelectorAll(".car-card, .feature, .service, .step-card, .mv-card, .review-card, .faq-item");
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!targets.length) return;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    targets.forEach(el => el.classList.add("is-visible"));
    return;
  }
  targets.forEach((el, idx) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${Math.min(idx % 6, 5) * 45}ms`;
  });
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
  targets.forEach(el => io.observe(el));
}

function route() {
  stopHeroSlider();
  const h = location.hash.slice(1) || "home";
  updateActiveNav(h);
  if (h === "home") home();
  else if (h === "inventory") inventory();
  else if (h === "sell") sell();
  else if (h === "contact") contact();
  else if (h === "services") services();
  else if (h === "about") about();
  else if (h === "admin") admin();
  else if (h.startsWith("car/")) detail(h.split("/")[1]);
  else home();
  initScrollReveals();
  renderCompareTray();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
const backToTopBtn = $("#backToTop");
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  $("#topbar")?.classList.toggle("scrolled", y > 12);
  backToTopBtn?.classList.toggle("show", y > 420);
}, { passive: true });
backToTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const menuBtn = $("#menuBtn");
menuBtn.onclick = () => {
  const isOpen = $("#nav").classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
};

$("#loginBtn").onclick = authModal;
$(".modal-close").onclick = () => modal.close();
document.querySelectorAll("#nav a").forEach(a => {
  a.onclick = () => {
    $("#nav").classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  };
});

/* ---------- Wave 2 Helper Functions ---------- */

const defaultReviews = [
  { name: "Arun Karthik", city: "Peelamedu", car: "Mahindra XUV700", rating: 5, text: "Picked up a spotless 2023 XUV700 in Ganapathy. Every service record was ready up front and the RC transfer finished without a single follow-up." },
  { name: "Priya Dharshini", city: "Race Course", car: "Hyundai Creta", rating: 5, text: "Loved how transparent the pricing and EMI estimate were before I even visited the showroom. Zero pushy calls — just helpful guidance." },
  { name: "Senthil Vel", city: "Ganapathy", car: "BMW 3 Series", rating: 5, text: "Sold my Honda City and upgraded to a BMW 3 Series the same week. Fair valuation, smooth paperwork, and friendly team on Sri Laxmi Nagar road." }
];

function googleGIcon(cls = "") {
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.83z"/>
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24z"/>
    <path fill="#FBBC05" d="M5.29 14.3a7.21 7.21 0 0 1 0-4.6V6.6H1.29a12 12 0 0 0 0 10.8l4-3.1z"/>
    <path fill="#EA4335" d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.6l4 3.1c.94-2.84 3.59-4.95 6.71-4.95z"/>
  </svg>`;
}

function renderReviews() {
  const grid = $("#reviewsGrid");
  if (!grid) return;
  const userReviews = Array.isArray(store("Kovai Reviews")) ? store("Kovai Reviews") : [];
  const all = [...userReviews, ...defaultReviews];
  const countLbl = $("#googleCountLabel");
  if (countLbl) countLbl.textContent = `Based on ${124 + userReviews.length}+ Google & buyer reviews`;
  grid.innerHTML = all.slice(0, 6).map(r => {
    const initials = String(r.name || "KC").split(/\s+/).map(p => p[0] || "").join("").slice(0, 2).toUpperCase();
    const stars = Math.min(5, Math.max(1, Number(r.rating) || 5));
    return `
      <article class="review-card">
        <div class="review-card-top">
          <div class="review-stars" aria-label="${stars} out of 5 stars">${"&#9733;".repeat(stars)}${"&#9734;".repeat(5 - stars)}</div>
          <span class="review-source">${googleGIcon()} Google</span>
        </div>
        <blockquote>"${esc(r.text)}"</blockquote>
        <div class="review-author">
          <span class="review-avatar">${esc(initials)}</span>
          <div><strong>${esc(r.name)}</strong><small>${esc(r.city || "Coimbatore")}${r.car ? " · " + esc(r.car) : ""}</small></div>
        </div>
      </article>
    `;
  }).join("");
}

function openReviewModal() {
  modal.querySelector("#modalContent").innerHTML = `
    <div class="modal-inner">
      <span class="eyebrow">Share feedback</span>
      <h2>Write a review</h2>
      <p class="modal-sub">Tell other Coimbatore drivers about your experience with Kovai Cars.</p>
      <form class="form" id="reviewForm">
        <div class="form-row">
          <div><label for="rvName">Your name</label><input id="rvName" name="name" required></div>
          <div><label for="rvCity">Area / City</label><input id="rvCity" name="city" placeholder="e.g. Ganapathy" required></div>
        </div>
        <div class="form-row">
          <div><label for="rvCar">Car bought / sold</label><input id="rvCar" name="car" placeholder="e.g. Kia Seltos"></div>
          <div>
            <label for="rvRating">Rating</label>
            <select id="rvRating" name="rating">
              <option value="5">5 Stars — Excellent</option>
              <option value="4">4 Stars — Great</option>
              <option value="3">3 Stars — Good</option>
            </select>
          </div>
        </div>
        <div><label for="rvText">Your experience</label><textarea id="rvText" name="text" required placeholder="Share what stood out..."></textarea></div>
        <button class="btn btn-primary" type="submit">Post review</button>
      </form>
    </div>
  `;
  modal.showModal();
  $("#reviewForm").onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const list = Array.isArray(store("Kovai Reviews")) ? store("Kovai Reviews") : [];
    list.unshift({ ...d, rating: Number(d.rating) || 5, id: "RV" + Date.now() });
    store("Kovai Reviews", list);
    modal.close();
    renderReviews();
    toast("Thank you! Your review has been posted.");
  };
}

function getInspectionScore(c) {
  const hash = String(c.id || "0").split("").reduce((a, ch) => a + ch.charCodeAt(0), 0);
  return 92 + (hash % 7);
}

function openInspectionModal(c) {
  const base = getInspectionScore(c);
  const categories = [
    ["Engine & Transmission", Math.min(100, base + 1)],
    ["Exterior & Paintwork", Math.max(88, base - 2)],
    ["Interior, AC & Electronics", Math.min(100, base)],
    ["Suspension & Braking", Math.min(100, base - 1)],
    ["Tyres & Safety Systems", Math.min(100, base + 2)],
    ["RC, History & Documents", 100]
  ];
  modal.querySelector("#modalContent").innerHTML = `
    <div class="modal-inner">
      <span class="eyebrow">Certified report</span>
      <h2>${esc(c.name)} — ${base}/100</h2>
      <p class="modal-sub">Sample 150-point inspection checklist for ${esc(c.year)} ${esc(c.model || c.body)} (${esc(c.km)}).</p>
      <div class="report-grid">
        ${categories.map(([name, score]) => `
          <div class="report-row">
            <div class="report-row-top"><strong>${esc(name)}</strong><span>${score}% Passed</span></div>
            <div class="report-bar"><i style="width:${score}%"></i></div>
          </div>
        `).join("")}
      </div>
      <div style="display:flex;gap:10px;margin-top:22px">
        <button class="btn btn-primary" type="button" id="reportBookBtn">Book test drive</button>
        <button class="btn btn-outline" type="button" data-close-modal="1">Close</button>
      </div>
    </div>
  `;
  modal.showModal();
  $("#reportBookBtn").onclick = () => testDriveModal(c.name);
}

function openQuickViewModal(id) {
  const c = cars().find(x => x.id === id);
  if (!c) return;
  modal.classList.add("dialog-wide");
  modal.querySelector("#modalContent").innerHTML = `
    <div class="modal-inner">
      <div class="qv-layout">
        <img src="${esc(c.image)}" alt="${esc(c.name)}" onerror="this.src='${FALLBACK_IMG}'">
        <div>
          <span class="eyebrow">${esc(c.brand)} · ${esc(c.year)}</span>
          <h2 style="margin-top:6px">${esc(c.name)}</h2>
          <div class="big-price" style="margin:8px 0 12px">${money(c.price)}</div>
          <p style="color:var(--muted);line-height:1.6;margin:0 0 16px">${esc(c.desc)}</p>
          <div class="specs" style="margin:0 0 18px;padding:0;border:0">
            <span class="spec-chip">${icons.fuel}${esc(c.fuel)}</span>
            <span class="spec-chip">${icons.gear}${esc(c.transmission)}</span>
            <span class="spec-chip">${icons.car}${esc(c.body)}</span>
            <span class="spec-chip">${esc(c.km)}</span>
          </div>
          <p style="font-size:13px;color:var(--muted);margin:0 0 18px">Est. EMI from <strong style="color:var(--ink)">${inr(calcMonthlyEmi(c.price))}/mo</strong> · Inspection score <strong style="color:var(--success)">${getInspectionScore(c)}/100</strong></p>
          <div style="display:flex;flex-wrap:wrap;gap:10px">
            <a class="btn btn-primary btn-sm" href="#car/${esc(c.id)}" data-close-modal="1">Full details ${icons.arrow}</a>
            <button class="btn btn-lime btn-sm" type="button" id="qvTestBtn">Test drive</button>
          </div>
        </div>
      </div>
    </div>
  `;
  modal.showModal();
  $("#qvTestBtn").onclick = () => testDriveModal(c.name);
}

function getShowroomLiveStatus() {
  const now = new Date();
  const ist = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const day = ist.getDay(); // 0 = Sun
  const hr = ist.getHours();
  const isOpen = day >= 1 && day <= 6 && hr >= 9 && hr < 19;
  return isOpen
    ? `<span class="live-status"><i></i>Open now · Closes 7:00 PM IST</span>`
    : `<span class="live-status closed"><i></i>Closed now · Opens Mon–Sat 9:00 AM</span>`;
}

function openCallbackModal() {
  modal.querySelector("#modalContent").innerHTML = `
    <div class="modal-inner">
      <span class="eyebrow">Speak with us</span>
      <h2>Request a callback</h2>
      <p class="modal-sub">Leave your number and our Ganapathy showroom team will call you back.</p>
      <form class="form" id="cbForm">
        <div><label for="cbName">Name</label><input id="cbName" name="name" required></div>
        <div><label for="cbPhone">Mobile number</label><input id="cbPhone" name="phone" pattern="[0-9+\\s-]{10,15}" placeholder="96004 95307" required></div>
        <div>
          <label for="cbTime">Best time to call</label>
          <select id="cbTime" name="time">
            <option>As soon as possible</option>
            <option>Morning (9 AM – 12 PM)</option>
            <option>Afternoon (12 PM – 4 PM)</option>
            <option>Evening (4 PM – 7 PM)</option>
          </select>
        </div>
        <button class="btn btn-primary" type="submit">Request callback</button>
      </form>
    </div>
  `;
  modal.showModal();
  $("#cbForm").onsubmit = e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    d.id = "CB" + Date.now();
    d.status = "Pending";
    const list = store("Kovai Callbacks") || [];
    list.push(d);
    store("Kovai Callbacks", list);
    modal.close();
    toast("Callback requested! We'll reach out shortly.");
  };
}

document.addEventListener("keydown", e => {
  if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) {
    const searchEl = $("#q") || $("#hs");
    if (searchEl) {
      e.preventDefault();
      searchEl.focus();
      searchEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
});

syncLoginLabel();
route();
