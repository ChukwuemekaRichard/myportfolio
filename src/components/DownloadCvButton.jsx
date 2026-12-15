import React from "react";
import { Download } from "lucide-react";

/**
 * Reusable pill button for downloading the portfolio CV from `public/Emeka-Okoro-CV.pdf`.
 */
export default function DownloadCvButton({
  label = "Download CV",
  className = "",
  onClick,
}) {
  return (
    <a
      href="/Emeka-Okoro-CV.pdf"
      download="Emeka-Okoro-CV.pdf"
      className={`btn-get-in-touch btn-download-cv ${className}`.trim()}
      onClick={onClick}
    >
      <span>{label}</span>
      <div className="badge-icon">
        <Download size={18} />
      </div>
    </a>
  );
}
