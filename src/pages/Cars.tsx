import { useState } from "react";
import { cars } from "../data/cars";
import { t } from "../data/text";
import CarTile from "../components/CarTile";

export default function Cars() {
  const types = ["All", ...Array.from(new Set(cars.map((c) => c.type)))];
  const [filter, setFilter] = useState("All");
  const shown = cars.filter((c) => filter === "All" || c.type === filter);
  return (
    <section className="mx-auto max-w-6xl px-5 pt-16">
      <h1 className="display text-5xl md:text-7xl">{t.lineup.title}</h1>
      {types.length > 2 && (
        <div className="mt-8 flex gap-2" role="group" aria-label="Filter by type">
          {types.map((x) => (
            <button key={x} onClick={() => setFilter(x)} aria-pressed={filter === x} className={`rounded-full border px-4 py-1.5 text-sm ${filter === x ? "border-ink bg-ink text-paper" : "border-ink/30 hover:border-ink"}`}>{x}</button>
          ))}
        </div>
      )}
      <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
        {shown.map((c) => <CarTile key={c.slug} car={c} large />)}
      </div>
    </section>
  );
}
