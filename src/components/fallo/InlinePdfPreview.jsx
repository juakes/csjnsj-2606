import { useState, useCallback } from "react";
import { Document, Page as PdfPage, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import { useGo } from "../../hooks/useGo";
import { CALABRO_PDF_PAGES } from "../../data/fallo/falloText";

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

export default function InlinePdfPreview({ item }) {
  const go = useGo();
  const pages = item.id === "calabro" ? CALABRO_PDF_PAGES : [];
  const pdfUrl = item.documentoPdf?.url || item.pdfUrl;

  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [loadError, setLoadError] = useState(false);

  const onLoadSuccess = useCallback(({ numPages }) => {
    setNumPages(numPages);
  }, []);

  return (
    <div className="overflow-hidden rounded-lg border border-[#d9d9d9] bg-[#f3f5f7]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d9d9d9] bg-[#f8f8f8] px-4 py-2 text-[12px] text-[#555]">
        <div className="flex items-center gap-3">
          <span className="font-semibold text-[#333]">Visualizador PDF</span>
          <span>{item.cita}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Paginador inline */}
          {numPages && numPages > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={pageNumber <= 1}
                onClick={() => setPageNumber((p) => p - 1)}
                className="flex h-6 w-6 items-center justify-center rounded border border-[#d9d9d9] bg-white text-[11px] text-[#444] hover:border-[#0072bb] disabled:opacity-40"
                aria-label="Página anterior"
              >
                ‹
              </button>
              <span className="text-[11px]">{pageNumber}/{numPages}</span>
              <button
                type="button"
                disabled={pageNumber >= numPages}
                onClick={() => setPageNumber((p) => p + 1)}
                className="flex h-6 w-6 items-center justify-center rounded border border-[#d9d9d9] bg-white text-[11px] text-[#444] hover:border-[#0072bb] disabled:opacity-40"
                aria-label="Página siguiente"
              >
                ›
              </button>
            </div>
          )}

          {pdfUrl && (
            <>
              <button
                type="button"
                onClick={() => go("pdf", { url: pdfUrl, titulo: item.cita, falloId: item.id })}
                className="rounded-md border border-[#d9d9d9] bg-white px-3 py-1 text-[12px] font-semibold text-[#555] hover:border-[#0072bb] hover:text-[#0072bb]"
              >
                Pantalla completa
              </button>
              <a
                href={pdfUrl}
                download
                className="rounded-md border border-[#d9d9d9] bg-white px-3 py-1 text-[12px] font-semibold text-[#0072bb] hover:border-[#0072bb] hover:bg-[#eef7ff]"
              >
                Descargar PDF
              </a>
            </>
          )}
        </div>
      </div>

      {/* Visor */}
      <div className="h-[720px] overflow-auto bg-[#525659] p-4">
        <div className="mx-auto flex max-w-[720px] flex-col items-center">
          {pdfUrl && !loadError ? (
            <Document
              file={pdfUrl}
              onLoadSuccess={onLoadSuccess}
              onLoadError={() => setLoadError(true)}
              loading={
                <div className="flex h-64 items-center justify-center text-[13px] text-white/60">
                  Cargando PDF…
                </div>
              }
              className="flex justify-center"
            >
              <PdfPage
                pageNumber={pageNumber}
                scale={1.3}
                className="shadow-xl"
                renderAnnotationLayer
                renderTextLayer
              />
            </Document>
          ) : loadError ? (
            <div className="mt-12 text-center text-[13px] text-white/70">
              <p>No se pudo cargar el PDF en el navegador.</p>
              <a href={pdfUrl} target="_blank" rel="noreferrer" className="mt-2 inline-block underline">
                Abrir en nueva pestaña
              </a>
            </div>
          ) : pages.length ? (
            <div className="space-y-7">
              {pages.map((p) => (
                <div key={p.n} className="relative min-h-[900px] w-full max-w-[620px] bg-white px-14 py-12 font-serif text-[#111] shadow-md">
                  <pre className="mb-8 whitespace-pre-wrap text-[12px] leading-5">{p.header}</pre>
                  <div className="absolute right-12 top-24 text-[14px]">{p.n}</div>
                  <pre className="whitespace-pre-wrap text-[15px] leading-[1.85]">{p.body}</pre>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-24 text-[13px] text-white/60">
              Documento PDF no disponible para este fallo.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
