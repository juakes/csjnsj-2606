import { useGo } from "../../hooks/useGo";
import { textosFallos } from "../../data/fallo/falloText";
import VozChip from "../VozChip";

export default function FalloTextView({ item }) {
  return (
    <div className="fallo-body-text">
      {item.textoCompleto ? (
        <FullLiteralText item={item} />
      ) : item.id === "calabro" ? (
        <CalabroText />
      ) : (
        <GenericFalloText item={item} />
      )}
    </div>
  );
}

export function ResenaView({ item }) {
  const go = useGo();
  const resena = item?.resena;
  if (!resena) return null;

  const nucleos = item.sumarios?.filter(s => s.nucleo) || [];

  return (
    <div className="text-[15px] leading-relaxed text-[#2a2a2a]">
      <div className="mb-6 pb-5 border-b border-[#eeeeee]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#aaa] mb-1">Reseña del fallo</p>
        <h2 className="text-[20px] font-semibold text-[#111] leading-snug">
          {resena.titulo}
        </h2>
      </div>

      <div className="space-y-8">
        {resena.texto && (
          <p className="text-[15px] leading-8 text-[#333]">{resena.texto}</p>
        )}

        {nucleos.length > 0 && (
          <section>
            <h3 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.07em] text-[#888]">
              Núcleo del fallo
            </h3>
            <div className="space-y-4">
              {nucleos.map((s) => (
                <div key={s.id} className="rounded-lg border-l-[3px] border-[#0072bb] bg-[#f7fbff] px-5 py-4">
                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-[#0072bb]/70">
                    {s.titulo}
                  </p>
                  <p className="text-[14px] leading-7 text-[#333]">{s.texto}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go("sumarios", { fallo: item.id, forceReplaceFilters: true })}
              className="mt-4 text-[13px] font-medium text-[#0072bb] hover:underline"
            >
              Ver todos los sumarios de este fallo →
            </button>
          </section>
        )}

        {item.voces?.length > 0 && (
          <section className="pt-6 border-t border-[#eeeeee]">
            <h3 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.07em] text-[#888]">
              Voces
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.voces.map(voz => (
                <VozChip key={voz} onClick={() => go("sumarios", { voice: voz })}>
                  {voz}
                </VozChip>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#aaa]">
      {children}
    </h3>
  );
}

function FullLiteralText({ item }) {
  return (
    <section>
      <SectionTitle>Texto completo</SectionTitle>
      <pre className="whitespace-pre-wrap break-words text-[14px] leading-7 text-[#333] font-sans">
        {item.textoCompleto}
      </pre>
    </section>
  );
}

function CalabroText() {
  return (
    <div className="space-y-8">
      <section>
        <SectionTitle>Vistos</SectionTitle>
        <p className="text-[15px] leading-8">{textosFallos.calabro.vistos}</p>
      </section>
      <section>
        <SectionTitle>Considerando</SectionTitle>
        <div className="space-y-4">
          {textosFallos.calabro.considerando.map((t, i) => (
            <p key={i} id={`considerando-${i + 1}`} className="text-[15px] leading-8 scroll-mt-24 whitespace-pre-line">
              {t}
            </p>
          ))}
        </div>
      </section>
      <section>
        <SectionTitle>Decisión</SectionTitle>
        <p className="text-[15px] leading-8 whitespace-pre-line">{textosFallos.calabro.decision}</p>
      </section>
    </div>
  );
}

function GenericFalloText({ item }) {
  return (
    <div className="space-y-8">
      <section>
        <SectionTitle>Vistos</SectionTitle>
        <p className="text-[15px] leading-8">
          Recurso deducido en la causa {item.causa}, para decidir sobre su procedencia.
        </p>
      </section>
      <section>
        <SectionTitle>Considerando</SectionTitle>
        {item.textoHtml ? (
          <div
            className="prose prose-sm max-w-none text-[15px] leading-8 text-[#2a2a2a] [&_strong]:font-semibold [&_strong]:text-[#111]"
            dangerouslySetInnerHTML={{ __html: item.textoHtml }}
          />
        ) : (
          <p className="text-[15px] leading-8">{item.resumen}</p>
        )}
      </section>
      <section>
        <SectionTitle>Decisión</SectionTitle>
        <p className="text-[15px] leading-8">Se resuelve con el alcance indicado en los fundamentos.</p>
      </section>
    </div>
  );
}