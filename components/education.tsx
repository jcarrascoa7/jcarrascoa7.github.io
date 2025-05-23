import type { FC } from "react"

const educationData = [
  {
    institution: "Universidad Tecnológica",
    degree: "Ingeniería en Informática",
    years: "2018 - 2022",
    logo: "/placeholder.svg?height=80&width=80",
  },
  {
    institution: "Academia de Desarrollo Web",
    degree: "Bootcamp Full Stack",
    years: "2022",
    logo: "/placeholder.svg?height=80&width=80",
  },
  {
    institution: "Instituto de Tecnología",
    degree: "Certificación en Cloud Computing",
    years: "2023",
    logo: "/placeholder.svg?height=80&width=80",
  },
]

const Education: FC = () => {
  return (
    <section id="education" className="py-16">
      <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-400">Education</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {educationData.map((item, index) => (
          <div
            key={index}
            className="bg-card text-card-foreground rounded-lg p-6 shadow-sm border border-border flex flex-col items-center text-center"
          >
            <div className="w-20 h-20 mb-4 relative">
              <img src={item.logo || "/placeholder.svg"} alt={item.institution} className="rounded-full" />
            </div>
            <h3 className="font-bold text-lg">{item.institution}</h3>
            <p className="text-muted-foreground">{item.degree}</p>
            <p className="text-sm text-muted-foreground mt-2">{item.years}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Education
