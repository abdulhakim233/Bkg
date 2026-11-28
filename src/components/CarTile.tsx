import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Car } from "../data/cars";
import { t } from "../data/text";
import Photo from "./Photo";

export default function CarTile({ car, large = false }: { car: Car; large?: boolean }) {
  return (
    <Link to={`/cars/${car.slug}`} className="group block">
      {/* layoutId makes this image glide into the detail page */}
      <motion.div layoutId={`car-${car.slug}`} className={`overflow-hidden rounded-xl ${large ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
        <Photo src={car.image} alt={car.name} tone={car.tone} />
      </motion.div>
      <div className="mt-3 flex items-baseline justify-between gap-4">
        <h3 className="display text-2xl group-hover:text-highland">{car.name}</h3>
        <span className={`text-sm ${car.available ? "text-highland" : "text-ink/50"}`}>{car.available ? t.lineup.available : t.lineup.unavailable}</span>
      </div>
      <p className="text-sm text-ink/60">{car.tagline} · {car.type}</p>
    </Link>
  );
}
