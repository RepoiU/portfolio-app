"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp = () => {
    return (
        <motion.a
            href="https://wa.me/5535987064191?text=Ol%C3%A1%20Jo%C3%A3o!%20Gostaria%20de%20tirar%20uma%20d%C3%BAvida."
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay: 1,
                type: "spring",
                stiffness: 260,
                damping: 20
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:shadow-[0_0_30px_rgba(34,197,94,0.6)] hover:bg-green-400 transition-colors"
        >
            <MessageCircle className="w-7 h-7" />

            {/* Ping animation behind the button */}
            <span className="absolute -z-10 w-full h-full bg-green-500 rounded-full animate-ping opacity-20" />
        </motion.a>
    );
};
