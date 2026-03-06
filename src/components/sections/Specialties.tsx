"use client";

import { motion } from "framer-motion";
import { Section } from "../ui/Section";
import { Zap, Users, Link2, LayoutTemplate, MonitorPlay } from "lucide-react";

const specialties = [
    {
        icon: <Zap className="w-8 h-8 text-blue-500" />,
        title: "Automação de Marketing",
        description: "Criação de fluxos automatizados para captação e conversão de leads, nutrindo-os até a venda."
    },
    {
        icon: <Users className="w-8 h-8 text-blue-500" />,
        title: "CRM Personalizado",
        description: "Sistemas sob medida de gestão de leads e pipeline comercial que sua equipe vai realmente usar."
    },
    {
        icon: <Link2 className="w-8 h-8 text-blue-500" />,
        title: "Integrações API",
        description: "Conexão perfeita entre seu CRM, WhatsApp, e-mail marketing e sistemas internos."
    },
    {
        icon: <LayoutTemplate className="w-8 h-8 text-blue-500" />,
        title: "Landing Pages",
        description: "Páginas de alta performance e design premium focadas em maximizar a geração de leads."
    },
    {
        icon: <MonitorPlay className="w-8 h-8 text-blue-500" />,
        title: "Motion Graphics",
        description: "Vídeos e animações envolventes que prendem a atenção no seu marketing digital."
    }
];

export const Specialties = () => {
    return (
        <Section id="especialidades">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Ecossistema de Soluções</h2>
                <p className="text-neutral-400 text-lg">
                    Do tráfego ao fechamento, desenvolvo todas as pontas tecnológicas necessárias para escalar suas vendas.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {specialties.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ scale: 1.04 }}
                        className="group p-8 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-blue-500/50 transition-colors cursor-pointer"
                    >
                        <div className="w-14 h-14 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                        <p className="text-neutral-400 leading-relaxed">
                            {item.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
};
