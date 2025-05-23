import Image from "next/image"
import Navbar from "@/components/navbar"
import ThemeToggle from "@/components/theme-toggle"
import AboutMe from "@/components/about-me"
import Education from "@/components/education"
import Portfolio from "@/components/portfolio"
import DownloadButton from "@/components/download-button"

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Navbar fija a la izquierda */}
      <Navbar />

      {/* Contenido principal */}
      <main className="flex-1 ml-[180px]">
        <div className="container px-8 py-10">
          {/* Botón de cambio de tema en la esquina superior derecha */}
          <div className="absolute top-4 right-4">
            <ThemeToggle />
          </div>

          {/* Sección de encabezado */}
          <section id="header" className="flex flex-col md:flex-row items-center justify-center gap-20 py-20 px-4">
            <div className="md:max-w-2xl space-y-8 text-center md:text-left md:pl-8">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground">
                👋 Hi, I&apos;m José, <br />
                <span className="text-blue-900 dark:text-blue-400">Software Engineer</span>
              </h1>
              <DownloadButton className="mx-auto md:mx-0" />
            </div>
            <div className="mt-8 md:mt-0 flex-shrink-0">
              <div className="relative w-64 h-64 overflow-hidden">
                <Image src="/placeholder.svg?height=256&width=256" alt="José" fill className="object-cover" priority />
              </div>
            </div>
          </section>

          {/* Secciones del portfolio */}
          <AboutMe />
          <Education />
          <Portfolio />
        </div>

        {/* Footer con logos de empresas */}
        <footer className="bg-blue-900 dark:bg-blue-950 py-12 mt-20">
          <div className="container mx-auto px-8">
            <h3 className="text-2xl font-bold text-white text-center mb-8">Companies I've Worked With</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
              <div className="w-20 h-20 bg-white rounded-lg p-3 flex items-center justify-center">
                <img
                  src="/placeholder.svg?height=60&width=60"
                  alt="Company 1"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-20 h-20 bg-white rounded-lg p-3 flex items-center justify-center">
                <img
                  src="/placeholder.svg?height=60&width=60"
                  alt="Company 2"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-20 h-20 bg-white rounded-lg p-3 flex items-center justify-center">
                <img
                  src="/placeholder.svg?height=60&width=60"
                  alt="Company 3"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-20 h-20 bg-white rounded-lg p-3 flex items-center justify-center">
                <img
                  src="/placeholder.svg?height=60&width=60"
                  alt="Company 4"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-20 h-20 bg-white rounded-lg p-3 flex items-center justify-center">
                <img
                  src="/placeholder.svg?height=60&width=60"
                  alt="Company 5"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="w-20 h-20 bg-white rounded-lg p-3 flex items-center justify-center">
                <img
                  src="/placeholder.svg?height=60&width=60"
                  alt="Company 6"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
            <div className="text-center text-white/80 text-sm mt-8">
              <p>© {new Date().getFullYear()} José. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
