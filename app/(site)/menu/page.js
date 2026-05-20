import MenuCategory from "@/components/MenuCategory";
import { menu } from "@/data/menu";

export const metadata = {
  title: "Menu | Pinch Bakery Cafe Memphis",
  description:
    "Full menu at Pinch Bakery Cafe — ciabatta sandwiches, grain bowls, salads, espresso, cold brew, fresh juices. Halal only. 258 Bethel Ave, Memphis TN.",
  openGraph: {
    title: "Menu | Pinch Bakery Cafe Memphis",
    description: "Ciabatta sandwiches, bowls, salads, and drinks. Halal only. Open daily 8am–4pm.",
  },
};

export default function MenuPage() {
  const { categories } = menu;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">
          Halal only
        </p>
        <h1 className="font-display text-5xl sm:text-6xl text-espresso mb-4">The Menu.</h1>
        <p className="text-espresso/60 text-lg max-w-xl">
          Simple, honest food made with good ingredients. All proteins are from certified halal suppliers.
        </p>
      </div>

      {/* Sticky category nav */}
      <nav className="sticky top-16 z-40 bg-cream/95 backdrop-blur-sm border-b border-warmgray mb-10 -mx-4 sm:-mx-6 px-4 sm:px-6 overflow-x-auto">
        <div className="flex gap-6 py-3 min-w-max">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="text-sm font-semibold text-espresso/60 hover:text-terracotta transition-colors whitespace-nowrap"
            >
              {cat.name}
            </a>
          ))}
        </div>
      </nav>

      {/* All categories */}
      {categories.map((category) => (
        <MenuCategory key={category.id} category={category} />
      ))}

      {/* Footer note */}
      <div className="mt-8 p-4 bg-warmgray rounded-xl text-sm text-espresso/60">
        All sandwiches are served on toasted ciabatta, made to order. Ask staff about allergens. Prices may vary. Menu subject to change.
      </div>
    </div>
  );
}
