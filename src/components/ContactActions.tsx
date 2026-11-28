import { site } from "../config";
import { t } from "../data/text";

export default function ContactActions({ carName }: { carName?: string }) {
  const msg = encodeURIComponent(carName ? `Hello, I am interested in the ${carName}.` : "Hello, I would like to ask about your cars.");
  const base = "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors";
  return (
    <div className="flex flex-wrap gap-3">
      <a href={`https://wa.me/${site.whatsapp}?text=${msg}`} target="_blank" rel="noreferrer" className={`${base} bg-highland text-paper hover:bg-ink`}>{t.contact.whatsapp}</a>
      <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={`${base} border border-ink/30 hover:bg-ink hover:text-paper`}>{t.contact.call}</a>
    </div>
  );
}
