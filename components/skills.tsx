import type { FC } from "react"

const skillsData = [
  { name: "Ruby", logo: "/placeholder.svg?height=60&width=60" },
  { name: "Python", logo: "/placeholder.svg?height=60&width=60" },
  { name: "CSS", logo: "/placeholder.svg?height=60&width=60" },
  { name: "HTML", logo: "/placeholder.svg?height=60&width=60" },
  { name: "C#", logo: "/placeholder.svg?height=60&width=60" },
  { name: "JavaScript", logo: "/placeholder.svg?height=60&width=60" },
]

const Skills: FC = () => {
  return (
    <section id="skills" className="py-16">
      <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-400">Skills</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
        {skillsData.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-4 bg-card rounded-lg shadow-sm border border-border hover:shadow-md transition-shadow"
          >
            <div className="w-16 h-16 mb-4">
              <img src={skill.logo || "/placeholder.svg"} alt={skill.name} className="w-full h-full object-contain" />
            </div>
            <span className="font-medium text-foreground">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
