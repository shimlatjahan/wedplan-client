"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import api from "@/lib/api";

export default function DashboardRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    const redirectByRole = async () => {
      try {
        const { data } = await api.get("/api/users/me");
        const role = data?.user?.role;
        if (role === "admin") router.replace("/dashboard/admin");
        else if (role === "vendor") router.replace("/dashboard/vendor");
        else router.replace("/dashboard/customer");
      } catch {
        router.replace("/login");
      }
    };
    redirectByRole();
  }, [router]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
    </div>
  );
}