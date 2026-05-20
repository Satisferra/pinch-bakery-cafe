"use client";

import { useState } from "react";

// Contact form with mailto fallback — no backend required
// When submitted, opens the user's email client with the message pre-filled
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name} via pinchcafe.com`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:ma@satisferra.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-warmgray rounded-2xl p-8 text-center">
        <p className="font-display text-2xl text-espresso mb-2">Thanks for reaching out.</p>
        <p className="text-espresso/70">Your email client should have opened. We will get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-espresso mb-1">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className="w-full border border-warmgray rounded-xl px-4 py-3 text-sm text-espresso bg-cream focus:outline-none focus:ring-2 focus:ring-terracotta/50 focus:border-terracotta"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-espresso mb-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className="w-full border border-warmgray rounded-xl px-4 py-3 text-sm text-espresso bg-cream focus:outline-none focus:ring-2 focus:ring-terracotta/50 focus:border-terracotta"
          placeholder="you@email.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-espresso mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
          className="w-full border border-warmgray rounded-xl px-4 py-3 text-sm text-espresso bg-cream focus:outline-none focus:ring-2 focus:ring-terracotta/50 focus:border-terracotta resize-none"
          placeholder="How can we help?"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-terracotta text-cream font-semibold py-3 rounded-full hover:bg-terracotta/90 transition-colors"
      >
        Send Message
      </button>
    </form>
  );
}
