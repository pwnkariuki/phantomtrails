"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Map, ArrowRight, Compass, Ghost, Image, Mail } from "lucide-react";

const Sitemap = () => {
  const sections = [
    {
      title: "Main Trails",
      icon: Compass,
      links: [
        { name: "Home", href: "/" },
        { name: "The Phantom (About)", href: "/#about" },
        { name: "Hidden Trails (Destinations)", href: "/#destinations" },
        { name: "Partnerships", href: "/#partnerships" },
      ],
    },
    {
      title: "The Journal",
      icon: Ghost,
      links: [
        { name: "Phantom Journal", href: "/#journal" },
        { name: "Visual Stories (Gallery)", href: "/#gallery" },
      ],
    },
    {
      title: "Legal & Shadows",
      icon: Map,
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Sitemap", href: "/sitemap" },
      ],
    },
    {
      title: "Connect",
      icon: Mail,
      links: [
        { name: "Contact", href: "/#contact" },
      ],
    },
  ];

  return (
    <div className="pt-32 pb-24 bg-[#05070A] min-h-screen">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-6">
            Site<span className="text-[#2DD4BF]">map</span>
          </h1>
          <p className="text-slate-400 text-lg">
            A complete map of the Phantom Trails territory.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8"
            >
              <div className="flex items-center gap-3 mb-6 text-[#2DD4BF]">
                <section.icon className="h-5 w-5" />
                <h2 className="text-lg font-display font-bold text-white uppercase tracking-wider">
                  {section.title}
                </h2>
              </div>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between text-slate-400 hover:text-white transition-colors"
                    >
                      <span className="text-[15px]">{link.name}</span>
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sitemap;
