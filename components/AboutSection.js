import { HiArrowRight } from "react-icons/hi"

export default function AboutSection({ darkMode }) {
    const experience = [
        {
            id: 1,
            period: "2025 - Present",
            title: "IT Intern",
            company: "Manufacturing industry",
            functions: [
                "Managed Databricks Lakehouse pipelines using Apache Spark notebooks and Medallion Architecture (Bronze, Silver, Gold).",
                "Built AI-powered web applications with Python (Streamlit, Flask), Azure OpenAI, LangChain, and MCP.",
                "Developed enterprise AI solutions with C#, ASP.NET MVC, Semantic Kernel, and SQL Server.",
                "Implemented RAG systems and developed SQL stored procedures for backend data access and application support."
            ]
        },
    ]

    const skills = [
        { category: "AI & LLM", items: ["LangChain", "LangGraph", "Semantic Kernel", "OpenAI API", "RAG", "MCP"] },
        { category: "Data", items: ["Databricks", "PySpark", "Pandas", "SQL", "Medallion Architecture"] },
        { category: "Web", items: ["Next.js", "React", "FastAPI", "Streamlit", "jQuery"] },
        { category: "Languages", items: ["Python", "C#", "JavaScript"] },
        { category: "Other", items: ["PostgreSQL", "Docker", "ASP.NET", "MVC", "Flask"] },
    ]

    return (
        <section id="about" className={`min-h-screen px-6 md:px-12 lg:px-16 py-12 md:py-20 transition-colors ${
            darkMode ? 'bg-black' : 'bg-white'
        }`}>
            <div className="max-w-6xl mx-auto">
            <div className='max-w-3xl'>
                <h3 className='text-pink-300 text-xs md:text-sm font-medium uppercase tracking-widest'>
                    About Me
                </h3>
                <h1 className={`font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mt-2 transition-colors ${
                    darkMode ? 'text-white' : 'text-black'
                }`}>
                    Who I Am
                </h1>
                <p className={`text-base md:text-lg leading-relaxed mt-6 transition-colors ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                    I'm a Software Developer Engineer with a background in Programming, Data and AI. 
                    I work with LLMs, data pipelines, and web applications, with a growing focus 
                    on cybersecurity. I enjoy building tools that solve real problems and connecting 
                    different areas of technology together.
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 mt-10">

                {/* experience */}
                <div className="flex-1">

                    {/* education */}
                    <div className="mb-12">
                        <h2 className={`font-bold text-xl md:text-2xl mb-6 transition-colors ${
                            darkMode ? 'text-white' : 'text-black'
                        }`}>
                            Education
                        </h2>
                        <div className={`border-l-2 pl-6 mb-6 ${darkMode ? 'border-neutral-700' : 'border-gray-200'}`}>
                            <p className="text-pink-300 text-sm font-medium">2026 - 2027</p>
                            <p className={`font-semibold mt-1 text-sm md:text-base transition-colors ${darkMode ? 'text-white' : 'text-black'}`}>Bachelor Degree in Software Development and Management</p>
                            <p className="text-gray-500 text-sm">Mexico</p>
                        </div>
                        <div className={`border-l-2 pl-6 ${darkMode ? 'border-neutral-700' : 'border-gray-200'}`}>
                            <p className="text-pink-300 text-sm font-medium">2023 - 2025</p>
                            <p className={`font-semibold mt-1 text-sm md:text-base transition-colors ${darkMode ? 'text-white' : 'text-black'}`}>Associate's Degree in Information Technology</p>
                            <p className="text-gray-500 text-sm">Mexico</p>
                        </div>
                    </div>

                    {/* experience timeline */}
                    <div>
                        <h2 className={`font-bold text-xl md:text-2xl mb-6 transition-colors ${
                            darkMode ? 'text-white' : 'text-black'
                        }`}>
                            Experience
                        </h2>
                        <div className="flex flex-col gap-8">
                            {experience.map((job) => (
                                <div key={job.id} className={`border-l-2 pl-6 ${darkMode ? 'border-neutral-700' : 'border-gray-200'}`}>
                                    <p className="text-pink-300 text-sm font-medium">{job.period}</p>
                                    <p className={`font-semibold mt-1 text-sm md:text-base transition-colors ${darkMode ? 'text-white' : 'text-black'}`}>{job.title}</p>
                                    <p className="text-gray-500 text-sm mb-3">{job.company}</p>
                                    <ul className="flex flex-col gap-1">
                                        {job.functions.map((fn) => (
                                            <li key={fn} className={`text-xs md:text-sm flex gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                                <span className="text-pink-300 mt-1 shrink-0"><HiArrowRight size={12}/></span>
                                                {fn}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* skills */}
                <div className="w-full lg:w-72">
                    <h2 className={`font-bold text-xl md:text-2xl mb-6 transition-colors ${
                        darkMode ? 'text-white' : 'text-black'
                    }`}>
                        Skills
                    </h2>
                    <div className="flex flex-col gap-6">
                        {skills.map((skill) => (
                            <div key={skill.category}>
                                <p className={`font-semibold text-sm mb-2 transition-colors ${
                                    darkMode ? 'text-white' : 'text-black'
                                }`}>
                                    {skill.category}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {skill.items.map((item) => (
                                        <span 
                                            key={item}
                                            className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                                                darkMode 
                                                    ? 'bg-neutral-900 border-neutral-700 text-gray-300' 
                                                    : 'bg-gray-100 border-gray-200 text-gray-700'
                                            }`}
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
            </div>
        </section>
    )
}
