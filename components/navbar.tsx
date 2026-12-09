
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#about" },
  { label: "Programmes", href: "#programmes" },
  { label: "Our Activities", href: "#activities" },
  { label: "Yoga Kendra", href: "#yoga" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#192F78]/10 bg-white/95 shadow-sm backdrop-blur-xl">
        <div className="container flex h-[76px] items-center justify-between gap-5 lg:h-[82px]">

          {/* BRAND */}
          <a
            href="#home"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-3"
            aria-label="Koustubha Kids Zone Home"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[#192F78] text-3xl font-serif font-bold text-[#192F78] transition duration-300 group-hover:rotate-6 group-hover:bg-[#192F78] group-hover:text-white">
              K
            </div>

            <div className="flex flex-col leading-none">
              <span className="koustubha-logo text-[22px] font-black tracking-tight text-[#192F78] sm:text-[25px]">
                KOUSTUBHA
              </span>

              <span className="mt-1.5 text-[10px] font-black tracking-[4px] text-[#B18B00]">
                KIDS ZONE
              </span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap py-2 text-[14px] font-bold text-[#24324B] transition-colors duration-300 hover:text-[#2455B5] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#FFD447] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* DESKTOP ADMISSIONS BUTTON */}
          <a
            href="#admissions"
            className="hidden min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#192F78] px-6 py-3 text-sm font-extrabold !text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#2855B5] hover:shadow-xl lg:inline-flex"
          >
            <span className="!text-white">Admissions</span>
            <ArrowUpRight
              size={17}
              className="!text-white"
            />
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E1E6EF] bg-white text-[#192F78] transition hover:bg-[#EEF2FC] xl:hidden"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 z-40 bg-[#091A43]/55 backdrop-blur-sm xl:hidden"
            />

            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="fixed left-5 right-5 top-[86px] z-50 max-h-[calc(100vh-110px)] overflow-y-auto rounded-2xl border border-[#E1E6EF] bg-white p-5 shadow-2xl xl:hidden"
            >
              <div className="flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className="border-b border-[#E9EDF4] py-4 text-base font-bold text-[#192F78] transition-colors hover:bg-[#F7F9FD] hover:text-[#2455B5]"
                  >
                    {link.label}
                  </motion.a>
                ))}

                <a
                  href="#admissions"
                  onClick={closeMenu}
                  className="mt-5 flex min-h-[54px] items-center justify-center gap-3 rounded-xl bg-[#192F78] px-6 py-3 text-base font-extrabold !text-white shadow-lg transition hover:bg-[#2855B5]"
                >
                  <span className="!text-white">Admissions</span>
                  <ArrowUpRight size={19} className="!text-white" />
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
