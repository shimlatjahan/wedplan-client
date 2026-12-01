"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  Building2,
  Camera,
  UtensilsCrossed,
  Sparkles,
  Palette,
  Music,
  CheckCircle2,
  ShieldCheck,
  CalendarHeart,
  ArrowRight,
  Loader2,
  Award,
  Clock,
  CreditCard,
  UserCheck,
  CalendarCheck2,
  PartyPopper,
} from "lucide-react";
import api from "@/lib/api";
import ServiceCard, { PublicService } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";

const CATEGORY_CARDS = [
  { name: "Venue", icon: Building2, desc: "Banquet halls, resorts & convention centers" },
  { name: "Photography", icon: Camera, desc: "Candid photography & 4K wedding films" },
  { name: "Catering", icon: UtensilsCrossed, desc: "Traditional Kacchi, buffet & live stations" },
  { name: "Decoration", icon: Sparkles, desc: "Floral stages, lighting & theme setups" },
  { name: "Makeup & Styling", icon: Palette, desc: "Bridal makeovers & groom styling" },
  { name: "Music & Entertainment", icon: Music, desc: "Live bands, DJs & cultural programs" },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Admin-Verified Vendors",
    desc: "Every wedding service goes through manual quality and authenticity review before going live.",
  },
  {
    icon: CreditCard,
    title: "Transparent Package Pricing",
    desc: "Compare clear package rates upfront with zero hidden charges or last-minute surprises.",
  },
  {
    icon: Clock,
    title: "Real-Time Booking Tracking",
    desc: "Send booking requests in seconds and track vendor approval status live from your dashboard.",
  },
  {
    icon: Award,
    title: "Top-Rated Pro Professionals",
    desc: "Spot trusted Pro-badged vendors with proven track records across Bangladesh.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    icon: Search,
    title: "Discover & Compare",
    desc: "Browse verified venues, photographers, caterers, and decorators filtered by city, category, and budget.",
  },
  {
    step: "02",
    icon: UserCheck,
    title: "Send Booking Request",
    desc: "Pick your wedding date and venue location, add custom notes, and submit your request directly to the vendor.",
  },
  {
    step: "03",
    icon: CalendarCheck2,
    title: "Get Instant Confirmation",
    desc: "Vendors review your event details and confirm availability right inside your WedPlan dashboard.",
  },
  {
    step: "04",
    icon: PartyPopper,
    title: "Celebrate Stress-Free",
    desc: "Keep all your confirmed wedding vendors organized in one place and enjoy your big day.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [services, setServices] = useState<PublicService[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/services?limit=6")
      .then(({ data }) => {
        setServices(data.services || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      router.push(`/services?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/services");
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-50 via-white to-amber-50/60 py-16 md:py-24 border-b">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100/80 px-4 py-1.5 text-xs font-semibold text-rose-700 mb-6">
            <CalendarHeart className="h-3.5 w-3.5" />
            All-in-One Wedding Planning Marketplace
          </span>

          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            Plan Your Dream Wedding with{" "}
            <span className="text-rose-600">Trusted Vendors</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
            Discover verified wedding venues, photographers, caterers, and decorators across
            Bangladesh. Compare transparent packages and book seamlessly in minutes.
          </p>

          {/* Hero Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-lg border border-rose-100 sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-2 px-3">
              <Search className="h-5 w-5 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Search venues, photographers, catering, or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              />
            </div>
            <Button
              type="submit"
              className="bg-rose-600 hover:bg-rose-700 text-white px-6 py-5 rounded-xl font-semibold"
            >
              Find Services
            </Button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Verified Wedding Vendors
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Transparent Package Pricing
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Direct Booking & Payment Tracking
            </span>
          </div>
        </motion.div>
      </section>

      {/* Dynamic Section 2: Wedding Service Categories */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Explore Wedding Categories
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Everything you need for Haldi, Mehendi, Wedding & Reception
            </p>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1"
          >
            <span>View All Categories</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_CARDS.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <Link
                  href={`/services?category=${encodeURIComponent(cat.name)}`}
                  className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-rose-300 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-rose-600 transition">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{cat.desc}</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Dynamic Section 1: Featured Wedding Services */}
      <section className="bg-slate-50/80 py-16 border-y">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Popular Wedding Packages
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Handpicked venues and services ready for your big day
              </p>
            </div>
            <Link href="/services">
              <Button variant="outline" className="border-rose-200 text-rose-600 hover:bg-rose-50">
                Browse All Services
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
            </div>
          ) : services.length === 0 ? (
            <div className="rounded-xl border border-dashed bg-white p-12 text-center">
              <p className="text-slate-600 font-medium">No wedding services listed yet.</p>
              <p className="text-xs text-slate-400 mt-1">
                Vendors can sign up and publish packages from their dashboard.
              </p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {services.map((service) => (
                <ServiceCard key={service._id} service={service} />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Additional Section 1 (Required): Why Choose WedPlan? */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">
            Built for Peace of Mind
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Why Choose WedPlan?
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            We take the stress out of wedding coordination with verified professionals and clear booking workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-rose-200 transition"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600 mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Additional Section 2 (Selected): How WedPlan Works */}
      <section className="bg-rose-50/50 py-16 border-t">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">
              Simple 4-Step Process
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              How WedPlan Works
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              From discovering vendors to confirming your wedding date in just a few clicks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative rounded-2xl border border-rose-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-600 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-extrabold text-rose-100">{step.step}</span>
                  </div>
                  <h3 className="font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vendor CTA Section */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-gradient-to-r from-rose-600 to-rose-700 p-8 md:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
              <ShieldCheck className="h-4 w-4" />
              Grow Your Wedding Business
            </div>
            <h2 className="text-2xl font-bold sm:text-3xl">
              Are You a Wedding Vendor or Venue Owner?
            </h2>
            <p className="text-sm text-rose-100">
              List up to 3 wedding packages for free or upgrade to Pro for unlimited listings,
              priority placement, and direct customer bookings.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/sign-up">
              <Button size="lg" className="bg-white text-rose-600 hover:bg-rose-50 font-semibold">
                Join as Vendor
              </Button>
            </Link>
            <Link href="/services">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10"
              >
                Explore Packages
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}