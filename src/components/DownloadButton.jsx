import { pdfFileName, pdfUrl } from '../data/cv.js'

export default function DownloadButton() {
  return (
    <div className="actions" aria-label="Acciones del documento">
      <a className="download-button" href={pdfUrl} download={pdfFileName}>
        Descargar PDF
      </a>
    </div>
  )
}
