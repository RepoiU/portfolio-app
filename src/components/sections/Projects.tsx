"use client";

import { motion } from "framer-motion";
import { Section } from "../ui/Section";
import { Button } from "../ui/Button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";

const featuredProjects = [
    {
        title: "CRM de Automação Comercial",
        description: "Sistema completo de gestão de leads e pipeline de vendas. Desenvolvido para resolver o gargalo de perda de leads e aumentar o controle do processo comercial.",
        tech: ["React", "Node.js", "Supabase", "n8n"],
        image: "/img/CRM.png",
        linkSlug: "crm-vendas",
        liveUrl: "https://crmsolarled.com/login"
    },
    {
        title: "Site Institucional - Advocacia",
        description: "Landing page de alta conversão e presença digital profissional para escritório de advocacia, com foco em captação de clientes e autoridade.",
        tech: ["Next.js", "Tailwind", "Framer Motion", "SEO"],
        image: "/img/Advogado.jpg",
        linkSlug: "site-advogado",
        badge: "Projeto Pessoal",
        liveUrl: "#"
    },
    {
        title: "Chatbot Inteligente",
        description: "Assistente virtual automatizado para atendimento e qualificação de leads, integrado com WhatsApp e CRM para fluxo contínuo de vendas.",
        tech: ["n8n", "OpenAI", "WhatsApp API", "Webhooks"],
        image: "/img/Chat_bot.jpg",
        linkSlug: "chatbot-inteligente",
        badge: "Projeto Pessoal",
        liveUrl: "#"
    },
    {
        title: "Plataforma SaaS",
        description: "Sistema SaaS completo com dashboard analítico, gestão de assinaturas e automações de marketing para escalar negócios digitais.",
        tech: ["React", "Node.js", "Firebase", "Stripe"],
        image: "/img/SaaS.jpg",
        linkSlug: "plataforma-saas",
        badge: "Em Desenvolvimento",
        liveUrl: "#"
    }
];

export const Projects = () => {
    return (
        <Section id="projetos" className="bg-neutral-900/30">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                <div className="max-w-2xl">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Projetos em Destaque</h2>
                    <p className="text-neutral-400 text-lg text-balance">
                        Estudos de caso reais onde tecnologia e estratégia se encontram para gerar previsibilidade e lucro.
                    </p>
                </div>
                <Link href="/cases" className="shrink-0 hidden md:block">
                    <Button variant="outline" className="gap-2">
                        Ver todos os cases <ArrowRight className="w-4 h-4" />
                    </Button>
                </Link>
            </div>

            <div className="space-y-12">
                {featuredProjects.map((project, index) => (
                    <Link 
                        key={index} 
                        href={`/cases/${project.linkSlug}`}
                        onClick={() => {
                            if (project.liveUrl && project.liveUrl !== "#") {
                                window.open(project.liveUrl, "_blank");
                            }
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            whileHover={{ scale: 1.02 }}
                            className="group relative grid md:grid-cols-2 gap-8 items-center bg-neutral-900 border border-neutral-800 rounded-3xl p-6 md:p-10 overflow-hidden cursor-pointer hover:border-blue-500/50 transition-colors">

                            {/* Background Glow */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-blue-600/10 transition-colors" />

                            <div className="relative aspect-video rounded-2xl bg-neutral-950 border border-neutral-800 overflow-hidden group-hover:border-neutral-700 transition-colors">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover scale-[1.03] group-hover:scale-[1.08] transition-transform duration-500"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />
                            </div>

                            <div className="relative z-10 space-y-6">
                                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                                    <h3 className="text-2xl md:text-3xl font-bold text-white">{project.title}</h3>
                                    {project.badge && (
                                        <span className="w-fit px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full">
                                            {project.badge}
                                        </span>
                                    )}
                                </div>
                                <p className="text-neutral-400 text-lg leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((techItem, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="px-3 py-1 rounded-full bg-neutral-800 text-neutral-300 text-sm font-medium border border-neutral-700"
                                        >
                                            {techItem}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex items-center gap-2 pt-4 text-blue-400 group-hover:text-blue-300 transition-colors">
                                    <span className="font-medium">Ver Case Completo</span>
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>

            <div className="mt-12 md:hidden">
                <Link href="/cases" className="block">
                    <Button variant="outline" className="w-full gap-2">
                        Ver todos os cases <ArrowRight className="w-4 h-4" />
                    </Button>
                </Link>
            </div>
        </Section>
    );
};
