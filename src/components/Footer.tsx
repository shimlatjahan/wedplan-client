"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  const pathname = usePathname();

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
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="rounded-full bg-slate-800 p-2.5 text-slate-300 hover:bg-rose-600 hover:text-white transition"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-full bg-slate-800 p-2.5 text-slate-300 hover:bg-rose-600 hover:text-white transition"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="rounded-full bg-slate-800 p-2.5 text-slate-300 hover:bg-rose-600 hover:text-white transition"
            >
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} WedPlan. All rights reserved. Crafted with love for your
        special day.
      </div>
    </footer>
  );
}