import React from "react";
import { useGo } from "../hooks/useGo";

export default function Breadcrumb({ current, trail = [], maxWidth = "max-w-6xl" }) {
  const go = useGo();
  return (
    <div className="mb-0 bg-[#f0f0f0] text-[13px] text-[#777]">
      <div className={`mx-auto ${maxWidth} px-6 py-2`}>
        <button
          onClick={() => go("home")}
          className="text-[#0072bb] hover:underline"
        >
          Inicio
        </button>

        {[...trail, current].map((item, idx) => {
          const isLast = idx === trail.length;

          return (
            <React.Fragment key={`${item.label}-${idx}`}>
              <span className="mx-2">/</span>

              {isLast || !item.route ? (
                <span className="text-[#555]">{item.label}</span>
              ) : (
                <button
                  onClick={() => go(item.route)}
                  className="text-[#0072bb] hover:underline"
                >
                  {item.label}
                </button>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
