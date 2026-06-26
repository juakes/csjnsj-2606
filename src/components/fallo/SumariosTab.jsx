import { useGo } from "../../hooks/useGo";
import VozChip from "../VozChip";

const asArray = (value) => (Array.isArray(value) ? value.filter(Boolean) : []);

/**
 * Extrae las voces jurídicas del campo `titulo` de un sumario.
 * El título tiene el formato: "VOZ UNO - VOZ DOS - VOZ TRES"
 * Si el sumario tiene campo `voces`, lo usa directamente.
 */
function getVocesFromSumario(sumario) {
  if (asArray(sumario.voces).length > 0) return sumario.voces;
  if (!sumario.titulo) return [];
  return sumario.titulo
    .split(" - ")
    .map((v) => v.trim())
    .filter(Boolean);
}

function SumarioCard({ sumario, item }) {
  const go = useGo();
  const voces = getVocesFromSumario(sumario);

  return (
    <article className="rounded-xl border border-[#e3e7ec] bg-white shadow-sm transition duration-200 hover:border-[#cfe2f3] hover:shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
      <div className="p-5">
        {/* Voces jurídicas */}
        {voces.length > 0 && (
          <div className="mb-3 flex flex-wrap gap-2">
            {voces.map((voz) => (
              <VozChip
                key={voz}
                onClick={() =>
                  go("sumarios", {
                    fallo: item.id,
                    voice: voz,
                    forceReplaceFilters: true,
                  })
                }
              >
                {voz}
              </VozChip>
            ))}
          </div>
        )}

        {/* Texto del sumario */}
        <p className="text-[14px] leading-7 text-[#2f3640]">
          {sumario.texto}
          {sumario.ctx && (
            <a
              href={`#${sumario.ctx}`}
              className="ml-2 text-[13px] text-[#00a651] hover:underline"
            >
              [Ver en el fallo]
            </a>
          )}
        </p>
      </div>
    </article>
  );
}

export default function SumariosTab({ item }) {
  const sumarios = asArray(item?.sumarios);

  if (!sumarios.length) {
    return (
      <p className="text-[14px] text-[#888]">Este fallo no tiene sumarios cargados.</p>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-[13px] text-[#888]">
        {sumarios.length} {sumarios.length === 1 ? "sumario" : "sumarios"}
      </p>
      {sumarios.map((sumario, idx) => (
        <SumarioCard key={sumario.id || idx} sumario={sumario} item={item} />
      ))}
    </div>
  );
}
