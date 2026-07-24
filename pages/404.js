import Link from 'next/link'

export default function Custom404() {
    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 text-center">
            <p className="text-pink-300 text-sm font-medium uppercase tracking-widest mb-4">Error</p>
            <h1 className="text-white font-bold text-7xl md:text-9xl">404</h1>
            <p className="text-gray-400 text-lg mt-4 mb-8">This page doesn't exist.</p>
            <Link 
                href="/#home"
                className="bg-pink-300 hover:bg-pink-400 text-black px-6 py-3 rounded-lg font-medium transition-colors text-sm"
            >
                Go back home
            </Link>
        </div>
    )
}
