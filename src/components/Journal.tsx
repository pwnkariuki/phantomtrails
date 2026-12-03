"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Bookmark } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import type { Post } from "@/data/posts";
import { useEffect, useState } from "react";
import LazyLoad from "@/components/lazy-load";

const Journal = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch("/api/posts")
      .then((response) => (response.ok ? response.json() : []))
      .then((data: Post[]) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setPosts([]));
  }, []);

  return (
    <section id="journal" className="py-32 bg-[#05070A] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#F59E0B]/5 blur-[150px] rounded-full -mr-96 -mt-96" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="text-[#F59E0B] text-[10px] uppercase tracking-[0.5em] font-display font-bold mb-4 block">The Chronicle</span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-normal tracking-tighter text-white uppercase leading-[0.9]">
              Phantom <span className="text-[#F59E0B] italic">Journal</span>
            </h2>
            <p className="text-slate-400 text-lg mt-6 font-light leading-relaxed">
              Field notes and stories from Kenya&apos;s less-traveled places.
            </p>
          </div>
          <button
            onClick={() => document.getElementById("journal")?.scrollIntoView({ behavior: "smooth" })}
            className="text-white/60 hover:text-[#F59E0B] font-display font-bold text-xs uppercase tracking-widest flex items-center gap-3 group transition-colors"
          >
            Explore All Stories
            <div className="w-12 h-[1px] bg-white/20 group-hover:bg-[#F59E0B] transition-colors" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {posts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group"
            >
              <Link href={`/journal/${post.slug}`} className="block relative">
                {/* Image Container */}
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl mb-8">
                  <LazyLoad height="100%" offset={200} once>
                    <motion.img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                  </LazyLoad>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Tags */}
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <Badge className="bg-white/10 backdrop-blur-md text-white border-none font-display font-bold text-[9px] uppercase tracking-widest px-3 py-1">
                      {post.tag}
                    </Badge>
                  </div>
                  
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center gap-4 text-[10px] text-white/70 font-display font-bold uppercase tracking-widest mb-2">
                      <span className="flex items-center gap-1.5"><Calendar className="h-3 w-3" /> {post.date}</span>
                      <span className="flex items-center gap-1.5"><Clock className="h-3 w-3" /> {post.readTime}</span>
                    </div>
                  </div>

                  {/* Bookmark Icon */}
                  <div className="absolute top-6 right-6 p-2 bg-black/20 backdrop-blur-md rounded-full text-white/40 hover:text-white transition-colors cursor-pointer">
                    <Bookmark className="h-4 w-4" />
                  </div>
                </div>
                
                {/* Content */}
                <div className="px-2">
                  <h3 className="text-2xl md:text-3xl font-display font-normal text-white mb-4 group-hover:text-[#F59E0B] transition-colors uppercase leading-tight">
                    {post.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm font-light mb-8 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center text-[#F59E0B] font-display font-bold text-xs uppercase tracking-[0.2em] group/btn">
                    Read the Trail
                    <div className="ml-3 h-px w-0 group-hover/btn:w-8 bg-[#F59E0B] transition-all duration-500" />
                    <ArrowRight className="ml-2 h-4 w-4 transform -rotate-45 group-hover/btn:rotate-0 transition-transform duration-500" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journal;
