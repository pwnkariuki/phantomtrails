"use client";

import { motion } from "framer-motion";
import { 
  FileText, 
  MapPin, 
  Users, 
  Eye, 
  TrendingUp,
  Clock,
  ArrowUpRight,
  Compass
} from "lucide-react";
import { Button } from "@/components/ui/button";

const AdminDashboard = () => {
  const stats = [
    { label: "Total Journal Posts", value: "24", icon: FileText, color: "text-blue-400" },
    { label: "Active Destinations", value: "12", icon: MapPin, color: "text-emerald-400" },
    { label: "Brand Partnerships", value: "8", icon: Users, color: "text-amber-400" },
    { label: "Monthly Views", value: "14.2K", icon: Eye, color: "text-purple-400" },
  ];

  const recentActivity = [
    { action: "Updated post", item: "Chasing the Pink: A Morning at Lake Nakuru", time: "2 hours ago" },
    { action: "Added destination", item: "Chyulu Hills Hidden Camp", time: "5 hours ago" },
    { action: "New partnership", item: "Wilderness Safaris", time: "1 day ago" },
    { action: "Updated settings", item: "Contact Information", time: "2 days ago" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">Overview</h1>
          <p className="text-slate-400">Welcome back, Brian. Here&apos;s what&apos;s happening with Phantom Trails.</p>
        </div>
        <div className="hidden md:block">
          <Button className="bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 font-bold uppercase tracking-widest text-[10px] rounded-full px-6 h-10 transition-all">
            Export Reports
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-[#0A0F1A] border border-white/5 p-6 rounded-2xl group hover:border-[#2DD4BF]/20 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">
                <TrendingUp className="h-3 w-3" />
                +12%
              </div>
            </div>
            <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
            <div className="text-slate-500 text-xs font-medium uppercase tracking-widest">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#0A0F1A] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h2 className="font-display font-bold text-white text-lg uppercase tracking-tight">Recent Activity</h2>
              <Button 
                variant="ghost" 
                className="text-[10px] font-bold text-[#2DD4BF] uppercase tracking-widest hover:bg-[#2DD4BF]/10 rounded-full px-4 h-8 transition-all"
              >
                View All
              </Button>
            </div>
            <div className="divide-y divide-white/5">
              {recentActivity.map((activity, idx) => (
                <div key={idx} className="p-6 flex items-center justify-between group hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 group-hover:text-[#2DD4BF] transition-colors">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-200">
                        <span className="text-[#2DD4BF]">{activity.action}</span>: {activity.item}
                      </div>
                      <div className="text-xs text-slate-500">{activity.time}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-600 group-hover:text-slate-400" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#2DD4BF] rounded-2xl p-8 text-[#05070A] relative overflow-hidden group shadow-2xl shadow-[#2DD4BF]/20">
            <div className="relative z-10">
              <h3 className="font-display font-black text-2xl mb-2 uppercase italic leading-none">Pro Tip</h3>
              <p className="text-sm font-medium mb-6 opacity-80">Keep your trail descriptions concise and sensory-focused for better engagement.</p>
              <Button className="bg-[#05070A] text-white hover:bg-black/80 font-bold uppercase tracking-widest text-[10px] rounded-full px-8 h-10 transition-transform active:scale-95">
                Read Guide
              </Button>
            </div>
            <Compass className="absolute -bottom-10 -right-10 h-40 w-40 text-[#05070A]/10 animate-[spin_20s_linear_infinite]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
