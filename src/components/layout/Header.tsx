"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

export const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800 py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="container mx-auto px-6 max-w-6xl flex items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tighter text-white">
                    João<span className="text-blue-500">.</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
                    <Link href="#sobre" className="hover:text-white transition-colors">Sobre</Link>
                    <Link href="#especialidades" className="hover:text-white transition-colors">Especialidades</Link>
                    <Link href="/cases" className="hover:text-white transition-colors">Cases</Link>
                </nav>

                <Link
                    href="https://wa.me/5535987064191?text=Ol%C3%A1%20Jo%C3%A3o!%20Vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto."
                    target="_blank"
                    className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
                >
                    <MessageCircle className="w-4 h-4" />
                    Falar no WhatsApp
                </Link>
            </div>
        </motion.header>
    );
};
