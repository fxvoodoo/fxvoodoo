// app/page.tsx
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import ResultsShowcase from "./components/ResultsShowcase";
import AboutSection from "./components/AboutSection";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative z-10 flex flex-col items-center text-center px-6 pt-8 pb-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold text-cyan-400 mb-4"
        >
          مرحبًا بك في FX-voodoo
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7, ease: "easeOut" }}
          className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-8"
        >
          أدوات متقدمة، بيانات فورية، وتنفيذ سريع —{" "}
          <span className="text-cyan-400 font-semibold">FX-voodoo</span>{" "}
          تجعل قراراتك الاستثمارية أدق وأذكى.
        </motion.p>

        <Link href="/contact" aria-label="اذهب إلى صفحة التواصل">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 font-semibold text-white shadow-lg hover:shadow-cyan-500/30 transition-all duration-300"
          >
            ابدأ التداول الآن
          </motion.span>
        </Link>
      </section>

      {/* نتائجنا */}
      <section className="px-6 pb-6">
        <ResultsShowcase />
      </section>

      {/* من نحن */}
      <AboutSection />
    </>
  );
}
