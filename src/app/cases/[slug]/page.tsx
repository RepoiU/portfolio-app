"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { ArrowLeft, MessageCircle, ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import { use } from "react";

const caseDetails: Record<string, {
    title: string;
    badge?: string;
    image: string;
    internalImage?: string;
    problem: string;
    solution: string;
    tech: string[];
    result: string;
    liveUrl?: string;
}> = {
    "crm-vendas": {
        title: "CRM de Automação Comercial",
        image: "/img/CRM.png",
        internalImage: "/img/CRM_2.png",
        problem: "A empresa perdia dezenas de leads semanalmente devido à falta de acompanhamento e planilhas desorganizadas. Não havia previsibilidade de vendas e a equipe comercial gastava horas com atividades manuais.",
        solution: "Desenvolvimento de um CRM totalmente sob medida com painel administrativo em React e Node.js. O sistema automatiza a entrada de leads, distribui para os corretores e notifica a gestão de negócios parados há muito tempo.",
        tech: ["React", "Node.js", "Supabase", "n8n"],
        result: "Em 3 meses de uso, a perda de leads caiu para 0%, e a equipe aumentou sua taxa de conversão em 35% apenas por ter o follow-up automatizado.",
        liveUrl: "https://crmsolarled.com/login"
    },
    "site-advogado": {
        title: "Site Institucional - Advocacia",
        badge: "Projeto Pessoal",
        image: "/img/Advogado.jpg",
        problem: "Escritório de advocacia recebia muito tráfego mas pouquíssimos contatos qualificados. Os visitantes ficavam confusos com as áreas de atuação e a maioria saía sem entrar em contato.",
        solution: "Landing page de alta conversão com foco em uma única dor por seção. Botões flutuantes para o WhatsApp, formulário inteligente de qualificação e design premium que transmite credibilidade e autoridade profissional.",
        tech: ["Next.js", "Tailwind", "Framer Motion", "SEO"],
        result: "Custo por lead (CPL) foi reduzido em 40%, enquanto 7 a cada 10 novos contatos já chegavam informando o caso detalhado para triagem imediata."
    },
    "chatbot-inteligente": {
        title: "Chatbot Inteligente",
        badge: "Projeto Pessoal",
        image: "/img/Chat_bot.jpg",
        problem: "Equipe de atendimento sobrecarregada com perguntas repetitivas e leads frios. Os contatos qualificados se perdiam no volume, e o tempo de resposta ultrapassava 24 horas.",
        solution: "Chatbot com IA integrado ao WhatsApp via n8n e OpenAI. Ele qualifica os leads automaticamente, responde perguntas frequentes, coleta informações e encaminha apenas os contatos quentes para a equipe comercial em tempo real.",
        tech: ["n8n", "OpenAI", "WhatsApp API", "Webhooks"],
        result: "Tempo médio de primeira resposta caiu de 24h para menos de 30 segundos. A equipe passou a receber apenas leads pré-qualificados, aumentando a produtividade em 60%."
    },
    "plataforma-saas": {
        title: "Plataforma SaaS",
        badge: "Em Desenvolvimento",
        image: "/img/SaaS.jpg",
        problem: "O cliente precisava escalar seu negócio digital mas não tinha uma plataforma própria. Dependia de ferramentas genéricas que não atendiam as necessidades específicas do modelo de assinatura.",
        solution: "Plataforma SaaS completa com dashboard analítico interativo, gestão de assinaturas via Stripe, automações de marketing por e-mail e painel administrativo com métricas em tempo real.",
        tech: ["React", "Node.js", "Firebase", "Stripe"],
        result: "Churn rate reduzido em 25% após automações de retenção. O dashboard permitiu identificar padrões de uso e ajustar a oferta, aumentando o MRR em 40% nos primeiros 4 meses."
    }
};

// Animation variants
const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" }
    })
};

const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: "easeOut" } }
};

