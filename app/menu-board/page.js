"use client";

import { useState, useEffect } from "react";
import { menu } from "@/data/menu";

// In-store digital menu board
// Display on a TV or tablet in full-screen mode
// Auto-rotates through menu categories every 12 seconds

export default function MenuBoardPage() {
  const categories = menu.categories;
  const [activeIndex, setActiveIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState("");

  // Rotate categories every 12 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % categories.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [categories.length]);

  // Live clock — updates every second
  useEffect(() => {
    function tick() {
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
      );
    }
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const category = categories[activeIndex];

  // Split items into two columns for readability
  const half = Math.ceil(category.items.length / 2);
  const leftCol = category.items.slice(0, half);
  const rightCol = category.items.slice(half);

  return (
    <div className="fixed inset-0 bg-espresso text-cream flex flex-col overflow-hidden select-none">
      {/* Top bar — café name + category indicator + clock */}
      <div className="flex items-center justify-between px-10 py-6 border-b border-cream/10">
        <span className="font-display text-4xl tracking-wide leading-none">
          Pinch<span className="block text-xs font-sans font-semibold uppercase tracking-widest text-terracotta">Bakery Cafe</span>
        </span>

        {/* Category dots */}
        <div className="flex gap-3">
          {categories.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                i === activeIndex ? "bg-terracotta scale-125" : "bg-cream/30"
              }`}
            />
          ))}
        </div>

        <span className="text-2xl text-cream/70 font-mono tabular-nums">
          {currentTime}
        </span>
      </div>

      {/* Category heading */}
      <div className="px-10 pt-8 pb-4">
        <h2 className="font-display text-6xl text-terracotta leading-none">
          {category.name}
        </h2>
        {category.description && (
          <p className="text-cream/50 text-lg mt-1">{category.description}</p>
        )}
      </div>

      {/* Menu items — two columns */}
      <div className="flex-1 px-10 pb-6 grid grid-cols-2 gap-x-12 overflow-hidden">
        {[leftCol, rightCol].map((col, colIdx) => (
          <div key={colIdx} className="space-y-5 pt-4">
            {col.map((item) => (
              <div key={item.name} className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <p className="text-2xl font-semibold leading-snug">{item.name}</p>
                  <p className="text-cream/50 text-base leading-snug mt-0.5 line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <p className="text-2xl font-bold text-terracotta shrink-0">
                  ${item.priceNote || item.price}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-10 py-5 bg-cream/5 border-t border-cream/10">
        <p className="text-cream/50 text-lg">258 Bethel Ave, Memphis TN</p>
        <p className="text-2xl font-semibold text-cream tracking-wide">
          Order at the counter
        </p>
        <p className="text-cream/50 text-lg">Open daily 8am – 4pm</p>
      </div>
    </div>
  );
}
