"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Proposal", href: "#proposal" },
    { label: "About", href: "#about" },
    { label: "Benefits", href: "#benefits" },
    { label: "Fleet", href: "#fleet" },
    { label: "Contact", href: "#contact" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? "bg-[#0a192f]/95 backdrop-blur-xl shadow-2xl shadow-black/20 py-2"
                    : "bg-transparent py-4"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <a href="#home" className="flex items-center gap-3 group">
                    <Image
                        src="/images/cae-logo.svg"
                        alt="CAE Global LLC"
                        width={160}
                        height={55}
                        className="brightness-0 invert group-hover:opacity-80 transition-opacity"
                    />
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm text-gray-300 hover:text-[#d4af37] transition-colors duration-300 tracking-wide uppercase font-medium"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        className="ml-4 px-6 py-2.5 bg-[#d4af37] text-[#0a192f] text-sm font-bold rounded-lg hover:bg-[#e8c84a] transition-all hover:scale-105 shadow-lg shadow-[#d4af37]/20"
                    >
                        Get in Touch
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden text-white"
                    aria-label="Toggle Menu"
                >
                    {mobileOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#0a192f]/98 backdrop-blur-xl border-t border-white/5"
                    >
                        <div className="container mx-auto px-6 py-8 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="text-lg text-gray-300 hover:text-[#d4af37] py-2 border-b border-white/5 transition-colors"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#contact"
                                onClick={() => setMobileOpen(false)}
                                className="mt-4 px-6 py-3 bg-[#d4af37] text-[#0a192f] text-center font-bold rounded-lg hover:bg-[#e8c84a] transition-all"
                            >
                                Get in Touch
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
