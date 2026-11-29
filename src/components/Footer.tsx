"use client";

import { Instagram, Twitter, Youtube, Facebook } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="pt-24 pb-12 bg-[#05070A] border-t border-white/[0.05]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-8">
              <span className="text-2xl font-display font-extrabold text-white tracking-tighter">
                Phantom <span className="text-[#2DD4BF]/90">Trails</span>
              </span>
            </Link>
            <p className="text-slate-500 text-base mb-10 max-w-sm leading-relaxed">
              Uncovering Kenya&apos;s hidden gems through the lens of mystery
              and adventure. Follow the trail, leave only shadows.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-[#2DD4BF]/40 hover:text-[#2DD4BF] transition-all hover:-translate-y-1"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white text-[11px] font-bold uppercase tracking-[0.2em] mb-8 font-display opacity-80">
              Explore
            </h4>
            <ul className="space-y-5 text-[13px] font-medium text-slate-500">
              <li>
                <Link href="/" className="hover:text-[#2DD4BF] transition-colors">
                  The Home Front
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  className="hover:text-[#2DD4BF] transition-colors"
                >
                  Support the Mission
                </Link>
              </li>
              <li>
                <Link
                  href="/#journal"
                  className="hover:text-[#2DD4BF] transition-colors"
                >
                  Phantom Journal
                </Link>
              </li>
              <li>
                <Link
                  href="/#gallery"
                  className="hover:text-[#2DD4BF] transition-colors"
                >
                  Visual Stories
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-[11px] font-bold uppercase tracking-[0.2em] mb-8 font-display opacity-80">
              Newsletter
            </h4>
            <p className="text-[13px] text-slate-600 mb-8 italic leading-relaxed">
              Join the Phantom trail updates for exclusive spots and secret
              reels.
            </p>
            <div className="relative group">
              <input
                type="email"
                placeholder="shadow@trail.com"
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-2xl py-4 px-6 focus:border-[#2DD4BF]/50 outline-none transition-all text-white text-sm placeholder:text-slate-700"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-[#2DD4BF] text-[#05070A] text-[11px] font-bold uppercase tracking-widest px-6 rounded-xl hover:bg-[#2DD4BF]/90 transition-all cursor-pointer">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/[0.05] flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-600 text-[12px] font-medium">
            &copy; 2024 Phantom Trails Kenya. Run by Brian.
          </p>
          <div className="flex gap-10 text-[12px] text-slate-600 font-normal">
            <Link
              href="/privacy"
              className="hover:text-white transition-colors"
            >
              Privacy policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-white transition-colors"
            >
              Terms of service
            </Link>
            <Link
              href="/sitemap"
              className="hover:text-white transition-colors"
            >
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
