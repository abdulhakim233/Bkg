import { t } from "../data/text";
import Photo from "../components/Photo";
import Reveal from "../components/Reveal";

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-16">
      <h1 className="display text-5xl md:text-7xl">{t.about.title}</h1>
      <Reveal className="mt-10 grid gap-10 md:grid-cols-2">
        <p className="max-w-prose text-lg text-ink/80">{t.about.body}</p>
        <div className="aspect-[4/3] overflow-hidden rounded-xl"><Photo src="/images/plant/factory-floor.jpg" alt="Factory interior" tone="#4a4f57" /></div>
      </Reveal>
      <Reveal className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          { label: "Assembly line", src: "/images/plant/bus-assembly.jpg", tone: "#6b4e2e" },
          { label: "EV production", src: "/images/plant/ev-vans-line.jpg", tone: "#2c4a63" },
          { label: "Engineering", src: "/images/plant/welding.jpg", tone: "#1f5b3a" },
        ].map((item) => (
          <figure key={item.label}>
            <div className="aspect-[4/3] overflow-hidden rounded-xl"><Photo src={item.src} alt={item.label} tone={item.tone} /></div>
            <figcaption className="mt-2 text-sm text-ink/60">{item.label}</figcaption>
          </figure>
        ))}
      </Reveal>
    </section>
  );
}
