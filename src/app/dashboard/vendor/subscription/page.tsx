"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Crown,
  Check,
  Loader2,
  Sparkles,
  Receipt,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface VendorInfo {
  subscriptionPlan: string;
  subscriptionExpiresAt?: string | null;
}

interface PaymentRecord {
  _id: string;
  description: string;
  amount: number;
  stripePaymentIntentId: string;
  createdAt: string;
}

function VendorSubscriptionContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const sessionId = searchParams.get("session_id");
  const canceled = searchParams.get("canceled");

  const [vendorInfo, setVendorInfo] = useState<VendorInfo | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [upgrading, setUpgrading] = useState(false);

  const loadSubscriptionData = useCallback(async () => {
    try {
      const [meRes, paymentsRes] = await Promise.all([
        api.get("/api/users/me"),
        api.get("/api/payments/my-payments"),
      ]);
      setVendorInfo(meRes.data.user || null);
      setPayments(paymentsRes.data.payments || []);
    } catch {
      toast.error("Failed to load subscription status");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (canceled) {
      toast.info("Subscription checkout was canceled.");
    }
  }, [canceled]);

  useEffect(() => {
    const verifyAndLoad = async () => {
      if (sessionId) {
        setVerifying(true);
        try {
          const { data } = await api.post("/api/payments/verify-session", { sessionId });
          if (!data.alreadyVerified) {
            toast.success(data.message || "Welcome to WedPlan Pro!");
          }
          router.replace("/dashboard/vendor/subscription");
        } catch (err: unknown) {
          const axiosErr = err as { response?: { data?: { message?: string } } };
          toast.error(axiosErr?.response?.data?.message || "Subscription verification failed");
        } finally {
          setVerifying(false);
        }
      }
      await loadSubscriptionData();
    };

    verifyAndLoad();
  }, [sessionId, loadSubscriptionData, router]);

  const handleUpgrade = async () => {
    setUpgrading(true);
    try {
      const { data } = await api.post("/api/payments/create-subscription-session");
      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      toast.error(axiosErr?.response?.data?.message || "Could not start upgrade checkout");
      setUpgrading(false);
    }
  };

  const isPro = vendorInfo?.subscriptionPlan === "pro";

  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Vendor Subscription</h1>
          <p className="text-sm text-slate-500">
            Upgrade to Pro to list unlimited wedding packages and stand out with a PRO badge.
          </p>
        </div>

        {loading || verifying ? (
          <div className="flex flex-col items-center justify-center py-16 gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
            {verifying && (
              <p className="text-sm font-medium text-slate-600">
                Activating your Pro membership...
              </p>
            )}
          </div>
        ) : (
          <>
            {/* Active Pro Banner */}
            {isPro && (
              <div className="rounded-xl border border-amber-300 bg-gradient-to-r from-amber-50 to-amber-100/60 p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-500 text-white">
                    <Crown className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-amber-950">You are on the Vendor Pro Plan!</h3>
                    <p className="text-xs text-amber-800">
                      Enjoy unlimited service listings and priority PRO badge visibility.
                      {vendorInfo?.subscriptionExpiresAt &&
                        ` Valid until ${new Date(
                          vendorInfo.subscriptionExpiresAt
                        ).toLocaleDateString("en-GB")}.`}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Plan Comparison Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 max-w-4xl">
              {/* Free Plan */}
              <Card className={!isPro ? "border-2 border-slate-300" : ""}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Starter Free</CardTitle>
                    {!isPro && (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                        Current Plan
                      </span>
                    )}
                  </div>
                  <div className="pt-2">
                    <span className="text-3xl font-extrabold text-slate-900">৳0</span>
                    <span className="text-xs text-slate-500"> / forever</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>List up to 3 wedding services</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>Receive & manage customer bookings</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>Standard vendor profile</span>
                  </div>
                </CardContent>
              </Card>

              {/* Pro Plan */}
              <Card className="border-2 border-amber-400 shadow-md relative overflow-hidden">
                <CardHeader className="bg-amber-50/50">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-1.5 text-amber-950">
                      <Crown className="h-5 w-5 text-amber-500" />
                      <span>Vendor Pro</span>
                    </CardTitle>
                    {isPro && (
                      <span className="rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-bold text-white">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <div className="pt-2">
                    <span className="text-3xl font-extrabold text-slate-900">৳1,500</span>
                    <span className="text-xs text-slate-500"> / 30 days</span>
                  </div>
                </CardHeader>
                <CardContent className="pt-5 space-y-4">
                  <div className="space-y-2.5 text-sm text-slate-700">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-amber-500" />
                      <span className="font-semibold">Unlimited wedding service listings</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Highlighted PRO badge on all service cards</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span>Priority customer trust & visibility</span>
                    </div>
                  </div>

                  {!isPro && (
                    <Button
                      onClick={handleUpgrade}
                      disabled={upgrading}
                      className="w-full bg-amber-600 hover:bg-amber-700 text-white font-semibold py-5 gap-2"
                    >
                      {upgrading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Redirecting to Stripe...</span>
                        </>
                      ) : (
                        <>
                          <Crown className="h-4 w-4" />
                          <span>Upgrade to Pro (৳1,500)</span>
                        </>
                      )}
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Subscription Billing History */}
            {payments.length > 0 && (
              <div className="space-y-3 pt-4 max-w-4xl">
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Receipt className="h-4 w-4 text-rose-600" />
                  <span>Billing History</span>
                </h2>
                {payments.map((pay) => (
                  <Card key={pay._id}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-900">{pay.description}</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                            <CheckCircle2 className="h-3 w-3" /> Paid
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          {new Date(pay.createdAt).toLocaleDateString("en-GB")} • TXN:{" "}
                          {pay.stripePaymentIntentId}
                        </p>
                      </div>
                      <span className="font-extrabold text-slate-900">
                        ৳{pay.amount.toLocaleString()}
                      </span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}

export default function VendorSubscriptionPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
        </div>
      }
    >
      <VendorSubscriptionContent />
    </Suspense>
  );
}