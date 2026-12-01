"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  Briefcase,
  CalendarCheck,
  DollarSign,
  Loader2,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AdminStats {
  totalUsers: number;
  totalVendors: number;
  totalCustomers: number;
  totalServices: number;
  totalBookings: number;
  totalRevenue: number;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/api/admin/stats");
        setStats(data.stats);
      } catch {
        toast.error("Failed to load admin overview");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-rose-600" />
              <span>Admin Control Center</span>
            </h1>
            <p className="text-sm text-slate-500">
              Monitor users, vendor packages, bookings, and platform revenue across WedPlan.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">
                    Total Users
                  </CardTitle>
                  <Users className="h-4 w-4 text-rose-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-900">
                    {stats?.totalUsers ?? 0}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {stats?.totalCustomers ?? 0} Customers • {stats?.totalVendors ?? 0} Vendors
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">
                    Active Services
                  </CardTitle>
                  <Briefcase className="h-4 w-4 text-amber-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-900">
                    {stats?.totalServices ?? 0}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Listed wedding packages</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">
                    Total Bookings
                  </CardTitle>
                  <CalendarCheck className="h-4 w-4 text-emerald-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-900">
                    {stats?.totalBookings ?? 0}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">All customer requests</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-slate-500">
                    Platform Volume
                  </CardTitle>
                  <DollarSign className="h-4 w-4 text-rose-600" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-slate-900">
                    ৳{(stats?.totalRevenue ?? 0).toLocaleString()}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Completed Stripe payments</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <Card>
                <CardContent className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Manage Users</h3>
                    <p className="text-xs text-slate-500">Change roles or block accounts</p>
                  </div>
                  <Link href="/dashboard/admin/users">
                    <Button size="sm" variant="outline" className="gap-1">
                      <span>Open</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">Manage Services</h3>
                    <p className="text-xs text-slate-500">Moderate vendor listings</p>
                  </div>
                  <Link href="/dashboard/admin/services">
                    <Button size="sm" variant="outline" className="gap-1">
                      <span>Open</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">All Bookings</h3>
                    <p className="text-xs text-slate-500">Track event booking statuses</p>
                  </div>
                  <Link href="/dashboard/admin/bookings">
                    <Button size="sm" variant="outline" className="gap-1">
                      <span>Open</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}