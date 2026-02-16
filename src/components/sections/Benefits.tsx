"use client";

import { motion } from "framer-motion";
import {
    BarChart3,
    Briefcase,
    Building2,
    Leaf,
    ShieldCheck,
    Zap,
} from "lucide-react";

const benefits = [
    {
        icon: <BarChart3 className="h-7 w-7" />,
        title: "Sustainable IGR Growth",
        description:
            "Charter services, cargo operations, and aviation services will create multiple revenue streams for the state beyond traditional sources.",
    },
    {
        icon: <Briefcase className="h-7 w-7" />,
        title: "Official Travel Efficiency",
        description:
            "Dedicated aircraft for government officials reduces travel time and costs, enabling faster decision-making and governance delivery.",
    },
    {
        icon: <Building2 className="h-7 w-7" />,
        title: "Airport Infrastructure",
        description:
            "Expansion of Edo State Airport into a regional hub, attracting airlines, businesses, and tourism to the state.",
    },
    {
        icon: <Zap className="h-7 w-7" />,
        title: "Economic Catalyst",
        description:
            "Aviation infrastructure attracts foreign direct investment, stimulates trade, and creates thousands of direct and indirect jobs.",
    },
    {
        icon: <ShieldCheck className="h-7 w-7" />,
        title: "Reduced Expenditure",
        description:
            "Eliminate costly commercial charters and ad-hoc travel arrangements, saving the government significant recurring costs.",
    },
    {
        icon: <Leaf className="h-7 w-7" />,
        title: "Sustainable Development",
        description:
            "Modern, fuel-efficient aircraft and green airport technologies align with global environmental sustainability goals.",
    },
];

export function Benefits() {
    return (
        <section id="benefits" className="py-24 bg-gray-50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pilots-gold/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-pilots-gold font-bold tracking-widest uppercase mb-4 block text-sm"
                    >
                        Key Benefits
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold text-pilots-navy mb-6"
                    >
                        Why This Partnership Matters
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-gray-600 max-w-2xl mx-auto"
                    >
                        The partnership between CAE Global LLC and the Edo State Government
                        delivers transformative benefits across governance, economy, and
                        infrastructure.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08, duration: 0.5 }}
                            className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-pilots-gold/20 overflow-hidden"
                        >
                            {/* Hover accent gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-pilots-gold/0 to-pilots-gold/0 group-hover:from-pilots-gold/5 group-hover:to-transparent transition-all duration-500" />

                            <div className="relative z-10">
                                <div className="mb-5 h-14 w-14 rounded-xl bg-pilots-navy flex items-center justify-center text-pilots-gold group-hover:bg-pilots-gold group-hover:text-pilots-navy transition-all duration-300">
                                    {benefit.icon}
                                </div>
                                <h3 className="text-xl font-bold text-pilots-navy mb-3 group-hover:text-pilots-gold transition-colors">
                                    {benefit.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {benefit.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
