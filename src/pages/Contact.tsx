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
        <p className="mt-8 text-ink/70">{site.address}<br />{site.phone}<br />{site.email}</p>
      </div>
      <ContactForm />
    </section>
  );
}
