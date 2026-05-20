export const metadata = {
  title: "About | Pinch Bakery Cafe Memphis",
  description:
    "The story behind Pinch Bakery Cafe — a Scandinavian-inspired bakery café in the heart of the Pinch District, Memphis TN. Halal only, quality ingredients, welcoming to everyone.",
  openGraph: {
    title: "About Pinch Bakery Cafe | Memphis",
    description: "A fresh concept for an underserved neighbourhood. Quality food, honest prices, welcoming to everyone.",
  },
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero image */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=1400&q=80"
          alt="Café interior with warm lighting"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-espresso/50 flex items-end">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10 w-full">
            <h1 className="font-display text-5xl sm:text-6xl text-cream">Our story.</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="space-y-8 text-espresso/80 text-lg leading-relaxed">
          <p>
            Pinch Bakery Cafe sits at 258 Bethel Ave in the Pinch District, a neighbourhood in the middle of its own revival. One block from St. Jude Children&apos;s Research Hospital, a short walk from the Pyramid, in the middle of one of the most historic parts of Memphis.
          </p>

          <p>
            And until now, there was nowhere here to get a proper lunch.
          </p>

          <p>
            We wanted to change that. Not with another fast food concept, not with another BBQ joint, but with something that felt genuinely different. The kind of café you find in the neighbourhoods of Malmö or Copenhagen — where the food is simple, the ingredients are good, and you actually want to sit for a bit.
          </p>

          <p>
            The menu reflects that. Ciabatta sandwiches with real ingredients. Fresh grain bowls. A salad that tastes like someone cared. Espresso done properly. Cold brew steeped overnight.
          </p>

          <p>
            Everything is halal. No pork, no alcohol. That was a starting point for us, not a compromise — it opens the door for more of Memphis to walk through it.
          </p>

          <p className="font-semibold text-espresso">
            We are open seven days a week, 8am to 4pm. Come in.
          </p>
        </div>

        {/* Values */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: "Halal only", detail: "All proteins from certified halal suppliers. No pork, no alcohol. Always." },
            { label: "Honest pricing", detail: "Quality food at prices that work for the neighbourhood. Nothing on the menu over $15." },
            { label: "Welcoming to everyone", detail: "Hospital staff, locals, tourists, families. You belong here." },
          ].map((value) => (
            <div key={value.label} className="bg-warmgray rounded-2xl p-6">
              <p className="font-semibold text-espresso mb-2">{value.label}</p>
              <p className="text-sm text-espresso/60 leading-relaxed">{value.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
