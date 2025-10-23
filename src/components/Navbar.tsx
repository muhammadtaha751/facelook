"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 flex items-center transition-colors ${
        scrolled ? "bg-black/60 backdrop-blur border-b border-white/10" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="text-xl font-light tracking-wide">
          Facelook
        </Link>
        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-light tracking-wide">
          <li>
            <Link className="hover:text-white/80" href="/">Home</Link>
          </li>
          <li>
            <Link className="hover:text-white/80" href="/booking">Booking</Link>
          </li>
          <li>
            <Link className="hover:text-white/80" href="/about">About Us</Link>
          </li>
          <li>
            <Link className="hover:text-white/80" href="/contact">Contact</Link>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-md border border-white/15 px-3 py-2 text-sm hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-white/30"
          aria-controls="mobile-menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          <span className="sr-only">Toggle menu</span>
          <span aria-hidden className="flex flex-col items-center justify-center gap-1">
            <span className={`block h-0.5 w-5 bg-white transition-transform ${isMobileMenuOpen ? "translate-y-[6px] rotate-45" : ""}`}></span>
            <span className={`block h-0.5 w-5 bg-white transition-opacity ${isMobileMenuOpen ? "opacity-0" : "opacity-100"}`}></span>
            <span className={`block h-0.5 w-5 bg-white transition-transform ${isMobileMenuOpen ? "-translate-y-[6px] -rotate-45" : ""}`}></span>
          </span>
        </button>
      </nav>

      {/* Mobile menu panel */}
      <div className={`md:hidden ${isMobileMenuOpen ? "" : "hidden"}`}>
        <div
          className="fixed inset-0 top-16 z-40 bg-black/50"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          id="mobile-menu"
          className="fixed top-16 inset-x-0 z-50 border-t border-white/10 bg-black/90 backdrop-blur"
        >
          <ul className="px-6 py-4 space-y-2 text-sm font-light tracking-wide">
            <li>
              <Link className="block py-2 hover:text-white/80" href="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            </li>
            <li>
              <Link className="block py-2 hover:text-white/80" href="/booking" onClick={() => setIsMobileMenuOpen(false)}>Booking</Link>
            </li>
            <li>
              <Link className="block py-2 hover:text-white/80" href="/about" onClick={() => setIsMobileMenuOpen(false)}>About Us</Link>
            </li>
            <li>
              <Link className="block py-2 hover:text-white/80" href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}


