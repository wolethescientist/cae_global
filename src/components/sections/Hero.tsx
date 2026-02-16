"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <section
            id="home"
            className="relative h-screen w-full overflow-hidden text-white"
        >
            {/* Background Image */}
            <Image
                src="/images/hero-jet.jpg"
                alt="Private jet in flight"
                fill
                className="object-cover"
                priority
                quality={90}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a192f]/85 via-[#0a192f]/60 to-[#0a192f]/95" />

            {/* Animated Gradient Orbs */}
            <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-[#d4af37] blur-[120px] opacity-15 animate-pulse" />
            <div className="absolute bottom-20 -left-20 h-72 w-72 rounded-full bg-[#87ceeb] blur-[100px] opacity-10 animate-pulse" />

            <div className="container relative mx-auto flex h-full flex-col justify-center px-6 md:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-4xl space-y-6"
                >
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <Image
                            src="/images/cae-logo.svg"
                            alt="CAE Global LLC"
                            width={220}
                            height={80}
                            className="mb-4 brightness-0 invert"
                        />
                    </motion.div>

                    <h1 className="font-serif text-5xl font-bold leading-[1.1] md:text-7xl lg:text-8xl">
                        Elevating Edo State
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#e8c84a] to-[#c0c0c0]">
                            Through Strategic Aviation
                        </span>
                    </h1>

                    <p className="text-lg text-gray-300 md:text-xl max-w-2xl leading-relaxed">
                        Proposal for the acquisition of a state-owned aircraft and expansion
                        of Edo State Airport for sustainable Internally Generated Revenue
                        (IGR).
                    </p>

                    <div className="flex flex-col gap-4 sm:flex-row pt-4">
                        <a
                            href="#proposal"
                            className="inline-flex items-center justify-center gap-2 bg-[#d4af37] text-[#0a192f] px-8 py-4 rounded-lg font-bold text-base hover:bg-[#e8c84a] transition-all hover:scale-105 shadow-2xl shadow-[#d4af37]/20"
                        >
                            Explore Proposal
                            <ArrowRight className="h-5 w-5" />
                        </a>
                        <a
                            href="#about"
                            className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-base hover:bg-white/10 transition-all hover:scale-105"
                        >
                            Learn About CAE Global
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-xs text-gray-400 uppercase tracking-widest">
                    Scroll
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    <ChevronDown className="h-5 w-5 text-[#d4af37]" />
                </motion.div>
            </motion.div>
        </section>
    );
}
