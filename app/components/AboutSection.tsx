"use client";
import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-28 relative w-full overflow-hidden py-24 px-6 flex flex-col items-center justify-center text-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950"
    >
      {/* خلفية متدرجة خفيفة ومحسّنة */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_50%_at_50%_0%,rgba(34,211,238,0.12),transparent_60%)]"
        initial={{ opacity: 0.6, scale: 1 }}
        animate={{ opacity: [0.6, 0.8, 0.6], scale: [1, 1.02, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "opacity, transform" }}
      />

      {/* المحتوى */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.6 }}
          className="text-3xl md:text-5xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400"
        >
          من نحن
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          viewport={{ once: true, amount: 0.6 }}
          className="text-gray-300 text-lg md:text-xl leading-relaxed mb-5"
        >
          <strong className="text-cyan-400">FXVOODOO</strong> ليست مجرد منصة تداول؛
          بل رؤية تجمع بين التحليل الذكي والانضباط في اتخاذ القرار. نؤمن أن النجاح
          في الأسواق هو نتاج استراتيجية دقيقة، وتخطيط محكم، ومتابعة علمية مستمرة.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          viewport={{ once: true, amount: 0.6 }}
          className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8"
        >
          نحن فريق من المتداولين والمحللين المحترفين نشارك نتائجنا وتجاربنا الحقيقية
          بشفافية. هدفنا بناء مجتمع تداول واعٍ يمزج بين العلم والانضباط لتحقيق الحرية
          المالية بثقة.
        </motion.p>

        {/* نقاط قوة / أرقام قصيرة */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Stat title="+5 سنوات" note="خبرة فعلية" />
          <Stat title="+300" note="صفقة موثّقة" />
          <Stat title="انضباط" note="استراتيجيات واضحة" />
          <Stat title="شفافية" note="نتائج حقيقية" />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true, amount: 0.6 }}
          className="text-cyan-400 text-xl font-semibold"
        >
          FXVOODOO — التداول بذكاء، لا بالعاطفة.
        </motion.p>
      </div>

      {/* توهج سفلي خفيف */}
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-cyan-500/10 rounded-full blur-[110px]"
        animate={{ y: [0, -18, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform" }}
      />
    </section>
  );
}

/* عنصر صغير للإحصائيات */
function Stat({ title, note }: { title: string; note: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.45 }}
      className="rounded-xl border border-white/10 bg-white/5 px-4 py-5"
    >
      <div className="text-cyan-400 text-lg md:text-xl font-bold">{title}</div>
      <div className="text-gray-300 text-sm mt-1">{note}</div>
    </motion.div>
  );
}
