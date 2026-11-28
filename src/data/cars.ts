// Placeholder cars. Edit this file, or replace it with data from the admin panel later.
export type Car = {
  slug: string;
  name: string;
  type: "Electric" | "Conventional";
  available: boolean;
  tagline: string;
  description: string;
  specs: { label: string; value: string }[];
  tone: string; // placeholder background color until real photos are added
  image?: string; // e.g. "/images/cars/model-a.webp"
  gallery?: string[];
};

export const cars: Car[] = [
  { slug: "model-a", name: "Model A", type: "Electric", available: true, tagline: "City SUV", tone: "#1f5b3a",
    description: "Placeholder description. Describe who this car is for and what makes it right for them.",
    specs: [{ label: "Seats", value: "5" }, { label: "Range", value: "400 km" }, { label: "Drive", value: "Electric" }] },
  { slug: "model-b", name: "Model B", type: "Electric", available: true, tagline: "Family sedan", tone: "#2c4a63",
    description: "Placeholder description. Describe who this car is for and what makes it right for them.",
    specs: [{ label: "Seats", value: "5" }, { label: "Range", value: "450 km" }, { label: "Drive", value: "Electric" }] },
  { slug: "model-c", name: "Model C", type: "Conventional", available: false, tagline: "Pickup", tone: "#6b4e2e",
    description: "Placeholder description. Describe who this car is for and what makes it right for them.",
    specs: [{ label: "Seats", value: "5" }, { label: "Engine", value: "2.0 L" }, { label: "Fuel", value: "Diesel" }] },
  { slug: "model-d", name: "Model D", type: "Conventional", available: true, tagline: "Minibus", tone: "#4a4f57",
    description: "Placeholder description. Describe who this car is for and what makes it right for them.",
    specs: [{ label: "Seats", value: "14" }, { label: "Engine", value: "2.5 L" }, { label: "Fuel", value: "Diesel" }] },
];
