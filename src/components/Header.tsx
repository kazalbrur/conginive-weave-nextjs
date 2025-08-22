"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { name: "Home", href: "#hero", active: true },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Pricing", href: "#pricing" },
    { name: "Blog", href: "#blog" },
    { name: "Contact", href: "#contact" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full bg-white rounded-[25px] px-4 lg:px-6 py-4 lg:py-5 shadow-sm relative z-50">
      <div className="flex items-center justify-between">
        {/* Mobile Menu Icon */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-6 h-6 text-ai-dark lg:hidden"
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Desktop Menu Icon */}
        <Menu className="w-5 h-5 text-ai-dark hidden lg:block" />

        {/* Logo */}
        <div className="ml-4 lg:ml-20">
          <Link href="/">
            <h1 className="text-xl lg:text-[27px] font-normal text-ai-dark cursor-pointer hover:text-ai-purple transition-colors">
              CognitiveWeave
            </h1>
          </Link>
        </div>

        {/* Desktop Navigation Menu */}
        <nav className="hidden lg:flex items-center space-x-6 bg-gray-50 px-6 py-2 rounded-lg">
          {navigationItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollToSection(item.href)}
              className={`flex items-center px-4 py-2 rounded-lg transition-all ${
                item.active
                  ? "bg-ai-dark text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span className="text-sm font-bold uppercase">{item.name}</span>
              {item.name === "Services" || item.name === "About" ? (
                <svg
                  className="w-1.5 h-2 ml-2 fill-current rotate-[23deg]"
                  viewBox="0 0 6 5"
                >
                  <path d="M3.48512 0.615675C4.11824 -0.00342869 5.18426 0.44514 5.18426 1.33066L5.18426 3.96688C5.18426 4.51916 4.73655 4.96688 4.18426 4.96688L1.48833 4.96688C0.592017 4.96688 0.148337 3.87855 0.789184 3.2519L3.48512 0.615675Z" />
                </svg>
              ) : null}
            </button>
          ))}
        </nav>

        {/* Search Icon */}
        <Search className="w-4 h-4 text-gray-700 hidden lg:block" />

        {/* Get in Touch Button */}
        <button
          onClick={() => scrollToSection("#contact")}
          className="border-2 border-transparent bg-gradient-btn-1 bg-clip-border rounded-full px-3 lg:px-8 py-2 lg:py-4 relative transition-transform hover:scale-105"
        >
          <div className="absolute inset-[2px] bg-white rounded-full flex items-center justify-center">
            <span className="text-gray-700 font-semibold text-xs lg:text-sm">
              Get in Touch
            </span>
          </div>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-[25px] shadow-lg lg:hidden z-50">
          <nav className="px-6 py-4">
            {navigationItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`block w-full text-left px-4 py-3 rounded-lg mb-2 transition-all ${
                  item.active
                    ? "bg-ai-dark text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <span className="text-sm font-bold uppercase">{item.name}</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
