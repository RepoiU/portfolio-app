"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const allCases = [
    {
        title: "CRM de Automação Comercial",
        description: "Sistema completo de gestão de leads e pipeline de vendas. Desenvolvido para resolver o gargalo de perda de leads e aumentar o controle do processo comercial.",
        tech: ["React", "Node.js", "Supabase", "n8n"],
        image: "/img/CRM.jpg",
        linkSlug: "crm-vendas",
        liveUrl: "https://crmsolarled.com/login"
    },
    {
        title: "Site Institucional - Advocacia",
        description: "Landing page de alta conversão e presença digital profissional para escritório de advocacia, com foco em captação de clientes e autoridade.",
        tech: ["Next.js", "Tailwind", "Framer Motion", "SEO"],
        image: "/img/Advogado.jpg",
        linkSlug: "site-advogado"
    },
    {
        title: "Chatbot Inteligente",
        description: "Assistente virtual automatizado para atendimento e qualificação de leads, integrado com WhatsApp e CRM para fluxo contínuo de vendas.",
        tech: ["n8n", "OpenAI", "WhatsApp API", "Webhooks"],
        image: "/img/Chat_bot.jpg",
        linkSlug: "chatbot-inteligente"
    },
    {
        title: "Plataforma SaaS",
        description: "Sistema SaaS completo com dashboard analítico, gestão de assinaturas e automações de marketing para escalar negócios digitais.",
        tech: ["React", "Node.js", "Firebase", "Stripe"],
        image: "/img/SaaS.jpg",
        linkSlug: "plataforma-saas"
    }
];

export default function CasesPage() {
    return (
        <div className="min-h-screen flex flex-col pt-20">
            <Header />

            <main className="flex-1">
                <Section className="pb-12 md:pb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <Link href="/" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors mb-8">
                            <ArrowLeft className="w-4 h-4" /> Voltar para o início
                        </Link>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Estudos de <span className="text-blue-500">Casos</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl text-neutral-400 max-w-2xl mb-16"
                    >
                        Conheça em detalhes as soluções tecnológicas que desenvolvi para empresas reais, focadas em geração ativa de negócios e previsibilidade.
                    </motion.p>

                    <div className="grid md:grid-cols-2 gap-8">
                        {allCases.map((project, index) => (
                            <Link 
                                key={index} 
                                href={`/cases/${project.linkSlug}`}
                                onClick={() => {
                                    if (project.liveUrl) {
                                        window.open(project.liveUrl, "_blank");
                                    }
                                }}
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="group relative bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden hover:border-blue-500/50 transition-colors flex flex-col h-full cursor-pointer"
                                >
                                    {/* Image */}
                                    <div className="relative aspect-video overflow-hidden">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover scale-[1.03] group-hover:scale-[1.08] transition-transform duration-500"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent" />
                                    </div>

                                    <div className="p-8 flex-1 flex flex-col">
                                        <div className="flex-1 space-y-4">
                                            <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                                            <p className="text-neutral-400 leading-relaxed">
                                                {project.description}
                                            </p>

                                            <div className="flex flex-wrap gap-2">
                                                {project.tech.map((techItem, techIndex) => (
                                                    <span
                                                        key={techIndex}
                                                        className="px-3 py-1 rounded-full bg-neutral-800 text-neutral-300 text-xs font-medium border border-neutral-700"
                                                    >
                                                        {techItem}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </Section>
            </main>

            <Footer />
        </div>
    );
}
