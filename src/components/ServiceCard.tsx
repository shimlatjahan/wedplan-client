import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, Store, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface PublicService {
  _id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  pricingUnit: string;
  location: string;
  images: string[];
  rating?: number;
  reviewCount?: number;
  vendorName?: string;
  vendor?: {
    name?: string;
    businessName?: string;
    subscriptionPlan?: string;
  };
}

export default function ServiceCard({ service }: { service: PublicService }) {
  const vendorDisplayName =
    service.vendor?.businessName || service.vendorName || service.vendor?.name || "Verified Vendor";
  const isProVendor = service.vendor?.subscriptionPlan === "pro";

  return (
    <Card className="group overflow-hidden border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col">
      <Link href={`/services/${service._id}`} className="relative block h-52 w-full overflow-hidden bg-slate-100">
        {service.images?.[0] ? (
          <Image
            src={service.images[0]}
            alt={service.title}
            width={500}
            height={300}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">
            No Preview Image
          </div>
        )}

        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-rose-600 shadow-sm">
          {service.category}
        </span>

        {isProVendor && (
          <span className="absolute top-3 right-3 rounded-full bg-amber-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
            PRO
          </span>
        )}
      </Link>

      <CardContent className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1 truncate">
              <Store className="h-3.5 w-3.5 text-rose-500 shrink-0" />
              <span className="truncate">{vendorDisplayName}</span>
            </span>
            <span className="flex items-center gap-1 font-medium text-amber-600 shrink-0">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              <span>{service.rating ? service.rating.toFixed(1) : "New"}</span>
            </span>
          </div>

          <Link href={`/services/${service._id}`}>
            <h3 className="text-lg font-bold text-slate-900 line-clamp-1 group-hover:text-rose-600 transition-colors">
              {service.title}
            </h3>
          </Link>

          <p className="flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
            <span className="truncate">{service.location}</span>
          </p>

          <p className="text-sm text-slate-600 line-clamp-2 pt-1">{service.description}</p>
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-lg font-bold text-rose-600">
              ৳{service.price.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500"> / {service.pricingUnit || "event"}</span>
          </div>

          <Link href={`/services/${service._id}`}>
            <Button size="sm" variant="outline" className="gap-1 border-rose-200 text-rose-600 hover:bg-rose-600 hover:text-white">
              <span>Details</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}