export type VehicleCategory = "Buses" | "Minibus" | "Trucks" | "Automobiles" | "Pickups";

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  "Buses",
  "Minibus",
  "Trucks",
  "Automobiles",
  "Pickups",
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
    slug: "buses",
    name: "City & Intercity Bus",
    type: "Buses",
    available: true,
    tagline: "Public & coach transport",
    tone: "#1f5b3a",
    image: "/images/cars/bus.jpg",
    description: "High-capacity passenger buses assembled at our plant for city transit and intercity routes across Ethiopia.",
    specs: [{ label: "Seats", value: "45–60" }, { label: "Engine", value: "Diesel" }, { label: "Use", value: "City & Intercity" }],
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
    slug: "trucks",
    name: "Heavy-Duty Truck",
    type: "Trucks",
    available: true,
    tagline: "Commercial cargo & haulage",
    tone: "#2c4a63",
    image: "/images/plant/trucks.jpg",
    description: "Heavy-duty commercial trucks engineered for construction, freight, and long-haul logistics.",
    specs: [{ label: "Class", value: "Heavy Duty" }, { label: "Fuel", value: "Diesel" }, { label: "Use", value: "Cargo & Freight" }],
  },
  {
    slug: "automobiles",
    name: "Automobiles",
    type: "Automobiles",
    available: true,
    tagline: "SUVs & sedans",
    tone: "#1f5b3a",
    image: "/images/cars/automobiles.png",
    fit: "contain",
    description: "Modern passenger SUVs and sedans designed for daily city commuting, family travel, and Ethiopian roads.",
    specs: [{ label: "Seats", value: "5–7" }, { label: "Body", value: "SUV & Sedan" }, { label: "Drive", value: "Electric / AWD" }],
  },
  {
    slug: "pickups",
    name: "Pickup",
    type: "Pickups",
    available: true,
    tagline: "Utility & double-cab pickup",
    tone: "#6b4e2e",
    image: "/images/cars/pickup.jpg",
    description: "Durable utility pickup built to handle heavy payloads and demanding off-road terrain.",
    specs: [{ label: "Seats", value: "5" }, { label: "Fuel", value: "Diesel" }, { label: "Body", value: "Double Cab" }],
  },
];
