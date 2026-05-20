import { MapPin } from "lucide-react";
import { location } from "@/data/menu";

// Google Maps embed for the Find Us page
export default function MapEmbed() {
  return (
    <div className="rounded-2xl overflow-hidden border border-warmgray">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3262.4!2d-90.0478!3d35.1595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87d57da2a59e5e8f%3A0x0!2s258+Bethel+Ave%2C+Memphis%2C+TN+38107!5e0!3m2!1sen!2sus!4v1"
        width="100%"
        height="360"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Pinch location — 258 Bethel Ave, Memphis TN"
      />
      <div className="p-4 bg-warmgray flex items-start gap-3">
        <MapPin size={18} className="text-terracotta mt-0.5 shrink-0" />
        <div>
          <p className="font-semibold text-espresso text-sm">{location.fullAddress}</p>
          <p className="text-xs text-espresso/60 mt-0.5">Pinch District, Uptown Memphis</p>
        </div>
      </div>
    </div>
  );
}
