import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { categoryCards } from "../data/cars";
import { t } from "../data/text";
import { site } from "../config";
import CarTile from "../components/CarTile";
import AboutSection from "../components/AboutSection";
import Photo from "../components/Photo";
import PlantDeck from "../components/PlantDeck";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[76vh] flex-col justify-between overflow-hidden bg-paper text-[#0c1829] lg:min-h-[min(88vh,56.25vw)]">
        {/* Full-bleed bright hero image */}
        <motion.div
          className="absolute inset-0 -z-10"
          initial={{ scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        >
          <Photo
            src={site.heroImage}
            alt="BKG coach bus on an Ethiopian highway at sunset"
            tone="#eef0ea"
            className="object-cover object-[72%_65%] md:object-center"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/20 to-transparent md:bg-gradient-to-r md:from-white/45 md:via-white/15 md:to-transparent" />
        </motion.div>

        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start px-5 pb-16 pt-24 sm:pt-28 lg:pt-36">
          <div className="flex max-w-2xl flex-col items-center text-center">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#3a4a5a] sm:text-xs">
              <span className="h-px w-8 bg-[#3a4a5a]/40 sm:w-12" />
              <span>{t.hero.eyebrow}</span>
              <span className="h-px w-8 bg-[#3a4a5a]/40 sm:w-12" />
            </div>

            <h1 className="mt-4 tracking-tight leading-[1.04]">
              <motion.span
                className="block text-[clamp(2.2rem,5.2vw,4.5rem)] font-light text-[#4e5f6e]"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                {t.hero.lightLine}
              </motion.span>
              <motion.span
                className="block text-[clamp(2.2rem,5.2vw,4.5rem)] font-extrabold text-[#0c1829]"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.22 }}
              >
                {t.hero.boldLine}
              </motion.span>
            </h1>

            <p className="mt-4 text-sm font-medium text-[#1b2b3d]/90 sm:text-base md:text-lg">
              {t.hero.sub}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/cars"
                className="rounded-full bg-white/80 px-6 py-2.5 text-sm font-semibold text-[#0c1829] shadow-sm backdrop-blur-md transition hover:bg-white"
              >
                {t.hero.cta}
              </Link>
              <Link
                to="/about"
                className="rounded-full bg-[#0f1f38] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1a3154]"
              >
                {t.hero.secondaryCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Reveal className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4 md:pt-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-highland">{t.intro.eyebrow}</p>
          </div>
          <div className="md:col-span-8">
            <h2 className="text-4xl font-medium tracking-tight leading-[1.06] text-ink sm:text-5xl md:text-6xl">
              <span className="block">{t.intro.line1}</span>
              <span className="block text-[#b91c1c]">{t.intro.line2}</span>
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">{t.intro.body}</p>
          </div>
        </div>
      </Reveal>

      <section className="mx-auto max-w-6xl px-5">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="display text-4xl md:text-5xl">{t.featured}</h2>
          <Link to="/cars" className="text-sm font-semibold underline underline-offset-4 hover:text-highland">{t.nav.cars}</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categoryCards.map((cat) => (
            <Link
              key={cat.type}
              to={`/cars?category=${encodeURIComponent(cat.type)}`}
              className="group block"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <Photo src={cat.image} alt={cat.name} tone={cat.tone} fit={cat.fit} />
              </div>
              <div className="mt-2">
                <h3 className="display text-lg leading-snug group-hover:text-highland">{cat.name}</h3>
                <p className="mt-0.5 text-xs text-ink/60">{cat.tagline}</p>
                <span className="mt-1 inline-block text-xs font-medium text-highland">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Reveal id="plant" className="mx-auto mt-28 max-w-6xl px-5">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="display text-4xl md:text-5xl">{t.factory.title}</h2>
            <p className="mt-4 max-w-xl text-lg text-ink/70">{t.factory.body}</p>
          </div>
          <Link to="/about" className="text-sm font-semibold underline underline-offset-4 hover:text-highland">{t.nav.about}</Link>
        </div>
        <PlantDeck />
      </Reveal>

      <AboutSection id="about" className="mt-28 pb-8" />
    </>
  );
}
