"use client";

import { useEffect, useState } from "react";
import { Loader2, Calendar } from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Card, CardContent } from "@/components/ui/card";

interface BookingRecord {
  _id: string;
  serviceTitle: string;
  customerName: string;
  customerEmail: string;
  vendorName: string;
  eventDate: string;
  totalAmount: number;
  status: string;
  paymentStatus: string;
}

export default function AdminAllBookingsPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get("/api/admin/bookings");
        setBookings(data.bookings || []);
      } catch {
        toast.error("Failed to fetch platform bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">All Platform Bookings</h1>
          <p className="text-sm text-slate-500">
            Monitor all wedding service reservations and payment statuses.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
          </div>
        ) : bookings.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-sm text-slate-500">
              No bookings recorded yet.
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-0 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-slate-50 text-xs uppercase text-slate-600">
                  <tr>
                    <th className="px-4 py-3.5">Service</th>
                    <th className="px-4 py-3.5">Customer</th>
                    <th className="px-4 py-3.5">Vendor</th>
                    <th className="px-4 py-3.5">Event Date</th>
                    <th className="px-4 py-3.5">Amount</th>
                    <th className="px-4 py-3.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {bookings.map((b) => (
                    <tr key={b._id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 font-semibold text-slate-900">
                        {b.serviceTitle}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="text-slate-800">{b.customerName}</div>
                        <div className="text-xs text-slate-400">{b.customerEmail}</div>
                      </td>
                      <td className="px-4 py-3.5 text-slate-700">{b.vendorName}</td>
                      <td className="px-4 py-3.5 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {new Date(b.eventDate).toLocaleDateString("en-GB")}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-slate-900">
                        ৳{b.totalAmount.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5 space-x-1.5">
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-slate-700">
                          {b.status}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                            b.paymentStatus === "paid"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {b.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        )}
      </div>
    </ProtectedRoute>
  );
}