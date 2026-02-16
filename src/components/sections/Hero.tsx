"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

export function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section
            id="home"
            ref={ref}
            className="relative h-screen w-full overflow-hidden text-white"
        >
            {/* Background Image with Parallax */}
            <motion.div style={{ y: backgroundY }} className="absolute inset-0 z-0">
                <Image
                    src="/images/hero-jet.jpg"
                    alt="Aviation excellence"
                    fill
                    className="object-cover scale-110" // scale up slightly to avoid white edges during parallax
                    priority
                    quality={100}
                />
            </motion.div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a192f]/80 via-[#0a192f]/50 to-[#0a192f]/90 z-10" />

            {/* Animated Gradient Orbs */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.15, 0.25, 0.15],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-[#d4af37] blur-[120px] opacity-15 z-10"
            />
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                }}
                className="absolute bottom-20 -left-20 h-72 w-72 rounded-full bg-[#87ceeb] blur-[100px] opacity-10 z-10"
            />

            <div className="container relative z-20 mx-auto flex h-full flex-col justify-center px-6 md:px-12">
                <motion.div
                    style={{ y: textY }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="max-w-4xl space-y-6"
                >
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-[#d4af37] text-sm font-bold tracking-wider uppercase backdrop-blur-md mb-4">
                            Premium Aviation Services
                        </span>
                    </motion.div>

                    <h1 className="font-serif text-5xl font-bold leading-[1.1] md:text-7xl lg:text-8xl drop-shadow-2xl">
                        Advancing Aviation
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f9e588] to-[#c0c0c0]">
                            Across the Globe
                        </span>
                    </h1>

                    <p className="text-lg text-gray-200 md:text-xl max-w-2xl leading-relaxed drop-shadow-md font-light">
                        CAE Global LLC delivers world-class aviation training, simulation
                        technology, and strategic aircraft services to governments and
                        organizations worldwide.
                    </p>

                    <div className="flex flex-col gap-4 sm:flex-row pt-6">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="#services"
                            className="inline-flex items-center justify-center gap-2 bg-[#d4af37] text-[#0a192f] px-8 py-4 rounded-lg font-bold text-base transition-all shadow-xl shadow-[#d4af37]/20"
                        >
                            Our Services
                            <ArrowRight className="h-5 w-5" />
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                            whileTap={{ scale: 0.95 }}
                            href="#about"
                            className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-8 py-4 rounded-lg font-bold text-base backdrop-blur-sm transition-all"
                        >
                            Learn More
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 cursor-pointer"
                onClick={() => {
                    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }}
            >
                <span className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">
                    Scroll Down
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                    <ChevronDown className="h-5 w-5 text-[#d4af37]" />
                </motion.div>
            </motion.div>
        </section>
    );
}
