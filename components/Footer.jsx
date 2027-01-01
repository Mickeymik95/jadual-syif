
"use client";

import HeaderActions from "./HeaderAction";

export default function Footer({
  onOpenBudget,
  onOpenSalary,
  onOpenShiftSettings,
}) {
  return (
    <footer
      className="
        fixed
        bottom-0
        left-0
        z-50
        w-full
        border-t
        border-slate-800
        bg-slate-950
        px-1
      "
    >

     {/* BUTANG BAJET, GAJI DAN TETAPAN */}
<div className="mb-1">
  <HeaderActions
    onOpenBudget={onOpenBudget}
    onOpenSalary={onOpenSalary}
    onOpenShiftSettings={onOpenShiftSettings}
  />
</div>

      {/* COPYRIGHT + WHATSAPP */}
      <div className="flex h-[18px] items-center justify-center gap-2">

        <span className="
          min-w-0
          truncate
          text-[10px]
          font-bold
          tracking-wider
          text-slate-400
          whitespace-nowrap
        ">
          © 2026 - {new Date().getFullYear()} AUTO COUNT SYSTEM
        </span>

      </div>

    </footer>
  );
}
