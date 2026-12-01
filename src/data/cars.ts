export type VehicleCategory = "Buses" | "Minibus" | "Trucks" | "Automobiles" | "Pickups";

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  "Buses",
  "Minibus",
  "Trucks",
  "Automobiles",
  "Pickups",
];

export type CategoryCard = {
  type: VehicleCategory;
  name: string;
  tagline: string;
  image?: string;
  fit?: "cover" | "contain";
  tone: string;
};

export const categoryCards: CategoryCard[] = [
  { type: "Buses", name: "Buses", tagline: "City & intercity coaches", image: "/images/cars/bus.jpg", fit: "contain", tone: "#1f5b3a" },
  { type: "Minibus", name: "Minibus", tagline: "Electric & commuter shuttles", image: "/images/plant/ev-vans.jpg", tone: "#4a4f57" },
  { type: "Trucks", name: "Trucks", tagline: "Commercial cargo & haulage", image: "/images/plant/trucks.jpg", tone: "#2c4a63" },
  { type: "Automobiles", name: "Automobiles", tagline: "SUVs, crossovers & sedans", image: "/images/cars/automobiles.png", fit: "contain", tone: "#1f5b3a" },
  { type: "Pickups", name: "Pickups", tagline: "Utility & double-cab pickups", image: "/images/cars/pickup.jpg", tone: "#6b4e2e" },
];

// Vehicle lineup. Edit this file, or replace it with data from the admin panel later.
export type Car = {
  slug: string;
  name: string;
  type: VehicleCategory;
  available: boolean;
  tagline: string;
  description: string;
  specs: { label: string; value: string }[];
  tone: string; // placeholder background color until real photos are added
  image?: string; // e.g. "/images/cars/city-bus.webp"
  fit?: "cover" | "contain";
  gallery?: string[];
};

