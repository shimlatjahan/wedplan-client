"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Briefcase, Crown, PlusCircle, Sparkles, Loader2 } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface UsageData {
  count: number;
  limit: number | null;
  isPro: boolean;
  canCreateMore: boolean;
}

export default function VendorOverviewPage() {
  const [usage, setUsage] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/services/my-services")
      .then(({ data }) => {
        setUsage(data.usage);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Vendor Dashboard</h1>
            <p className="text-sm text-slate-500">
              Manage your wedding packages, bookings, and subscription plan.
            </p>
          </div>
          <Link href="/dashboard/vendor/services">
            <Button className="bg-rose-600 hover:bg-rose-700 text-white gap-2">
              <PlusCircle className="h-4 w-4" />
              <span>Manage Services</span>
            </Button>
          </Link>
        </div>

        {loading ? (
          <div className="flex py-12 justify-center">
            <Loader2 className="h-7 w-7 animate-spin text-rose-600" />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="border-rose-100">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">
                  Active Services
                </CardTitle>
                <Briefcase className="h-4 w-4 text-rose-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900">{usage?.count ?? 0}</div>
                <p className="text-xs text-slate-500 mt-1">
                  {usage?.isPro
                    ? "Unlimited listings enabled"
                    : `${usage?.count ?? 0} of ${usage?.limit ?? 3} free slots used`}
                </p>
              </CardContent>
            </Card>

            <Card className="border-rose-100">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">Current Plan</CardTitle>
                <Crown className="h-4 w-4 text-amber-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-900 uppercase">
                  {usage?.isPro ? "PRO" : "FREE"}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {usage?.isPro
                    ? "Enjoying unlimited service listings"
                    : "Upgrade to unlock unlimited services"}
                </p>
              </CardContent>
            </Card>

            <Card className="border-rose-100">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-500">Quick Action</CardTitle>
                <Sparkles className="h-4 w-4 text-rose-600" />
              </CardHeader>
              <CardContent>
                <Link href="/dashboard/vendor/services">
                  <Button variant="outline" size="sm" className="w-full mt-1">
                    Add New Wedding Service
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}