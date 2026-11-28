import { t } from "../data/text";
import Photo from "../components/Photo";
import Reveal from "../components/Reveal";

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-16">
      <h1 className="display text-5xl md:text-7xl">{t.about.title}</h1>
      <Reveal className="mt-10 grid gap-10 md:grid-cols-2">
        <p className="max-w-prose text-lg text-ink/80">{t.about.body}</p>
        <div className="aspect-[4/3] overflow-hidden rounded-xl"><Photo alt="Factory interior" tone="#4a4f57" /></div>
      </Reveal>
      <Reveal className="mt-6 grid gap-4 md:grid-cols-3">
        {["Assembly line", "Quality control", "Engineering"].map((c, i) => (
          <figure key={c}><div className="aspect-[3/4] overflow-hidden rounded-xl"><Photo alt={c} tone={["#6b4e2e", "#2c4a63", "#1f5b3a"][i]} /></div><figcaption className="mt-2 text-sm text-ink/60">{c}</figcaption></figure>
        ))}
      </Reveal>
    </section>
  );
}