export const cars: Car[] = [
  {
    slug: "intercity-coach-bus",
    name: "Intercity Coach Bus",
    type: "Buses",
    available: true,
    tagline: "Long-distance highway coach",
    tone: "#1f5b3a",
    image: "/images/cars/bus.jpg",
    fit: "contain",
    description: "High-capacity intercity coach assembled at our plant for comfortable long-distance routes across Ethiopia.",
    specs: [{ label: "Seats", value: "45–55" }, { label: "Engine", value: "Diesel" }, { label: "Use", value: "Intercity Coach" }],
  },
  {
    slug: "city-transit-bus",
    name: "City Transit Bus",
    type: "Buses",
    available: true,
    tagline: "Urban public transit",
    tone: "#1f5b3a",
    image: "/images/cars/bus-city.jpg",
    fit: "contain",
    description: "Wide-door urban transit bus built for high-frequency city routes and public mass transport.",
    specs: [{ label: "Doors", value: "Double-entry" }, { label: "Type", value: "City Bus" }, { label: "Use", value: "Public Transit" }],
  },
  {
    slug: "golden-dragon-midibus",
    name: "Golden Dragon Midibus",
    type: "Buses",
    available: true,
    tagline: "25–30 seat shuttle & tour bus",
    tone: "#1f5b3a",
    image: "/images/cars/bus-coaster.jpg",
    fit: "contain",
    description: "Versatile mid-size passenger bus suited for corporate shuttles, tourism, and regional routes.",
    specs: [{ label: "Seats", value: "25–30" }, { label: "A/C", value: "Roof-mounted" }, { label: "Use", value: "Shuttle & Tour" }],
  },
  {
    slug: "minibus",
    name: "Electric Minibus",
    type: "Minibus",
    available: true,
    tagline: "14-seat EV shuttle",
    tone: "#4a4f57",
    image: "/images/plant/ev-vans.jpg",
    description: "Zero-emission electric minibus built for urban commuter routes, corporate shuttles, and fleet operators.",
    specs: [{ label: "Seats", value: "14" }, { label: "Drive", value: "Electric" }, { label: "Use", value: "Urban Shuttle" }],
  },
  {
    slug: "iveco-truck",
    name: "IVECO Truck",
    type: "Trucks",
    available: true,
    tagline: "Commercial cargo & haulage",
    tone: "#2c4a63",
    image: "/images/plant/trucks.jpg",
    description: "Heavy-duty IVECO commercial trucks engineered for construction, freight, and long-haul logistics.",
    specs: [{ label: "Class", value: "Heavy Duty" }, { label: "Fuel", value: "Diesel" }, { label: "Use", value: "Cargo & Freight" }],
  },
  {
    slug: "electric-sinotruk",
    name: "Electric Sinotruk",
    type: "Trucks",
    available: true,
    tagline: "600 kWh heavy-duty electric tractor",
    tone: "#1f5b3a",
    image: "/images/cars/electric-sinotruk.jpg",
    description: "2026 heavy-duty electric tractor built for lower operating cost and high efficiency, featuring a 600 kWh battery, 375/575 kW motor, fast charging, reliable 6x4 chassis, and a sleeper cabin.",
    specs: [
      { label: "Battery", value: "600 kWh" },
      { label: "Motor", value: "375 / 575 kW" },
      { label: "Chassis", value: "6x4" },
      { label: "Cabin", value: "Sleeper Cabin" },
    ],
  },
  {
    slug: "cargo-box-truck",
    name: "Box Cargo Truck",
    type: "Trucks",
    available: true,
    tagline: "Enclosed urban & regional delivery",
    tone: "#4a4f57",
    image: "/images/cars/cargo-box-truck.png",
    fit: "contain",
    description: "Enclosed light-to-medium cargo truck designed for protected urban distribution, cold-chain, and commercial logistics.",
    specs: [{ label: "Body", value: "Box Cargo" }, { label: "Use", value: "Distribution & Logistics" }],
  },
  {
    slug: "jaecoo",
    name: "Jaecoo",
    type: "Automobiles",
    available: true,
    tagline: "Electric SUV",
    tone: "#4a4f57",
    image: "/images/cars/jaecoo.png",
    fit: "contain",
    description: "Modern all-electric SUV combining refined comfort, generous cabin space, and confident road presence.",
    specs: [{ label: "Seats", value: "5" }, { label: "Body", value: "SUV" }, { label: "Drive", value: "Electric" }],
  },
  {
    slug: "omoda",
    name: "Omoda",
    type: "Automobiles",
    available: true,
    tagline: "Electric crossover SUV",
    tone: "#2c4a63",
    image: "/images/cars/omoda.png",
    fit: "contain",
    description: "Sleek aerodynamic crossover engineered for smooth city commuting and highway cruising.",
    specs: [{ label: "Seats", value: "5" }, { label: "Body", value: "Crossover SUV" }, { label: "Drive", value: "Electric" }],
  },
  {
    slug: "icar-v23",
    name: "iCar V23",
    type: "Automobiles",
    available: true,
    tagline: "Rugged electric SUV",
    tone: "#1f5b3a",
    image: "/images/cars/icar-v23.png",
    fit: "contain",
    description: "Boxy, high-clearance electric SUV built for both urban streets and rugged Ethiopian terrain.",
    specs: [{ label: "Seats", value: "5" }, { label: "Body", value: "Off-road SUV" }, { label: "Drive", value: "Electric" }],
  },
  {
    slug: "lepas",
    name: "Lepas",
    type: "Automobiles",
    available: true,
    tagline: "Family & executive SUV",
    tone: "#6b4e2e",
    image: "/images/cars/lepas.jpg",
    fit: "contain",
    description: "Spacious family SUV offering comfortable seating, bold styling, and reliable everyday performance.",
    specs: [{ label: "Seats", value: "5" }, { label: "Body", value: "SUV" }, { label: "Use", value: "Family & Executive" }],
  },
  {
    slug: "my-car-03",
    name: "My Car 03",
    type: "Automobiles",
    available: true,
    tagline: "Electric sedan",
    tone: "#2c4a63",
    image: "/images/cars/my-car-03.jpg",
    fit: "contain",
    description: "Efficient 4-door electric sedan tailored for daily city driving, fleets, and executive transport.",
    specs: [{ label: "Seats", value: "5" }, { label: "Body", value: "Sedan" }, { label: "Drive", value: "Electric" }],
  },
  {
    slug: "october-mate",
    name: "October Mate",
    type: "Automobiles",
    available: true,
    tagline: "Compact city EV",
    tone: "#4a4f57",
    image: "/images/cars/october-mate.jpg",
    fit: "contain",
    description: "Nimble, economical compact electric hatchback built for effortless urban mobility and easy parking.",
    specs: [{ label: "Seats", value: "4–5" }, { label: "Body", value: "Compact Hatchback" }, { label: "Drive", value: "Electric" }],
  },
  {
    slug: "chery-qq-03",
    name: "Chery QQ 03",
    type: "Automobiles",
    available: true,
    tagline: "Urban electric hatchback",
    tone: "#6b4e2e",
    image: "/images/cars/chery-qq-03.jpg",
    fit: "contain",
    description: "Stylish compact electric city car designed for low running costs and agile daily commuting.",
    specs: [{ label: "Seats", value: "4–5" }, { label: "Body", value: "Compact EV" }, { label: "Drive", value: "Electric" }],
  },
  {
    slug: "chery-ev-pickup",
    name: "Chery EV Pickup",
    type: "Pickups",
    available: true,
    tagline: "Electric double-cab pickup",
    tone: "#1f5b3a",
    image: "/images/cars/chery-ev-pickup.jpg",
    fit: "contain",
    description: "All-electric double-cab utility pickup built to handle heavy payloads and demanding Ethiopian terrain.",
    specs: [{ label: "Seats", value: "5" }, { label: "Drive", value: "Electric" }, { label: "Body", value: "Double Cab" }],
  },
];
