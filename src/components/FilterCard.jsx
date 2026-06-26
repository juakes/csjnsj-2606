export default function FilterCard({ title, children, onClear }) {
  return (
    <section className="rounded-xl border border-[#dfe5eb] bg-[#f0f7ff] p-5 shadow-[0_1px_2px_rgba(15,23,42,0.035)]">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-[13px] font-semibold uppercase tracking-[0.065em] text-[#6b7280]">
          {title}
        </h2>

        {onClear && (
          <button
            type="button"
            onClick={onClear}
            className="cursor-pointer text-[12px] font-medium text-[#0072bb] hover:underline"
          >
            Limpiar
          </button>
        )}
      </div>

      <div className="space-y-4">{children}</div>
    </section>
  );
}
