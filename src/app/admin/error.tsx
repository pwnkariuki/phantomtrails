"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#020408] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="text-4xl font-display font-bold text-white mb-4">
          Command Center Offline
        </h1>
        <p className="text-slate-400 mb-8">
          The admin console hit an unexpected error. Reload to re-enter the trail.
        </p>
        <Button
          onClick={() => reset()}
          className="bg-[#2DD4BF] text-[#05070A] font-bold uppercase tracking-widest rounded-full px-8 h-11"
        >
          Try Again
        </Button>
      </div>
    </div>
  );
}
