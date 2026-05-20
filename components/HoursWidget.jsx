import { Clock } from "lucide-react";
import { hours } from "@/data/menu";

// Day-by-day hours display with open/closed indicator for today
export default function HoursWidget({ compact = false }) {
  const today = new Date()
    .toLocaleDateString("en-US", { weekday: "long" })
    .toLowerCase();

  const days = Object.entries(hours);

  if (compact) {
    // Short version used on homepage and Find Us sidebar
    return (
      <div className="flex items-start gap-3">
        <Clock size={18} className="text-terracotta mt-0.5 shrink-0" />
        <div>
          <p className="font-semibold text-espresso text-sm">Monday – Sunday</p>
          <p className="text-espresso/70 text-sm">8:00 AM – 4:00 PM</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {days.map(([day, { open, close }]) => {
        const isToday = day === today;
        return (
          <div
            key={day}
            className={`flex justify-between text-sm py-1 border-b border-warmgray last:border-0 ${
              isToday ? "font-semibold text-espresso" : "text-espresso/70"
            }`}
          >
            <span className="capitalize flex items-center gap-2">
              {day}
              {isToday && (
                <span className="text-xs bg-terracotta text-cream px-2 py-0.5 rounded-full">
                  Today
                </span>
              )}
            </span>
            <span>
              {open} – {close}
            </span>
          </div>
        );
      })}
    </div>
  );
}
