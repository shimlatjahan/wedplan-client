"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
  MapPin,
  Upload,
  AlertTriangle,
  Crown,
  X,
} from "lucide-react";
import { toast } from "sonner";
import ProtectedRoute from "@/components/ProtectedRoute";
import api from "@/lib/api";
import { uploadImageToImgBB } from "@/lib/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

interface ServiceItem {
  _id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  pricingUnit: string;
  location: string;
  images: string[];
  features: string[];
  isActive: boolean;
}

interface UsageInfo {
  count: number;
  limit: number | null;
  isPro: boolean;
  canCreateMore: boolean;
}

const CATEGORIES = [
  "Venue",
  "Photography",
  "Catering",
  "Decoration",
  "Makeup & Styling",
  "Music & Entertainment",
  "Other",
];

export default function VendorServicesPage() {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [usage, setUsage] = useState<UsageInfo | null>(null);
  const [loading, setLoading] = useState(true);

  // Modal & Form State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Venue");
  const [price, setPrice] = useState("");
  const [pricingUnit, setPricingUnit] = useState("per event");
  const [location, setLocation] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [existingImage, setExistingImage] = useState("");

  const fetchMyServices = async () => {
    try {
      const { data } = await api.get("/api/services/my-services");
      setServices(data.services || []);
      setUsage(data.usage || null);
    } catch {
      toast.error("Failed to load your services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyServices();
  }, []);

  const openCreateModal = () => {
    if (usage && !usage.canCreateMore) {
      toast.error("Free limit reached (3/3). Upgrade to Pro for unlimited services!");
      return;
    }
    setEditingService(null);
    setTitle("");
    setDescription("");
    setCategory("Venue");
    setPrice("");
    setPricingUnit("per event");
    setLocation("");
    setFeaturesText("");
    setImageFile(null);
    setExistingImage("");
    setModalOpen(true);
  };

  const openEditModal = (service: ServiceItem) => {
    setEditingService(service);
    setTitle(service.title);
    setDescription(service.description);
    setCategory(service.category);
    setPrice(String(service.price));
    setPricingUnit(service.pricingUnit || "per event");
    setLocation(service.location);
    setFeaturesText((service.features || []).join(", "));
    setImageFile(null);
    setExistingImage(service.images?.[0] || "");
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      let imageUrl = existingImage;
      if (imageFile) {
        imageUrl = await uploadImageToImgBB(imageFile);
      }

      const payload = {
        title: title.trim(),
        description: description.trim(),
        category,
        price: Number(price),
        pricingUnit: pricingUnit.trim() || "per event",
        location: location.trim(),
        images: imageUrl ? [imageUrl] : [],
        features: featuresText
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
      };

      if (editingService) {
        await api.patch(`/api/services/${editingService._id}`, payload);
        toast.success("Service updated successfully!");
      } else {
        await api.post("/api/services", payload);
        toast.success("Service created successfully!");
      }

      setModalOpen(false);
      fetchMyServices();
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { message?: string } } };
      toast.error(axiosErr?.response?.data?.message || "Failed to save service");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;

    try {
      await api.delete(`/api/services/${id}`);
      toast.success("Service deleted successfully");
      fetchMyServices();
    } catch {
      toast.error("Failed to delete service");
    }
  };

  return (
    <ProtectedRoute allowedRoles={["vendor"]}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">My Services</h1>
            <p className="text-sm text-slate-500">
              Create and manage your wedding packages listed on WedPlan.
            </p>
          </div>
          <Button
            onClick={openCreateModal}
            className="bg-rose-600 hover:bg-rose-700 text-white gap-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Service</span>
          </Button>
        </div>

        {/* Free Vendor Limit Banner */}
        {usage && !usage.isPro && (
          <div
            className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
              usage.canCreateMore
                ? "border-slate-200 bg-white"
                : "border-amber-300 bg-amber-50"
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertTriangle
                className={`h-5 w-5 mt-0.5 ${
                  usage.canCreateMore ? "text-slate-500" : "text-amber-600"
                }`}
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Free Plan Usage: {usage.count} / {usage.limit} Services Listed
                </p>
                <p className="text-xs text-slate-600">
                  {usage.canCreateMore
                    ? `You can add ${
                        (usage.limit || 3) - usage.count
                      } more service(s) on the Free plan.`
                    : "You have reached the maximum 3 services for Free vendors. Upgrade to Pro for unlimited listings!"}
                </p>
              </div>
            </div>
            <Link href="/dashboard/vendor/subscription">
              <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white gap-1.5">
                <Crown className="h-4 w-4" />
                <span>Upgrade to Pro</span>
              </Button>
            </Link>
          </div>
        )}

        {/* Services List */}
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-rose-600" />
          </div>
        ) : services.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-14 text-center">
              <p className="text-base font-semibold text-slate-800">No services listed yet</p>
              <p className="mt-1 text-sm text-slate-500">
                Start by adding your first wedding package to attract customers.
              </p>
              <Button
                onClick={openCreateModal}
                className="mt-4 bg-rose-600 hover:bg-rose-700 text-white gap-2"
              >
                <Plus className="h-4 w-4" />
                <span>Create First Service</span>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card key={service._id} className="overflow-hidden flex flex-col">
                <div className="relative h-44 w-full bg-slate-100">
                  {service.images?.[0] ? (
                    <Image
                      src={service.images[0]}
                      alt={service.title}
                      width={400}
                      height={220}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs text-slate-400">
                      No Image Uploaded
                    </div>
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-rose-600 shadow-sm">
                    {service.category}
                  </span>
                </div>

                <CardContent className="flex flex-1 flex-col justify-between p-4 space-y-3">
                  <div>
                    <h3 className="font-bold text-slate-900 line-clamp-1">{service.title}</h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-rose-500" />
                      <span>{service.location}</span>
                    </p>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-rose-600">
                        ৳{service.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-500"> / {service.pricingUnit}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditModal(service)}
                        aria-label="Edit"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(service._id)}
                        className="text-red-600 hover:bg-red-50 hover:text-red-700"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Create / Edit Service Modal */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
            <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl my-8">
              <div className="flex items-center justify-between border-b pb-3">
                <h2 className="text-lg font-bold text-slate-900">
                  {editingService ? "Edit Service" : "Add New Wedding Service"}
                </h2>
                <button
                  onClick={() => setModalOpen(false)}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="title">Service Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Royal Convention Hall Package"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="category">Category *</Label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus:border-rose-500"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="location">City / Location *</Label>
                    <Input
                      id="location"
                      placeholder="e.g., Gulshan, Dhaka"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="price">Price (BDT) *</Label>
                    <Input
                      id="price"
                      type="number"
                      min="0"
                      placeholder="e.g., 50000"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="pricingUnit">Pricing Unit</Label>
                    <Input
                      id="pricingUnit"
                      placeholder="e.g., per event / per day"
                      value={pricingUnit}
                      onChange={(e) => setPricingUnit(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="description">Description *</Label>
                  <textarea
                    id="description"
                    rows={3}
                    placeholder="Describe what is included in this wedding package..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus:border-rose-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="features">Key Features (Comma separated)</Label>
                  <Input
                    id="features"
                    placeholder="e.g., 500 Guests Capacity, Full AC, Stage Decor"
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="serviceImage">Service Cover Image</Label>
                  <label
                    htmlFor="serviceImage"
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 p-3 text-sm text-slate-600 hover:border-rose-400 hover:bg-rose-50/30 transition"
                  >
                    <Upload className="h-4 w-4 text-rose-600" />
                    <span className="truncate">
                      {imageFile
                        ? imageFile.name
                        : existingImage
                        ? "Change current image"
                        : "Upload service image (ImgBB)"}
                    </span>
                  </label>
                  <input
                    id="serviceImage"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  />
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setModalOpen(false)}
                    disabled={submitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="bg-rose-600 hover:bg-rose-700 text-white"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Saving...
                      </>
                    ) : editingService ? (
                      "Update Service"
                    ) : (
                      "Create Service"
                    )}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}