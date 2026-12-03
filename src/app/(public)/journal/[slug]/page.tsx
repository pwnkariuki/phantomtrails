"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
  Instagram,
  Twitter,
  Facebook,
  ArrowRight,
} from "lucide-react";
import type { Post } from "@/data/posts";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import LazyLoad from "@/components/lazy-load";

export default function JournalPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [post, setPost] = useState<Post | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    let active = true;
    fetch("/api/posts")
      .then((response) => (response.ok ? response.json() : []))
      .then((data: Post[]) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : [];
        setPost(list.find((item) => item.slug === slug) || null);
        setRelatedPosts(list.filter((item) => item.slug !== slug).slice(0, 2));
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#05070A] text-white">
        <p className="text-slate-400">Loading story...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#05070A] text-white">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold mb-4">
            post not found
          </h1>
          <Link href="/" className="text-[#2DD4BF] hover:underline">
            return home
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = async () => {
    const shareData = {
      title: post.title,
      text: post.excerpt,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        toast.success("Shared successfully!");
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };



  return (
    <div className="bg-[#05070A] min-h-screen pb-24">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#2DD4BF] z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation Bar (Floating Back) */}
      <div className="fixed top-24 left-6 md:left-12 z-40">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-white/[0.03] backdrop-blur-md border border-white/[0.08] rounded-full text-white/70 hover:text-[#2DD4BF] hover:border-[#2DD4BF]/30 transition-all group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="text-xs font-bold lowercase tracking-wider">
            back
          </span>
        </Link>
      </div>

      {/* Hero Section */}
      <header className="relative h-[70vh] w-full overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <LazyLoad height="100%" offset={200} once>
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover opacity-60"
            />
          </LazyLoad>
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/40 to-transparent" />
        </motion.div>

        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:p-24">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-[#2DD4BF] text-[#05070A] text-[10px] font-bold lowercase tracking-widest rounded-full">
                  {post.tag}
                </span>
                <div className="h-px w-12 bg-white/20" />
                <span className="text-white/40 text-[10px] font-bold lowercase tracking-widest">
                  {post.readTime}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tighter text-white mb-8 max-w-4xl leading-[1.1]">
                {post.title.toLowerCase()}
              </h1>

              <div className="flex flex-wrap items-center gap-8 text-white/50 text-xs font-bold lowercase tracking-wider">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#2DD4BF]" />
                  <span>by {post.author.toLowerCase()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#2DD4BF]" />
                  <span>{post.date.toLowerCase()}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Content Section */}
      <main className="container mx-auto px-6 pt-24">
        <div className="max-w-3xl mx-auto">
          {post.sections.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="mb-16 md:mb-24"
            >
              {section.type === "text" && (
                <p className="text-slate-300 text-lg md:text-xl leading-relaxed font-sans">
                  {section.content}
                </p>
              )}

              {section.type === "quote" && (
                <blockquote className="relative py-8 px-10 border-l-2 border-[#2DD4BF]/50">
                  <p className="text-2xl md:text-3xl font-display italic font-light text-white leading-tight">
                    &ldquo;{section.content}&rdquo;
                  </p>
                </blockquote>
              )}

              {section.type === "image" && (
                <figure className="-mx-6 md:-mx-24 my-16 md:my-24">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-white/[0.05]">
                    <LazyLoad height="100%" offset={300} once>
                      <img
                        src={section.image}
                        alt={section.content}
                        className="w-full h-full object-cover"
                      />
                    </LazyLoad>
                  </div>
                  {section.caption && (
                    <figcaption className="text-center mt-6 text-slate-500 text-sm font-medium lowercase tracking-wide">
                      &mdash; {section.caption.toLowerCase()}
                    </figcaption>
                  )}
                </figure>
              )}
            </motion.div>
          ))}

          {/* Redesigned Author Section */}
          <footer className="mt-32">
            <div className="relative p-8 md:p-12 bg-white/[0.02] border border-white/[0.05] rounded-[2.5rem] overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#2DD4BF]/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2" />

              <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-[#2DD4BF] to-[#F59E0B] p-[2px] rotate-3 hover:rotate-0 transition-transform duration-500">
                    <div className="w-full h-full rounded-2xl bg-[#05070A] flex items-center justify-center overflow-hidden">
                      <LazyLoad height={96} offset={100} once>
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author}`}
                          alt={post.author}
                          className="w-full h-full object-cover"
                        />
                      </LazyLoad>
                    </div>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#2DD4BF] rounded-full flex items-center justify-center border-4 border-[#05070A]">
                    <User className="w-4 h-4 text-[#05070A]" />
                  </div>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div>
                      <h4 className="text-2xl font-display font-extrabold text-white tracking-tight">
                        {post.author}
                      </h4>
                      <p className="text-[#2DD4BF] text-xs font-bold uppercase tracking-[0.2em] mb-4">
                        Phantom Explorer & Guide
                      </p>
                    </div>
                    <div className="flex items-center justify-center md:justify-end gap-3">
                      <button
                        onClick={handleShare}
                        className="flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-white/80 text-xs font-bold hover:bg-[#2DD4BF] hover:text-[#05070A] hover:border-[#2DD4BF] transition-all group"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share Trail</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xl">
                    A seasoned explorer with over a decade of experience
                    navigating the lesser-known corridors of East Africa.
                    Dedicated to uncovering the stories that reside in the
                    silence of the wild.
                  </p>

                  <div className="flex items-center justify-center md:justify-start gap-4">
                    <a
                      href="#"
                      className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-[#2DD4BF] hover:bg-white/10 transition-all"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a
                      href="#"
                      className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-[#2DD4BF] hover:bg-white/10 transition-all"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a
                      href="#"
                      className="p-2 rounded-lg bg-white/5 text-white/40 hover:text-[#2DD4BF] hover:bg-white/10 transition-all"
                    >
                      <Facebook className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* "You May Also Like" Section */}
            <div className="mt-32">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                  <h3 className="text-3xl md:text-4xl font-display font-extrabold text-white tracking-tighter">
                    DEEPER INTO THE{" "}
                    <span className="text-[#2DD4BF] italic font-light">
                      WILD
                    </span>
                  </h3>
                  <p className="text-slate-500 text-sm mt-2">
                    Curated recommendations based on your current journey.
                  </p>
                </div>
                <Link
                  href="/"
                  className="flex items-center gap-2 text-[#2DD4BF] text-xs font-bold uppercase tracking-widest hover:gap-4 transition-all"
                >
                  view all journals <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedPosts.map((related, idx) => (
                  <motion.div
                    key={related.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="group"
                  >
                    <Link href={`/journal/${related.slug}`} className="block">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-white/[0.05] mb-6">
                        <LazyLoad height="100%" offset={200} once>
                          <img
                            src={related.image}
                            alt={related.title}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                          />
                        </LazyLoad>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-transparent opacity-60" />
                        <div className="absolute top-6 left-6">
                          <span className="px-3 py-1 bg-[#2DD4BF] text-[#05070A] text-[9px] font-bold uppercase tracking-widest rounded-full shadow-xl">
                            {related.tag}
                          </span>
                        </div>
                      </div>

                      <h4 className="text-xl md:text-2xl font-display font-bold text-white mb-3 group-hover:text-[#2DD4BF] transition-colors leading-tight">
                        {related.title.toLowerCase()}
                      </h4>
                      <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">
                        {related.excerpt}
                      </p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
