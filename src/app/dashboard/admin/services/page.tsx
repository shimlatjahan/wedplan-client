"use client";

import { useEffect, useState } from "react";
import { Loader2, Trash2, MapPin, Crown } from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ServiceItem {
  _id: string;
  title: string;
  category: string;
  city: string;
  price: number;
  vendorName: string;
  vendorEmail: string;
  isProVendor?: boolean;
}

export default function AdminManageServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await api.get("/api/admin/services");
        setServices(data.services || []);
      } catch {
        toast.error("Failed to fetch services");
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Remove "${title}" permanently?`)) return;

    setDeletingId(id);
    try {
      const { data } = await api.delete(`/api/admin/services/${id}`);
      toast.success(data.message);
      setServices((prev) => prev.filter((s) => s._id !== id));
    } catch {
      toast.error("Failed to delete service");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Services</h1>
          <p className="text-sm text-slate-500">
            Review and moderate all wedding service listings across vendors.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
          </div>
        ) : services.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-sm text-slate-500">
              No services found.
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-0 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-slate-50 text-xs uppercase text-slate-600">
                  <tr>
                    <th className="px-4 py-3.5">Package</th>
                    <th className="px-4 py-3.5">Vendor</th>
                    <th className="px-4 py-3.5">Category</th>
                    <th className="px-4 py-3.5">Price</th>
                    <th className="px-4 py-3.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {services.map((srv) => (
                    <tr key={srv._id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-slate-900">{srv.title}</div>
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <MapPin className="h-3 w-3" /> {srv.city}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5 font-medium text-slate-800">
                          <span>{srv.vendorName}</span>
                          {srv.isProVendor && (
                            <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                              <Crown className="h-2.5 w-2.5" /> PRO
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-slate-400">{srv.vendorEmail}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-700">
                          {srv.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-bold text-slate-900">
                        ৳{srv.price.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <Button
                          size="sm"
                          variant="destructive"
                          disabled={deletingId === srv._id}
                          onClick={() => handleDelete(srv._id, srv.title)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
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