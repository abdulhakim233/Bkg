import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { cars, VEHICLE_CATEGORIES, type VehicleCategory } from "../data/cars";
import { t } from "../data/text";
import Photo from "../components/Photo";

export default function Cars() {
  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get("category");
  const filter = VEHICLE_CATEGORIES.includes(param as VehicleCategory) ? (param as VehicleCategory) : "All";
  const types = ["All", ...VEHICLE_CATEGORIES] as const;
  const shown = cars.filter((c) => filter === "All" || c.type === filter);

  const [selectedSlug, setSelectedSlug] = useState<string>(shown[0]?.slug ?? "");

  useEffect(() => {
    if (!shown.some((c) => c.slug === selectedSlug)) {
      setSelectedSlug(shown[0]?.slug ?? "");
    }
  }, [filter, shown, selectedSlug]);

  const activeCar = shown.find((c) => c.slug === selectedSlug) ?? shown[0];
  const activeIndex = shown.findIndex((c) => c.slug === activeCar?.slug);

  const selectCategory = (next: string) => {
    if (next === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: next });
    }
  };

  const step = (dir: -1 | 1) => {
    if (shown.length <= 1) return;
    const nextIdx = (activeIndex + dir + shown.length) % shown.length;
    setSelectedSlug(shown[nextIdx].slug);
  };

  return (
    <section className="mx-auto max-w-6xl px-5 pt-10 pb-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-highland">BKG Lineup</p>
          <h1 className="display mt-1 text-4xl md:text-6xl">{filter === "All" ? t.lineup.title : filter}</h1>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {types.map((x) => {
            const count = x === "All" ? cars.length : cars.filter((c) => c.type === x).length;
            const active = filter === x;
            return (
              <button
                key={x}
                type="button"
                onClick={() => selectCategory(x)}
                aria-pressed={active}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active ? "text-paper" : "border border-ink/20 text-ink/80 hover:border-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cars-category-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                  />
                )}
                {x} <span className="ml-1 text-xs opacity-65">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeCar && (
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Main Preview */}
          <div className="relative overflow-hidden rounded-2xl border border-ink/10 bg-white/70 p-4 shadow-sm backdrop-blur sm:p-6 lg:col-span-8">
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-white">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCar.slug}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  className="h-full w-full"
                >
                  <Photo src={activeCar.image} alt={activeCar.name} tone={activeCar.tone} fit={activeCar.fit} />
                </motion.div>
              </AnimatePresence>

              {shown.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous vehicle"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/80 text-paper shadow transition hover:bg-ink"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next vehicle"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink/80 text-paper shadow transition hover:bg-ink"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-semibold">
                  <span className={activeCar.available ? "text-highland" : "text-ink/50"}>
                    {activeCar.available ? t.lineup.available : t.lineup.unavailable}
                  </span>
                  <span className="text-ink/30">·</span>
                  <span className="uppercase tracking-wider text-ink/60">{activeCar.type}</span>
                </div>
                <h2 className="display mt-1 text-2xl sm:text-3xl">{activeCar.name}</h2>
                <p className="mt-1.5 max-w-xl text-sm text-ink/70">{activeCar.description}</p>
              </div>
              <Link
                to={`/cars/${activeCar.slug}`}
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-highland"
              >
                View details →
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-ink/10 pt-4">
              {activeCar.specs.map((s) => (
                <div key={s.label} className="rounded-lg bg-paper px-3 py-1.5 text-xs">
                  <span className="text-ink/55">{s.label}: </span>
                  <span className="font-semibold text-ink">{s.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Model Selector List */}
          <div className="flex flex-col gap-3 lg:col-span-4">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-ink/55">
              <span>Select model ({shown.length})</span>
              {shown.length > 1 && <span>{activeIndex + 1} / {shown.length}</span>}
            </div>
            <div
              data-lenis-prevent
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:max-h-[540px] lg:overflow-y-auto lg:pr-1"
            >
              {shown.map((c) => {
                const isSelected = c.slug === activeCar.slug;
                return (
                  <motion.button
                    key={c.slug}
                    type="button"
                    onClick={() => setSelectedSlug(c.slug)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition ${
                      isSelected
                        ? "border-ink bg-white shadow-sm ring-1 ring-ink"
                        : "border-ink/15 bg-white/45 hover:border-ink/40 hover:bg-white/80"
                    }`}
                  >
                    <div className="aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-lg bg-white">
                      <Photo src={c.image} alt={c.name} tone={c.tone} fit={c.fit} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-ink">{c.name}</p>
                      <p className="truncate text-xs text-ink/60">{c.tagline}</p>
                      <span className={`mt-1 inline-block text-[11px] font-medium ${c.available ? "text-highland" : "text-ink/45"}`}>
                        {c.available ? t.lineup.available : t.lineup.unavailable}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
