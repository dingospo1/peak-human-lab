"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1650px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10 py-8 md:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-text-secondary mb-8">
        <Link href="/" className="hover:text-text-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-text-primary">Contact Us</span>
      </nav>

      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          Contact Us
        </h1>
        <p className="text-text-secondary leading-relaxed mb-10">
          We&apos;re here to help. Reach out and our team will get back to you
          as quickly as possible.
        </p>

        {/* Contact Details */}
        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-bg-secondary rounded-xl p-6">
            <div className="w-10 h-10 rounded-full bg-bg-dark text-text-light flex items-center justify-center mb-4">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold mb-1">Email</h3>
            <a
              href="mailto:support@peakhumanlab.com"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              support@peakhumanlab.com
            </a>
          </div>

          <div className="bg-bg-secondary rounded-xl p-6">
            <div className="w-10 h-10 rounded-full bg-bg-dark text-text-light flex items-center justify-center mb-4">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold mb-1">Phone</h3>
            <a
              href="tel:+10000000000"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              +1 (000) 000-0000
            </a>
          </div>

          <div className="bg-bg-secondary rounded-xl p-6">
            <div className="w-10 h-10 rounded-full bg-bg-dark text-text-light flex items-center justify-center mb-4">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold mb-1">Support</h3>
            <p className="text-sm text-text-secondary">
              Online-only support
            </p>
          </div>
        </div>

        <div className="bg-bg-secondary/60 border border-border rounded-xl p-4 mb-10 text-sm text-text-secondary">
          <strong className="text-text-primary">PeakHumanLab</strong> —
          Online-only support. We currently ship within the United States.
        </div>

        {/* Contact Form */}
        {submitted ? (
          <div className="bg-bg-secondary rounded-2xl p-10 text-center">
            <div className="w-14 h-14 rounded-full bg-bg-secondary text-text-primary flex items-center justify-center mx-auto mb-5">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold mb-2">
              Thanks for reaching out!
            </h2>
            <p className="text-text-secondary">
              We&apos;ll reply within 1 business day.
            </p>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-semibold mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-text-secondary transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-text-secondary transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-text-secondary transition-colors resize-none"
                  placeholder="How can we help?"
                />
              </div>
              <button
                type="submit"
                className="bg-bg-dark text-text-light px-8 py-3.5 rounded-full text-sm font-medium hover:bg-accent-hover transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
