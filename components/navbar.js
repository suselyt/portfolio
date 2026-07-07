import Link from "next/link"

export default function Navbar(){
    return(
        <nav className="flex justify-between items-center pt-5 bg-gray-900 text-gray-400 px-16 py-4">
            <span className="text-white text-lg">Portfolio</span>

            <div className="flex gap-6">
                <Link href="/" className="text-sm hover:text-white transition-colors">Home</Link>
                <Link href="/about" className="text-sm hover:text-white transition-colors">About</Link>
                <Link href="/projects" className="text-sm hover:text-white transition-colors">Projects</Link>
            </div>
        </nav>
    )
}
