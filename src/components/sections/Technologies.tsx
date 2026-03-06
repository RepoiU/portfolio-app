"use client";

import { motion, Variants } from "framer-motion";
import { Section } from "../ui/Section";
import { LayoutDashboard, Code2, Workflow, PenTool } from "lucide-react";

export const Technologies = () => {
    const categories = [
        {
            title: "Frontend",
            icon: <Code2 className="w-6 h-6 text-blue-500 group-hover:text-blue-400 transition-colors" />,
            items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"]
        },
        {
            title: "Backend & Dados",
            icon: <LayoutDashboard className="w-6 h-6 text-blue-500 group-hover:text-blue-400 transition-colors" />,
            items: ["Node.js", "Supabase", "Firebase", "PostgreSQL"]
        },
        {
            title: "Automações",
            icon: <Workflow className="w-6 h-6 text-blue-500 group-hover:text-blue-400 transition-colors" />,
            items: ["n8n", "Zapier", "Make", "Webhooks Premium"]
        },
        {
            title: "Design",
            icon: <PenTool className="w-6 h-6 text-blue-500 group-hover:text-blue-400 transition-colors" />,
            items: ["Figma", "Illustrator", "After Effects", "Blender"]
        }
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <Section className="border-y border-neutral-900 bg-[#050505] relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container relative z-10 mx-auto px-6 max-w-7xl">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-12"
                >
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            className="group flex flex-col items-start"
                        >
                            {/* Icon Container with hover effect */}
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                className="w-12 h-12 bg-neutral-900 border border-neutral-800 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-black/50 group-hover:border-blue-500/30 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300"
                            >
                                {cat.icon}
                            </motion.div>

                            <h3 className="text-xl font-bold text-white mb-6 group-hover:text-blue-400 transition-colors duration-300">
                                {cat.title}
                            </h3>

                            <ul className="space-y-4 w-full">
                                {cat.items.map((item, i) => (
                                    <motion.li
                                        key={i}
                                        whileHover={{ x: 5 }}
                                        className="text-sm font-medium text-neutral-400 hover:text-white transition-colors cursor-default flex items-center gap-3 relative group/item"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 group-hover/item:bg-blue-500 group-hover/item:shadow-[0_0_8px_rgba(59,130,246,0.8)] transition-all duration-300" />
                                        {item}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};
