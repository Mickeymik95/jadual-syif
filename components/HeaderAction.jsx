"use client";

export default function HeaderActions({
  onOpenBudget,
  onOpenSalary,
  onOpenShiftSettings,
}) {
  return (
    <div className="mt-1 grid grid-cols-3 gap-1">

      <button
        type="button"
        onClick={onOpenBudget}
        className="h-8 w-full rounded-md border border-slate-500 bg-slate-800 text-[11px] font-black text-slate-200 active:scale-95"
      >
        📊 BAJET 💸
      </button>

      <button
        type="button"
        onClick={onOpenSalary}
        className="h-8 w-full rounded-md border border-slate-500 bg-slate-800 text-[11px] font-black text-slate-200 active:scale-95"
      >
        💷 GAJI 💰
      </button>

      <button
        type="button"
        onClick={onOpenShiftSettings}
        className="h-8 w-full rounded-md border border-slate-500 bg-slate-800 text-[11px] font-black text-slate-200 active:scale-95"
      >
        ⚙️ TETAPAN SYIF
      </button>

    </div>
  );
}