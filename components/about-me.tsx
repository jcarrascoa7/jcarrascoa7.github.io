import type { FC } from "react"

const AboutMe: FC = () => {
  return (
    <section id="about" className="py-16 text-center">
      <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-400">About Me</h2>
      <div className="pt-6">
        <p className="text-lg text-foreground max-w-2xl mx-auto">
          I'm a passionate software engineer who loves creating elegant solutions to complex problems. I specialize in
          full-stack web development and enjoy working with modern technologies. In my free time, I contribute to open
          source projects and learn new technologies.
        </p>
      </div>
    </section>
  )
}

export default AboutMe
