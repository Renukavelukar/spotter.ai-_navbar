"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/tms", label: "TMS" },
    { href: "/sentinel", label: "Sentinel" },
    { href: "/extension", label: "Extension" },
    { href: "/spotter-app", label: "Spotter App" },
    { href: "/loan-calculators", label: "Loan Calculators" },
    { href: "/insights", label: "Insights" },
  ];

  return (
    <nav className="w-full sticky top-0 z-50 bg-gray-900 text-white px-6 py-4 shadow-md backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <Image
            src="/logo.png"
            alt="Spotter.ai Logo"
            width={40}
            height={40}
            className="object-contain"
            priority
          />
          <span className="font-semibold text-xl tracking-wide">Spotter.ai</span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          <NavItem
            label="Home"
            isOpen={openMenu === "home"}
            onOpen={() => setOpenMenu("home")}
            onClose={() => setOpenMenu(null)}
            links={[
              { href: "/features", label: "Features" },
              { href: "/pricing", label: "Pricing" },
            ]}
          />

          <NavItem
            label="Lens"
            isOpen={openMenu === "lens"}
            onOpen={() => setOpenMenu("lens")}
            onClose={() => setOpenMenu(null)}
            links={[
              { href: "/tms", label: "TMS" },
              { href: "/sentinel", label: "Sentinel" },
              { href: "/extension", label: "Extension" },
              { href: "/spotter-app", label: "Spotter App" },
              { href: "/loan-calculators", label: "Loan Calculators" },
              { href: "/insights", label: "Insights" },
            ]}
          />

          {navLinks.map((item) => (
            <li key={item.href} className="relative group">
              <Link
                href={item.href}
                className="inline-block relative overflow-hidden"
              >
                {item.label}
                <span className="absolute left-0 bottom-0 h-0.5 w-full bg-[#20b2aa] transform scale-x-0 translate-y-1 opacity-0 group-hover:scale-x-100 group-hover:translate-y-0 group-hover:opacity-100 origin-left transition-all duration-500 ease-out shadow-[0_0_4px_#20b2aa]"></span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="md:hidden overflow-hidden bg-gray-800 border-t border-gray-700"
          >
            <ul className="flex flex-col py-4 px-4 space-y-2">
              <MobileDropdown
                label="Home"
                links={[
                  { href: "/features", label: "Features" },
                  { href: "/pricing", label: "Pricing" },
                ]}
              />
              <MobileDropdown
                label="Lens"
                links={[
                  { href: "/tms", label: "TMS" },
                  { href: "/sentinel", label: "Sentinel" },
                  { href: "/extension", label: "Extension" },
                  { href: "/spotter-app", label: "Spotter App" },
                  { href: "/loan-calculators", label: "Loan Calculators" },
                  { href: "/insights", label: "Insights" },
                ]}
              />

              {navLinks.map((item) => (
                <li key={item.href} className="py-2 border-b border-gray-700">
                  <Link href={item.href} onClick={() => setMobileOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

// Desktop Dropdown Item
function NavItem({
  label,
  isOpen,
  onOpen,
  onClose,
  links,
}: {
  label: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  links: { href: string; label: string }[];
}) {
  return (
    <li
      className="relative group"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button className="flex items-center gap-1 relative overflow-hidden">
        <span className="relative inline-block overflow-hidden">
          {label}
          <span className="absolute left-0 bottom-0 h-0.5 w-full bg-[#20b2aa] transform scale-x-0 translate-y-1 opacity-0 group-hover:scale-x-100 group-hover:translate-y-0 group-hover:opacity-100 origin-left transition-all duration-500 ease-out shadow-[0_0_4px_#20b2aa]"></span>
        </span>
        <ChevronDown size={16} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-52 bg-gray-800 border border-gray-700 rounded-md shadow-lg overflow-hidden backdrop-blur-sm"
          >
            {links.map((link) => (
              <li key={link.href} className="hover:bg-gray-700 px-4 py-3">
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

// Mobile Dropdown Item
function MobileDropdown({
  label,
  links,
}: {
  label: string;
  links: { href: string; label: string }[];
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className="border-b border-gray-700">
      <button
        className="w-full flex justify-between items-center py-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{label}</span>
        <ChevronDown
          size={16}
          className={`transform transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="pl-4 overflow-hidden"
          >
            {links.map((link) => (
              <li key={link.href} className="py-2">
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}
