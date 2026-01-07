// app/contact/page.tsx
"use client";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // send to API or email service — for now mock
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-semibold">Contact Us</h1>
      <p className="text-sm text-gray-500 mt-2">Questions about an item or bulk purchases? Send us a message.</p>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <input required value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} placeholder="Name" className="w-full px-3 py-2 border rounded-md" />
        <input required value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} placeholder="Email" className="w-full px-3 py-2 border rounded-md" />
        <textarea required value={form.message} onChange={(e)=>setForm({...form,message:e.target.value})} placeholder="Message" className="w-full px-3 py-2 border rounded-md h-36" />
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md">Send message</button>
          {sent && <div className="text-sm text-green-600">Message sent — we will reply soon.</div>}
        </div>
      </form>
    </section>
  );
}
