import Link from "next/link";
import { HeartCrack, Home, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-rose-50 text-rose-600">
        <HeartCrack className="h-8 w-8" />
      </div>

      <p className="text-sm font-bold uppercase tracking-widest text-rose-600">
        404 Error
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-500 sm:text-base">
        Sorry, the wedding page or package you are looking for doesn&apos;t exist or may have been moved.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/">
          <Button className="gap-2 bg-rose-600 text-white hover:bg-rose-700">
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Button>
        </Link>

        <Link href="/services">
          <Button variant="outline" className="gap-2">
            <Search className="h-4 w-4" />
            <span>Browse Services</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}