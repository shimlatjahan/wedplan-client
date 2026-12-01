"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Users,
  Store,
  Loader2,
  XCircle,
  CreditCard,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface CustomerBooking {
  _id: string;
  serviceTitle: string;
  serviceCategory: string;
  serviceImage?: string;
  vendorName: string;
  eventDate: string;
  guestCount: number;
  notes?: string;
  totalAmount: number;
  status: "pending" | "accepted" | "rejected" | "completed" | "cancelled";
  paymentStatus: "unpaid" | "paid";
  service?: {
    _id: string;
    location?: string;
  };
}

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  accepted: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  completed: "bg-blue-100 text-blue-800",
  cancelled: "bg-slate-100 text-slate-600",
};

export default function CustomerBookingsPage() {
  const [bookings, setBookings] = useState<CustomerBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get("/api/bookings/my-bookings");
      setBookings(data.bookings || []);
    } catch {
      toast.error("Failed to load your bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancelBooking = async (bookingId: string) => {
    if (!confirm("Are you sure you want to cancel this booking request?")) return;
    setUpdatingId(bookingId);
    try {
      await api.patch(`/api/bookings/${bookingId}/status`, { status: "cancelled" });
      toast.success("Booking cancelled");
      fetchBookings();
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      toast.error(axiosErr?.response?.data?.message || "Failed to cancel booking");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <ProtectedRoute allowedRoles={["customer"]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
            <p className="text-sm text-slate-500">
              Monitor vendor approvals and pay securely for accepted packages.
            </p>
          </div>
          <Link href="/services">
            <Button className="bg-rose-600 hover:bg-rose-700 text-white">
              Browse More Services
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
          </div>
        ) : bookings.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-14 text-center">
              <p className="font-semibold text-slate-800">No bookings yet</p>
              <p className="mt-1 text-sm text-slate-500">
                Explore wedding venues and vendors to request your first booking.
              </p>
              <Link href="/services">
                <Button className="mt-4 bg-rose-600 hover:bg-rose-700 text-white">
                  Explore Services
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking._id} className="overflow-hidden">
                <CardContent className="p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-100 border">
                      {booking.serviceImage ? (
                        <Image
                          src={booking.serviceImage}
                          alt={booking.serviceTitle}
                          width={120}
                          height={90}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-[10px] text-slate-400">
                          No Image
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900">{booking.serviceTitle}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                            STATUS_BADGE[booking.status] || "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {booking.status}
                        </span>
                        {booking.paymentStatus === "paid" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                            <CheckCircle2 className="h-3 w-3" /> Paid
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                        <span className="flex items-center gap-1">
                          <Store className="h-3.5 w-3.5 text-rose-500" />
                          {booking.vendorName}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-rose-500" />
                          {new Date(booking.eventDate).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-rose-500" />
                          {booking.guestCount} Guests
                        </span>
                      </div>

                      {booking.notes && (
                        <p className="text-xs text-slate-500 italic">
                          Note: &ldquo;{booking.notes}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-row items-center justify-between gap-4 border-t pt-3 md:border-t-0 md:pt-0 md:flex-col md:items-end shrink-0">
                    <div className="text-lg font-extrabold text-rose-600">
                      ৳{booking.totalAmount.toLocaleString()}
                    </div>

                    <div className="flex items-center gap-2">
                      {booking.status === "pending" && (
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={updatingId === booking._id}
                          onClick={() => handleCancelBooking(booking._id)}
                          className="text-red-600 hover:bg-red-50 gap-1"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>Cancel</span>
                        </Button>
                      )}

                      {booking.status === "accepted" && booking.paymentStatus === "unpaid" && (
                        <Link href={`/dashboard/customer/payments?bookingId=${booking._id}`}>
                          <Button
                            size="sm"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5"
                          >
                            <CreditCard className="h-3.5 w-3.5" />
                            <span>Pay Now</span>
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}