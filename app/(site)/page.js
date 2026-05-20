import HeroSection from "@/components/HeroSection";
import ConceptStatement from "@/components/ConceptStatement";
import FeaturedItems from "@/components/FeaturedItems";
import HoursWidget from "@/components/HoursWidget";
import Link from "next/link";

export const metadata = {
  title: "Pinch Bakery Cafe | Ciabatta Sandwiches, Bowls & Coffee — Memphis TN",
  description:
    "Pinch Bakery Cafe is a Scandinavian-inspired café at 258 Bethel Ave in the Pinch District, Memphis. Ciabatta sandwiches, grain bowls, quality espresso. Halal only. Open daily 8am–4pm.",
  openGraph: {
    title: "Pinch Bakery Cafe | Memphis",
    description: "Ciabatta sandwiches, grain bowls, and quality espresso in the Pinch District. Open daily 8am–4pm.",
    url: "https://www.pinchbakerymemphis.com",
    siteName: "Pinch Bakery Cafe",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <HeroSection
        headline={"Not your usual\nMemphis lunch."}
        subline="Ciabatta sandwiches, grain bowls, and quality espresso. Halal only. Open daily 8am–4pm in the Pinch District."
        ctaText="View Menu"
        ctaHref="/menu"
        imageSrc="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1400&q=80"
        imageAlt="Café counter with bagels and coffee at Pinch, Memphis"
      />

      {/* Concept statement */}
      <ConceptStatement />

      {/* Featured items */}
      <FeaturedItems />

      {/* Hours + Instagram CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-4">
            Hours
          </p>
          <h2 className="font-display text-3xl text-espresso mb-6">
            We are open every day.
          </h2>
          <HoursWidget compact />
          <Link
            href="/find-us"
            className="inline-block mt-6 text-sm font-semibold text-terracotta hover:underline"
          >
            Get directions →
          </Link>
        </div>

        <div className="bg-warmgray rounded-2xl p-8 text-center">
          <p className="font-display text-2xl text-espresso mb-3">Follow along.</p>
          <p className="text-espresso/70 text-sm mb-5">
            Daily specials, new items, and a look behind the counter.
          </p>
          <a
            href="#"
            className="inline-block bg-espresso text-cream font-semibold px-6 py-3 rounded-full text-sm hover:bg-espresso/90 transition-colors"
          >
            Instagram — @pinchbakerymemphis
          </a>
        </div>
      </section>
    </>
  );
}
