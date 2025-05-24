"use client"

import type { FC } from "react"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

type DownloadButtonProps = {
  className?: string
}

const DownloadButton: FC<DownloadButtonProps> = ({ className }) => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/cv.pdf";
    link.download = "Jose_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button
      className={`bg-blue-900 hover:bg-blue-800 text-white dark:bg-blue-700 dark:hover:bg-blue-600 ${className ?? ""}`}
      onClick={handleDownload}
    >
      <Download className="mr-1 h-4 w-4" /> Download CV
    </Button>
  );
};

export default DownloadButton
