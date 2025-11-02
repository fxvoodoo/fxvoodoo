export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/40">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-sm text-gray-300">
        <div>© {new Date().getFullYear()} FXVOODOO. جميع الحقوق محفوظة.</div>
        <nav className="flex gap-4">
          <a href="/" className="hover:text-cyan-400 transition">الرئيسية</a>
          <a href="#about" className="hover:text-cyan-400 transition">من نحن</a>
          <a href="/contact" className="hover:text-cyan-400 transition">تواصل معنا</a>
        </nav>
      </div>
    </footer>
  );
}
