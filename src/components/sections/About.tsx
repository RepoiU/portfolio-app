"use client";

import { motion } from "framer-motion";
import { Section } from "../ui/Section";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const expertiseAreas = [
    "CRMs personalizados",
    "Funis de vendas automatizados",
    "Landing pages de alta conversão",
    "Integrações entre plataformas",
    "Dashboards de análise"
];

export const About = () => {
    return (
        <Section id="sobre" className="bg-neutral-900/30">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="relative aspect-square max-w-md mx-auto md:mr-auto rounded-3xl overflow-hidden bg-neutral-800 border border-neutral-700">
                        <Image
                            src="/img/Profile.png"
                            alt="João Pedro - Especialista em Automação e CRM"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 400px"
                            priority
                        />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Mais do que código, <span className="text-blue-500">eu crio resultados</span>.
                    </h2>
                    <div className="space-y-4 text-neutral-400 text-lg leading-relaxed mb-8">
                        <p>
                            Sou especialista em automação de marketing, desenvolvimento web e criação de sistemas digitais focados em escalabilidade e geração de resultados reais.
                        </p>
                        <p>
                            Minha missão é transformar gargalos operacionais e desafios de vendas em ecossistemas digitais fluidos, onde a tecnologia trabalha ativamente para o crescimento do seu negócio.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <h3 className="text-white font-medium mb-4">Soluções que desenvolvo:</h3>
                        {expertiseAreas.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-center gap-3 text-neutral-300"
                            >
                                <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
                                <span>{item}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </Section>
    );
};
