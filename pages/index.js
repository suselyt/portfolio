import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <main className='flex justify-between items-center h-[calc(100vh-64px)] px-16 bg-gray-800'>
      <div className='flex flex-col gap-4 w-3/5'>
        <h3 className='text-blue-400 text-sm font-medium uppercase tracking-widest'>Hey, I'm Susely</h3>
        <h1 className='text-white font-bold text-5xl leading-tight'>Full Stack Developer. AI and Data Engineer</h1>
        <p className='text-gray-400 text-lg leading-relaxed'>
          I build web applications and AI-powered tools, with a background 
          in data engineering and a strong interest in cybersecurity.
        </p>
        <div className='flex gap-3 justify-center mt-3'>
          <Link href="/projects" 
            className='bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors'>View Projects
          </Link>
        </div>
      </div>
      <div className='w-2/5 flex justify-center'>
      </div>
    </main>
  )
}