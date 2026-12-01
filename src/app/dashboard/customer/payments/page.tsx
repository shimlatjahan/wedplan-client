"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CreditCard,
  CheckCircle2,
  Loader2,
  Receipt,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BookingItem {
  _id: string;
  serviceTitle: string;
  vendorName: string;
  eventDate: string;
  totalAmount: number;
  status: string;
  paymentStatus: string;
}

interface PaymentRecord {
  _id: string;
  description: string;
  amount: number;
  currency: string;
  stripePaymentIntentId: string;
  status: string;
  createdAt: string;
}

function CustomerPaymentsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const selectedBookingId = searchParams.get("bookingId");
  const sessionId = searchParams.get("session_id");
  const canceled = searchParams.get("canceled");

  const [unpaidBookings, setUnpaidBookings] = useState<BookingItem[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [payingId, setPayingId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      const [bookingsRes, paymentsRes] = await Promise.all([
        api.get("/api/bookings/my-bookings"),
        api.get("/api/payments/my-payments"),
      ]);

      const acceptedUnpaid = (bookingsRes.data.bookings || []).filter(
        (b: BookingItem) => b.status === "accepted" && b.paymentStatus === "unpaid"
      );
      setUnpaidBookings(acceptedUnpaid);
      setPayments(paymentsRes.data.payments || []);
    } catch {
      toast.error("Failed to load payment details");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (canceled) {
      toast.info("Payment was canceled. You can try again anytime.");
    }
  }, [canceled]);

  useEffect(() => {
    const verifyAndLoad = async () => {
      if (sessionId) {
        setVerifying(true);
        try {
          const { data } = await api.post("/api/payments/verify-session", { sessionId });
          if (!data.alreadyVerified) {
            toast.success(data.message || "Payment successful!");
          }
          router.replace("/dashboard/customer/payments");
        } catch (err: unknown) {
          const axiosErr = err as { response?: { data?: { message?: string } } };
          toast.error(axiosErr?.response?.data?.message || "Payment verification failed");
        } finally {
          setVerifying(false);
        }
      }
      await loadData();
    };

    verifyAndLoad();
  }, [sessionId, loadData, router]);

  const handleStripeCheckout = async (bookingId: string) => {
    setPayingId(bookingId);
    try {
      const { data } = await api.post("/api/payments/create-booking-session", { bookingId });
      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      toast.error(axiosErr?.response?.data?.message || "Could not start Stripe checkout");
      setPayingId(null);
    }
  };

  const highlightedBooking = unpaidBookings.find((b) => b._id === selectedBookingId);

  return (
    <ProtectedRoute allowedRoles={["customer"]}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Payments & Invoices</h1>
          <p className="text-sm text-slate-500">
            Complete payments for accepted wedding bookings and view your transaction receipts.
          </p>
        </div>

        {(loading || verifying) && (
          <div className="flex flex-col items-center justify-center py-14 gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
            {verifying && (
              <p className="text-sm font-medium text-slate-600">
                Verifying your Stripe payment...
              </p>
            )}
          </div>
        )}

        {/* Highlighted Checkout Card (when coming from Pay Now button) */}
        {!loading && !verifying && highlightedBooking && (
          <Card className="border-2 border-emerald-500 bg-emerald-50/40 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-emerald-900">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                Ready for Checkout
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900">{highlightedBooking.serviceTitle}</h3>
                <p className="text-xs text-slate-600">
                  Vendor: {highlightedBooking.vendorName} • Event Date:{" "}
                  {new Date(highlightedBooking.eventDate).toLocaleDateString("en-GB")}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-extrabold text-emerald-700">
                  ৳{highlightedBooking.totalAmount.toLocaleString()}
                </span>
                <Button
                  disabled={payingId === highlightedBooking._id}
                  onClick={() => handleStripeCheckout(highlightedBooking._id)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2"
                >
                  {payingId === highlightedBooking._id ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <CreditCard className="h-4 w-4" />
                  )}
                  <span>Pay with Stripe</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Other Unpaid Accepted Bookings */}
        {!loading &&
          !verifying &&
          unpaidBookings.filter((b) => b._id !== selectedBookingId).length > 0 && (
            <div className="space-y-3">
              <h2 className="text-base font-bold text-slate-800">Pending Payments</h2>
              {unpaidBookings
                .filter((b) => b._id !== selectedBookingId)
                .map((booking) => (
                  <Card key={booking._id}>
                    <CardContent className="p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-900">{booking.serviceTitle}</h3>
                        <p className="text-xs text-slate-500">
                          {booking.vendorName} •{" "}
                          {new Date(booking.eventDate).toLocaleDateString("en-GB")}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-rose-600">
                          ৳{booking.totalAmount.toLocaleString()}
                        </span>
                        <Button
                          size="sm"
                          disabled={payingId === booking._id}
                          onClick={() => handleStripeCheckout(booking._id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5"
                        >
                          <CreditCard className="h-3.5 w-3.5" />
                          <span>Pay Now</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          )}

        {/* Payment History */}
        {!loading && !verifying && (
          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Receipt className="h-4 w-4 text-rose-600" />
              <span>Transaction History</span>
            </h2>

            {payments.length === 0 ? (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center text-sm text-slate-500">
                  No completed payments yet.
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {payments.map((pay) => (
                  <Card key={pay._id}>
                    <CardContent className="p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-900">{pay.description}</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" /> Paid
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(pay.createdAt).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">
                            TXN: {pay.stripePaymentIntentId}
                          </span>
                        </div>
                      </div>

                      <div className="text-lg font-extrabold text-slate-900">
                        ৳{pay.amount.toLocaleString()}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}

export default function CustomerPaymentsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
        </div>
      }
    >
      <CustomerPaymentsContent />
    </Suspense>
  );
}