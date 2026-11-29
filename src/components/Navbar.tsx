"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface NavbarProps {
  isScrolled: boolean;
}

const Navbar = ({ isScrolled }: NavbarProps) => {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "home" },
    { name: "The Phantom", href: "about" },
    { name: "Trails", href: "destinations" },
    { name: "Partnerships", href: "partnerships" },
    { name: "Journal", href: "journal" },
    { name: "Gallery", href: "gallery" },
    { name: "Connect", href: "contact" },
  ];

  // Active section observer
  useEffect(() => {
    if (!isHomePage) return;

    const options = {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, options);

    navLinks.forEach((link) => {
      const element = document.getElementById(link.href);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [isHomePage]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMobileMenuOpen(false);
    if (isHomePage) {
      e.preventDefault();
      const element = document.getElementById(href);
      if (element) {
        const offset = 80; // Navbar height offset
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        isScrolled || isMobileMenuOpen
          ? "py-3 bg-[#05070A]/90 backdrop-blur-xl border-b border-white/[0.05]"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link
          href="/"
          className="flex items-center gap-2 group"
          onClick={(e) => handleLinkClick(e, "home")}
        >
          <div className="relative">
            <svg
              width="32"
              height="32"
              viewBox="0 0 100 100"
              className="text-[#2DD4BF] group-hover:drop-shadow-[0_0_8px_rgba(45,212,191,0.6)] transition-all opacity-90"
            >
              <path
                d="M20,80 C20,80 30,30 50,30 C70,30 80,80 80,80"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                className="trail-line"
              />
              <circle cx="50" cy="30" r="7" fill="currentColor" />
            </svg>
          </div>
          <span className="text-xl font-display font-extrabold text-white tracking-tighter">
            Phantom <span className="text-[#2DD4BF]/90">Trails</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.slice(0, -1).map((link) => (
            <a
              key={link.name}
              href={isHomePage ? `#${link.href}` : `/#${link.href}`}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`text-[13px] font-medium tracking-[0.05em] transition-all relative py-1 ${
                activeSection === link.href && isHomePage
                  ? "text-[#2DD4BF]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {link.name}
              {activeSection === link.href && isHomePage && (
                <motion.div
                  layoutId="navUnderline"
                  className="absolute -bottom-1 left-0 w-full h-[1px] bg-[#2DD4BF]"
                  initial={false}
                />
              )}
            </a>
          ))}
          <a
            href={isHomePage ? "#contact" : "/#contact"}
            onClick={(e) => handleLinkClick(e, "contact")}
            className={`px-5 py-2 bg-[#2DD4BF] text-[#05070A] text-[13px] font-medium tracking-wider rounded-full hover:bg-[#2DD4BF]/90 transition-all hover:scale-105 active:scale-95 ${
              activeSection === "contact" && isHomePage
                ? "ring-2 ring-[#2DD4BF] ring-offset-2 ring-offset-[#05070A]"
                : ""
            }`}
          >
            {navLinks[navLinks.length - 1].name}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-white/70 hover:text-[#2DD4BF] transition-colors z-50"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 w-full bg-[#05070A] border-b border-white/[0.05] lg:hidden overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={isHomePage ? `#${link.href}` : `/#${link.href}`}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`text-lg font-sans tracking-wide ${
                      activeSection === link.href
                        ? "text-[#2DD4BF] font-semibold"
                        : "text-slate-400 font-medium"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
