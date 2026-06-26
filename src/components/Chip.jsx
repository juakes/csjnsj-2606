import { cls } from "../styles/tokens";

export default function Chip({
  children,
  active = false,
  onClick,
  className = "",
}) {
  const Component = onClick ? "button" : "span";

  return (
    <Component
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={[
        "inline-flex items-center rounded-full border px-2.5 py-1 text-[12px] leading-none transition-colors",
        onClick ? "cursor-pointer" : "cursor-default",
        active
          ? "border-[#b9d6ee] bg-[#eef6fd] font-medium text-[#005fa3]"
          : "border-[#dfe5eb] bg-white font-normal text-[#4d5965] hover:border-[#b9d6ee] hover:bg-[#f7fbff] hover:text-[#005fa3]",
        className,
      ].join(" ")}
    >
      {children}
    </Component>
  );
}
