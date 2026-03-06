"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles, Workflow, Code2, Database, Rocket, TrendingUp, Users } from "lucide-react";

export const Hero = () => {
    // Theme states for the interactive UI
    const [activeControl, setActiveControl] = useState<"performance" | "escalabilidade" | "conversao">("conversao");

    const themes = {
        performance: {
            color: "green",
            hex: "#22c55e",
            hex400: "#4ade80",
            rgba: "rgba(34, 197, 94, 0.4)",
            borderRgba: "rgba(34, 197, 94, 0.3)",
            shadowRgba: "rgba(34, 197, 94, 0.2)",
            gradientFrom: "rgba(34, 197, 94, 0.2)",
            gradientTo: "rgba(16, 185, 129, 0.1)",
            innerBorderRgba: "rgba(34, 197, 94, 0.2)",
            bgClass: "bg-green-500",
            textClass: "text-green-500",
        },
        escalabilidade: {
            color: "red",
            hex: "#ef4444",
            hex400: "#f87171",
            rgba: "rgba(239, 68, 68, 0.4)",
            borderRgba: "rgba(239, 68, 68, 0.3)",
            shadowRgba: "rgba(239, 68, 68, 0.2)",
            gradientFrom: "rgba(239, 68, 68, 0.2)",
            gradientTo: "rgba(244, 63, 94, 0.1)",
            innerBorderRgba: "rgba(239, 68, 68, 0.2)",
            bgClass: "bg-red-500",
            textClass: "text-red-500",
        },
        conversao: {
            color: "blue",
            hex: "#3b82f6",
            hex400: "#60a5fa",
            rgba: "rgba(59, 130, 246, 0.4)",
            borderRgba: "rgba(59, 130, 246, 0.3)",
            shadowRgba: "rgba(59, 130, 246, 0.2)",
            gradientFrom: "rgba(59, 130, 246, 0.2)",
            gradientTo: "rgba(34, 211, 238, 0.1)",
            innerBorderRgba: "rgba(59, 130, 246, 0.2)",
            bgClass: "bg-blue-500",
            textClass: "text-blue-500",
        }
    };

    const currentTheme = themes[activeControl];

    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#050505]">
            {/* Subtle Grid Background */}
            <div
                className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)`,
                    backgroundSize: '4rem 4rem'
                }}
            />
            {/* Radial Gradient for central glow dependent on theme */}
            <div
                className={`absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px] pointer-events-none transition-colors duration-700 ${currentTheme.bgClass}/5`}
            />

            <div className="container relative mx-auto px-6 max-w-7xl flex flex-col lg:flex-row items-center justify-between z-10 text-white gap-12 lg:gap-8">

                {/* Left Side Content */}
                <div className="flex-1 flex flex-col items-start text-left max-w-2xl pt-10 lg:pt-0">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-900/50 bg-blue-950/20 text-xs font-bold text-blue-400 mb-8 uppercase tracking-wider"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        Disponível para novos projetos
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6"
                    >
                        Sistemas e Automações que geram
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Resultados</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-neutral-400 mb-10 leading-relaxed max-w-xl"
                    >
                        Especialista em Automação de Marketing, CRM e Experiências Digitais. Transformo o fluxo de trabalho da sua empresa conectando leads, vendas e dados de forma inteligente.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
                    >
                        <Link href="#projetos" className="w-full sm:w-auto">
                            <button className="w-full sm:w-auto h-14 px-8 rounded-full bg-blue-600 text-white font-bold text-lg hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] active:scale-95 flex items-center justify-center gap-2">
                                Ver meus projetos <Sparkles className="w-5 h-5" />
                            </button>
                        </Link>
                        <Link href="https://wa.me/5535987064191?text=Ol%C3%A1%20Jo%C3%A3o!%20Vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento." className="w-full sm:w-auto group flex items-center gap-2 text-neutral-400 hover:text-white transition-colors font-medium">
                            Solicitar orçamento <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="mt-10 flex items-center gap-6 pt-6 border-t border-neutral-800 w-full max-w-md"
                    >
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-white">+40</span>
                            <span className="text-xs text-neutral-500 uppercase tracking-wider">Projetos</span>
                        </div>
                        <div className="w-px h-8 bg-neutral-800" />
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-white">+10</span>
                            <span className="text-xs text-neutral-500 uppercase tracking-wider">Sistemas</span>
                        </div>
                        <div className="w-px h-8 bg-neutral-800" />
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-white">+100k</span>
                            <span className="text-xs text-neutral-500 uppercase tracking-wider">Leads</span>
                        </div>
                    </motion.div>
                </div>

                {/* Right Side Interactive Graphic */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex-1 relative w-full max-w-lg lg:max-w-none flex flex-col items-center justify-center mt-12 lg:mt-0"
                >
                    <div className="relative w-[340px] md:w-[480px] h-[360px] md:h-[480px] flex items-center justify-center">
                        {/* Circular Background Lines */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                                className="w-[85%] h-[85%] rounded-full border border-blue-500/10 absolute border-dashed"
                            />
                            <div className="w-[65%] h-[65%] rounded-full border border-blue-500/10 absolute" />

                            {/* SVG Connection Lines */}
                            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg">
                                {/* Left to Center Lines (Inputs) */}
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                                    d="M60 140 C 140 140, 160 240, 240 240"
                                    stroke={currentTheme.rgba} strokeWidth="1.5" strokeDasharray="4 4"
                                    className="transition-colors duration-700"
                                />
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, delay: 0.7, ease: "easeInOut" }}
                                    d="M40 240 L 240 240"
                                    stroke={currentTheme.rgba} strokeWidth="1.5" strokeDasharray="4 4"
                                    className="transition-colors duration-700"
                                />
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, delay: 0.9, ease: "easeInOut" }}
                                    d="M60 340 C 140 340, 160 240, 240 240"
                                    stroke={currentTheme.rgba} strokeWidth="1.5" strokeDasharray="4 4"
                                    className="transition-colors duration-700"
                                />

                                {/* Center to Right Lines (Outputs) */}
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, delay: 0.6, ease: "easeInOut" }}
                                    d="M240 240 C 320 240, 340 140, 420 140"
                                    stroke={currentTheme.rgba} strokeWidth="1.5" strokeDasharray="4 4"
                                    className="transition-colors duration-700"
                                />
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
                                    d="M240 240 L 440 240"
                                    stroke={currentTheme.rgba} strokeWidth="1.5" strokeDasharray="4 4"
                                    className="transition-colors duration-700"
                                />
                                <motion.path
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 1.5, delay: 1.0, ease: "easeInOut" }}
                                    d="M240 240 C 320 240, 340 340, 420 340"
                                    stroke={currentTheme.rgba} strokeWidth="1.5" strokeDasharray="4 4"
                                    className="transition-colors duration-700"
                                />

                                {/* Animated Particles on lines using native SVG animateMotion for cross-browser reliability */}
                                {/* Inputs */}
                                {/* Pulse 1 - arriving at center at T=4s */}
                                <circle r="2.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" repeatCount="indefinite" path="M60 140 C 140 140 160 240 240 240" />
                                </circle>
                                <circle r="2.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" repeatCount="indefinite" path="M40 240 L 240 240" />
                                </circle>
                                <circle r="2.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" repeatCount="indefinite" path="M60 340 C 140 340 160 240 240 240" />
                                </circle>

                                {/* Pulse 2 - arriving at center at T=6s */}
                                <circle r="1.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" begin="2s" repeatCount="indefinite" path="M60 140 C 140 140 160 240 240 240" />
                                </circle>
                                <circle r="1.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" begin="2s" repeatCount="indefinite" path="M40 240 L 240 240" />
                                </circle>
                                <circle r="1.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" begin="2s" repeatCount="indefinite" path="M60 340 C 140 340 160 240 240 240" />
                                </circle>

                                {/* Outputs */}
                                {/* Pulse 1 - leaving center at T=4s */}
                                <circle r="2.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" begin="4s" repeatCount="indefinite" path="M240 240 C 320 240 340 140 420 140" />
                                </circle>
                                <circle r="2.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" begin="4s" repeatCount="indefinite" path="M240 240 L 440 240" />
                                </circle>
                                <circle r="2.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" begin="4s" repeatCount="indefinite" path="M240 240 C 320 240 340 340 420 340" />
                                </circle>

                                {/* Pulse 2 - leaving center at T=6s */}
                                <circle r="1.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" begin="6s" repeatCount="indefinite" path="M240 240 C 320 240 340 140 420 140" />
                                </circle>
                                <circle r="1.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" begin="6s" repeatCount="indefinite" path="M240 240 L 440 240" />
                                </circle>
                                <circle r="1.5" fill={currentTheme.hex} style={{ filter: `drop-shadow(0 0 5px ${currentTheme.hex})`, transition: 'fill 0.7s ease' }}>
                                    <animateMotion dur="4s" begin="6s" repeatCount="indefinite" path="M240 240 C 320 240 340 340 420 340" />
                                </circle>
                            </svg>
                        </div>

                        {/* Central Processing Core with Orbiting Spirals */}
                        <div className="relative z-10 flex items-center justify-center">
                            {/* Orbiting Elements */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                                className="absolute w-[240px] h-[240px] rounded-full border border-blue-500/20 shadow-[inset_0_0_20px_rgba(59,130,246,0.1)] border-dashed pointer-events-none"
                            />
                            <motion.div
                                animate={{ rotate: -360 }}
                                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
                                className="absolute w-[280px] h-[280px] rounded-full border border-cyan-500/10 shadow-[0_0_15px_rgba(34,211,238,0.05)] border-dashed border-opacity-50 pointer-events-none"
                            />

                            <motion.div
                                animate={{ y: [0, -8, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="relative w-[140px] md:w-[160px] h-[140px] md:h-[160px] bg-[#0A0D14] rounded-full border-2 flex flex-col items-center justify-center backdrop-blur-xl"
                                style={{ borderColor: currentTheme.borderRgba, boxShadow: `0 0 40px ${currentTheme.shadowRgba}`, transition: 'border-color 0.7s ease, box-shadow 0.7s ease' }}
                            >
                                <div className="absolute inset-0 rounded-full" style={{ background: `linear-gradient(to bottom right, ${currentTheme.gradientFrom}, ${currentTheme.gradientTo})`, transition: 'background 0.7s ease' }} />
                                {/* Inner rotating rings */}
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-2 rounded-full"
                                    style={{ border: `1px solid ${currentTheme.innerBorderRgba}`, borderTopColor: `${currentTheme.hex400}99`, transition: 'border-color 0.7s ease' }}
                                />

                                <Workflow className="w-12 h-12 mb-2 relative z-10" style={{ color: currentTheme.hex400, transition: 'color 0.7s ease' }} />
                                <div className="text-center relative z-10">
                                    <h3 className="text-xs font-bold tracking-[0.2em] text-white">SYSTEM</h3>
                                    <p className="text-[9px] tracking-wider mt-0.5" style={{ color: currentTheme.hex400, transition: 'color 0.7s ease' }}>CORE</p>
                                </div>
                            </motion.div>
                        </div>

                        {/* Left Nodes (Inputs/Sources - Cyan) */}
                        <div className="absolute left-[-20px] lg:-left-6 top-[140px] -translate-y-1/2 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-[0_0_15px_rgba(34,211,238,0.2)] group hover:border-cyan-500/50 transition-colors">
                                <Database className="w-4 h-4 text-cyan-400" />
                                <div className="absolute -inset-1 bg-cyan-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <span className="text-[10px] md:text-xs font-bold tracking-wider text-neutral-400">DADOS</span>
                        </div>
                        <div className="absolute left-[-40px] lg:-left-12 top-[240px] -translate-y-1/2 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-[0_0_15px_rgba(34,211,238,0.2)] group hover:border-cyan-500/50 transition-colors">
                                <Code2 className="w-4 h-4 text-cyan-400" />
                                <div className="absolute -inset-1 bg-cyan-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <span className="text-[10px] md:text-xs font-bold tracking-wider text-neutral-400">APIs</span>
                        </div>
                        <div className="absolute left-[-20px] lg:-left-6 top-[340px] -translate-y-1/2 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-[0_0_15px_rgba(34,211,238,0.2)] group hover:border-cyan-500/50 transition-colors">
                                <Users className="w-4 h-4 text-cyan-400" />
                                <div className="absolute -inset-1 bg-cyan-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <span className="text-[10px] md:text-xs font-bold tracking-wider text-neutral-400">TRÁFEGO</span>
                        </div>

                        {/* Right Nodes (Outputs/Results - Blue) */}
                        <div className="absolute right-[-20px] lg:-right-6 top-[140px] -translate-y-1/2 flex items-center gap-3 flex-row-reverse">
                            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-[0_0_15px_rgba(59,130,246,0.2)] group hover:border-blue-500/50 transition-colors">
                                <Rocket className="w-4 h-4 text-blue-500" />
                                <div className="absolute -inset-1 bg-blue-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <span className="text-[10px] md:text-xs font-bold tracking-wider text-neutral-400 text-right">AUTOMAÇÃO</span>
                        </div>
                        <div className="absolute right-[-40px] lg:-right-12 top-[240px] -translate-y-1/2 flex items-center gap-3 flex-row-reverse">
                            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-[0_0_15px_rgba(59,130,246,0.2)] group hover:border-blue-500/50 transition-colors">
                                <Users className="w-4 h-4 text-blue-500" />
                                <div className="absolute -inset-1 bg-blue-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <span className="text-[10px] md:text-xs font-bold tracking-wider text-neutral-400 text-right">CRM & GESTÃO</span>
                        </div>
                        <div className="absolute right-[-20px] lg:-right-6 top-[340px] -translate-y-1/2 flex items-center gap-3 flex-row-reverse">
                            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center relative shadow-[0_0_15px_rgba(59,130,246,0.2)] group hover:border-blue-500/50 transition-colors">
                                <TrendingUp className="w-4 h-4 text-blue-500" />
                                <div className="absolute -inset-1 bg-blue-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <span className="text-[10px] md:text-xs font-bold tracking-wider text-neutral-400 text-right">CADASTR0/VENDAS</span>
                        </div>
                    </div>

                    {/* Bottom Controls */}
                    <div className="flex flex-col items-center mt-2 relative z-20">
                        <div className="flex bg-neutral-900/80 p-1.5 rounded-full border border-neutral-800 backdrop-blur-md mb-4 shadow-xl">
                            <button
                                onClick={() => setActiveControl("performance")}
                                className={`px-6 py-2 text-[10px] md:text-xs font-bold tracking-wider transition-all duration-300 rounded-full flex items-center gap-2 ${activeControl === 'performance' ? 'text-green-400 bg-neutral-800/80 shadow-sm' : 'text-neutral-500 hover:text-neutral-300'}`}
                            >
                                {activeControl === 'performance' && <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />}
                                PERFORMANCE
                            </button>
                            <button
                                onClick={() => setActiveControl("escalabilidade")}
                                className={`px-6 py-2 text-[10px] md:text-xs font-bold tracking-wider transition-all duration-300 rounded-full flex items-center gap-2 ${activeControl === 'escalabilidade' ? 'text-red-400 bg-neutral-800/80 shadow-sm' : 'text-neutral-500 hover:text-neutral-300'}`}
                            >
                                {activeControl === 'escalabilidade' && <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />}
                                ESCALABILIDADE
                            </button>
                            <button
                                onClick={() => setActiveControl("conversao")}
                                className={`px-6 py-2 text-[10px] md:text-xs font-bold tracking-wider transition-all duration-300 rounded-full flex items-center gap-2 ${activeControl === 'conversao' ? 'text-blue-400 bg-neutral-800/80 shadow-sm' : 'text-neutral-500 hover:text-neutral-300'}`}
                            >
                                {activeControl === 'conversao' && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />}
                                CONVERSÃO
                            </button>
                        </div>

                        <div className="flex items-center gap-4 text-[10px] md:text-xs font-medium text-neutral-500">
                            <div className="flex items-center gap-2">
                                <span className={`transition-colors duration-300 ${activeControl === 'conversao' ? 'text-cyan-400' : activeControl === 'performance' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {activeControl === 'conversao' ? 'Data-driven' : activeControl === 'performance' ? 'High-speed' : 'Scalable'}
                                </span>
                            </div>
                            <div className="w-px h-3 bg-neutral-800" />
                            <div>
                                Status: <span className={`transition-colors duration-300 ${currentTheme.textClass}`}>
                                    {activeControl === 'conversao' ? 'OTIMIZADO' : activeControl === 'performance' ? 'MÁXIMO' : 'EXPANSÍVEL'}
                                </span>
                            </div>
                            <div className="w-px h-3 bg-neutral-800" />
                            <div>
                                {activeControl === 'conversao' ? '100% Integrado' : activeControl === 'performance' ? '< 100ms Latency' : 'Auto-scaling'}
                            </div>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};
