import { HiArrowRight } from "react-icons/hi"

export default function About(){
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

    return(
        <main className='min-h-screen bg-gray-50 px-16 py-20'>
            <div className='max-w-3xl'>
                <h3 className='text-blue-500 text-sm font-medium uppercase tracking-widest'>
                    About Me
                </h3>
                <h1 className='text-gray-900 font-bold text-5xl leading-tight mt-2'>
                    Who I Am
                </h1>
                <p className='text-gray-600 text-lg leading-relaxed mt-6'>
                    I'm a Software Developer Engineer with a background in Programming, Data and AI. 
                    I work with LLMs, data pipelines, and web applications, with a growing focus 
                    on cybersecurity. I enjoy building tools that solve real problems and connecting 
                    different areas of technology together.
                </p>
            </div>

            <div className="flex gap-20 mt-5">

                {/* experience */}
                <div className="flex-1">

                    {/* education */}
                    <div className="mb-12">
                        <h2 className="text-gray-900 font-bold text-2xl mb-6">
                            Education
                        </h2>
                        <div className="border-l-2 border-gray-200 pl-6 mb-6">
                            <p className="text-blue-500 text-sm font-medium">2026 - 2027</p>
                            <p className="text-gray-900 font-semibold mt-1">Bachelor Degree in Software Development and Management</p>
                            <p className="text-gray-500 text-sm">Mexico</p>
                        </div>
                        <div className="border-l-2 border-gray-200 pl-6">
                            <p className="text-blue-500 text-sm font-medium">2023 - 2025</p>
                            <p className="text-gray-900 font-semibold mt-1">Associate's Degree in Information Technology</p>
                            <p className="text-gray-500 text-sm">Mexico</p>
                        </div>
                    </div>

                    {/* experience timeline */}
                    <div>
                        <h2 className="text-gray-900 font-bold text-2xl mb-6">
                            Experience
                        </h2>
                        <div className="flex flex-col gap-8">
                            {experience.map((job) => (
                                <div key={job.id} className="border-l-2 border-gray-200 pl-6">
                                    <p className="text-blue-500 text-sm font-medium">{job.period}</p>
                                    <p className="text-gray-900 font-semibold mt-1">{job.title}</p>
                                    <p className="text-gray-500 text-sm mb-3">{job.company}</p>
                                    <ul className="flex flex-col gap-1">
                                        {job.functions.map((fn) => (
                                            <li key={fn} className="text-gray-600 text-sm flex gap-2">
                                                <span className="text-blue-400 mt-1"><HiArrowRight size={12}/></span>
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
                <div className="w-72">
                    <h2 className="text-gray-900 font-bold text-2xl mb-6">
                        Skills
                    </h2>
                    <div className="flex flex-col gap-6">
                        {skills.map((skill) => (
                            <div key={skill.category}>
                                <p className="text-gray-900 font-semibold text-sm mb-2">
                                    {skill.category}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {skill.items.map((item) => (
                                        <span 
                                            key={item}
                                            className="bg-white border border-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full"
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
        </main>
    )
}