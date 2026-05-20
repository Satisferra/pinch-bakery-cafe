import { location } from "@/data/menu";

// DoorDash and Uber Eats order buttons
// Update the doordash and ubereats URLs in data/menu.js when listings go live
export default function DeliveryLinks() {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-4">
        Order for delivery
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <a
          href={location.doordash}
          className="flex-1 flex items-center justify-center gap-2 bg-espresso text-cream font-semibold py-3 px-6 rounded-full hover:bg-espresso/90 transition-colors text-sm"
        >
          DoorDash
        </a>
        <a
          href={location.ubereats}
          className="flex-1 flex items-center justify-center gap-2 border-2 border-espresso text-espresso font-semibold py-3 px-6 rounded-full hover:bg-espresso hover:text-cream transition-colors text-sm"
        >
          Uber Eats
        </a>
      </div>
      <p className="text-xs text-espresso/50 mt-3">
        Delivery via DoorDash and Uber Eats. Estimated 30–40 min.
      </p>
    </div>
  );
}
