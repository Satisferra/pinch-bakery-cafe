import MapEmbed from "@/components/MapEmbed";
import HoursWidget from "@/components/HoursWidget";
import DeliveryLinks from "@/components/DeliveryLinks";
import { location } from "@/data/menu";

export const metadata = {
  title: "Find Us | Pinch Bakery Cafe Memphis",
  description:
    "Pinch Bakery Cafe is at 258 Bethel Ave, Memphis TN 38107 — 1 block from St. Jude Children's Research Hospital. Open daily 8am–4pm. Also on DoorDash and Uber Eats.",
  openGraph: {
    title: "Find Pinch | 258 Bethel Ave, Memphis TN",
    description: "In the Pinch District, 1 block from St. Jude. Open daily 8am–4pm. Street parking available.",
  },
};

export default function FindUsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">
          Location
        </p>
        <h1 className="font-display text-5xl sm:text-6xl text-espresso">Find us.</h1>
      </div>

      {/* Map + info grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Map */}
        <MapEmbed />

        {/* Info sidebar */}
        <div className="space-y-8">
          {/* Address */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">
              Address
            </p>
            <p className="text-espresso font-semibold">{location.fullAddress}</p>
            <p className="text-espresso/60 text-sm mt-1">
              Pinch District, Uptown Memphis. 1 block from St. Jude Children&apos;s Research Hospital.
            </p>
          </div>

          {/* Parking */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">
              Parking
            </p>
            <p className="text-espresso/70 text-sm leading-relaxed">
              Street parking is available on Bethel Ave and surrounding blocks. Typically easy to find before 11am. Busier at peak lunch hour (11:30am–1pm).
            </p>
          </div>

          {/* Hours */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">
              Hours
            </p>
            <HoursWidget />
          </div>
        </div>
      </div>

      {/* Delivery */}
      <div className="border-t border-warmgray pt-10">
        <DeliveryLinks />
      </div>
    </div>
  );
}
