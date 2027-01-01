
"use client";

import HeaderActions from "../components/HeaderActions";

export default function Footer({
  onOpenBudget,
  onOpenSalary,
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

      {/* BUTANG BAJET DAN GAJI */}
      <div className="mb-1">
        <HeaderActions
          onOpenBudget={onOpenBudget}
          onOpenSalary={onOpenSalary}
        />
      </div>

      {/* COPYRIGHT + WHATSAPP */}
      <div className="flex h-[22px] items-center justify-between gap-2">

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

        <a
          href="https://wa.me/60149236577"
          target="_blank"
          rel="noopener noreferrer"
          className="
            text-[10px]
            font-bold
            tracking-wider
            text-emerald-400
            whitespace-nowrap
          "
        >
          By - 📲 Admin 😎
        </a>

      </div>

    </footer>
  );
}
