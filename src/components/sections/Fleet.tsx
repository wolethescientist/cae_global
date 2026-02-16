"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const fleet = [
    {
        image: "/images/hero-jet.jpg",
        title: "Global Express",
        subtitle: "Long-Range Business Jet",
        description:
            "Ultra-long-range capability with intercontinental reach, ideal for executive government and corporate delegations.",
        specs: ["Range: 6,000nm", "Passengers: 13-19", "Speed: Mach 0.89"],
    },
    {
        image: "/images/jet-tarmac.jpg",
        title: "Challenger 650",
        subtitle: "Super Midsize Jet",
        description:
            "The perfect balance of range, comfort, and performance for domestic and regional operations.",
        specs: ["Range: 4,000nm", "Passengers: 10-12", "Speed: Mach 0.85"],
    },
    {
        image: "/images/jet-exterior.jpg",
        title: "Citation Sovereign+",
        subtitle: "Midsize Business Jet",
        description:
            "Versatile aircraft for regional charter services and short-haul operations with excellent runway performance.",
        specs: ["Range: 3,200nm", "Passengers: 8-12", "Speed: Mach 0.80"],
    },
];

export function Fleet() {
    return (
        <section
            id="fleet"
            className="py-24 bg-[#0a192f] text-white relative overflow-hidden"
        >
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
            />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 block text-sm"
                    >
                        Our Fleet
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold mb-6"
                    >
                        World-Class Aircraft
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-gray-400 max-w-2xl mx-auto"
                    >
                        We operate and manage a fleet of modern, fuel-efficient aircraft
                        configured for executive travel, charter services, and cargo
                        operations.
                    </motion.p>
                </div>

                <motion.div
                    className="grid md:grid-cols-3 gap-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: {
                                staggerChildren: 0.2,
                            },
                        },
                    }}
                >
                    {fleet.map((aircraft, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 50 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    transition: { type: "spring", stiffness: 50, damping: 20 },
                                },
                            }}
                            className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-[#d4af37]/30 transition-all duration-500 bg-white/5 backdrop-blur-sm"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <Image
                                    src={aircraft.image}
                                    alt={aircraft.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#d4af37] transition-colors">
                                    {aircraft.title}
                                </h3>
                                <p className="text-[#d4af37] text-sm mb-3 font-medium">
                                    {aircraft.subtitle}
                                </p>
                                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                    {aircraft.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {aircraft.specs.map((spec, i) => (
                                        <span
                                            key={i}
                                            className="text-xs bg-white/10 px-3 py-1 rounded-full text-gray-300"
                                        >
                                            {spec}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Interior showcase */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-16 grid md:grid-cols-2 gap-8"
                >
                    <div className="relative h-72 rounded-2xl overflow-hidden border border-white/10">
                        <Image
                            src="/images/jet-interior.jpg"
                            alt="Luxury jet interior"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f] to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <h3 className="text-xl font-bold text-white">
                                Luxury Interiors
                            </h3>
                            <p className="text-gray-300 text-sm">
                                Executive-class cabins for comfort and productivity
                            </p>
                        </div>
                    </div>
                    <div className="relative h-72 rounded-2xl overflow-hidden border border-white/10">
                        <Image
                            src="/images/jet-luxury.jpg"
                            alt="Premium aircraft experience"
                            fill
                            className="object-cover hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f] to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <h3 className="text-xl font-bold text-white">
                                Premium Experience
                            </h3>
                            <p className="text-gray-300 text-sm">
                                Unmatched comfort for every journey
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
