import Image from "next/image"
import { useState, useEffect, useCallback } from "react"
import { HiChevronLeft, HiChevronRight, HiX } from "react-icons/hi"

export default function ImageLightbox({ images, currentIndex, onClose, onPrev, onNext }) {
    const [visible, setVisible] = useState(false)
    const [closing, setClosing] = useState(false)

    useEffect(() => {
        // Trigger fade-in on mount
        requestAnimationFrame(() => setVisible(true))
    }, [])

    const handleClose = useCallback(() => {
        setClosing(true)
        setTimeout(() => {
            onClose()
        }, 200)
    }, [onClose])

    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') handleClose()
        if (e.key === 'ArrowLeft') onPrev()
        if (e.key === 'ArrowRight') onNext()
    }, [handleClose, onPrev, onNext])

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown)
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
            document.body.style.overflow = ''
        }
    }, [handleKeyDown])

    return (
        <div 
            className={`fixed inset-0 z-100 flex items-center justify-center bg-black/85 backdrop-blur-sm transition-opacity duration-200 ${
                visible && !closing ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={handleClose}
        >
            {/* Close button */}
            <button 
                onClick={handleClose}
                className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
                aria-label="Close lightbox"
            >
                <HiX size={28} />
            </button>

            {/* Left arrow */}
            {images.length > 1 && (
                <button
                    onClick={(e) => { e.stopPropagation(); onPrev() }}
                    className="absolute left-2 md:left-6 z-10 text-white/70 hover:text-white transition-colors p-3 bg-black/30 hover:bg-black/60 rounded-full"
                    aria-label="Previous image"
                >
                    <HiChevronLeft size={28} className="md:hidden" />
                    <HiChevronLeft size={36} className="hidden md:block" />
                </button>
            )}

            {/* Image */}
            <div 
                className={`relative w-[85vw] h-[70vh] md:w-[70vw] md:h-[80vh] transition-transform duration-200 ${
                    visible && !closing ? 'scale-100' : 'scale-95'
                }`}
                onClick={(e) => e.stopPropagation()}
            >
                <Image
                    src={images[currentIndex]}
                    alt={`Image ${currentIndex + 1}`}
                    fill
                    className="object-contain"
                />
            </div>

            {/* Right arrow */}
            {images.length > 1 && (
                <button
                    onClick={(e) => { e.stopPropagation(); onNext() }}
                    className="absolute right-2 md:right-6 z-10 text-white/70 hover:text-white transition-colors p-3 bg-black/30 hover:bg-black/60 rounded-full"
                    aria-label="Next image"
                >
                    <HiChevronRight size={28} className="md:hidden" />
                    <HiChevronRight size={36} className="hidden md:block" />
                </button>
            )}

            {/* Image counter */}
            {images.length > 1 && (
                <div className="absolute bottom-6 text-white/70 text-sm">
                    {currentIndex + 1} / {images.length}
                </div>
            )}
        </div>
    )
}
