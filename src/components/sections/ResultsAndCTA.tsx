"use client";

import { motion } from "framer-motion";
import { Section } from "../ui/Section";
import { Button } from "../ui/Button";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export const ResultsAndCTA = () => {
    return (
        <Section className="relative overflow-hidden bg-blue-900/10">
            {/* Decorative Blur */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 blur-[120px] pointer-events-none" />

            <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Números que provam <span className="text-blue-500">resultados</span>.
                    </h2>
                    <p className="text-xl text-neutral-400 mb-10 text-balance">
                        Experiência certificada pela RD University, Conquer, Mirago e MX Cursos. O foco é desenhar máquinas de vendas através do digital.
                    </p>

                    <div className="grid grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800"
                        >
                            <div className="text-4xl lg:text-5xl font-bold text-white mb-2">+40</div>
                            <div className="text-neutral-400 font-medium">Projetos Lançados</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800"
                        >
                            <div className="text-4xl lg:text-5xl font-bold text-white mb-2">+10</div>
                            <div className="text-neutral-400 font-medium">Sistemas de Automação</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 col-span-2"
                        >
                            <div className="text-4xl lg:text-5xl font-bold text-blue-500 mb-2">+100 mil</div>
                            <div className="text-neutral-400 font-medium">Leads capturados por estruturas criadas</div>
                        </motion.div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="bg-neutral-900 border border-neutral-800 p-8 lg:p-12 rounded-3xl text-center"
                >
                    <h3 className="text-2xl font-bold text-white mb-4">Pronto para criar sua máquina de vendas?</h3>
                    <p className="text-neutral-400 mb-8">
                        Me conte seu desafio. Juntos, vamos desenhar o ecossistema digital que sua empresa precisa para escalar.
                    </p>
                    <Link href="https://wa.me/5535987064191?text=Ol%C3%A1%20Jo%C3%A3o!%20Vi%20seus%20resultados%20no%20portf%C3%B3lio%20e%20quero%20criar%20minha%20m%C3%A1quina%20de%20vendas." target="_blank" className="block">
                        <Button size="lg" className="w-full gap-2">
                            <MessageCircle className="w-5 h-5" /> Falar no WhatsApp
                        </Button>
                    </Link>
                    <p className="text-sm text-neutral-500 mt-6 mt-4">
                        Resposta em até 2 horas úteis.
                    </p>
                </motion.div>
            </div>
        </Section>
    );
};
