import MenuCard from "./MenuCard";

// One full category section on the /menu page
// Accepts a category object from data/menu.js
export default function MenuCategory({ category }) {
  const { id, name, description, items } = category;

  return (
    <section id={id} className="mb-12 scroll-mt-24">
      <div className="mb-6">
        <h2 className="font-display text-3xl sm:text-4xl text-espresso mb-1">{name}</h2>
        {description && (
          <p className="text-sm text-espresso/60">{description}</p>
        )}
      </div>
      <div>
        {items.map((item) => (
          <MenuCard key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}
