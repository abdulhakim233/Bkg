import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";

export type PlantSlide = {
  src: string;
  title: string;
  subtitle: string;
};

const PLANT_SLIDES: PlantSlide[] = [
  {
    src: "/images/plant/factory-floor.jpg",
    title: "Assembly Hall",
    subtitle: "Multi-bay production floor in Debre Birhan",
  },
  {
    src: "/images/plant/bus-assembly.jpg",
    title: "Bus Body Shop",
    subtitle: "Structural framing and coach body assembly",
  },
  {
    src: "/images/plant/ev-vans-line.jpg",
    title: "EV Production Line",
    subtitle: "Electric minibuses prepared for city transit",
  },
  {
    src: "/images/plant/welding.jpg",
    title: "Chassis & Welding",
    subtitle: "Precision steel fabrication and frame reinforcement",
  },
  {
    src: "/images/plant/bus-bays.jpg",
    title: "Body & Paint Prep",
    subtitle: "Parallel coach assembly bays in the main hall",
  },
  {
    src: "/images/plant/ev-vans.jpg",
    title: "Final Inspection",
    subtitle: "Quality checks before fleet delivery",
  },
  {
    src: "/images/plant/gelan-facility.jpg",
    title: "Gelan Manufacturing Facility",
    subtitle: "Cargo beds, tankers, and heavy trailer fabrication",
  },
  {
    src: "/images/plant/ev-pickup-line.jpg",
    title: "EV Pickup Lineup",
    subtitle: "Electric double-cab pickups ready for delivery",
  },
];

function signedDistance(index: number, active: number, total: number): number {
  let d = index - active;
  const half = total / 2;
  if (d > half) d -= total;
  if (d < -half) d += total;
  return d;
}

export default function PlantDeck() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const total = PLANT_SLIDES.length;

  const next = useCallback(() => setActive((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setActive((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const id = window.setInterval(next, 3500);
    return () => window.clearInterval(id);
  }, [paused, reducedMotion, next]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -450) {
      next();
    } else if (info.offset.x > 80 || info.velocity.x > 450) {
      prev();
    }
  };

  const current = PLANT_SLIDES[active];

  return (
    <div
      className="relative overflow-hidden rounded-2xl bg-ink py-12 text-paper outline-none md:py-16"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Inside the BKG plant"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
    >
      {/* Ambient blurred glow from active slide */}
      <AnimatePresence mode="sync">
        <motion.img
          key={current.src}
          src={current.src}
          alt=""
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.24 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.7 }}
          className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover blur-[80px]"
        />
      </AnimatePresence>

      {/* 3D Fanned Deck Stage */}
      <div
        className="relative mx-auto flex h-[clamp(220px,42vw,390px)] w-full items-center justify-center"
        style={{ perspective: "1400px" }}
      >
        {PLANT_SLIDES.map((slide, index) => {
          const d = signedDistance(index, active, total);
          const absD = Math.abs(d);
          const sign = Math.sign(d);
          const isFront = d === 0;
          const hidden = absD > 2;

          return (
            <motion.div
              key={slide.src}
              style={{
                width: "clamp(250px, 56vw, 520px)",
                zIndex: 20 - absD * 2,
                transformStyle: "preserve-3d",
              }}
              className={`absolute aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl ${
                isFront ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
              }`}
              initial={false}
              animate={{
                x: `${sign * Math.pow(absD, 0.75) * 44}%`,
                y: absD * 8,
                z: -absD * 130,
                rotateY: -sign * Math.min(absD, 2) * 18,
                rotateZ: sign * absD * 2.2,
                scale: 1 - absD * 0.08,
                opacity: hidden ? 0 : 1,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 220,
                      damping: 26,
                      delay: isFront ? 0 : absD * 0.03,
                    }
              }
              drag={isFront ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              whileDrag={{ scale: 0.98 }}
              onDragEnd={isFront ? handleDragEnd : undefined}
              onClick={() => {
                if (!isFront) setActive(index);
              }}
            >
              <img
                src={slide.src}
                alt={slide.title}
                draggable={false}
                className="h-full w-full select-none object-cover"
              />
              {/* Shade overlay on back cards */}
              <div
                className="pointer-events-none absolute inset-0 bg-black transition-opacity duration-300"
                style={{ opacity: isFront ? 0 : Math.min(0.24 + absD * 0.22, 0.72) }}
              />
              {/* Bottom gradient & label on front card */}
              {isFront && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.35, delay: reducedMotion ? 0 : 0.1 }}
                  className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center bg-gradient-to-t from-ink/90 via-ink/50 to-transparent px-4 pb-4 pt-12 text-center"
                >
                  <h3 className="display text-xl text-paper sm:text-2xl">{slide.title}</h3>
                  <p className="mt-1 text-xs text-paper/80 sm:text-sm">{slide.subtitle}</p>
                  <Link
                    to="/about"
                    className="pointer-events-auto mt-3 inline-flex rounded-full bg-ink/85 px-4 py-1.5 text-xs font-semibold text-paper ring-1 ring-paper/25 backdrop-blur transition hover:bg-amber hover:text-ink hover:ring-amber"
                  >
                    Explore the plant
                  </Link>
                </motion.div>
              )}
            </motion.div>
          );
        })}

        {/* Prev / Next edge buttons */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous plant photo"
          className="absolute left-3 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-ink/75 text-paper ring-1 ring-paper/20 backdrop-blur transition hover:bg-amber hover:text-ink sm:left-5"
        >
          ←
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next plant photo"
          className="absolute right-3 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-ink/75 text-paper ring-1 ring-paper/20 backdrop-blur transition hover:bg-amber hover:text-ink sm:right-5"
        >
          →
        </button>
      </div>

      {/* Dot indicators */}
      <div className="relative z-20 mt-6 flex items-center justify-center gap-2">
        {PLANT_SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show ${slide.title}`}
            aria-current={index === active ? "true" : undefined}
            className={`h-2 rounded-full transition-all ${
              index === active ? "w-6 bg-amber" : "w-2 bg-paper/30 hover:bg-paper/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

