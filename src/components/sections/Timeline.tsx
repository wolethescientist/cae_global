"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText, Handshake, Search, Rocket } from "lucide-react";

const steps = [
    {
        step: "01",
        icon: <FileText className="h-6 w-6" />,
        title: "Proposal Review",
        description:
            "The Edo State Government reviews the comprehensive acquisition and partnership proposal from CAE Global LLC.",
    },
    {
        step: "02",
        icon: <Search className="h-6 w-6" />,
        title: "Due Diligence",
        description:
            "Technical, financial, and legal assessments are conducted to validate the project's viability and alignment with state objectives.",
    },
    {
        step: "03",
        icon: <Handshake className="h-6 w-6" />,
        title: "Partnership Agreement",
        description:
            "Formal agreements are executed, defining roles, responsibilities, revenue-sharing models, and operational frameworks.",
    },
    {
        step: "04",
        icon: <Rocket className="h-6 w-6" />,
        title: "Implementation",
        description:
            "Aircraft acquisition, airport expansion, and operational launch with CAE Global LLC managing day-to-day aviation services.",
    },
];

export function Timeline() {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-pilots-gold font-bold tracking-widest uppercase mb-4 block text-sm"
                    >
                        Implementation Roadmap
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold text-pilots-navy mb-6"
                    >
                        Path to Partnership
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-gray-600 max-w-2xl mx-auto"
                    >
                        A clear, structured approach to bringing this transformative aviation project to life.
                    </motion.p>
                </div>

                <div className="max-w-4xl mx-auto">
                    {steps.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            className="flex gap-6 mb-12 last:mb-0 group"
                        >
                            {/* Step Number */}
                            <div className="flex flex-col items-center">
                                <div className="h-16 w-16 rounded-2xl bg-pilots-navy text-pilots-gold flex items-center justify-center text-2xl font-bold font-serif group-hover:bg-pilots-gold group-hover:text-pilots-navy transition-all duration-300 shrink-0">
                                    {item.step}
                                </div>
                                {index < steps.length - 1 && (
                                    <div className="w-0.5 h-full bg-gradient-to-b from-pilots-gold/50 to-transparent mt-4" />
                                )}
                            </div>

                            {/* Content */}
                            <div className="pb-8">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-pilots-gold">{item.icon}</span>
                                    <h3 className="text-2xl font-bold text-pilots-navy group-hover:text-pilots-gold transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                                <p className="text-gray-600 leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
