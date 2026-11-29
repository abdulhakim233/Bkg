import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { cars } from "../data/cars";
import { t } from "../data/text";
import Photo from "../components/Photo";
import ContactActions from "../components/ContactActions";
import ContactForm from "../components/ContactForm";

export default function CarDetail() {
  const { slug } = useParams();
  const car = cars.find((c) => c.slug === slug);
  if (!car) return <div className="mx-auto max-w-6xl px-5 py-24"><p>{t.detail.notFound}</p><Link to="/cars" className="underline">{t.detail.back}</Link></div>;
  const extras = car.gallery ?? [];
  return (
    <section className="mx-auto max-w-6xl px-5 pt-10">
      <Link to="/cars" className="text-sm font-medium hover:text-highland">← {t.detail.back}</Link>
      <motion.div layoutId={`car-${car.slug}`} className="mt-4 aspect-[16/9] overflow-hidden rounded-xl">
        <Photo src={car.image} alt={car.name} tone={car.tone} fit={car.fit} />
      </motion.div>
      {extras.length > 0 && (
        <div className="mt-3 grid grid-cols-3 gap-3">{extras.map((g) => <div key={g} className="aspect-[4/3] overflow-hidden rounded-lg"><Photo src={g} alt={car.name} /></div>)}</div>
      )}
      <div className="mt-10 grid gap-12 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className={`text-sm font-semibold ${car.available ? "text-highland" : "text-ink/50"}`}>{car.available ? t.lineup.available : t.lineup.unavailable}</p>
          <h1 className="display mt-1 text-5xl md:text-7xl">{car.name}</h1>
          <p className="mt-2 text-ink/60">{car.tagline} · {car.type}</p>
          <p className="mt-6 max-w-prose text-lg">{car.description}</p>
          <h2 className="display mt-10 text-2xl">{t.detail.specs}</h2>
          <dl className="mt-3 divide-y divide-ink/10 border-y border-ink/10">
            {car.specs.map((s) => <div key={s.label} className="flex justify-between py-3"><dt className="text-ink/60">{s.label}</dt><dd className="font-medium">{s.value}</dd></div>)}
          </dl>
        </div>
        <div>
          <h2 className="display text-2xl">{t.detail.ask}</h2>
          <p className="mb-5 mt-2 text-ink/70">{t.contact.sub}</p>
          <ContactActions carName={car.name} />
          <div className="mt-8"><ContactForm carName={car.name} /></div>
        </div>
      </div>
    </section>
  );
}
