"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface CounterProps {
    end: number;
    suffix?: string;
    prefix?: string;
    duration?: number;
}

function Counter({
    end,
    suffix = "",
    prefix = "",
    duration = 2,
}: CounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (!isInView) return;
        let startTime: number | null = null;
        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min(
                (timestamp - startTime) / (duration * 1000),
                1
            );
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [isInView, end, duration]);

    return (
        <span ref={ref}>
            {prefix}
            {count.toLocaleString()}
            {suffix}
        </span>
    );
}

interface StatItem {
    value: number;
    suffix: string;
    label: string;
    prefix?: string;
}

const stats: StatItem[] = [
    { value: 150, suffix: "K+", label: "Pilots Trained Annually" },
    { value: 340, suffix: "+", label: "Full-Flight Simulators" },
    { value: 70, suffix: "+", label: "Training Locations" },
    { value: 40, suffix: "+", label: "Years of Excellence" },
];

export function Stats() {
    return (
        <section className="py-20 bg-gradient-to-r from-[#0a192f] via-[#0d2240] to-[#0a192f] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-4xl md:text-5xl font-bold text-[#d4af37] mb-2 font-serif">
                                <Counter
                                    end={stat.value}
                                    suffix={stat.suffix}
                                    prefix={stat.prefix || ""}
                                />
                            </div>
                            <p className="text-gray-400 text-sm uppercase tracking-wider">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
