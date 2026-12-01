"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Heart,
  LayoutDashboard,
  Briefcase,
  CalendarCheck,
  CreditCard,
  Users,
  ShieldCheck,
  UserCog,
  Home,
  LogOut,
  Menu,
  X,
  Crown,
} from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/ProtectedRoute";
import { signOut } from "@/lib/auth-client";
import api from "@/lib/api";

interface UserProfile {
  name: string;
  email: string;
  image?: string;
  role: "customer" | "vendor" | "admin";
  businessName?: string;
  subscriptionPlan?: string;
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    api
      .get("/api/users/me")
      .then(({ data }) => {
        if (data?.user) setProfile(data.user);
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully");
      router.push("/sign-in");
      router.refresh();
    } catch {
      toast.error("Failed to logout");
    }
  };

  const role = profile?.role || "customer";

  const menuItems =
    role === "vendor"
      ? [
          { name: "Overview", href: "/dashboard/vendor", icon: LayoutDashboard },
          { name: "My Services", href: "/dashboard/vendor/services", icon: Briefcase },
          { name: "Booking Requests", href: "/dashboard/vendor/bookings", icon: CalendarCheck },
          { name: "Pro Subscription", href: "/dashboard/vendor/subscription", icon: Crown },
          { name: "Profile Settings", href: "/dashboard/profile", icon: UserCog },
        ]
      : role === "admin"
      ? [
          { name: "Admin Overview", href: "/dashboard/admin", icon: LayoutDashboard },
          { name: "Manage Users", href: "/dashboard/admin/users", icon: Users },
          { name: "Manage Services", href: "/dashboard/admin/services", icon: ShieldCheck },
          { name: "All Bookings", href: "/dashboard/admin/bookings", icon: CalendarCheck },
          { name: "Profile Settings", href: "/dashboard/profile", icon: UserCog },
        ]
      : [
          { name: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
          { name: "My Bookings", href: "/dashboard/customer/bookings", icon: CalendarCheck },
          { name: "Payment History", href: "/dashboard/customer/payments", icon: CreditCard },
          { name: "Profile Settings", href: "/dashboard/profile", icon: UserCog },
        ];

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-slate-50">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 md:hidden"
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-white transition-transform duration-200 md:static md:translate-x-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b px-5">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-rose-600">
              <Heart className="h-5 w-5 fill-rose-600 text-rose-600" />
              <span>WedPlan</span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-slate-500 hover:text-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* User Info Card */}
          <div className="border-b p-4">
            <div className="flex items-center gap-3">
              {profile?.image ? (
                <Image
                  src={profile.image}
                  alt={profile.name || "User"}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full object-cover border border-rose-200"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-600 text-sm font-bold text-white">
                  {profile?.name?.charAt(0).toUpperCase() || "U"}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {profile?.businessName || profile?.name || "Loading..."}
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs capitalize text-slate-500">{role}</span>
                  {role === "vendor" && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        profile?.subscriptionPlan === "pro"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {profile?.subscriptionPlan || "free"}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-1 p-3">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-rose-50 text-rose-600 font-semibold"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Bottom Actions */}
          <div className="border-t p-3 space-y-1">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
            >
              <Home className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 transition"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex flex-1 flex-col min-w-0">
          {/* Mobile Header */}
          <header className="flex h-14 items-center justify-between border-b bg-white px-4 md:hidden">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-md p-1.5 text-slate-700 hover:bg-slate-100"
            >
              <Menu className="h-6 w-6" />
            </button>
            <span className="font-semibold text-slate-800 capitalize">{role} Dashboard</span>
            <div className="w-6" />
          </header>

          <main className="flex-1 p-4 md:p-8">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}