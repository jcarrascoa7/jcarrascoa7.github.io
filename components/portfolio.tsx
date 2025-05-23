import type { FC } from "react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"

const projectsData = [
  {
    title: "E-commerce Platform",
    description: "A complete e-commerce platform with shopping cart, payments, and admin dashboard functionality.",
    image: "/placeholder.svg?height=200&width=350",
    tags: ["React", "Node.js", "MongoDB"],
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Task Manager App",
    description:
      "Task management application with drag-and-drop functionality, reminders, and team collaboration features.",
    image: "/placeholder.svg?height=200&width=350",
    tags: ["Vue.js", "Express", "PostgreSQL"],
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Weather Dashboard",
    description: "Interactive dashboard displaying real-time weather forecasts using weather APIs.",
    image: "/placeholder.svg?height=200&width=350",
    tags: ["JavaScript", "CSS", "API Integration"],
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Blog Platform",
    description: "Blog platform with rich text editor, categories, and comment system functionality.",
    image: "/placeholder.svg?height=200&width=350",
    tags: ["Ruby on Rails", "PostgreSQL", "Bootstrap"],
    demoUrl: "#",
    repoUrl: "#",
  },
]

const Portfolio: FC = () => {
  return (
    <section id="portfolio" className="py-16">
      <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-400">Portfolio</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projectsData.map((project, index) => (
          <Card key={index} className="overflow-hidden">
            <div className="relative h-48 w-full">
              <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
            </div>
            <CardHeader>
              <h3 className="text-xl font-bold">{project.title}</h3>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <Badge key={tagIndex} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-sm text-blue-900 dark:text-blue-400 hover:underline"
              >
                <ExternalLink size={16} className="mr-1" /> Demo
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-sm text-blue-900 dark:text-blue-400 hover:underline"
              >
                <Github size={16} className="mr-1" /> Code
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default Portfolio
