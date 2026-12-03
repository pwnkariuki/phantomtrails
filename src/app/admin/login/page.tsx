"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Compass, Lock, User, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [requiresMfa, setRequiresMfa] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, code }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data.requiresMfa) {
          setRequiresMfa(true);
          throw new Error("Enter your authenticator code to continue");
        }
        throw new Error(typeof data.error === "string" ? data.error : "Invalid credentials");
      }

      toast.success("Welcome back");
      router.push("/admin/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Invalid credentials");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#05070A] p-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#2DD4BF]/5 blur-[120px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-12">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5 border border-white/10 mb-6 group hover:border-[#2DD4BF]/30 transition-all duration-500">
            <Compass className="h-8 w-8 text-[#2DD4BF] animate-[spin_10s_linear_infinite]" />
          </div>
          <h1 className="text-4xl font-display font-bold text-white uppercase tracking-tighter mb-2">
            PHANTOM <span className="text-[#2DD4BF] italic font-light">ADMIN</span>
          </h1>
          <p className="text-slate-500 text-sm">Sign in to manage your secret trails.</p>
        </div>

        <form
          onSubmit={handleLogin}
          className="space-y-6 bg-white/[0.02] backdrop-blur-xl border border-white/5 p-10 rounded-[2.5rem] shadow-2xl"
        >
          <div className="space-y-2">
            <Label className="text-slate-400 text-[10px] font-bold uppercase tracking-widest ml-1">
              Username
            </Label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600" />
              <Input
                type="text"
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="bg-white/5 border-white/10 text-slate-200 h-14 pl-12 focus:border-[#2DD4BF]/30 transition-all rounded-2xl"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-400 text-[10px] font-bold uppercase tracking-widest ml-1">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600" />
              <Input
                type="password"
                placeholder="admin"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white/5 border-white/10 text-slate-200 h-14 pl-12 focus:border-[#2DD4BF]/30 transition-all rounded-2xl"
                required
              />
            </div>
          </div>

          {requiresMfa && (
            <div className="space-y-2">
              <Label className="text-slate-400 text-[10px] font-bold uppercase tracking-widest ml-1">
                Authenticator Code
              </Label>
              <Input
                type="text"
                inputMode="numeric"
                placeholder="123456"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="bg-white/5 border-white/10 text-slate-200 h-14 pl-4 focus:border-[#2DD4BF]/30 transition-all rounded-2xl"
                required
              />
            </div>
          )}

          <Button
            disabled={isLoading}
            className="w-full h-14 bg-[#2DD4BF] text-[#05070A] hover:bg-[#2DD4BF]/90 font-bold uppercase tracking-[0.2em] text-[11px] rounded-2xl gap-2 transition-all mt-4"
          >
            {isLoading ? (
              "Authenticating..."
            ) : (
              <>
                Sign In <ArrowRight className="h-4 w-4" />
              </>
            )}
          </Button>

          <div className="text-center">
            <p className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">
              Contact the site administrator to reset access
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
