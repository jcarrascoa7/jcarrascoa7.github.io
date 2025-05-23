"use client"

import type { FC } from "react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

type DownloadButtonProps = {
  className?: string
}

const DownloadButton: FC<DownloadButtonProps> = ({ className }) => {
  return (
    <Button
      className={`bg-blue-900 hover:bg-blue-800 text-white dark:bg-blue-700 dark:hover:bg-blue-600 ${className ?? ""}`}
      onClick={() => {
        // Aquí se implementaría la lógica para descargar el CV
        // Por ahora, solo mostramos un mensaje en la consola
        console.log("Descargando CV...")
      }}
    >
      <Download className="mr-1 h-4 w-4" /> Download CV
    </Button>
  )
}

export default DownloadButton
