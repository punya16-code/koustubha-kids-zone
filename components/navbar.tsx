
"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Our Story", href: "#about" },
  { name: "Programmes", href: "#programmes" },
  { name: "Activities", href: "#activities" },
  { name: "Yoga Kendra", href: "#yoga" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#E8ECF4] bg-white/95 backdrop-blur-xl">
      <nav className="container flex h-[82px] items-center justify-between gap-5 lg:h-[94px]">

        {/* BRAND */}
        <a
          href="#home"
          aria-label="Koustubha Kids Zone homepage"
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-[#142D79] bg-[#FFF9E8] lg:h-[54px] lg:w-[54px]">
            <span className="koustubha-logo text-[30px] text-[#142D79] lg:text-[34px]">
              K
            </span>
          </div>

          <div className="flex flex-col">
            <span className="koustubha-logo text-[23px] leading-none text-[#142D79] sm:text-[27px] lg:text-[30px]">
              KOUSTUBHA
            </span>

            <span className="kids-zone-logo mt-[6px] text-[9px] leading-none text-[#C49B19] sm:text-[10px]">
              KIDS ZONE
            </span>
          </div>
        </a>

        {/* DESKTOP LINKS */}
        <div className="hidden items-center gap-5 xl:flex 2xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap text-[13px] font-semibold tracking-wide text-[#35415D] transition-colors duration-200 hover:text-[#2455B5] 2xl:text-sm"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <a
          href="#admissions"
          className="hidden shrink-0 items-center gap-3 rounded-lg bg-[#142D79] px-5 py-3.5 text-[13px] font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#2455B5] hover:shadow-lg xl:inline-flex"
        >
          Admissions
          <ArrowUpRight size={17} />
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E6EAF2] text-[#142D79] transition hover:bg-[#F2F5FC] xl:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      <div
        className={`absolute left-0 top-full w-full overflow-hidden border-t border-[#E8ECF4] bg-white shadow-xl transition-all duration-300 xl:hidden ${
          menuOpen
            ? "visible max-h-[600px] opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="container py-5">
          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-slate-100 py-4 text-[15px] font-semibold text-[#142D79] transition-colors hover:text-[#2455B5]"
              >
                <span>{link.name}</span>
                <span className="text-xs text-slate-300">
                  0{index + 1}
                </span>
              </a>
            ))}
          </div>

          <a
            href="#admissions"
            onClick={() => setMenuOpen(false)}
            className="mt-5 flex w-full items-center justify-center gap-3 rounded-lg bg-[#142D79] px-5 py-4 text-sm font-bold text-white"
          >
            Enquire About Admissions
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </header>
  );
}
