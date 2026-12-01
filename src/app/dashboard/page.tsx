"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import api from "@/lib/api";

export default function DashboardRedirectPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace("/sign-in");
      return;
    }

    api
      .get("/api/users/me")
      .then(({ data }) => {
        const role = data?.user?.role || "customer";
        router.replace(`/dashboard/${role}`);
      })
      .catch(() => {
        router.replace("/sign-in");
      });
  }, [session, isPending, router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
    </div>
  );
}