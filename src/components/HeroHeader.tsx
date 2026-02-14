"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface HeroHeaderProps {
    title: string;
    subtitle: string;
    imageSrc?: string; // Made optional
    backgroundImage?: string; // New prop
}

export default function HeroHeader({ title, subtitle, imageSrc, backgroundImage }: HeroHeaderProps) {
    // Priority: backgroundImage -> imageSrc -> Default
    const finalImage = backgroundImage || imageSrc || "/images/village-field.png";

    return (
        <div className="relative h-[80vh] w-full overflow-hidden">
            <div className="absolute inset-0 z-0">
                <Image
                    src={finalImage}
                    alt={title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-6xl font-bold tracking-tighter md:text-8xl font-serif"
                >
                    {title}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="mt-4 text-xl font-light tracking-wide md:text-2xl"
                >
                    {subtitle}
                </motion.p>
            </div>
        </div>
    );
}
