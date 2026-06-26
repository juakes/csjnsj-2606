export default function Field({
  label,
  children,
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.02em] text-[#666]">
        {label}
      </label>

      {children}
    </div>
  );
}