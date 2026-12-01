"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useSession, signOut } from "@/lib/auth-client";
import api from "@/lib/api";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Array<"customer" | "vendor" | "admin">;
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    if (isPending) return;

    if (!session?.user) {
      router.replace("/sign-in");
      return;
    }

    const verifyAccess = async () => {
      try {
        const { data } = await api.get("/api/users/me");
        const serverUser = data.user;

        if (allowedRoles && !allowedRoles.includes(serverUser.role)) {
          toast.error("You do not have permission to access that page.");
          router.replace(`/dashboard/${serverUser.role}`);
          return;
        }

        setAuthorized(true);
      } catch {
        await signOut();
        toast.error("Session expired or account blocked. Please sign in again.");
        router.replace("/sign-in");
      }
    };

    verifyAccess();
  }, [session, isPending, allowedRoles, router]);

  if (isPending || !authorized) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
      </div>
    );
  }

  return <>{children}</>;
}