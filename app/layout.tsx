// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: "FX-voodoo",
  description: "منصة أدوات تداول ونتائج احترافية.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
        <Navbar />
        {/* مهم: لا تضع أي شيء غير children هنا حتى لا تستبدل الصفحة */}
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
