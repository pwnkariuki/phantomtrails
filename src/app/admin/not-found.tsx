"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AdminNotFound() {
  return (
    <div className="min-h-screen bg-[#020408] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="text-4xl font-display font-bold text-white mb-4">
          Sector Uncharted
        </h1>
        <p className="text-slate-400 mb-8">
          The admin section you requested does not exist.
        </p>
        <Button
          asChild
          className="bg-[#2DD4BF] text-[#05070A] font-bold uppercase tracking-widest rounded-full px-8 h-11"
        >
          <Link href="/admin/dashboard">Back to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
