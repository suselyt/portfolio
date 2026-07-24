import Head from 'next/head'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ProjectsSection from '@/components/ProjectsSection'

export default function Home({ darkMode }) {
  return (
    <>
      <Head>
        <title>Susely Trejo | Full Stack Developer & AI Engineer</title>
        <meta name="description" content="Portfolio of Susely Trejo — Full Stack Developer and AI Engineer building web applications and AI-powered tools." />
      </Head>
      <HeroSection darkMode={darkMode} />
      {darkMode && <div className="h-px bg-linear-to-r from-transparent via-pink-900/40 to-transparent" />}
      <AboutSection darkMode={darkMode} />
      {darkMode && <div className="h-px bg-linear-to-r from-transparent via-pink-900/40 to-transparent" />}
      <ProjectsSection darkMode={darkMode} />
    </>
  )
}