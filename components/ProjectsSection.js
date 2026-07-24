import ProjectCard from "@/components/ProjectCard"
import projects from "@/data/projects"

export default function ProjectsSection({ darkMode }) {
    return (
        <section id="projects" className={`min-h-screen px-6 md:px-12 lg:px-16 py-12 md:py-20 transition-colors ${
            darkMode ? 'bg-black' : 'bg-white'
        }`}>
            <div className="max-w-6xl mx-auto">
            {/* header */}
            <div className="mb-8 md:mb-12">
                <h3 className='text-pink-300 text-xs md:text-sm font-medium uppercase tracking-widest'>
                My Work
                </h3>
                <h1 className={`font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mt-2 transition-colors ${
                    darkMode ? 'text-white' : 'text-black'
                }`}>
                Projects
                </h1>
            </div>

            {/* cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} darkMode={darkMode} />
                ))}
            </div>
            </div>
        </section>
    )
}
