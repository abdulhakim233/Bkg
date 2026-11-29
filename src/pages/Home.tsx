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
      <section className="relative isolate flex flex-col overflow-hidden bg-ink text-paper lg:min-h-[min(82vh,56.25vw)] lg:justify-between">
        <motion.div
          className="relative order-2 aspect-video w-full overflow-hidden lg:order-none lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto lg:h-full"
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        >
          <Photo src={site.heroImage} alt="BKG vehicle lineup in the Ethiopian highlands" tone="#1f5b3a" className="object-cover object-[50%_58%]" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-transparent to-ink lg:from-ink/70 lg:via-transparent lg:to-ink/85" />
        </motion.div>

        <div className="relative order-1 mx-auto w-full max-w-6xl px-5 pb-4 pt-8 lg:order-none lg:pb-0 lg:pt-10">
          <h1 className="display text-[clamp(2.25rem,4.5vw,4.25rem)]">
            {t.hero.lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span className="block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.2 + i * 0.14, ease: [0.2, 0.8, 0.2, 1] }}>
                  {line.split(/(Mobility)/).map((part, idx) =>
                    part === "Mobility" ? <span key={idx} className="text-red-500">{part}</span> : part
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        <div className="relative order-3 mx-auto w-full max-w-6xl px-5 pb-10 pt-4 lg:order-none lg:pb-12 lg:pt-0">
          <p className="max-w-lg text-sm text-paper/85 sm:text-base">{t.hero.sub}</p>
          <p className="max-w-xl text-base font-medium text-paper/90 sm:text-lg md:text-xl">{t.hero.sub}</p>
          <Link to="/cars" className="mt-4 inline-flex w-fit rounded-full bg-amber px-6 py-2.5 text-sm font-semibold text-ink hover:bg-paper">{t.hero.cta}</Link>
        </div>
      </section>

      <Reveal className="mx-auto max-w-3xl px-5 py-24"><p className="text-2xl leading-snug md:text-3xl">{t.intro}</p></Reveal>

      <section className="mx-auto max-w-6xl px-5">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="display text-4xl md:text-5xl">{t.featured}</h2>
          <Link to="/cars" className="text-sm font-semibold underline underline-offset-4 hover:text-highland">{t.nav.cars}</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">{cars.map((c) => <CarTile key={c.slug} car={c} compact />)}</div>
      </section>

      <Reveal className="mx-auto mt-28 max-w-6xl px-5">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="display text-4xl md:text-5xl">{t.factory.title}</h2>
            <p className="mt-4 max-w-xl text-lg text-ink/70">{t.factory.body}</p>
          </div>
          <Link to="/about" className="text-sm font-semibold underline underline-offset-4 hover:text-highland">{t.nav.about}</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-12">
          <div className="aspect-[16/10] overflow-hidden rounded-xl md:col-span-7">
            <Photo src="/images/plant/factory-floor.jpg" alt="Inside the BKG assembly plant" tone="#4a4f57" />
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-xl md:col-span-5 md:aspect-auto md:h-full">
            <Photo src="/images/plant/welding.jpg" alt="Welding and chassis fabrication" tone="#6b4e2e" />
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-xl md:col-span-6">
            <Photo src="/images/plant/ev-vans-line.jpg" alt="Electric vans on the assembly floor" tone="#2c4a63" />
          </div>
          <div className="aspect-[16/10] overflow-hidden rounded-xl md:col-span-6">
            <Photo src="/images/plant/bus-assembly.jpg" alt="Bus body assembly line inside the plant" tone="#1f5b3a" />
          </div>
        </div>
      </Reveal>
    </>
  );
}
