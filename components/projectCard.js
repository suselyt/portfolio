import Image from "next/image"
import { useState } from "react"
import ImageLightbox from "@/components/ImageLightbox"

export default function ProjectCard({project, darkMode}) {
    const [lightboxOpen, setLightboxOpen] = useState(false)
    const [currentIndex, setCurrentIndex] = useState(0)

    const images = project.images || [project.image]

    const openLightbox = (index) => {
        setCurrentIndex(index)
        setLightboxOpen(true)
    }

    const closeLightbox = () => setLightboxOpen(false)

    const prevImage = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
    }

    const nextImage = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
    }

    return(
        <>
            <div className={`rounded-xl overflow-hidden border transition-colors flex flex-col ${
                darkMode 
                    ? 'bg-neutral-900 border-neutral-800 hover:border-neutral-700' 
                    : 'bg-white border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md'
            }`}>

                {/* image - clickable */}
                <div 
                    className={`w-full h-48 relative cursor-pointer group ${darkMode ? 'bg-neutral-800' : 'bg-gray-100'}`}
                    onClick={() => openLightbox(0)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(0) } }}
                    role="button"
                    tabIndex={0}
                    aria-label={`View ${project.title} images`}
                >
                    <Image
                        src={images[0]}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                            View
                        </span>
                    </div>

                    {/* Dot indicators */}
                    {images.length > 1 && (
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                            {images.map((_, i) => (
                                <span
                                    key={i}
                                    className={`w-1.5 h-1.5 rounded-full ${
                                        i === 0 ? 'bg-white' : 'bg-white/50'
                                    }`}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* content */}
                <div className="flex flex-col gap-3 p-6 flex-1">
                    <h2 className={`font-bold text-xl transition-colors ${darkMode ? 'text-white' : 'text-black'}`}>
                        {project.title}
                    </h2>

                    <p className={`text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {project.description}
                    </p>

                    {/* tags */}
                    <div className="flex flex-wrap gap-2 mt-auto pt-3">
                        {project.tags.map((tag) => (
                            <span
                                key={tag}
                                className={`text-xs px-3 py-1 rounded-full ${
                                    darkMode 
                                        ? 'bg-neutral-800 text-gray-300 hover:bg-pink-300 hover:text-black' 
                                        : 'bg-gray-100 text-gray-600  hover:bg-pink-300'
                                }`}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="flex gap-3 px-6 pb-6">
                    <a href={project.github} 
                        target="_blank"
                        className={`flex-1 text-center text-sm border py-2 rounded-lg transition-colors ${
                            darkMode 
                                ? 'border-neutral-700 hover:border-white text-gray-300 hover:text-white' 
                                : 'border-gray-300 hover:border-gray-500 text-gray-600 hover:text-black'
                        }`}
                    > 
                        GitHub
                    </a>
                    <a 
                        href={project.demo} 
                        target="_blank"
                        className="flex-1 text-center text-sm bg-pink-300 hover:bg-pink-400 text-black py-2 rounded-lg transition-colors"
                    >
                        Live Demo
                    </a>
                </div>

            </div>

            {/* Lightbox */}
            {lightboxOpen && (
                <ImageLightbox 
                    images={images}
                    currentIndex={currentIndex}
                    onClose={closeLightbox}
                    onPrev={prevImage}
                    onNext={nextImage}
                />
            )}
        </>
    )
}
 