import { t } from "../data/text";
import { site } from "../config";
import ContactActions from "../components/ContactActions";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-16 md:grid-cols-2">
      <div>
        <h1 className="display text-5xl md:text-7xl">{t.contact.title}</h1>
        <p className="mt-5 max-w-md text-lg text-ink/70">{t.contact.sub}</p>
        <div className="mt-8"><ContactActions /></div>
        <div className="mt-8 space-y-1.5 text-ink/70">
          <p className="font-medium text-ink">{site.address}</p>
          {site.phones.map((num) => (
            <p key={num}>
              <a href={`tel:${num.replace(/\s/g, "")}`} className="hover:text-ink">{num}</a>
            </p>
          ))}
          <p className="pt-1">
            <a href={`mailto:${site.email}`} className="font-medium text-highland hover:underline">{site.email}</a>
          </p>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
