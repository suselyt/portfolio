import { useState } from "react"
import { HiSun, HiMoon, HiMenu, HiX } from "react-icons/hi"

export default function Navbar({ darkMode, setDarkMode }){
    const [menuOpen, setMenuOpen] = useState(false)

    const handleLinkClick = () => {
        setMenuOpen(false)
    }

    return(
        <nav className={`fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-lg px-6 md:px-12 lg:px-16 py-4 transition-colors ${
            darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
            <div className="flex justify-between items-center">
                <a href="#home" className={`font-medium text-lg transition-colors ${darkMode ? 'text-white' : 'text-black'}`}>Portfolio</a>

                {/* Desktop links */}
                <div className="hidden md:flex gap-6 items-center">
                    <a href="#home" className="text-sm hover:text-pink-400 transition-colors">Home</a>
                    <a href="#about" className="text-sm hover:text-pink-400 transition-colors">About</a>
                    <a href="#projects" className="text-sm hover:text-pink-400 transition-colors">Projects</a>
                    <button 
                        onClick={() => setDarkMode(!darkMode)}
                        className={`ml-4 p-2 rounded-full transition-colors ${
                            darkMode 
                                ? 'hover:bg-neutral-800 text-gray-300 hover:text-white' 
                                : 'hover:bg-gray-200 text-gray-600 hover:text-black'
                        }`}
                        aria-label="Toggle dark mode"
                    >
                        {darkMode ? <HiSun size={18} /> : <HiMoon size={18} />}
                    </button>
                </div>

                {/* Mobile hamburger + dark mode toggle */}
                <div className="flex md:hidden items-center gap-3">
                    <button 
                        onClick={() => setDarkMode(!darkMode)}
                        className={`p-2 rounded-full transition-colors ${
                            darkMode 
                                ? 'hover:bg-neutral-800 text-gray-300 hover:text-white' 
                                : 'hover:bg-gray-200 text-gray-600 hover:text-black'
                        }`}
                        aria-label="Toggle dark mode"
                    >
                        {darkMode ? <HiSun size={18} /> : <HiMoon size={18} />}
                    </button>
                    <button 
                        onClick={() => setMenuOpen(!menuOpen)}
                        className={`p-2 rounded-full transition-colors ${
                            darkMode 
                                ? 'hover:bg-neutral-800 text-gray-300 hover:text-white' 
                                : 'hover:bg-gray-200 text-gray-600 hover:text-black'
                        }`}
                        aria-label="Toggle menu"
                    >
                        {menuOpen ? <HiX size={22} /> : <HiMenu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile overlay menu */}
            {menuOpen && (
                <div className={`md:hidden absolute top-full left-0 right-0 backdrop-blur-lg border-t px-6 py-4 flex flex-col gap-4 ${
                    darkMode 
                        ? 'bg-black/90 border-neutral-800' 
                        : 'bg-white/90 border-gray-200'
                }`}>
                    <a href="#home" onClick={handleLinkClick} className="text-sm hover:text-pink-400 transition-colors py-2">Home</a>
                    <a href="#about" onClick={handleLinkClick} className="text-sm hover:text-pink-400 transition-colors py-2">About</a>
                    <a href="#projects" onClick={handleLinkClick} className="text-sm hover:text-pink-400 transition-colors py-2">Projects</a>
                </div>
            )}
        </nav>
    )
}