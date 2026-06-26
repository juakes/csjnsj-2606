export function Tag({ children, color = "slate" }) {
  const colors = {
    slate: "border-[#dfe5eb] bg-white text-[#4d5965]",
    blue: "border-[#d8e7f5] bg-[#f7fbff] text-[#005fa3]",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    green: "border-[#c7e8d8] bg-[#f0faf5] text-[#1a6644]",
  };

  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.07em] ${colors[color]}`}>
      {children}
    </span>
  );
}

export function Pill({ children, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
        active
          ? "border-[#0072bb] bg-[#0072bb] text-white"
          : "border-[#dfe5eb] bg-white text-[#4d5965] hover:border-[#9fc8eb] hover:bg-[#f7fbff] hover:text-[#005fa3]"
      }`}
    >
      {children}
    </button>
  );
}

export function FieldLabel({ children }) {
  return (
    <div className="mb-1 text-[11px] font-semibold uppercase tracking-[0.065em] text-[#6b7280]">
      {children}
    </div>
  );
}

export function TextInput({ label, value, onChange, placeholder, type = "text", className = "" }) {
  return (
    <div className={className}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <input
        type={type}
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="h-10 w-full rounded-lg border border-[#dfe5eb] bg-white px-3 text-sm text-[#1f2937] outline-none transition focus:border-[#0072bb] focus:ring-2 focus:ring-[#0072bb]/10"
      />
    </div>
  );
}

export function SelectInput({ label, value, onChange, options = [], placeholder = "Seleccionar", className = "" }) {
  return (
    <div className={className}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <select
        value={value || ""}
        onChange={(e) => onChange?.(e.target.value)}
        className="h-10 w-full rounded-lg border border-[#dfe5eb] bg-white px-3 text-sm text-[#1f2937] outline-none transition focus:border-[#0072bb] focus:ring-2 focus:ring-[#0072bb]/10"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

export function AnimationStyles() {
  return (
    <style>{`
      @keyframes fadeSlideDown {
        from {
          opacity: 0;
          transform: translateY(-6px);
          max-height: 0;
        }
        to {
          opacity: 1;
          transform: translateY(0);
          max-height: 1200px;
        }
      }
    `}</style>
  );
}
