"use client"

import type { FC } from "react"
import Link from "next/link"
import { Github, Linkedin } from "lucide-react"

const Navbar: FC = () => {
  return (
    <nav className="fixed left-0 top-0 h-full w-[180px] bg-blue-900 dark:bg-blue-950 text-white flex flex-col items-center justify-center py-8 px-4">
      {/* Foto de perfil en la parte superior */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2">
        <img
          src="/photo.png"
          alt="José"
          className="w-20 h-20 rounded-full object-cover"
        />
      </div>
      {/* Enlaces de navegación centrados verticalmente */}
      <div className="flex flex-col items-center space-y-4 z-10">
        <NavLink href="#about" label="About me" />
        <NavLink href="#education" label="Education" />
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
