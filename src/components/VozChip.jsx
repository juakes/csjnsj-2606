export default function VozChip({
  children,
  onClick,
  onRemove,
  removable = false,
  active = false,
  className = "",
}) {
  // Si es removable, el contenedor es un span (no botón) para poder anidar
  // el botón "x" sin botones anidados. Si no, mantiene el comportamiento previo.
  const Interactive = onClick && !removable;
  const Component = Interactive ? "button" : "span";

  return (
    <Component
      type={Interactive ? "button" : undefined}
      onClick={Interactive ? onClick : undefined}
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] leading-none transition-colors",
        Interactive ? "cursor-pointer" : "cursor-default",
        active
          ? "border-[#9fc8eb] bg-[#eaf5ff] font-medium text-[#0c4f86]"
          : "border-[#dfe5eb] bg-white font-normal text-[#4d5965] hover:border-[#9fc8eb] hover:bg-[#f3f9ff] hover:text-[#0c4f86]",
        className,
      ].join(" ")}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="11"
        height="11"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="shrink-0 text-[#185FA5]/80"
      >
        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
        <path d="M7.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" />
        <path d="M3 6v5.172a2 2 0 0 0 .586 1.414l7.71 7.71a2.41 2.41 0 0 0 3.408 0l5.592 -5.592a2.41 2.41 0 0 0 0 -3.408l-7.71 -7.71a2 2 0 0 0 -1.414 -.586h-5.172a3 3 0 0 0 -3 3z" />
      </svg>

      {children}

      {removable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          aria-label={`Quitar voz ${typeof children === "string" ? children : ""}`}
          className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[#5a7894] transition hover:bg-[#0c4f86]/10 hover:text-[#0c4f86]"
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </Component>
  );
}
