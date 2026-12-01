import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { t } from "../data/text";
import Photo from "./Photo";

function AnimatedStatValue({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const match = value.match(/^([\d,]+)(.*)$/);
  const target = match ? Number(match[1].replace(/,/g, "")) : 0;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(match ? `0${suffix}` : value);

  useEffect(() => {
    if (!inView || !match) return;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: "easeOut",
      onUpdate: (latest) => {
        setDisplay(`${Math.round(latest).toLocaleString()}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, target, suffix]);

  return (
    <p ref={ref} className="display text-3xl text-highland sm:text-4xl">
      {display}
    </p>
  );
}

export default function AboutSection({ id, className = "pt-14 pb-16" }: { id?: string; className?: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-highland">{t.about.eyebrow}</p>
      <h2 className="display mt-3 max-w-4xl text-4xl sm:text-5xl md:text-6xl">{t.about.title}</h2>

      <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-center">
        <div className="space-y-5 text-base leading-relaxed text-ink/80 sm:text-lg">
          {t.about.paragraphs.map((p) => (
            <p key={p} className="max-w-prose">{p}</p>
          ))}
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-xl">
          <Photo src="/images/plant/factory-floor.jpg" alt="BKG Debre Birhan assembly plant interior" tone="#4a4f57" />
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 border-y border-ink/10 py-8 lg:grid-cols-4">
        {t.about.stats.map((stat, idx) => {
          const isActive = activeIndex === idx;
          return (
            <motion.button
              key={stat.label}
              type="button"
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={() => setActiveIndex(isActive ? null : idx)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative rounded-xl border p-4 text-left transition ${
                isActive
                  ? "border-highland bg-white shadow-sm"
                  : "border-ink/10 bg-white/40 hover:border-highland/50 hover:bg-white/80"
              }`}
            >
              <span
                className={`mb-3 block h-0.5 rounded-full transition-all duration-300 ${
                  isActive ? "w-12 bg-amber" : "w-6 bg-highland/40 group-hover:w-10 group-hover:bg-highland"
                }`}
              />
              <AnimatedStatValue value={stat.value} />
              <p className="mt-1 text-sm font-medium text-ink/80">{stat.label}</p>
              <p
                className={`mt-1.5 text-xs leading-relaxed text-ink/60 transition-opacity duration-200 ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              >
                {stat.detail}
              </p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

