"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
    return (
        <section className="py-24 bg-gradient-to-br from-pilots-navy via-[#0d2240] to-pilots-navy relative overflow-hidden text-white">
            {/* Glow effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pilots-gold/10 rounded-full blur-3xl" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pilots-gold/30 to-transparent" />

            <div className="container mx-auto px-6 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl mx-auto"
                >
                    <span className="text-pilots-gold font-bold tracking-widest uppercase mb-4 block text-sm">
                        Take the Next Step
                    </span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">
                        Ready to Transform{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pilots-gold to-pilots-silver">
                            Edo State&apos;s Future?
                        </span>
                    </h2>
                    <p className="text-lg text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
                        Join CAE Global LLC in a groundbreaking partnership that will
                        redefine aviation, drive economic growth, and generate sustainable
                        revenue for Edo State.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Button
                            size="lg"
                            className="bg-pilots-gold text-pilots-navy hover:bg-pilots-gold/90 transition-all hover:scale-105 font-bold text-base px-8 py-6 shadow-2xl shadow-pilots-gold/20"
                        >
                            Schedule a Meeting
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="border-white/30 text-white hover:bg-white/10 transition-all hover:scale-105 text-base px-8 py-6"
                        >
                            Download Proposal
                            <Download className="ml-2 h-5 w-5" />
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
