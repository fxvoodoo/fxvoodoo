"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Item = {
  src: string;              
  type: "image" | "video";
  caption?: string;         
  badge?: "profit" | "video";
};

const items: Item[] = [
  { src: "/results/pc1.jpg", type: "image", caption: "FXVOODOO", badge: "profit" },
  { src: "/results/pc2.jpg", type: "image", caption: "FXVOODOO", badge: "profit" },
  { src: "/results/vd1.mp4", type: "video", caption: "FXVOODOO", badge: "video" },
  { src: "/results/pc3.jpg", type: "image", caption: "FXVOODOO", badge: "profit" },
  { src: "/results/pc4.jpg", type: "image", caption: "FXVOODOO", badge: "profit" },
  { src: "/results/pc5.jpg", type: "image", caption: "FXVOODOO", badge: "profit" },
];

export default function ResultsShowcase() {
  const [active, setActive] = useState<number | null>(null);

  const handleKey = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setActive(null);
  }, []);
  useEffect(() => {
    if (active === null) return;
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [active, handleKey]);

  return (
    <section className="w-full max-w-6xl mx-auto px-6 mt-12">
      <div className="text-center mb-6">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-extrabold"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
            بعض من نتائجنا
          </span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-3 h-[3px] w-24 origin-center rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
        />
      </div>

      {/* شبكة البطاقات */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((it, i) => (
          <motion.button
            key={i}
            onClick={() => setActive(i)}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="group relative rounded-2xl p-[2px] bg-gradient-to-r from-cyan-500/40 to-blue-600/40 hover:from-cyan-500/60 hover:to-blue-600/60 transition"
          >
            <div className="relative rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10">
              {it.badge && (
                <span
                  className={`absolute top-2 right-2 z-10 text-[11px] px-2 py-1 rounded-full ${
                    it.badge === "profit"
                      ? "bg-emerald-500/90 text-white"
                      : "bg-rose-500/90 text-white"
                  }`}
                >
                  {it.badge === "profit" ? "📈 Profit" : "🎥 Video"}
                </span>
              )}

              {it.type === "image" ? (
                <img
                  src={it.src}
                  alt={it.caption ?? "Result"}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              ) : (
                <video
                  src={it.src}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  muted
                  playsInline
                  loop
                  preload="metadata"
                  controls
                />
              )}

              <div className="absolute bottom-0 left-0 right-0 p-3 text-sm text-white/95 bg-gradient-to-t from-black/60 to-transparent text-center font-semibold">
                FXVOODOO
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Popup للعرض المكبّر */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-black/70 backdrop-blur-sm p-4 overflow-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.96, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.98, y: 8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="relative w-full max-w-5xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="rounded-2xl border border-white/15 bg-black/60 shadow-2xl p-3 md:p-4">
                <button
                  onClick={() => setActive(null)}
                  className="absolute -top-3 -left-3 z-10 rounded-full bg-white/15 hover:bg-white/25 text-white px-3 py-1"
                >
                  إغلاق
                </button>

                <div className="w-full flex items-center justify-center">
                  {items[active].type === "image" ? (
                    <img
                      src={items[active].src}
                      alt="FXVOODOO"
                      className="max-w-[90vw] max-h-[80vh] w-auto h-auto object-contain rounded-xl"
                    />
                  ) : (
                    <video
                      src={items[active].src}
                      controls
                      playsInline
                      className="max-w-[90vw] max-h-[80vh] w-auto h-auto object-contain rounded-xl"
                    />
                  )}
                </div>

                <div className="mt-3 text-center text-sm text-cyan-400 font-semibold">
                  FXVOODOO
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
