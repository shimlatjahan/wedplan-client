"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Star,
  CheckCircle2,
  ArrowLeft,
  Store,
  Mail,
  Crown,
  Calendar,
  Users,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ServiceDetail {
  _id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  pricingUnit: string;
  location: string;
  images: string[];
  features: string[];
  rating: number;
  reviewCount: number;
  vendorName: string;
  vendorEmail: string;
  vendor?: {
    _id: string;
    name: string;
    businessName?: string;
    image?: string;
    email?: string;
    subscriptionPlan?: string;
  };
}

export default function ServiceDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();

  const [service, setService] = useState<ServiceDetail | null>(null);
  const [loading, setLoading] = useState(true);

  // Booking Form State (will connect to Booking API in Step 7)
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("200");
  const [notes, setNotes] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    if (!params?.id) return;
    api
      .get(`/api/services/${params.id}`)
      .then(({ data }) => {
        setService(data.service || null);
      })
      .catch(() => {
        setService(null);
      })
      .finally(() => setLoading(false));
  }, [params?.id]);

  const handleBookingRequest = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session?.user) {
      toast.error("Please sign in as a customer to book this service");
      router.push("/sign-in");
      return;
    }

    if (!eventDate) {
      toast.error("Please select your wedding/event date");
      return;
    }

    setBookingLoading(true);
    try {
      await api.post("/api/bookings", {
        serviceId: service?._id,
        eventDate,
        guestCount: Number(guestCount) || 100,
        notes: notes.trim(),
      });
      toast.success("Booking request sent! Track status in My Bookings.");
      router.push("/dashboard/customer/bookings");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { status?: number; data?: { message?: string } } };
      if (axiosErr?.response?.status === 404) {
        toast.info("Booking API will be activated in the very next step (Step 7)!");
      } else {
        toast.error(axiosErr?.response?.data?.message || "Could not submit booking request");
      }
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-rose-600" />
      </div>
    );
  }

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Service Not Found</h2>
        <p className="mt-2 text-sm text-slate-500">
          This wedding package may have been removed or is no longer available.
        </p>
        <Link href="/services">
          <Button className="mt-5 bg-rose-600 hover:bg-rose-700 text-white">
            Back to All Services
          </Button>
        </Link>
      </div>
    );
  }

  const vendorTitle =
    service.vendor?.businessName || service.vendorName || service.vendor?.name || "Vendor";
  const isProVendor = service.vendor?.subscriptionPlan === "pro";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/services"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-rose-600 transition"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Services</span>
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Column: Image, Description, Features, Vendor Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl bg-slate-100 border">
            {service.images?.[0] ? (
              <Image
                src={service.images[0]}
                alt={service.title}
                width={900}
                height={550}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-400">
                No Image Available
              </div>
            )}
            <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-rose-600 shadow">
              {service.category}
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {service.title}
              </h1>
              <div className="flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700 border border-amber-200">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>
                  {service.rating ? `${service.rating.toFixed(1)} (${service.reviewCount} reviews)` : "New Listing"}
                </span>
              </div>
            </div>

            <p className="flex items-center gap-1.5 text-sm text-slate-600">
              <MapPin className="h-4 w-4 text-rose-600" />
              <span>{service.location}</span>
            </p>
          </div>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Package Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
            </CardContent>
          </Card>

          {/* Features */}
          {service.features && service.features.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">What&apos;s Included</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Vendor Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">About the Vendor</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              {service.vendor?.image ? (
                <Image
                  src={service.vendor.image}
                  alt={vendorTitle}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover border border-rose-200"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600 font-bold text-lg">
                  <Store className="h-6 w-6" />
                </div>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900">{vendorTitle}</h4>
                  {isProVendor && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                      <Crown className="h-3 w-3" /> PRO
                    </span>
                  )}
                </div>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                  <Mail className="h-3.5 w-3.5" />
                  <span>{service.vendor?.email || service.vendorEmail}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Sticky Booking Card */}
        <div>
          <Card className="sticky top-24 border-rose-100 shadow-md">
            <CardHeader className="border-b bg-rose-50/40">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-3xl font-extrabold text-rose-600">
                    ৳{service.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-500"> / {service.pricingUnit}</span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-5">
              <form onSubmit={handleBookingRequest} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="eventDate" className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-rose-600" />
                    <span>Event Date *</span>
                  </Label>
                  <Input
                    id="eventDate"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="guestCount" className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-rose-600" />
                    <span>Estimated Guests</span>
                  </Label>
                  <Input
                    id="guestCount"
                    type="number"
                    min="10"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="notes">Special Requirements (Optional)</Label>
                  <textarea
                    id="notes"
                    rows={3}
                    placeholder="Mention venue preferences, timing, or custom requests..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus:border-rose-500"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={bookingLoading}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-5"
                >
                  {bookingLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending Request...
                    </>
                  ) : (
                    "Request Booking"
                  )}
                </Button>

                <p className="text-center text-[11px] text-slate-400">
                  No immediate charge. Vendor will review and accept your date first.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}