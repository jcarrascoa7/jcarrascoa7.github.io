"use client"

import type { FC } from "react"
import Link from "next/link"
import { Github, Linkedin } from "lucide-react"

const Navbar: FC = () => {
  return (
    <nav className="fixed left-0 top-0 h-full w-[180px] bg-blue-900 dark:bg-blue-950 text-white flex flex-col items-center justify-center py-8 px-4">
      {/* Enlaces de navegación */}
      <div className="flex flex-col items-center space-y-4">
        <NavLink href="#about" label="About me" />
        <NavLink href="#education" label="Education" />
        <NavLink href="#skills" label="Skills" />
        <NavLink href="#portfolio" label="Portfolio" />
      </div>

      {/* Redes sociales */}
      <div className="flex space-x-4 absolute bottom-8">
        <a
          href="https://www.linkedin.com/in/jcarrascoa/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full hover:bg-blue-800 transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin size={24} />
        </a>
        <a
          href="https://github.com/jcarrascoa7"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full hover:bg-blue-800 transition-colors"
          aria-label="GitHub"
        >
          <Github size={24} />
        </a>
      </div>
    </nav>
  )
}

interface NavLinkProps {
  href: string
  label: string
}

const NavLink: FC<NavLinkProps> = ({ href, label }) => {
  return (
    <Link
      href={href}
      className="py-2 px-6 w-full text-center rounded-md hover:bg-blue-800 transition-colors font-bold"
      onClick={(e) => {
        e.preventDefault()
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
      }}
    >
      {label}
    </Link>
  )
}

export default Navbar
