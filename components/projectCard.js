import Image from "next/image"

export default function ProjectCard({project}) {
    return(
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col">

            {/* image */}
            <div className="w-full h-48 relative bg-gray-100">
                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                />
            </div>

            {/* content */}
            <div className="flex flex-col gap-3 p-6 flex-1">
                <h2 className="text-gray-900 font-bold text-xl">
                    {project.title}
                </h2>

                <p className="text-gray-600 text-sm leading-relaxed">
                    {project.description}
                </p>

                {/* tags */}
                <div className="flex flex-wrap gap-2 mt-auto pt-3">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            <div className="flex gap-3 px-6 pb-6">
                <a href={project.github} 
                    target="_blank"
                    className="flex-1 text-center text-sm border border-gray-300 hover:border-gray-500 text-gray-600 hover:text-gray-900 py-2 rounded-lg transition-colors"
                > 
                    GitHub
                </a>
                <a 
                    href={project.demo} 
                    target="_blank"
                    className="flex-1 text-center text-sm bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition-colors"
                >
                    Live Demo
                </a>
            </div>

        </div>
    )
}