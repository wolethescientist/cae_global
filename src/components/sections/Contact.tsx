"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
    return (
        <section id="contact" className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16">
                    {/* Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-pilots-gold font-bold tracking-widest uppercase mb-4 block text-sm">
                            Contact Us
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-pilots-navy mb-6">
                            Let&apos;s Build the Future of Aviation in Edo State
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-10">
                            We welcome the opportunity to discuss this proposal further with
                            the Edo State Government and key stakeholders. Reach out to our
                            team to explore how this partnership can transform the state&apos;s
                            economic landscape.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-xl bg-pilots-navy flex items-center justify-center text-pilots-gold shrink-0">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-pilots-navy mb-1">Email</h4>
                                    <p className="text-gray-600">info@caegloballlc.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-xl bg-pilots-navy flex items-center justify-center text-pilots-gold shrink-0">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-pilots-navy mb-1">Phone</h4>
                                    <p className="text-gray-600">+1 (800) CAE-GLOBAL</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-xl bg-pilots-navy flex items-center justify-center text-pilots-gold shrink-0">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-pilots-navy mb-1">
                                        Headquarters
                                    </h4>
                                    <p className="text-gray-600">
                                        CAE Global LLC, United States of America
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                    >
                        <form className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                            <h3 className="text-2xl font-bold text-pilots-navy mb-6 font-serif">
                                Send a Message
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pilots-gold/50 focus:border-pilots-gold transition-all text-sm bg-gray-50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="your@email.com"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pilots-gold/50 focus:border-pilots-gold transition-all text-sm bg-gray-50"
                                    />
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Organization
                                </label>
                                <input
                                    type="text"
                                    placeholder="Government / Organization"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pilots-gold/50 focus:border-pilots-gold transition-all text-sm bg-gray-50"
                                />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Message
                                </label>
                                <textarea
                                    rows={5}
                                    placeholder="Your message about the proposal..."
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pilots-gold/50 focus:border-pilots-gold transition-all text-sm bg-gray-50 resize-none"
                                />
                            </div>
                            <Button
                                type="submit"
                                size="lg"
                                className="w-full bg-pilots-gold text-pilots-navy hover:bg-pilots-gold/90 transition-all hover:scale-[1.02] font-bold"
                            >
                                Send Message
                                <Send className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
