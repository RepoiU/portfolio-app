import Link from "next/link";
import { Linkedin, Instagram, Github, Mail } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-neutral-950 border-t border-neutral-900 py-12">
            <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex flex-col items-center md:items-start gap-2">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-white">
                        João<span className="text-blue-500">.</span>
                    </Link>
                    <p className="text-sm text-neutral-400">
                        © {new Date().getFullYear()} João Pedro. Todos os direitos reservados.
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <a href="mailto:joaozpedro.1337@gmail.com" className="text-neutral-400 hover:text-white transition-colors">
                        <Mail className="w-5 h-5" />
                        <span className="sr-only">Email</span>
                    </a>
                    <a href="https://www.linkedin.com/in/joao-pedro27/" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                        <Linkedin className="w-5 h-5" />
                        <span className="sr-only">LinkedIn</span>
                    </a>
                    <a href="https://github.com/RepoiU" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                        <span className="sr-only">GitHub</span>
                    </a>
                    <a href="https://www.instagram.com/joao_pedro1337/" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors">
                        <Instagram className="w-5 h-5" />
                        <span className="sr-only">Instagram</span>
                    </a>
                </div>
            </div>
        </footer>
    );
};
