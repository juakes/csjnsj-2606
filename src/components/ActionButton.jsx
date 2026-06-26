export default function ActionButton({
  children,
  onClick,
  primary = false,
  className = "",
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "inline-flex cursor-pointer items-center justify-center rounded-lg px-3.5 py-2 text-[13px] font-medium leading-none transition-colors",
        primary
          ? "border border-[#0072bb] bg-[#0072bb] text-white shadow-sm hover:border-[#005fa3] hover:bg-[#005fa3]"
          : "border border-[#dfe5eb] bg-white text-[#4d5965] hover:border-[#b9d6ee] hover:bg-[#f7fbff] hover:text-[#005fa3]",
        className,
      ].join(" ")}
    >
      {children}
    </button>
  );
}
