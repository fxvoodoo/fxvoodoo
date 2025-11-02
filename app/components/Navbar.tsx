// app/components/Navbar.tsx
"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-40 bg-black/40 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-cyan-400">FX-voodoo</Link>

        <div className="flex gap-6 text-sm">
          <Link href="/" className="hover:text-cyan-400">الرئيسية</Link>
          {/* المهم: /#about وليس /about */}
          <Link href="/#about" className="hover:text-cyan-400">من نحن</Link>
          <Link href="/contact" className="hover:text-cyan-400">تواصل</Link>
        </div>
      </div>
    </nav>
  );
}
