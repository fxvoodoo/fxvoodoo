"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "", honeypot: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // التحقق من الحقل المخفي (حماية ضد السبام)
    if (form.honeypot !== "") {
      setStatus("🚫 تم اكتشاف نشاط مشبوه!");
      return;
    }

    setStatus("📨 جاري الإرسال...");

    const res = await fetch("/api/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        message: form.message,
      }),
    });

    if (res.ok) {
      setStatus("✅ تم إرسال الرسالة بنجاح!");
      setForm({ name: "", email: "", message: "", honeypot: "" });
    } else {
      setStatus("❌ حدث خطأ أثناء الإرسال.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-black text-white p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-gray-800/70 p-6 rounded-2xl space-y-4 border border-gray-700"
      >
        <h1 className="text-2xl font-bold text-center text-cyan-400">تواصل معنا</h1>

        {/* حقل honeypot المخفي */}
        <input
          type="text"
          name="honeypot"
          value={form.honeypot}
          onChange={handleChange}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <input
          name="name"
          placeholder="الاسم الكامل"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="البريد الإلكتروني"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none"
          required
        />

        <textarea
          name="message"
          placeholder="رسالتك..."
          rows={5}
          value={form.message}
          onChange={handleChange}
          className="w-full p-3 rounded bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none resize-none"
          required
        />

        <button
          type="submit"
          className="w-full p-3 rounded bg-cyan-600 hover:bg-cyan-700 font-semibold transition-all duration-300"
        >
          إرسال
        </button>

        <p className="text-center text-sm text-gray-300">{status}</p>
      </form>
    </div>
  );
}
