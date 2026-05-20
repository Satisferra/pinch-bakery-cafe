import Link from "next/link";

// Full-width hero — main headline, subline, and CTA
export default function HeroSection({
  headline = "Not your usual\nMemphis lunch.",
  subline = "Loaded bagels, grain bowls, and quality espresso. Halal only. Open daily 8am–4pm.",
  ctaText = "View Menu",
  ctaHref = "/menu",
  imageSrc = "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1400&q=80",
  imageAlt = "Fresh bagels and coffee at Pinch café",
}) {
  return (
    <section className="relative min-h-[85vh] flex items-end overflow-hidden">
      {/* Background image */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Gradient overlay — dark at bottom for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/40 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pb-16 sm:pb-24 w-full">
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl text-cream leading-tight whitespace-pre-line mb-4">
          {headline}
        </h1>
        <p className="text-cream/80 text-lg sm:text-xl max-w-xl mb-8">
          {subline}
        </p>
        <Link
          href={ctaHref}
          className="inline-block bg-terracotta text-cream font-semibold px-8 py-4 rounded-full hover:bg-terracotta/90 transition-colors text-base"
        >
          {ctaText}
        </Link>
      </div>
    </section>
  );
}
