"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
    CheckCircle2,
    TrendingUp,
    DollarSign,
    Globe,
    FileText,
} from "lucide-react";

const highlights = [
    {
        icon: <Globe className="h-7 w-7 text-[#d4af37]" />,
        title: "Enhanced Connectivity",
        description:
            "Providing dedicated state-owned aircraft services to improve air connectivity for official efficiency.",
    },
    {
        icon: <DollarSign className="h-7 w-7 text-[#d4af37]" />,
        title: "Revenue Generation",
        description:
            "Operating aircraft as productive economic assets to generate direct and indirect revenue for the state.",
    },
    {
        icon: <TrendingUp className="h-7 w-7 text-[#d4af37]" />,
        title: "Fiscal Sustainability",
        description:
            "Reducing recurrent government expenditure while increasing Internally Generated Revenue (IGR).",
    },
    {
        icon: <CheckCircle2 className="h-7 w-7 text-[#d4af37]" />,
        title: "Strategic Investment",
        description:
            "Aligning with Edo State's economic development agenda and investment attraction goals.",
    },
];

export function Proposal() {
    return (
        <section id="proposal" className="relative overflow-hidden">
            {/* ─── Part 1: Proposal Header ─── */}
            <div className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Text */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="h-10 w-10 bg-[#0a192f] rounded-lg flex items-center justify-center">
                                    <FileText className="h-5 w-5 text-[#d4af37]" />
                                </div>
                                <span className="text-[#d4af37] font-bold tracking-widest uppercase text-sm">
                                    Official Proposal
                                </span>
                            </div>

                            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#0a192f] mb-4 leading-tight">
                                Proposal for the Acquisition of a State-Owned Aircraft and
                                Expansion of Edo State Airport
                            </h2>
                            <p className="text-lg text-[#d4af37] font-semibold mb-8">
                                For Sustainable Internally Generated Revenue (IGR)
                            </p>

                            {/* Addressed To */}
                            <div className="bg-gray-50 border border-gray-100 rounded-xl p-6 mb-8">
                                <p className="text-sm text-gray-500 uppercase tracking-wider mb-3 font-bold">
                                    Addressed To
                                </p>
                                <p className="text-[#0a192f] font-bold text-lg">
                                    His Excellency, Monday Okpebholo
                                </p>
                                <p className="text-gray-600">
                                    Executive Governor of Edo State
                                </p>
                                <p className="text-gray-600">Government House, Benin City</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <Image
                                    src="/images/cae-logo.svg"
                                    alt="CAE Global LLC"
                                    width={140}
                                    height={50}
                                />
                                <div className="h-10 w-px bg-gray-200" />
                                <span className="text-gray-500 text-sm">
                                    Submitted by CAE Global LLC, USA
                                </span>
                            </div>
                        </motion.div>

                        {/* Right: Image collage */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="grid grid-cols-2 gap-4"
                        >
                            <div className="relative h-64 rounded-2xl overflow-hidden col-span-2">
                                <Image
                                    src="/images/hero-jet.jpg"
                                    alt="Private Jet in Flight"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="relative h-48 rounded-2xl overflow-hidden">
                                <Image
                                    src="/images/jet-tarmac.jpg"
                                    alt="Jet on tarmac"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div className="relative h-48 rounded-2xl overflow-hidden">
                                <Image
                                    src="/images/jet-exterior.jpg"
                                    alt="Jet exterior"
                                    fill
                                    className="object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ─── Part 2: Full Proposal Text ─── */}
            <div className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12 space-y-6"
                        >
                            {/* Proposal text — verbatim from the document image */}
                            <p className="text-gray-700 text-lg leading-relaxed">
                                This proposal outlines a strategic partnership to enhance and to
                                provide a dedicated state owned aircraft services owned and
                                operated by CAE Global LLC, USA, on behalf of Edo state
                                government to generate revenue and for official travel
                                efficiency, improve air connectivity, and generate sustainable
                                Internally Generated Revenue (IGR).
                            </p>

                            <p className="text-gray-700 text-lg leading-relaxed">
                                This proposal seeks the approval of the Edo State Government for
                                the acquisition of a state-owned aircraft and the expansion of
                                Edo State Airport as a strategic investment aimed at improving
                                governance efficiency and significantly increasing the
                                State&apos;s Internally Generated Revenue (IGR).
                            </p>

                            <p className="text-gray-700 text-lg leading-relaxed">
                                The initiative is structured to ensure that the aircraft and
                                airport infrastructure operate as productive economic assets,
                                generating direct and indirect revenue while reducing recurrent
                                government expenditure. The project aligns with Edo State&apos;s
                                economic development agenda, investment attraction goals, and
                                fiscal sustainability objectives.
                            </p>

                            <div className="border-l-4 border-[#d4af37] pl-6 py-4 my-8 bg-[#faf8f0] rounded-r-xl">
                                <p className="italic text-[#0a192f] font-medium text-lg">
                                    &ldquo;The project aligns with Edo State&apos;s economic
                                    development agenda, investment attraction goals, and fiscal
                                    sustainability objectives.&rdquo;
                                </p>
                            </div>

                            {/* Extended Proposal Content */}
                            <h3 className="text-2xl font-serif font-bold text-[#0a192f] pt-4">
                                1. Executive Summary
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                CAE Global LLC proposes a public-private partnership with the Edo
                                State Government for the acquisition, operation, and management
                                of a state-owned aircraft fleet, alongside the strategic
                                expansion and modernization of Edo State Airport (Benin
                                Airport). This initiative is designed to position Edo State as a
                                regional aviation hub in southern Nigeria, creating multiple
                                revenue streams and significantly boosting the state&apos;s
                                Internally Generated Revenue (IGR).
                            </p>

                            <h3 className="text-2xl font-serif font-bold text-[#0a192f] pt-4">
                                2. Objectives
                            </h3>
                            <ul className="space-y-3 text-gray-700 text-lg">
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-[#d4af37] shrink-0 mt-0.5" />
                                    <span>
                                        Acquire and operate a modern, fuel-efficient aircraft for
                                        official state travel and charter services.
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-[#d4af37] shrink-0 mt-0.5" />
                                    <span>
                                        Generate sustainable internal revenue through charter
                                        operations, cargo services, and executive travel bookings.
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-[#d4af37] shrink-0 mt-0.5" />
                                    <span>
                                        Expand and modernize Edo State Airport to attract commercial
                                        airlines and international traffic.
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-[#d4af37] shrink-0 mt-0.5" />
                                    <span>
                                        Reduce the state government&apos;s reliance on costly
                                        commercial charters and ad-hoc travel arrangements.
                                    </span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <CheckCircle2 className="h-6 w-6 text-[#d4af37] shrink-0 mt-0.5" />
                                    <span>
                                        Create direct and indirect employment opportunities for Edo
                                        State residents.
                                    </span>
                                </li>
                            </ul>

                            <h3 className="text-2xl font-serif font-bold text-[#0a192f] pt-4">
                                3. Scope of the Proposal
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                The scope encompasses three core areas: (a) the acquisition of a
                                state-of-the-art business jet suitable for both executive
                                government travel and commercial charter operations; (b) the
                                establishment of an aviation services company jointly managed by
                                the state and CAE Global LLC; and (c) the phased expansion of
                                Edo State Airport including terminal upgrades, runway
                                extensions, and the development of a cargo handling facility.
                            </p>

                            <h3 className="text-2xl font-serif font-bold text-[#0a192f] pt-4">
                                4. Revenue Model
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                Revenue will be generated from multiple streams including
                                executive charter services for corporate clients and government
                                officials, domestic and regional scheduled flights, air cargo
                                and logistics operations, aircraft maintenance and ground
                                handling services, airport landing and parking fees from
                                increased traffic, and aviation training programs. The projected
                                annual revenue from combined operations is estimated to
                                significantly exceed operational costs within the first 18
                                months of operations.
                            </p>

                            <h3 className="text-2xl font-serif font-bold text-[#0a192f] pt-4">
                                5. Investment and Returns
                            </h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                CAE Global LLC will facilitate the aircraft acquisition and
                                provide operational management expertise. The partnership model
                                ensures that the Edo State Government retains ownership of the
                                aircraft asset while benefiting from professional operational
                                management, risk-sharing, and guaranteed minimum revenue
                                commitments. The return on investment is projected to manifest
                                within 24-36 months of operation launch.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* ─── Part 3: Key Highlights Cards ─── */}
            <div className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-14">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-serif font-bold text-[#0a192f]"
                        >
                            Key Highlights
                        </motion.h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {highlights.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="p-6 bg-white border border-gray-100 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:border-[#d4af37]/30 group cursor-default"
                            >
                                <div className="mb-4 bg-[#0a192f]/5 p-3 rounded-full w-fit group-hover:bg-[#d4af37]/10 transition-colors">
                                    {feature.icon}
                                </div>
                                <h3 className="text-lg font-bold text-[#0a192f] mb-2 group-hover:text-[#d4af37] transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
