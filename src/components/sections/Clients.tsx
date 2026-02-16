"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const clients = [
    {
        name: "Edo State Government",
        logo: "/images/nigeria-coa.png",
        width: 80,
        height: 80,
    },
    {
        name: "NSIB",
        logo: "/images/nsib.jpg",
        width: 80,
        height: 80,
    },
    {
        name: "U.S. Army",
        logo: "/images/army.png",
        width: 80,
        height: 80,
    },
];

export function Clients() {
    return (
        <section id="clients" className="py-20 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 mb-12 text-center">
                <span className="text-[#d4af37] font-bold tracking-widest uppercase mb-4 block text-sm">
                    Trusted Partners
                </span>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0a192f]">
                    Serving Governments &amp; Agencies Worldwide
                </h2>
            </div>

            <div className="relative flex overflow-x-hidden group">
                <div className="flex animate-marquee whitespace-nowrap gap-16 items-center">
                    {/* Set 1 */}
                    {clients.map((client, index) => (
                        <div
                            key={`s1-${index}`}
                            className="flex flex-col items-center justify-center gap-4 min-w-[200px] transition-all duration-500"
                        >
                            <div className="relative h-24 w-24 flex items-center justify-center">
                                <Image
                                    src={client.logo}
                                    alt={client.name}
                                    width={client.width}
                                    height={client.height}
                                    className="object-contain max-h-full max-w-full"
                                />
                            </div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center max-w-[150px] whitespace-normal">
                                {client.name}
                            </p>
                        </div>
                    ))}

                    {/* Set 2 */}
                    {clients.map((client, index) => (
                        <div
                            key={`s2-${index}`}
                            className="flex flex-col items-center justify-center gap-4 min-w-[200px] transition-all duration-500"
                        >
                            <div className="relative h-24 w-24 flex items-center justify-center">
                                <Image
                                    src={client.logo}
                                    alt={client.name}
                                    width={client.width}
                                    height={client.height}
                                    className="object-contain max-h-full max-w-full"
                                />
                            </div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center max-w-[150px] whitespace-normal">
                                {client.name}
                            </p>
                        </div>
                    ))}

                    {/* Set 3 */}
                    {clients.map((client, index) => (
                        <div
                            key={`s3-${index}`}
                            className="flex flex-col items-center justify-center gap-4 min-w-[200px] transition-all duration-500"
                        >
                            <div className="relative h-24 w-24 flex items-center justify-center">
                                <Image
                                    src={client.logo}
                                    alt={client.name}
                                    width={client.width}
                                    height={client.height}
                                    className="object-contain max-h-full max-w-full"
                                />
                            </div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center max-w-[150px] whitespace-normal">
                                {client.name}
                            </p>
                        </div>
                    ))}

                    {/* Set 4 */}
                    {clients.map((client, index) => (
                        <div
                            key={`s4-${index}`}
                            className="flex flex-col items-center justify-center gap-4 min-w-[200px] transition-all duration-500"
                        >
                            <div className="relative h-24 w-24 flex items-center justify-center">
                                <Image
                                    src={client.logo}
                                    alt={client.name}
                                    width={client.width}
                                    height={client.height}
                                    className="object-contain max-h-full max-w-full"
                                />
                            </div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider text-center max-w-[150px] whitespace-normal">
                                {client.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Gradient fade on edges */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
        </section>
    );
}
