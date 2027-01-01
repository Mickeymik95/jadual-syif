
"use client";

export default function HeaderActions({
  onOpenBudget,
  onOpenSalary,
}) {
  return (
    <div className="mt-1 grid grid-cols-2 gap-1">

      <button
        type="button"
        onClick={onOpenBudget}
        className="h-8 w-full rounded-md border border-slate-700 bg-slate-800 text-[11px] font-black text-amber-200 active:scale-95"
      >
        📊 BAJET 💸
      </button>

      <button
        type="button"
        onClick={onOpenSalary}
        className="h-8 w-full rounded-md border border-slate-700 bg-slate-800 text-[11px] font-black text-amber-200 active:scale-95"
      >
        💷 GAJI 💰
      </button>

    </div>
  );
}
