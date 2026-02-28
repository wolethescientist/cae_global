"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export function CTA() {
    return (
        <section className="py-24 bg-gradient-to-br from-[#0a192f] via-[#0d2240] to-[#0a192f] relative overflow-hidden text-white">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37]/10 rounded-full blur-3xl" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />

            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl mx-auto"
                >
                    <span className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 block text-sm">
                        Partner With Us
                    </span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                        Ready to Elevate{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#c0c0c0]">
                            Your Aviation Goals?
                        </span>
                    </h2>
                    <p className="text-lg text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
                        Whether you need pilot training, fleet management, aircraft
                        acquisition, or simulation technology — CAE Global LLC is your
                        trusted partner for aviation excellence.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <a
                            href="#contact"
                            className="inline-flex items-center gap-2 bg-[#d4af37] text-[#0a192f] px-8 py-4 rounded-lg font-bold text-base hover:bg-[#e8c84a] transition-all hover:scale-105 shadow-2xl shadow-[#d4af37]/20"
                        >
                            Get in Touch
                            <ArrowRight className="h-5 w-5" />
                        </a>
                        <a
                            href="tel:+13023947463"
                            className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-base hover:bg-white/10 transition-all hover:scale-105"
                        >
                            <Phone className="h-5 w-5" />
                            Call Us Today
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
