import Link from "next/link"
import { FaGithub, FaLinkedin } from "react-icons/fa"
import { MdEmail } from "react-icons/md"
import { HiArrowRight } from "react-icons/hi"

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-400 px-16 py-12">

            <div className="flex justify-between items-start mb-8">

                {/* column 1 - identity */}
                <div className="flex flex-col gap-2">
                    <p className="text-white font-bold text-lg">Susely Trejo</p>
                    <p className="text-sm">Full Stack Developer & AI Engineer</p>
                    {/* social icons row */}
                    <div className="flex gap-4 mt-2">
                        <a 
                            href="https://github.com/suselyt" 
                            target="_blank"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <FaGithub size={20} />
                        </a>
                        <a 
                            href="https://linkedin.com/in/sheila-susely-trejo-a22540374" 
                            target="_blank"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <FaLinkedin size={20} />
                        </a>
                        <a 
                            href="mailto:susely.dev@gmail.com"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <MdEmail size={20} />
                        </a>
                    </div>
                </div>

                {/* column 2 - navigation */}
                <div className="flex flex-col gap-3">
                    <p className="text-white font-semibold text-sm uppercase tracking-widest mb-1">
                        Navigation
                    </p>
                    <Link 
                        href="/" 
                        className="text-sm flex items-center gap-2 hover:text-white hover:underline underline-offset-4 transition-colors group"
                    >
                        <HiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        Home
                    </Link>
                    <Link 
                        href="/about" 
                        className="text-sm flex items-center gap-2 hover:text-white hover:underline underline-offset-4 transition-colors group"
                    >
                        <HiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        About
                    </Link>
                    <Link 
                        href="/projects" 
                        className="text-sm flex items-center gap-2 hover:text-white hover:underline underline-offset-4 transition-colors group"
                    >
                        <HiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        Projects
                    </Link>
                </div>

                {/* column 3 - contact */}
                <div className="flex flex-col gap-3">
                    <p className="text-white font-semibold text-sm uppercase tracking-widest mb-1">
                        Contact
                    </p>
                    <a 
                        href="https://github.com/suselyt" 
                        target="_blank"
                        className="text-sm flex items-center gap-2 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                        <FaGithub size={14} />
                        GitHub
                    </a>
                    <a 
                        href="https://linkedin.com/in/sheila-susely-trejo-a22540374" 
                        target="_blank"
                        className="text-sm flex items-center gap-2 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                        <FaLinkedin size={14} />
                        LinkedIn
                    </a>
                    <a 
                        href="mailto:susely.dev@gmail.com"
                        className="text-sm flex items-center gap-2 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                        <MdEmail size={14} />
                        susely.dev@gmail.com
                    </a>
                </div>

            </div>

            {/* bottom bar */}
            <div className="border-t border-gray-700 pt-6 flex justify-between items-center">
                <p className="text-sm">
                    © 2026 Susely Trejo. All rights reserved.
                </p>
                <p className="text-xs text-gray-600">
                    Built with Next.js & Tailwind CSS
                </p>
            </div>

        </footer>
    )
}