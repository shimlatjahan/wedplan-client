"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  return (
    <footer className="border-t bg-slate-950 text-slate-300">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-12 md:grid-cols-4">
        {/* Brand & Short Description */}
        <div className="space-y-3">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-rose-500">
            <Heart className="h-6 w-6 fill-rose-500 text-rose-500" />
            <span>WedPlan</span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Your trusted wedding planning marketplace. Discover verified venues, photographers,
            decorators, and caterers to make your dream wedding unforgettable.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-rose-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-rose-400 transition">
                Browse Services
              </Link>
            </li>
            <li>
              <Link href="/sign-up" className="hover:text-rose-400 transition">
                Become a Vendor
              </Link>
            </li>
            <li>
              <Link href="/sign-in" className="hover:text-rose-400 transition">
                Sign In
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Contact Us
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-rose-500" />
              <span>support@wedplan.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-rose-500" />
              <span>+880 1700-000000</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-rose-500" />
              <span>Gulshan-2, Dhaka, Bangladesh</span>
            </li>
          </ul>
        </div>

        {/* Social Media Links */}
        <div>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
            Follow Us
          </h3>
          <div className="flex items-center gap-3">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="rounded-full bg-slate-800 p-2.5 text-slate-300 hover:bg-rose-600 hover:text-white transition"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-full bg-slate-800 p-2.5 text-slate-300 hover:bg-rose-600 hover:text-white transition"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* Twitter / X */}
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="rounded-full bg-slate-800 p-2.5 text-slate-300 hover:bg-rose-600 hover:text-white transition"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-400">
        © {year} WedPlan. All rights reserved. Crafted with love for your special day.
      </div>
    </footer>
  );
}