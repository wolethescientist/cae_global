"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function About() {
    return (
        <section
            id="about"
            className="py-24 bg-[#0a192f] text-white relative overflow-hidden"
        >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4af37]/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#87ceeb]/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 block text-sm"
                    >
                        About CAE Global LLC
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-serif font-bold mb-6"
                    >
                        A Leader in Aviation Solutions
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-gray-300 leading-relaxed"
                    >
                        CAE Global LLC is a premier aviation company based in the United
                        States, dedicated to providing world-class aircraft services. We
                        specialize in operational management, aircraft acquisition, and
                        strategic aviation partnerships that drive economic growth and
                        governance efficiency.
                    </motion.p>
                </div>

                {/* Image + Cards */}
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative h-96 rounded-2xl overflow-hidden border border-white/10"
                    >
                        <Image
                            src="/images/airport-runway.jpg"
                            alt="Airport operations"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f]/70 to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <Image
                                src="/images/cae-logo.svg"
                                alt="CAE Global LLC"
                                width={140}
                                height={50}
                                className="brightness-0 invert"
                            />
                        </div>
                    </motion.div>

                    <div className="space-y-6">
                        {[
                            {
                                title: "Our Mission",
                                description:
                                    "To transform aviation infrastructure across emerging markets, creating sustainable revenue streams and enhancing connectivity for governments and communities.",
                            },
                            {
                                title: "Our Expertise",
                                description:
                                    "With deep expertise in aircraft operations, fleet management, and airport development, we deliver turnkey aviation solutions that meet international safety and efficiency standards.",
                            },
                            {
                                title: "Our Commitment",
                                description:
                                    "We are committed to operating with transparency, fiscal responsibility, and a strong focus on generating measurable economic returns for our partners.",
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                                className="p-6 border border-white/10 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:border-[#d4af37]/30"
                            >
                                <h3 className="text-xl font-bold text-[#d4af37] mb-2 font-serif">
                                    {item.title}
                                </h3>
                                <p className="text-gray-400 leading-relaxed text-sm">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Addressed To Block */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto text-center bg-white/5 border border-[#d4af37]/20 rounded-2xl p-10 backdrop-blur-sm"
                >
                    <div className="mb-4">
                        <span className="text-[#d4af37] font-bold tracking-widest uppercase text-xs">
                            Proposal Addressed To
                        </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 font-serif">
                        His Excellency, Monday Okpebholo
                    </h3>
                    <p className="text-gray-400">Executive Governor of Edo State</p>
                    <p className="text-gray-500 text-sm">Government House, Benin City</p>
                </motion.div>
            </div>
        </section>
    );
}
