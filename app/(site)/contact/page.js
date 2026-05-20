import ContactForm from "@/components/ContactForm";
import HoursWidget from "@/components/HoursWidget";

export const metadata = {
  title: "Contact | Pinch Memphis",
  description:
    "Get in touch with Pinch café in Memphis. For orders, visit us in person or use DoorDash and Uber Eats. Open daily 8am–4pm.",
  openGraph: {
    title: "Contact Pinch | Memphis Café",
    description: "Reach out to the team at Pinch. 258 Bethel Ave, Memphis TN.",
  },
};

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      {/* Header */}
      <div className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">
          Get in touch
        </p>
        <h1 className="font-display text-5xl sm:text-6xl text-espresso">Contact.</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form */}
        <div>
          <p className="text-espresso/70 mb-8 leading-relaxed">
            For general enquiries, partnerships, or catering questions. For food orders, visit us in person or order via DoorDash or Uber Eats.
          </p>
          <ContactForm />
        </div>

        {/* Info */}
        <div className="space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">
              Visit us
            </p>
            <p className="font-semibold text-espresso">258 Bethel Ave</p>
            <p className="text-espresso/60 text-sm">Memphis TN 38107</p>
            <p className="text-espresso/60 text-sm mt-1">
              Pinch District, Uptown Memphis
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-3">
              Hours
            </p>
            <HoursWidget compact />
          </div>

          <div className="bg-warmgray rounded-2xl p-6">
            <p className="text-sm font-semibold text-espresso mb-2">Response time</p>
            <p className="text-sm text-espresso/60 leading-relaxed">
              We aim to respond within 48 hours on business days. For urgent matters, visit us in person during opening hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
