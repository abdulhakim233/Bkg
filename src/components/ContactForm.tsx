import { useState, type FormEvent } from "react";
import { site } from "../config";
import { t } from "../data/text";

// Opens the visitor's email app with the details filled in.
// Later, post to your FeathersJS API instead and store the inquiry in MongoDB.
export default function ContactForm({ carName = "" }: { carName?: string }) {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `Name: ${f.get("name")}\nPhone: ${f.get("phone")}\nCar: ${f.get("car")}\n\n${f.get("message")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Inquiry: " + (f.get("car") || "BKG"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const field = "mt-1 w-full rounded-lg border border-ink/25 bg-white/60 px-4 py-3 outline-none focus:border-highland";
  return (
    <form onSubmit={submit} className="grid gap-4">
      <label className="text-sm font-medium">{t.contact.name}<input required name="name" className={field} /></label>
      <label className="text-sm font-medium">{t.contact.phone}<input required name="phone" inputMode="tel" className={field} /></label>
      <label className="text-sm font-medium">{t.contact.car}<input name="car" defaultValue={carName} className={field} /></label>
      <label className="text-sm font-medium">{t.contact.message}<textarea name="message" rows={4} className={field} /></label>
      <button className="justify-self-start rounded-full bg-ink px-7 py-3 text-sm font-semibold text-paper hover:bg-highland">{t.contact.send}</button>
      {sent && <p role="status" className="text-sm text-highland">Your email app should open now. If it did not, call us instead.</p>}
    </form>
  );
}
