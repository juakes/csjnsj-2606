import { useGo } from "../hooks/useGo";
import Page from "../components/Page";

export default function AyudaBusqueda() {
  const go = useGo();
  return (
    <Page
      breadcrumb={{
        trail: [{ label: "Inicio", route: "home" }],
        current: { label: "Ayuda para la búsqueda" },
      }}
    >
      <button
        type="button"
        onClick={() => go("home")}
        className="mb-6 text-[13px] text-[#0072bb] hover:underline"
      >
        ← Volver
      </button>

      <section className="mb-8 border-b border-[#e5e5e5] pb-7">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-[#aaa]">
          Guía de uso
        </p>
        <h1 className="text-[26px] font-medium leading-snug text-[#111]">
          Cómo buscar fallos y jurisprudencia
        </h1>
        <p className="mt-3 max-w-[680px] text-[15px] leading-7 text-[#555]">
          El buscador principal ofrece tres modalidades: búsqueda simple por texto libre,
          búsqueda avanzada de fallos y búsqueda avanzada de sumarios. Esta guía explica
          cómo funciona cada una y cuándo conviene usarla.
        </p>
      </section>

      <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
        <div className="space-y-10">

          {/* BÚSQUEDA SIMPLE */}
          <section>
            <SectionTitle number="1">Búsqueda simple</SectionTitle>
            <p className="mb-5 text-[14px] leading-7 text-[#555]">
              Es el punto de entrada principal. Escribí cualquier término en el campo de
              búsqueda y el sistema detecta automáticamente qué tipo de consulta es,
              redirigiendo a los resultados más relevantes.
            </p>

            <div className="space-y-3">
              <DetectionRow
                tag="Expediente"
                example="CAF 027746/2017/CS001"
                description="Si el texto coincide con el formato de un número de causa (letras seguidas de dígitos, o con barras y año), busca directamente en fallos por expediente."
              />
              <DetectionRow
                tag="Cita CSJN"
                example="2026:2536"
                description="Si ingresás un identificador en formato año:número, busca el fallo por su cita en la colección de la Corte."
              />
              <DetectionRow
                tag="Cita Fallos"
                example="Fallos 349:412"
                description='Si el texto empieza con "Fallos" seguido de tomo y página, lo trata como una referencia a la colección histórica.'
              />
              <DetectionRow
                tag="Voz jurídica"
                example="Policía federal"
                description="Si el texto coincide exactamente con una voz del índice jurídico, redirige automáticamente a los sumarios clasificados bajo esa voz."
              />
              <DetectionRow
                tag="Texto libre"
                example="Arriola"
                description="Cualquier otro texto se trata como búsqueda general y muestra fallos que coincidan en causa, título, resumen o contenido."
              />
            </div>

            <div className="mt-5 rounded-lg border border-[#e5e5e5] bg-[#f9f9f9] px-5 py-4">
              <p className="text-[13px] leading-6 text-[#555]">
                <span className="font-medium text-[#111]">Ejemplos rápidos:</span> los chips
                debajo del campo de búsqueda son accesos directos a consultas de ejemplo.
                Hacé clic en cualquiera para ver cómo funciona cada tipo de búsqueda.
              </p>
            </div>
          </section>

          {/* BÚSQUEDA AVANZADA DE FALLOS */}
          <section>
            <SectionTitle number="2">Búsqueda avanzada de fallos</SectionTitle>
            <p className="mb-5 text-[14px] leading-7 text-[#555]">
              Accedé desde el enlace <strong className="font-medium text-[#111]">▼ Fallos</strong> debajo
              del campo de búsqueda simple. Permite combinar múltiples criterios para
              encontrar sentencias con precisión.
            </p>

            <div className="space-y-2">
              <FieldRow label="Texto libre" description="Busca en el contenido, causa, título y resumen del fallo." />
              <FieldRow label="Autos" description='Nombre de las partes. Ej.: "Mendoza c/ Estado Nacional".' />
              <FieldRow label="Sentencias que declaran" description="Filtra fallos que contienen inconstitucionalidad o arbitrariedad como doctrina central." />
              <FieldRow label="Fecha desde / hasta" description="Acota los resultados a un rango de fechas de la sentencia." />
              <FieldRow label="ID CSJN" description="Año y número del identificador de la Corte. Ej.: 2026 : 2536." />
              <FieldRow label="Tribunal" description="Filtra por el órgano que dictó la sentencia." />
              <FieldRow label="Nro. de expediente" description="Número, año, tomo y letra de la causa." />
            </div>

            <div className="mt-4 rounded-lg border border-[#e5e5e5] bg-[#f9f9f9] px-5 py-4">
              <p className="mb-2 text-[13px] font-medium text-[#111]">Filtros adicionales</p>
              <p className="text-[13px] leading-6 text-[#555]">
                Desplegando <em>Más filtros</em> aparecen opciones para buscar por juez
                (voto en mayoría, concurrencia o disidencia), por norma considerada
                (tipo, número, artículo, emisor), y para excluir de los resultados las
                causas inadmisibles, las remisiones a precedentes y las de competencia
                y honorarios.
              </p>
            </div>
          </section>

          {/* BÚSQUEDA AVANZADA DE SUMARIOS */}
          <section>
            <SectionTitle number="3">Búsqueda avanzada de sumarios</SectionTitle>
            <p className="mb-5 text-[14px] leading-7 text-[#555]">
              Accedé desde el enlace <strong className="font-medium text-[#111]">▼ Sumarios</strong>.
              Los sumarios son las proposiciones jurídicas extraídas de cada fallo,
              clasificadas por voces del índice temático. Esta búsqueda es útil para
              encontrar doctrina sobre un tema específico sin necesidad de conocer el fallo
              que la contiene.
            </p>

            <div className="space-y-2">
              <FieldRow label="Texto libre" description="Busca dentro del texto de los sumarios y en los datos del fallo." />
              <FieldRow
                label="Voces jurídicas"
                description='Campo con autocompletado. Escribí las primeras letras de una voz y seleccioná del listado. Podés agregar varias voces para acotar la búsqueda. Ej.: "Recurso extraordinario", "Arbitrariedad".'
              />
              <FieldRow label="Autos" description="Filtra los sumarios de un fallo específico por el nombre de las partes." />
              <FieldRow label="Fecha desde / hasta" description="Limita los sumarios a sentencias dictadas en ese período." />
            </div>

            <div className="mt-4 rounded-lg border border-[#e5e5e5] bg-[#f9f9f9] px-5 py-4">
              <p className="text-[13px] leading-6 text-[#555]">
                <span className="font-medium text-[#111]">Desde la ficha de un fallo:</span> el
                panel <em>Sumarios</em> del análisis documental permite ver todos los
                sumarios vinculados a ese fallo, filtrados por voz. También podés
                seleccionar varios sumarios para imprimirlos juntos.
              </p>
            </div>
          </section>

        </div>

        {/* SIDEBAR DE REFERENCIA RÁPIDA */}
        <aside className="lg:sticky lg:top-6">
          <div className="rounded-xl border border-[#e0e0e0] bg-white overflow-hidden">
            <div className="border-b border-[#eeeeee] bg-[#f8fafc] px-5 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#888]">
                Referencia rápida
              </p>
            </div>
            <div className="divide-y divide-[#f0f0f0] text-[13px]">
              <RefRow label="Por expediente" value='CAF 027746/2017/CS001' />
              <RefRow label="Por cita CSJN" value='2026:2536' />
              <RefRow label="Por cita Fallos" value='Fallos 349:412' />
              <RefRow label="Por voz" value='"Policía federal"' note="exacta" />
              <RefRow label="Por juez" value="búsqueda avanzada → más filtros" />
              <RefRow label="Por norma" value="búsqueda avanzada → más filtros" />
              <RefRow label="Doctrina temática" value="búsqueda avanzada → sumarios" />
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-[#e0e0e0] bg-white overflow-hidden">
            <div className="border-b border-[#eeeeee] bg-[#f8fafc] px-5 py-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-[#888]">
                ¿Qué son las voces?
              </p>
            </div>
            <div className="px-5 py-4 text-[13px] leading-6 text-[#555]">
              <p>
                Las voces son términos del índice jurídico temático de la Corte. Cada
                fallo tiene asignadas una o más voces que describen los temas de derecho
                que trata.
              </p>
              <p className="mt-3">
                Buscando por voz encontrás todos los fallos y sumarios sobre ese tema,
                independientemente de las palabras que uses en el texto.
              </p>
              <button
                type="button"
                onClick={() => go("sumarios")}
                className="mt-4 text-[13px] font-medium text-[#0072bb] hover:underline"
              >
                Ver sumarios por voz →
              </button>
            </div>
          </div>
        </aside>
      </div>
    </Page>
  );
}

function SectionTitle({ number, children }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0072bb] text-[11px] font-semibold text-white">
        {number}
      </span>
      <h2 className="text-[18px] font-medium text-[#111]">{children}</h2>
    </div>
  );
}

function DetectionRow({ tag, example, description }) {
  return (
    <div className="rounded-lg border border-[#e5e5e5] bg-white px-4 py-3">
      <div className="mb-1 flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-[#eef5fc] px-2 py-0.5 text-[11px] font-semibold text-[#0072bb]">
          {tag}
        </span>
        <code className="text-[12px] text-[#666]">{example}</code>
      </div>
      <p className="text-[13px] leading-6 text-[#666]">{description}</p>
    </div>
  );
}

function FieldRow({ label, description }) {
  return (
    <div className="flex gap-3 py-2">
      <span className="mt-0.5 w-[140px] shrink-0 text-[12px] font-medium text-[#444]">{label}</span>
      <span className="text-[13px] leading-6 text-[#666]">{description}</span>
    </div>
  );
}

function RefRow({ label, value, note }) {
  return (
    <div className="flex items-start justify-between gap-3 px-5 py-3">
      <span className="text-[12px] text-[#888]">{label}</span>
      <div className="text-right">
        <span className="text-[12px] font-medium text-[#333]">{value}</span>
        {note && <span className="ml-1 text-[11px] text-[#aaa]">({note})</span>}
      </div>
    </div>
  );
}
