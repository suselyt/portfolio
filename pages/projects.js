import ProjectCard from "@/components/projectCard"
import projects from "@/data/projects"

export default function Projects(){
    return(
        <main className='min-h-screen bg-white px-16 py-20'>
            {/* header */}
            <div className="mb-12">
                <h3 className='text-blue-500 text-sm font-medium uppercase tracking-widest'>
                My Work
                </h3>
                <h1 className='text-gray-900 font-bold text-5xl leading-tight mt-2'>
                Projects
                </h1>
            </div>

            {/* cards grid */}
            <div className="grid grid-cols-3 gap-6">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </main>
    )
}