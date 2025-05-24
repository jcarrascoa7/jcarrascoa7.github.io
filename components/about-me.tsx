import type { FC } from "react"

const AboutMe: FC = () => {
  return (
    <section id="about" className="py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-blue-900 dark:text-blue-400 text-left">About Me</h2>
        <div className="pt-6">
          <p className="text-lg text-foreground mb-8 text-left">
            With a diverse background spanning various roles and sectors, I've accumulated valuable experience in software development, teaching, and extended reality. Over the years, I've had the privilege of contributing to innovative projects and honing my skills in various technical domains.
          </p>
          <p className="text-lg text-foreground text-left">
            Looking ahead, I'm eager to continue expanding my skill set, particularly in areas like fintech, where I see opportunities for innovation and growth. I'm committed to lifelong learning and excited to contribute my expertise to new and exciting projects in the future.
          </p>
        </div>
      </div>
    </section>
  )
}

export default AboutMe
