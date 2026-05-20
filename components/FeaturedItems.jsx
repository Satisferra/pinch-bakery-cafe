import Link from "next/link";

// Three highlighted menu items on the homepage
const featured = [
  {
    name: "The Memphis",
    description: "Smoked turkey, cheddar, pickles, hot honey, coleslaw — a Southern twist on a Scandinavian ciabatta.",
    price: "$13",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&q=80",
    alt: "The Memphis signature ciabatta sandwich",
    badge: "Signature",
  },
  {
    name: "Grilled Chicken Grain Bowl",
    description: "Farro or quinoa, grilled chicken, roasted veg, greens, tahini drizzle.",
    price: "$13",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    alt: "Grain bowl with grilled chicken",
    badge: null,
  },
  {
    name: "Cold Brew",
    description: "Slow-steeped 18 hours. Served over ice. Clean, strong, smooth.",
    price: "$5.50",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80",
    alt: "Cold brew coffee on ice",
    badge: null,
  },
];

export default function FeaturedItems() {
  return (
    <section className="bg-warmgray py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-2 text-center">
          From the menu
        </p>
        <h2 className="font-display text-4xl sm:text-5xl text-espresso text-center mb-12">
          A few favourites.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featured.map((item) => (
            <div key={item.name} className="bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                {item.badge && (
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-terracotta bg-terracotta/10 px-2 py-0.5 rounded-full mb-2">
                    {item.badge}
                  </span>
                )}
                <h3 className="font-display text-xl text-espresso mb-1">{item.name}</h3>
                <p className="text-sm text-espresso/60 mb-3 leading-relaxed">{item.description}</p>
                <p className="font-semibold text-espresso">{item.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/menu"
            className="inline-block border-2 border-espresso text-espresso font-semibold px-8 py-3 rounded-full hover:bg-espresso hover:text-cream transition-colors"
          >
            Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
