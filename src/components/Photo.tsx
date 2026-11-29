// Shows a real photo when given, otherwise a simple placeholder panel.
export default function Photo({ src, alt, tone = "#1f5b3a", fit = "cover", className = "" }: { src?: string; alt: string; tone?: string; fit?: "cover" | "contain"; className?: string }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={`h-full w-full ${fit === "contain" ? "bg-white object-contain p-2" : "object-cover"} ${className}`} />;
  return (
    <div role="img" aria-label={alt} className={`relative h-full w-full overflow-hidden ${className}`} style={{ background: `linear-gradient(160deg, ${tone}, #0f1713)` }}>
      <svg viewBox="0 0 400 160" className="absolute inset-x-0 bottom-[12%] mx-auto w-[78%] text-white/25" fill="currentColor" aria-hidden>
        <path d="M20 110c0-12 6-20 18-24l50-12 40-34c6-5 12-7 20-7h90c9 0 16 3 22 9l36 32 52 10c12 3 18 10 18 22v14H20z" />
        <circle cx="105" cy="118" r="26" fill="#0f1713" /><circle cx="105" cy="118" r="12" />
        <circle cx="305" cy="118" r="26" fill="#0f1713" /><circle cx="305" cy="118" r="12" />
      </svg>
    </div>
  );
}
