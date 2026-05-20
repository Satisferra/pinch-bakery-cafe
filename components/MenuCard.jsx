// Single menu item card — name, description, price, optional badge
// Used on /menu page inside MenuCategory

const badgeStyles = {
  signature: "bg-terracotta/10 text-terracotta",
  vegetarian: "bg-sage/20 text-sage",
  new: "bg-espresso/10 text-espresso",
};

const badgeLabels = {
  signature: "Signature",
  vegetarian: "Vegetarian",
  new: "New",
};

export default function MenuCard({ item }) {
  const { name, description, price, priceNote, badge } = item;

  return (
    <div className="flex justify-between items-start gap-4 py-4 border-b border-warmgray last:border-0">
      <div className="flex-1">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <h3 className="font-semibold text-espresso text-base">{name}</h3>
          {badge && (
            <span
              className={`text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${badgeStyles[badge]}`}
            >
              {badgeLabels[badge]}
            </span>
          )}
        </div>
        <p className="text-sm text-espresso/60 leading-relaxed">{description}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="font-semibold text-espresso">${priceNote || price}</p>
      </div>
    </div>
  );
}