export default function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);

    const data = caseDetails[slug];

    if (!data) {
        notFound();
    }

    return (
        <div className="min-h-screen flex flex-col pt-20">
            <Header />

            <main className="flex-1">
                <Section className="py-12 md:py-20">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <Link href="/cases" className="inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors mb-12">
                            <ArrowLeft className="w-4 h-4" /> Voltar para Cases
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6"
                    >
                        <h1 className="text-3xl md:text-5xl font-bold">
                            {data.title}
                        </h1>
                        {data.badge && (
                            <span className="w-fit px-4 py-1.5 text-sm font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full">
                                {data.badge}
                            </span>
                        )}
                    </motion.div>

                    {/* Hero Image */}
                    <motion.div
                        variants={scaleIn}
                        initial="hidden"
                        animate="visible"
                        className="relative w-full aspect-video rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 mb-12"
                    >
                        <Image
                            src={data.image}
                            alt={data.title}
                            fill
                            className="object-cover"
                            sizes="100vw"
                            priority
                        />
                    </motion.div>

                    <div className="grid md:grid-cols-[1fr_300px] gap-12 lg:gap-20">
                        <div className="space-y-8">
                            {/* O Desafio */}
                            <motion.div
                                custom={0}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-50px" }}
                                className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl"
                            >
                                <h2 className="text-blue-500 font-bold mb-4 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-blue-500" /> O Desafio
                                </h2>
                                <p className="text-neutral-300 leading-relaxed text-lg">
                                    {data.problem}
                                </p>
                            </motion.div>

                            {/* A Solução */}
                            <motion.div
                                custom={1}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-50px" }}
                                className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl"
                            >
                                <h2 className="text-green-500 font-bold mb-4 flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500" /> A Solução
                                </h2>
                                <p className="text-neutral-300 leading-relaxed text-lg">
                                    {data.solution}
                                </p>
                            </motion.div>

                            {/* Internal Image */}
                            {data.internalImage && (
                                <motion.div
                                    custom={1.5}
                                    variants={fadeUp}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: "-50px" }}
                                    className="relative w-full aspect-video rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800"
                                >
                                    <Image
                                        src={data.internalImage}
                                        alt={`Visão Interna - ${data.title}`}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 768px) 100vw, 800px"
                                    />
                                </motion.div>
                            )}

                            {/* O Resultado */}
                            <motion.div
                                custom={2}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, margin: "-50px" }}
                                className="bg-neutral-900 border border-neutral-800 p-8 rounded-3xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-[50px]" />
                                <h2 className="text-yellow-500 font-bold mb-4 flex items-center gap-2 relative z-10">
                                    <span className="w-2 h-2 rounded-full bg-yellow-500" /> O Resultado
                                </h2>
                                <p className="text-white font-medium leading-relaxed text-lg relative z-10">
                                    {data.result}
                                </p>
                            </motion.div>
                        </div>

                        {/* Sidebar */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="space-y-8"
                        >
                            <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl">
                                <h3 className="text-neutral-400 font-medium mb-4">Tecnologias Utilizadas</h3>
                                <div className="flex flex-wrap gap-2">
                                    {data.tech.map((techItem, index) => (
                                        <motion.span
                                            key={index}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.5 + index * 0.1 }}
                                            className="px-3 py-1 rounded-full bg-neutral-800 text-neutral-300 text-sm border border-neutral-700"
                                        >
                                            {techItem}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>

                            {data.liveUrl && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.7 }}
                                >
                                    <Link href={data.liveUrl} target="_blank" className="block">
                                        <Button variant="outline" className="w-full gap-2 border-neutral-700 text-white hover:bg-neutral-800 transition-colors">
                                            <ExternalLink className="w-4 h-4" /> Acessar Projeto Ao Vivo
                                        </Button>
                                    </Link>
                                </motion.div>
                            )}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.8 }}
                                className="bg-blue-900/20 border border-blue-500/20 p-6 rounded-2xl text-center"
                            >
                                <h3 className="text-white font-bold mb-4">Quer um resultado similar para o seu negócio?</h3>
                                <Link href={`https://wa.me/5535987064191?text=${encodeURIComponent(`Olá João! Gostei muito do case "${data.title}" e gostaria de algo parecido para o meu negócio.`)}`} target="_blank" className="block">
                                    <Button variant="primary" className="w-full gap-2">
                                        <MessageCircle className="w-4 h-4" /> Solicitar Orçamento
                                    </Button>
                                </Link>
                            </motion.div>
                        </motion.div>
                    </div>
                </Section>
            </main>

            <Footer />
        </div>
    );
}
