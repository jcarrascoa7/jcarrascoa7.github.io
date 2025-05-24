import type { FC } from "react"

const educationData = [
  {
    institution: "Pontificia Universidad Católica de Chile",
    degree: "Industrial Civil Engineer, Diploma in Computer Engineering",
    years: "2018 - 2025",
    logo: "/uc.png",
  },
  {
    institution: "Pontificia Universidad Católica de Chile",
    degree: "Master of Engineering Sciences",
    years: "2022 - 2025",
    logo: "/uc.png",
  },
]

const Education: FC = () => {
  return (
    <section id="education" className="py-16">
      <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-400">Education</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {educationData.map((item, index) => (
          <div
            key={index}
            className="bg-card text-card-foreground rounded-lg p-6 shadow-sm border border-border flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 mb-10 relative">
              <img src={item.logo || "/uc.png"} alt={item.institution} className="rounded-full" />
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
