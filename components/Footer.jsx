import Link from "next/link";
import { location, hours } from "@/data/menu";

// Site footer — address, hours, delivery links
export default function Footer() {
  return (
    <footer className="bg-espresso text-cream mt-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <p className="font-display text-2xl mb-1">Pinch</p>
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">Bakery Cafe</p>
          <p className="text-sm text-cream/70 leading-relaxed">
            Ciabatta sandwiches, bowls, and quality coffee.<br />
            258 Bethel Ave, Memphis TN 38107.<br />
            Halal only. Open daily.
          </p>
        </div>

        {/* Hours */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">Hours</p>
          <p className="text-sm text-cream/80">Monday – Sunday</p>
          <p className="text-sm text-cream/80">8:00 AM – 4:00 PM</p>
        </div>

        {/* Links */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">Order online</p>
          <div className="flex flex-col gap-2">
            <a
              href={location.doordash}
              className="text-sm text-cream/80 hover:text-terracotta transition-colors"
            >
              DoorDash
            </a>
            <a
              href={location.ubereats}
              className="text-sm text-cream/80 hover:text-terracotta transition-colors"
            >
              Uber Eats
            </a>
          </div>
          <div className="flex flex-col gap-2 mt-4">
            <Link href="/menu" className="text-sm text-cream/80 hover:text-terracotta transition-colors">Menu</Link>
            <Link href="/find-us" className="text-sm text-cream/80 hover:text-terracotta transition-colors">Find Us</Link>
            <Link href="/contact" className="text-sm text-cream/80 hover:text-terracotta transition-colors">Contact</Link>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10 py-4 text-center">
        <p className="text-xs text-cream/40">© {new Date().getFullYear()} Pinch Bakery Cafe, Memphis</p>
      </div>
    </footer>
  );
}
