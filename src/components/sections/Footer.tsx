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
                            CAE Global LLC is a world leader in aviation training, simulation
                            technology, and strategic aircraft services. We help governments
                            and organizations achieve operational excellence through
                            innovation and safety.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-[#d4af37] mb-4 uppercase tracking-wider text-sm">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {[
                                "Home",
                                "About",
                                "Services",
                                "Fleet",
                                "Clients",
                                "Contact",
                            ].map((link) => (
                                <li key={link}>
                                    <a
                                        href={`#${link.toLowerCase()}`}
                                        className="text-gray-400 hover:text-[#d4af37] text-sm transition-colors"
                                    >
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Address */}
                    <div>
                        <h4 className="font-bold text-[#d4af37] mb-4 uppercase tracking-wider text-sm">
                            Headquarters
                        </h4>
                        <address className="text-gray-400 text-sm not-italic space-y-1 mb-6">
                            <p>4908 Tampa West Blvd</p>
                            <p>Tampa, FL 33619</p>
                            <p>United States of America</p>
                        </address>

                        <h4 className="font-bold text-[#d4af37] mb-2 uppercase tracking-wider text-sm">
                            Contact
                        </h4>
                        <div className="text-gray-400 text-sm space-y-1">
                            <p>info@caegloballlc.com</p>
                            <p>+1 (813) 885-7481</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} CAE Global LLC. All rights
                        reserved.
                    </p>
                    <p className="text-gray-600 text-xs">
                        Aviation Training &bull; Simulation &bull; Aircraft Services &bull;
                        Tampa, FL, USA
                    </p>
                </div>
            </div>
        </footer>
    );
}
