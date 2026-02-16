"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
    GraduationCap,
    Monitor,
    Plane,
    Wrench,
    BarChart3,
    Shield,
} from "lucide-react";

const services = [
    {
        icon: <GraduationCap className="h-7 w-7" />,
        title: "Pilot Training & Academies",
        description:
            "Comprehensive pilot training programs from cadet to captain, covering airline, business, and helicopter aviation with over 150,000 pilots trained annually across our global network.",
    },
    {
        icon: <Monitor className="h-7 w-7" />,
        title: "Flight Simulation Technology",
        description:
            "Design, manufacture, and deployment of high-fidelity full-flight simulators including CAE 7000XR Series Level D — the industry gold standard for immersive training.",
    },
    {
        icon: <Plane className="h-7 w-7" />,
        title: "Aircraft Acquisition & Operations",
        description:
            "End-to-end aircraft acquisition, fleet management, and charter operations for government and private sector clients. We handle procurement, maintenance, and day-to-day operations.",
    },
    {
        icon: <Wrench className="h-7 w-7" />,
        title: "Aircraft Maintenance & Support",
        description:
            "Full-spectrum maintenance, repair, and overhaul (MRO) services for commercial, business, and military aircraft, ensuring maximum uptime and safety compliance.",
    },
    {
        icon: <BarChart3 className="h-7 w-7" />,
        title: "Aviation Software Solutions",
        description:
            "Advanced software for flight operations management, crew scheduling, airport management, and in-flight services — leveraging AI and data analytics for optimal performance.",
    },
    {
        icon: <Shield className="h-7 w-7" />,
        title: "Defense & Security Solutions",
        description:
            "Training and simulation solutions for military and security forces, enhancing force readiness through realistic mission rehearsal and tactical training programs.",
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-white relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Intro */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="lg:sticky lg:top-32"
                    >
                        <span className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 block text-sm">
                            What We Do
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0a192f] mb-6">
                            Comprehensive Aviation Solutions
                        </h2>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            From pilot training and flight simulation to aircraft acquisition
                            and defense solutions, CAE Global LLC provides the full spectrum of
                            aviation services. Our business model is built on delivering
                            measurable value through innovation, safety, and operational
                            excellence.
                        </p>

                        <div className="relative h-72 rounded-2xl overflow-hidden">
                            <Image
                                src="/images/jet-cockpit.jpg"
                                alt="Advanced cockpit technology"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f]/60 to-transparent" />
                            <div className="absolute bottom-6 left-6">
                                <p className="text-white font-bold text-lg">
                                    State-of-the-Art Technology
                                </p>
                                <p className="text-gray-300 text-sm">
                                    Powering safer skies worldwide
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Service Cards */}
                    <motion.div
                        className="space-y-6"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.15,
                                },
                            },
                        }}
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                                }}
                                className="group relative bg-white rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#d4af37]/20 overflow-hidden hover:-translate-y-1"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/0 to-[#d4af37]/0 group-hover:from-[#d4af37]/5 group-hover:to-transparent transition-all duration-500" />

                                <div className="relative z-10 flex gap-5">
                                    <div className="h-14 w-14 rounded-xl bg-[#0a192f] flex items-center justify-center text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#0a192f] transition-all duration-300 shrink-0 shadow-lg group-hover:shadow-[#d4af37]/30 group-hover:scale-110">
                                        {service.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-[#0a192f] mb-2 group-hover:text-[#d4af37] transition-colors">
                                            {service.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
