"use client";

import { useState } from "react";

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
};

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export default function ContactPage() {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function validate(values: ContactFormData): ContactFormErrors {
    const v: ContactFormErrors = {};
    if (values.name.trim().length < 2) v.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) v.email = "Enter a valid email address.";
    if (values.phone && !/^[+()\d\s-]{7,20}$/.test(values.phone)) v.phone = "Enter a valid phone number.";
    if (values.subject.trim().length < 3) v.subject = "Please enter a subject.";
    if (values.message.trim().length < 10) v.message = "Message should be at least 10 characters.";
    if (!values.consent) v.consent = "Please accept the privacy consent.";
    return v;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    const key = name as keyof ContactFormData;
    setForm((prev) => ({ ...prev, [key]: type === "checkbox" ? checked : value }));
    if (errors[key]) {
      const next = { ...errors };
      delete next[key];
      setErrors(next);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    setIsSubmitting(true);
    // Frontend only: simulate a brief submit and show success UI
    await new Promise((r) => setTimeout(r, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setForm({ name: "", email: "", phone: "", subject: "", message: "", consent: false });
  }
  return (
    <div className="font-sans">
      <section className="section">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">Contact</h1>
            <p className="mt-3 text-white/75 text-base sm:text-lg">We&apos;d love to hear from you.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
            <div>
              <h2 className="text-xl font-medium">Send a Message</h2>
              <div className="mt-4 rounded-xl border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] p-6">
                {isSubmitted && (
                  <div className="mb-4 rounded-lg border border-white/10 bg-black/30 px-4 py-3" role="status">
                    <p className="text-sm text-white/80">Thank you! Your message has been noted. Well get back to you soon.</p>
                  </div>
                )}
                <form noValidate onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm mb-1">Full name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className="w-full rounded-md border border-white/10 bg-black/20 px-4 py-3 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                      placeholder="Your name"
                      required
                    />
                    {errors.name && <p id="name-error" className="mt-1 text-xs text-rose-300">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm mb-1">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className="w-full rounded-md border border-white/10 bg-black/20 px-4 py-3 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                      placeholder="you@example.com"
                      required
                    />
                    {errors.email && <p id="email-error" className="mt-1 text-xs text-rose-300">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm mb-1">Phone (optional)</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                      className="w-full rounded-md border border-white/10 bg-black/20 px-4 py-3 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                      placeholder="+92 300 0000000"
                    />
                    {errors.phone && <p id="phone-error" className="mt-1 text-xs text-rose-300">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm mb-1">Subject</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      className="w-full rounded-md border border-white/10 bg-black/20 px-4 py-3 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                      placeholder="Booking inquiry, pricing, etc."
                      required
                    />
                    {errors.subject && <p id="subject-error" className="mt-1 text-xs text-rose-300">{errors.subject}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="message" className="block text-sm mb-1">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      value={form.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className="w-full rounded-md border border-white/10 bg-black/20 px-4 py-3 placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                      placeholder="Tell us what you need..."
                      required
                    />
                    {errors.message && <p id="message-error" className="mt-1 text-xs text-rose-300">{errors.message}</p>}
                  </div>
                  <div className="md:col-span-2">
                    <label className="flex items-start gap-3 text-sm">
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        checked={form.consent}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.consent)}
                        className="mt-1 h-4 w-4 rounded border-white/20 bg-black/20"
                        required
                      />
                      <span>I consent to having this information stored for the purpose of responding to my inquiry.</span>
                    </label>
                    {errors.consent && <p className="mt-1 text-xs text-rose-300">{errors.consent}</p>}
                  </div>
                  <div className="md:col-span-2 mt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-white/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Sending..." : "Send"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-medium">Studio</h2>
              <ul className="mt-4 space-y-2 text-white/75">
                <li>Karachi, Pakistan</li>
                <li>Mon–Sat, 10:00 – 20:30</li>
                <li>+92 300 000 0000</li>
                <li>hello@facelook.studio</li>
              </ul>
              <div className="mt-6 rounded-xl border border-white/10 bg-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] w-full aspect-[4/3] relative overflow-hidden">
                <iframe
                  title="Facelook Barbershop Location"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  src="https://www.google.com/maps?q=Sir+Syed+Road,+Karachi&z=16&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  tabIndex={-1}
                  aria-hidden={true}
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

