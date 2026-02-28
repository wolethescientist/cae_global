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
                        <span className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 block text-sm">
                            Contact Us
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0a192f] mb-6">
                            Let&apos;s Discuss Your Aviation Needs
                        </h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-10">
                            Whether you&apos;re looking for pilot training, aircraft
                            acquisition, fleet management, or simulation solutions — our team
                            is ready to help. Reach out to start the conversation.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-xl bg-[#0a192f] flex items-center justify-center text-[#d4af37] shrink-0">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#0a192f] mb-1">Email</h4>
                                    <p className="text-gray-600">info@caegloballlc.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-xl bg-[#0a192f] flex items-center justify-center text-[#d4af37] shrink-0">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#0a192f] mb-1">Phone</h4>
                                    <p className="text-gray-600">+1 (302) 394-7463</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="h-12 w-12 rounded-xl bg-[#0a192f] flex items-center justify-center text-[#d4af37] shrink-0">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#0a192f] mb-1">
                                        Headquarters
                                    </h4>
                                    <p className="text-gray-600">
                                        4908 Tampa West Blvd
                                        <br />
                                        Tampa, FL 33619, USA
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
                            <h3 className="text-2xl font-bold text-[#0a192f] mb-6 font-serif">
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
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all text-sm bg-gray-50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="your@email.com"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all text-sm bg-gray-50"
                                    />
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Organization
                                </label>
                                <input
                                    type="text"
                                    placeholder="Your Company / Organization"
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all text-sm bg-gray-50"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Service Interested In
                                </label>
                                <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all text-sm bg-gray-50 text-gray-600">
                                    <option value="">Select a service</option>
                                    <option value="training">Pilot Training</option>
                                    <option value="simulation">Flight Simulation</option>
                                    <option value="acquisition">Aircraft Acquisition</option>
                                    <option value="charter">Charter Services</option>
                                    <option value="maintenance">Aircraft Maintenance</option>
                                    <option value="defense">Defense Solutions</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                    Message
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Tell us about your aviation needs..."
                                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37] transition-all text-sm bg-gray-50 resize-none"
                                />
                            </div>
                            <Button
                                type="submit"
                                size="lg"
                                className="w-full bg-[#d4af37] text-[#0a192f] hover:bg-[#e8c84a] transition-all hover:scale-[1.02] font-bold"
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
