// Two-column section: concept copy left, food image right
export default function ConceptStatement() {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* Copy */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-4">
          The Concept
        </p>
        <h2 className="font-display text-4xl sm:text-5xl text-espresso leading-tight mb-6">
          Something different for this neighbourhood.
        </h2>
        <p className="text-espresso/70 text-lg leading-relaxed mb-4">
          Pinch Bakery Cafe is a Scandinavian-style café in the heart of the Pinch District. Simple, honest food made with good ingredients — ciabatta sandwiches, fresh grain bowls, quality espresso.
        </p>
        <p className="text-espresso/70 text-lg leading-relaxed">
          We are halal only, built for hospital workers, locals, and anyone who wants a real lunch in a neighbourhood that deserves one.
        </p>
      </div>

      {/* Image */}
      <div className="rounded-2xl overflow-hidden aspect-square">
        <img
          src="https://images.unsplash.com/photo-1567521464027-f127ff144326?w=800&q=80"
          alt="Fresh bagel with toppings"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
