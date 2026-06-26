import { useState, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { Document, Page as PdfPage, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import { useGo } from "../hooks/useGo";
import Page from "../components/Page";

// Worker de PDF.js servido desde CDN para no aumentar el bundle
pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

export default function PdfViewer() {
  const go = useGo();
  const location = useLocation();
  const { url, titulo, falloId } = location.state || {};

  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1.2);
  const [error, setError] = useState(null);

  const onDocumentLoadSuccess = useCallback(({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
  }, []);

  const pdfUrl = url || (falloId ? `/pdfs/${falloId}.pdf` : null);

  return (
    <Page
      breadcrumb={{
        trail: [
          { label: "Inicio", route: "home" },
          ...(falloId ? [{ label: "Fallo", route: `fallo/${falloId}` }] : []),
        ],
        current: { label: titulo || "Visor PDF" },
      }}
    >
      <div className="mx-auto max-w-4xl">
        {/* Toolbar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e0e0e0] bg-[#f6f8fb] px-4 py-3">
          <div className="flex items-center gap-2">
            {falloId && (
              <button
                type="button"
                onClick={() => go(`fallo/${falloId}`)}
                className="text-[13px] text-[#0072bb] hover:underline"
              >
                ← Volver al fallo
              </button>
            )}
            {titulo && (
              <span className="text-[13px] font-medium text-[#333]">{titulo}</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Zoom */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScale((s) => Math.max(0.6, +(s - 0.2).toFixed(1)))}
                className="flex h-7 w-7 items-center justify-center rounded border border-[#d9d9d9] bg-white text-[14px] text-[#444] hover:border-[#0072bb] hover:text-[#0072bb]"
                aria-label="Reducir zoom"
              >
                −
              </button>
              <span className="min-w-[44px] text-center text-[12px] text-[#666]">
                {Math.round(scale * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setScale((s) => Math.min(3, +(s + 0.2).toFixed(1)))}
                className="flex h-7 w-7 items-center justify-center rounded border border-[#d9d9d9] bg-white text-[14px] text-[#444] hover:border-[#0072bb] hover:text-[#0072bb]"
                aria-label="Aumentar zoom"
              >
                +
              </button>
            </div>

            {/* Paginador */}
            {numPages && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={pageNumber <= 1}
                  onClick={() => setPageNumber((p) => p - 1)}
                  className="flex h-7 w-7 items-center justify-center rounded border border-[#d9d9d9] bg-white text-[12px] text-[#444] hover:border-[#0072bb] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Página anterior"
                >
                  ‹
                </button>
                <span className="text-[12px] text-[#666]">
                  {pageNumber} / {numPages}
                </span>
                <button
                  type="button"
                  disabled={pageNumber >= numPages}
                  onClick={() => setPageNumber((p) => p + 1)}
                  className="flex h-7 w-7 items-center justify-center rounded border border-[#d9d9d9] bg-white text-[12px] text-[#444] hover:border-[#0072bb] disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Página siguiente"
                >
                  ›
                </button>
              </div>
            )}

            {/* Descarga */}
            {pdfUrl && (
              <a
                href={pdfUrl}
                download
                className="rounded border border-[#d9d9d9] bg-white px-3 py-1 text-[12px] text-[#444] hover:border-[#0072bb] hover:text-[#0072bb]"
              >
                Descargar
              </a>
            )}
          </div>
        </div>

        {/* Visor */}
        {!pdfUrl ? (
          <div className="flex h-64 items-center justify-center rounded-xl border border-[#e0e0e0] bg-white text-[14px] text-[#888]">
            No se especificó ningún documento PDF.
          </div>
        ) : (
          <div className="overflow-auto rounded-xl border border-[#e0e0e0] bg-[#525659] p-4">
            {error ? (
              <div className="flex h-64 items-center justify-center text-[14px] text-red-300">
                No se pudo cargar el PDF. Intentá{" "}
                <a href={pdfUrl} target="_blank" rel="noreferrer" className="ml-1 underline">
                  abrirlo directamente
                </a>.
              </div>
            ) : (
              <Document
                file={pdfUrl}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={() => setError(true)}
                loading={
                  <div className="flex h-64 items-center justify-center text-[14px] text-white/60">
                    Cargando documento…
                  </div>
                }
                className="flex justify-center"
              >
                <PdfPage
                  pageNumber={pageNumber}
                  scale={scale}
                  className="shadow-xl"
                  renderAnnotationLayer
                  renderTextLayer
                />
              </Document>
            )}
          </div>
        )}
      </div>
    </Page>
  );
}
