"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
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
    <html lang="en">
      <body className="min-h-screen bg-[#05070A] text-slate-200 flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-display font-bold text-white mb-4">
            Lost in the Shadows
          </h1>
          <p className="text-slate-400 mb-8">
            Something went wrong. The wild is quiet right now.
          </p>
          <Button
            onClick={() => reset()}
            className="bg-[#2DD4BF] text-[#05070A] font-bold uppercase tracking-widest rounded-full px-8 h-11"
          >
            Try Again
          </Button>
        </div>
      </body>
    </html>
  );
}
