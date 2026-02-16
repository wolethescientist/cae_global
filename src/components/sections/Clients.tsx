"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const clients = [
    {
        name: "Edo State Government",
        subtitle: "State Government, Nigeria",
        description: "Aircraft acquisition and aviation partnership",
    },
    {
        name: "NSIB",
        subtitle: "Nigerian Safety Investigation Bureau",
        description: "Aviation safety and investigation services",
    },
    {
        name: "U.S. Department of Defense",
        subtitle: "United States Government",
        description: "Training and simulation solutions",
    },
    {
        name: "U.S. Customs & Border Protection",
        subtitle: "United States Government",
        description: "Pilot training services",
    },
    {
        name: "U.S. Army",
        subtitle: "United States Military",
        description: "Fixed-wing flight training",
    },
    {
        name: "U.S. Navy",
        subtitle: "United States Military",
        description: "T-44 aircraft crew training",
    },
];

export function Clients() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % clients.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="clients" className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 block text-sm"
                    >
                        Trusted Partners
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold text-[#0a192f] mb-6"
                    >
                        Our Clients &amp; Partners
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-gray-600 max-w-2xl mx-auto"
                    >
                        We are proud to serve governments, military organizations, and
                        aviation entities around the world.
                    </motion.p>
                </div>

                {/* Sliding Client Cards */}
                <div className="relative overflow-hidden mb-16">
                    <motion.div
                        className="flex gap-6"
                        animate={{ x: `-${currentIndex * (100 / 3)}%` }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                    >
                        {[...clients, ...clients].map((client, index) => (
                            <motion.div
                                key={index}
                                className="min-w-[calc(33.333%-16px)] bg-white rounded-2xl p-8 border border-gray-100 shadow-lg flex-shrink-0 hidden md:block"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: (index % 3) * 0.1 }}
                            >
                                {/* Logo placeholder with initials */}
                                <div className="h-20 w-20 rounded-2xl bg-[#0a192f] flex items-center justify-center mb-6">
                                    <span className="text-[#d4af37] font-bold text-xl font-serif">
                                        {client.name
                                            .split(" ")
                                            .map((w) => w[0])
                                            .join("")
                                            .slice(0, 3)}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold text-[#0a192f] mb-1">
                                    {client.name}
                                </h3>
                                <p className="text-[#d4af37] text-sm font-medium mb-3">
                                    {client.subtitle}
                                </p>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {client.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Mobile-friendly stacked cards */}
                    <div className="md:hidden space-y-4">
                        {clients.map((client, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg"
                            >
                                <div className="h-14 w-14 rounded-xl bg-[#0a192f] flex items-center justify-center mb-4">
                                    <span className="text-[#d4af37] font-bold text-lg font-serif">
                                        {client.name
                                            .split(" ")
                                            .map((w) => w[0])
                                            .join("")
                                            .slice(0, 3)}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-[#0a192f] mb-1">
                                    {client.name}
                                </h3>
                                <p className="text-[#d4af37] text-sm font-medium mb-2">
                                    {client.subtitle}
                                </p>
                                <p className="text-gray-600 text-sm">{client.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Sliding indicators */}
                <div className="flex justify-center gap-2">
                    {clients.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? "w-8 bg-[#d4af37]"
                                    : "w-2 bg-gray-300 hover:bg-gray-400"
                                }`}
                            aria-label={`Go to client ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
