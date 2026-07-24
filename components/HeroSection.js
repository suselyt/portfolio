export default function HeroSection({ darkMode }) {
  return (
    <section id="home" className={`pt-16 relative flex justify-center items-center min-h-screen px-6 md:px-12 lg:px-16 overflow-hidden transition-colors ${
      darkMode ? 'bg-neutral-950' : 'bg-pink-50'
    }`}>
      {/* Animated light blobs */}
      <div className={`absolute top-[-10%] left-[-5%] w-72 md:w-96 lg:w-125 h-72 md:h-96 lg:h-125 rounded-full blur-3xl animate-blob-1 ${
        darkMode ? 'bg-pink-900/30' : 'bg-pink-200 opacity-40'
      }`}></div>
      <div className={`absolute top-[20%] right-[10%] w-60 md:w-80 lg:w-100 h-60 md:h-80 lg:h-100 rounded-full blur-3xl animate-blob-2 ${
        darkMode ? 'bg-pink-800/20' : 'bg-white opacity-60'
      }`}></div>
      <div className={`absolute bottom-[-10%] left-[30%] w-64 md:w-80 lg:w-112.5 h-64 md:h-80 lg:h-112.5 rounded-full blur-3xl animate-blob-3 ${
        darkMode ? 'bg-pink-950/40' : 'bg-pink-100 opacity-50'
      }`}></div>

      {/* Content */}
      <div className='relative z-10 flex flex-col gap-4 max-w-4xl mx-auto items-center text-center'>
        <h3 className='text-pink-400 text-xs md:text-sm font-medium uppercase tracking-widest'>Hey, I'm Susely</h3>
        <h1 className={`font-bold text-3xl md:text-4xl lg:text-5xl leading-tight transition-colors ${darkMode ? 'text-white' : 'text-black'}`}>Full Stack Developer. AI and Data Engineer</h1>
        <p className={`text-base md:text-lg leading-relaxed transition-colors ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          I build web applications and AI-powered tools, with a background 
          in data engineering and a strong interest in cybersecurity.
        </p>
        <a href="#projects" 
          className='flex gap-3 bg-pink-300 hover:bg-pink-400 text-black px-6 py-3 rounded-lg font-medium transition-colors text-sm md:text-base'>View Projects
        </a>
      </div>
    </section>
  )
}
