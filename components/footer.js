import { FaGithub, FaLinkedin } from "react-icons/fa"
import { MdEmail } from "react-icons/md"
import { HiArrowRight } from "react-icons/hi"

export default function Footer({ darkMode }) {
    return (
        <footer className={`px-6 md:px-12 lg:px-16 py-12 border-t transition-colors ${
            darkMode 
                ? 'bg-neutral-950 text-gray-400 border-neutral-700' 
                : 'bg-gray-50 text-gray-600 border-gray-200'
        }`}>
            <div className="max-w-6xl mx-auto">

            <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-0 mb-8">

                {/* column 1 - identity */}
                <div className="flex flex-col gap-2">
                    <p className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-black'}`}>Susely Trejo</p>
                    <p className="text-sm">Full Stack Developer & AI Engineer</p>
                    {/* social icons row */}
                    <div className="flex gap-4 mt-2">
                        <a 
                            href="https://github.com/suselyt" 
                            target="_blank"
                            aria-label="GitHub profile"
                            className={`transition-colors ${darkMode ? 'text-gray-400 hover:text-pink-300' : 'text-gray-500 hover:text-pink-400'}`}
                        >
                            <FaGithub size={20} />
                        </a>
                        <a 
                            href="https://linkedin.com/in/sheila-susely-trejo-a22540374" 
                            target="_blank"
                            aria-label="LinkedIn profile"
                            className={`transition-colors ${darkMode ? 'text-gray-400 hover:text-pink-300' : 'text-gray-500 hover:text-pink-400'}`}
                        >
                            <FaLinkedin size={20} />
                        </a>
                        <a 
                            href="mailto:susely.dev@gmail.com"
                            aria-label="Send email"
                            className={`transition-colors ${darkMode ? 'text-gray-400 hover:text-pink-300' : 'text-gray-500 hover:text-pink-400'}`}
                        >
                            <MdEmail size={20} />
                        </a>
                    </div>
                </div>

                {/* column 2 - navigation */}
                <div className="flex flex-col gap-3">
                    <p className={`font-semibold text-sm uppercase tracking-widest mb-1 ${darkMode ? 'text-white' : 'text-black'}`}>
                        Navigation
                    </p>
                    <a 
                        href="#home" 
                        className={`text-sm flex items-center gap-2 hover:underline underline-offset-4 transition-colors group ${
                            darkMode ? 'hover:text-pink-300' : 'hover:text-pink-400'
                        }`}
                    >
                        <HiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        Home
                    </a>
                    <a 
                        href="#about" 
                        className={`text-sm flex items-center gap-2 hover:underline underline-offset-4 transition-colors group ${
                            darkMode ? 'hover:text-pink-300' : 'hover:text-pink-400'
                        }`}
                    >
                        <HiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        About
                    </a>
                    <a 
                        href="#projects" 
                        className={`text-sm flex items-center gap-2 hover:underline underline-offset-4 transition-colors group ${
                            darkMode ? 'hover:text-pink-300' : 'hover:text-pink-400'
                        }`}
                    >
                        <HiArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                        Projects
                    </a>
                </div>

                {/* column 3 - contact */}
                <div className="flex flex-col gap-3">
                    <p className={`font-semibold text-sm uppercase tracking-widest mb-1 ${darkMode ? 'text-white' : 'text-black'}`}>
                        Contact
                    </p>
                    <a 
                        href="https://github.com/suselyt" 
                        target="_blank"
                        className={`text-sm flex items-center gap-2 hover:underline underline-offset-4 transition-colors ${
                            darkMode ? 'hover:text-pink-300' : 'hover:text-pink-400'
                        }`}
                    >
                        <FaGithub size={14} />
                        GitHub
                    </a>
                    <a 
                        href="https://linkedin.com/in/sheila-susely-trejo-a22540374" 
                        target="_blank"
                        className={`text-sm flex items-center gap-2 hover:underline underline-offset-4 transition-colors ${
                            darkMode ? 'hover:text-pink-300' : 'hover:text-pink-400'
                        }`}
                    >
                        <FaLinkedin size={14} />
                        LinkedIn
                    </a>
                    <a 
                        href="mailto:susely.dev@gmail.com"
                        className={`text-sm flex items-center gap-2 hover:underline underline-offset-4 transition-colors ${
                            darkMode ? 'hover:text-pink-300' : 'hover:text-pink-400'
                        }`}
                    >
                        <MdEmail size={14} />
                        susely.dev@gmail.com
                    </a>
                </div>

            </div>

            {/* bottom bar */}
            <div className={`border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-2 ${
                darkMode ? 'border-neutral-800' : 'border-gray-200'
            }`}>
                <p className="text-sm">
                    © {new Date().getFullYear()} Susely Trejo. All rights reserved.
                </p>
                <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    Built with Next.js & Tailwind CSS
                </p>
            </div>

            </div>
        </footer>
    )
}
 