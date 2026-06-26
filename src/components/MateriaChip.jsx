export default function MateriaChip({ children, onClick, active = false, className = "" }) {
  const Component = onClick ? "button" : "span";

  return (
    <Component
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={[
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase leading-none tracking-[0.045em] transition-colors",
        onClick ? "cursor-pointer" : "cursor-default",
        active
          ? "border-[#9fc8eb] bg-[#eaf5ff] text-[#005fa3]"
          : "border-[#d8e7f5] bg-[#f7fbff] text-[#005fa3] hover:border-[#9fc8eb] hover:bg-[#eef6fd]",
        className,
      ].join(" ")}
    >
      {children}
    </Component>
  );
}
