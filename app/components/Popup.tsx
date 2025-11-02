"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { X } from "lucide-react";

type PopupProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  variant?: "success" | "error" | "info";
  autoCloseMs?: number;
};

const stylesByVariant: Record<
  NonNullable<PopupProps["variant"]>,
  { ring: string; bg: string; text: string; iconBg: string }
> = {
  success: {
    ring: "ring-emerald-500/40",
    bg: "bg-emerald-600",
    text: "text-emerald-100",
    iconBg: "bg-emerald-500",
  },
  error: {
    ring: "ring-rose-500/40",
    bg: "bg-rose-600",
    text: "text-rose-100",
    iconBg: "bg-rose-500",
  },
  info: {
    ring: "ring-cyan-500/40",
    bg: "bg-cyan-600",
    text: "text-cyan-100",
    iconBg: "bg-cyan-500",
  },
};

export default function Popup({
  open,
  onClose,
  title = "تم",
  message = "تمت العملية بنجاح.",
  variant = "success",
  autoCloseMs = 2200,
}: PopupProps) {
  // إغلاق تلقائي
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onClose, autoCloseMs);
    return () => clearTimeout(t);
  }, [open, autoCloseMs, onClose]);

  const s = stylesByVariant[variant];

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-modal="true"
          className="fixed inset-0 z-[60] grid place-items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* خلفية شفافة */}
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          {/* الصندوق */}
          <motion.div
            initial={{ y: 24, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 16, scale: 0.98, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            className={`relative mx-4 w-[92%] max-w-md rounded-2xl ${s.bg} ${s.text} shadow-2xl ring-1 ${s.ring}`}
          >
            <div className="p-5 pr-12">
              <div className="flex items-start gap-3">
                <span className={`h-8 w-8 shrink-0 rounded-full ${s.iconBg} grid place-items-center`}>
                  {/* أيقونة بسيطة */}
                  {variant === "success" ? "✓" : variant === "error" ? "!" : "i"}
                </span>
                <div className="space-y-1">
                  <h3 className="font-semibold text-base">{title}</h3>
                  <p className="text-sm/6 opacity-95">{message}</p>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="إغلاق"
              className="absolute top-3 left-3 rounded-lg p-1.5 text-white/80 hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
