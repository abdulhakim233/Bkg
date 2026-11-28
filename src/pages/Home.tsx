import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { cars } from "../data/cars";
import { t } from "../data/text";
import { site } from "../config";
import CarTile from "../components/CarTile";
import Photo from "../components/Photo";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        {/* Hero image: slow zoom-out on load. Set heroImage in config.ts */}
        <motion.div className="absolute inset-0 -z-10 opacity-60" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: "easeOut" }}>
          <Photo src={site.heroImage} alt="" tone="#1f5b3a" />
        </motion.div>
        <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-5 pb-16 pt-32">
          <h1 className="display text-[clamp(3.2rem,10vw,8.5rem)]">
            {t.hero.lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.2 + i * 0.14, ease: [0.2, 0.8, 0.2, 1] }}>{line}</motion.span>
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-lg text-paper/80">{t.hero.sub}</p>
          <Link to="/cars" className="mt-8 inline-flex w-fit rounded-full bg-amber px-7 py-3 font-semibold text-ink hover:bg-paper">{t.hero.cta}</Link>
        </div>
      </section>

      <Reveal className="mx-auto max-w-3xl px-5 py-24"><p className="text-2xl leading-snug md:text-3xl">{t.intro}</p></Reveal>

      <section className="mx-auto max-w-6xl px-5">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="display text-4xl md:text-5xl">{t.featured}</h2>
          <Link to="/cars" className="text-sm font-semibold underline underline-offset-4 hover:text-highland">{t.nav.cars}</Link>
        </div>
        <div className="grid gap-8 md:grid-cols-3">{cars.slice(0, 3).map((c) => <CarTile key={c.slug} car={c} />)}</div>
      </section>

      <Reveal className="mx-auto mt-28 grid max-w-6xl gap-10 px-5 md:grid-cols-2">
        <div className="self-center">
          <h2 className="display text-4xl md:text-5xl">{t.factory.title}</h2>
          <p className="mt-5 max-w-md text-lg text-ink/70">{t.factory.body}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="aspect-[3/4] overflow-hidden rounded-xl"><Photo alt="Factory interior" tone="#4a4f57" /></div>
          <div className="mt-10 aspect-[3/4] overflow-hidden rounded-xl"><Photo alt="Team at work" tone="#6b4e2e" /></div>
        </div>
      </Reveal>
    </>
  );
}
