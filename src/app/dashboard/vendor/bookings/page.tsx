"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Users,
  User,
  Mail,
  Check,
  X,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface VendorBooking {
  _id: string;
  serviceTitle: string;
  serviceCategory: string;
  customerName: string;
  customerEmail: string;
  eventDate: string;
  guestCount: number;
  notes?: string;
  totalAmount: number;
  status: "pending" | "accepted" | "rejected" | "completed" | "cancelled";
  paymentStatus: "unpaid" | "paid";
}

const STATUS_BADGE: Record<string, string> = {
  pending: "bg-amber-100 text-amber-800",
  accepted: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  completed: "bg-blue-100 text-blue-800",
  cancelled: "bg-slate-100 text-slate-600",
};

export default function VendorBookingsPage() {
  const [bookings, setBookings] = useState<VendorBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchVendorBookings = async () => {
    try {
      const { data } = await api.get("/api/bookings/vendor-bookings");
      setBookings(data.bookings || []);
    } catch {
      toast.error("Failed to load booking requests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendorBookings();
  }, []);

  const handleStatusChange = async (
    bookingId: string,
    status: "accepted" | "rejected" | "completed"
  ) => {
    setUpdatingId(bookingId);
    try {
      await api.patch(`/api/bookings/${bookingId}/status`, { status });
      toast.success(`Booking ${status}!`);
      fetchVendorBookings();
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      toast.error(axiosErr?.response?.data?.message || "Failed to update booking status");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Booking Requests</h1>
          <p className="text-sm text-slate-500">
            Review incoming customer bookings and confirm availability for their event dates.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
          </div>
        ) : bookings.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-14 text-center">
              <p className="font-semibold text-slate-800">No booking requests yet</p>
              <p className="mt-1 text-sm text-slate-500">
                When customers book your wedding services, their requests will appear here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking._id}>
                <CardContent className="p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-slate-900">{booking.serviceTitle}</h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          STATUS_BADGE[booking.status] || "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {booking.status}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase ${
                          booking.paymentStatus === "paid"
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {booking.paymentStatus}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <span className="flex items-center gap-1 font-medium">
                        <User className="h-3.5 w-3.5 text-rose-500" />
                        {booking.customerName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5 text-rose-500" />
                        {booking.customerEmail}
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
                      <p className="rounded-md bg-slate-50 px-3 py-1.5 text-xs text-slate-600 border">
                        Customer Note: {booking.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-row items-center justify-between gap-3 border-t pt-3 md:border-t-0 md:pt-0 md:flex-col md:items-end shrink-0">
                    <span className="text-lg font-extrabold text-rose-600">
                      ৳{booking.totalAmount.toLocaleString()}
                    </span>

                    {booking.status === "pending" && (
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          disabled={updatingId === booking._id}
                          onClick={() => handleStatusChange(booking._id, "accepted")}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Accept</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={updatingId === booking._id}
                          onClick={() => handleStatusChange(booking._id, "rejected")}
                          className="text-red-600 hover:bg-red-50 gap-1"
                        >
                          <X className="h-3.5 w-3.5" />
                          <span>Reject</span>
                        </Button>
                      </div>
                    )}

                    {booking.status === "accepted" && (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={updatingId === booking._id}
                        onClick={() => handleStatusChange(booking._id, "completed")}
                        className="border-blue-200 text-blue-700 hover:bg-blue-50 gap-1"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Mark Completed</span>
                      </Button>
                    )}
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