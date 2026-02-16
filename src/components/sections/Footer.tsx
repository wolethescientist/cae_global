"use client";

import Image from "next/image";

export function Footer() {
    return (
        <footer className="bg-[#0a192f] text-white py-16 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    {/* Logo & Description */}
                    <div className="md:col-span-2">
                        <Image
                            src="/images/cae-logo.svg"
                            alt="CAE Global LLC"
                            width={160}
                            height={55}
                            className="brightness-0 invert mb-4"
                        />
                        <p className="text-gray-400 leading-relaxed max-w-md text-sm">
                            CAE Global LLC is a strategic aviation partner committed to
                            enhancing governance efficiency, economic development, and
                            sustainable revenue generation through world-class aircraft
                            services.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-[#d4af37] mb-4 uppercase tracking-wider text-sm">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {["Home", "Proposal", "About", "Benefits", "Fleet", "Contact"].map(
                                (link) => (
                                    <li key={link}>
                                        <a
                                            href={`#${link.toLowerCase()}`}
                                            className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Address */}
                    <div>
                        <h4 className="font-bold text-[#d4af37] mb-4 uppercase tracking-wider text-sm">
                            Addressed To
                        </h4>
                        <address className="text-gray-400 text-sm not-italic space-y-1">
                            <p className="font-medium text-white">His Excellency,</p>
                            <p>Monday Okpebholo</p>
                            <p>Executive Governor of Edo State</p>
                            <p>Government House, Benin City</p>
                        </address>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} CAE Global LLC. All rights
                        reserved.
                    </p>
                    <p className="text-gray-600 text-xs">
                        Strategic Aviation Partner | United States of America
                    </p>
                </div>
            </div>
        </footer>
    );
}
