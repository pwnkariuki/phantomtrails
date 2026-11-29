"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  MapPin,
  Users,
  Settings,
  LogOut,
  Menu,
  ChevronRight,
  X,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 1024;
      setIsMobile(mobile);
      if (mobile) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  }, [pathname, isMobile]);

  const navItems = [
    { label: "Dashboard", icon: LayoutDashboard, path: "/admin/dashboard" },
    { label: "Journal Posts", icon: FileText, path: "/admin/posts" },
    { label: "Destinations", icon: MapPin, path: "/admin/destinations" },
    { label: "Gallery", icon: ImageIcon, path: "/admin/gallery" },
    { label: "Partnerships", icon: Users, path: "/admin/partnerships" },
    { label: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  const isAuthenticated =
    typeof window !== "undefined" &&
    (localStorage.getItem("adminAuth") === "true" ||
      document.cookie.includes("admin_session=valid"));

  useEffect(() => {
    if (pathname !== "/admin/login" && !isAuthenticated) {
      router.push("/admin/login");
    }
  }, [pathname, isAuthenticated, router]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    document.cookie = "admin_session=; path=/; max-age=0; samesite=lax";
    toast.success("Logged out successfully");
    router.push("/admin/login");
  };

  const currentLabel =
    navItems.find((i) => i.path === pathname)?.label || "Dashboard";

  return (
    <div className="flex min-h-screen bg-[#020408] relative overflow-x-hidden">
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isMobile && isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative z-50 h-full ${
          isSidebarOpen
            ? "w-64 translate-x-0"
            : "w-0 lg:w-20 -translate-x-full lg:translate-x-0"
        } bg-[#0A0F1A] border-r border-white/5 transition-all duration-300 flex flex-col overflow-hidden`}
      >
        <div className="p-6 flex items-center justify-between min-w-[256px]">
          {(isSidebarOpen || !isMobile) && (
            <span className="font-display font-bold text-[#2DD4BF] text-xl tracking-tighter">
              PHANTOM ADMIN
            </span>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 min-w-[256px]">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            const showLabel = isSidebarOpen || isMobile;
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-[#2DD4BF]/10 text-[#2DD4BF] border border-[#2DD4BF]/20 shadow-[0_0_15px_rgba(45,212,191,0.05)]"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {showLabel && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
                {showLabel && isActive && (
                  <ChevronRight className="ml-auto h-4 w-4" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/5 min-w-[256px]">
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5" />
            {(isSidebarOpen || isMobile) && <span>Logout</span>}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/5 bg-[#0A0F1A]/50 backdrop-blur-md flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-slate-400 hover:text-white"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="text-slate-400 text-xs lg:text-sm hidden sm:block">
              Admin /{" "}
              <span className="text-slate-200 font-medium">
                {currentLabel}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-[10px] lg:text-xs font-bold uppercase tracking-widest text-[#2DD4BF] hover:underline"
            >
              View Site
            </Link>
            <div className="h-8 w-8 rounded-full bg-[#2DD4BF]/20 border border-[#2DD4BF]/30 flex items-center justify-center text-[#2DD4BF] font-bold text-xs shadow-[0_0_10px_rgba(45,212,191,0.2)]">
              PH
            </div>
          </div>
        </header>

        <div className="p-4 lg:p-8 overflow-x-hidden">{children}</div>
      </main>
    </div>
  );
}
