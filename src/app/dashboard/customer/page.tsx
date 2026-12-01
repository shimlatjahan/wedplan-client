"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  Clock,
  CheckCircle2,
  CreditCard,
  Search,
  Loader2,
} from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BookingSummary {
  _id: string;
  status: string;
  paymentStatus: string;
  totalAmount: number;
}

export default function CustomerOverviewPage() {
  const [bookings, setBookings] = useState<BookingSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/bookings/my-bookings")
      .then(({ data }) => {
        setBookings(data.bookings || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const acceptedCount = bookings.filter(
    (b) => b.status === "accepted" || b.status === "completed"
  ).length;
  const totalPaid = bookings
    .filter((b) => b.paymentStatus === "paid")
    .reduce((sum, b) => sum + b.totalAmount, 0);

  return (
    <ProtectedRoute allowedRoles={["customer"]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Customer Dashboard</h1>
            <p className="text-sm text-slate-500">
              Track your wedding vendor bookings, approvals, and payments.
            </p>
          </div>
          <Link href="/services">
            <Button className="bg-rose-600 hover:bg-rose-700 text-white gap-2">
              <Search className="h-4 w-4" />
              <span>Explore Services</span>
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-7 w-7 animate-spin text-rose-600" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-rose-100">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Total Bookings
                </CardTitle>
                <CalendarCheck className="h-4 w-4 text-rose-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{bookings.length}</div>
                <p className="text-xs text-slate-500 mt-1">All requested packages</p>
              </CardContent>
            </Card>

            <Card className="border-rose-100">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Pending Approval
                </CardTitle>
                <Clock className="h-4 w-4 text-amber-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{pendingCount}</div>
                <p className="text-xs text-slate-500 mt-1">Awaiting vendor response</p>
              </CardContent>
            </Card>

            <Card className="border-rose-100">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Confirmed Events
                </CardTitle>
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{acceptedCount}</div>
                <p className="text-xs text-slate-500 mt-1">Accepted by vendors</p>
              </CardContent>
            </Card>

            <Card className="border-rose-100">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Total Paid
                </CardTitle>
                <CreditCard className="h-4 w-4 text-rose-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">
                  ৳{totalPaid.toLocaleString()}
                </div>
                <p className="text-xs text-slate-500 mt-1">Completed payments</p>
              </CardContent>
            </Card>
          </div>
        )}

        <Card>
          <CardContent className="flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-semibold text-slate-900">Manage Your Booking Requests</h3>
              <p className="text-xs text-slate-500 mt-1">
                View vendor status updates or proceed to payment once your date is accepted.
              </p>
            </div>
            <Link href="/dashboard/customer/bookings">
              <Button variant="outline" className="border-rose-200 text-rose-600 hover:bg-rose-50">
                Go to My Bookings
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
}