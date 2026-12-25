"use client";

export default function OtModal({
selectedDay,
weekday,
otType,
otHours,
onTypeChange,
onHoursChange,
onSave,
onClose,
}) {
if (selectedDay === null || selectedDay === undefined) {
return null;
}

return (
<div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 px-4">
<div className="w-full max-w-sm rounded-2xl border border-blue-800 bg-slate-900 p-4 shadow-2xl">

    {/* HEADER */}

    <div className="mb-4 flex items-start justify-between">
      <div>
        <h2 className="text-sm font-black uppercase tracking-wide text-slate-400">
          OT Sambung / Tolak OT
        </h2>

        <p className="mt-1 text-xs font-bold uppercase text-cyan-300">
          {String(selectedDay).padStart(2, "0")} {weekday}
        </p>
      </div>

      <button
  type="button"
  onClick={onClose}
  className="
    inline-flex
    w-fit
    items-center
    justify-center
    gap-2
    rounded-lg
    border border-emerald-700
    bg-emerald-950
    px-4
    h-9
    whitespace-nowrap
    text-xs
    font-black
    text-emerald-400
    hover:bg-emerald-800
    hover:text-white
  "
>
  ❌
</button>
    </div>

    {/* JENIS OT */}

    <div className="mb-4">
      <label className="mb-1 block text-[10px] font-bold uppercase text-slate-400">
        Jenis OT atau Catatan
      </label>

      <input
        type="text"
        name="ot-type-manual"
        value={otType}
        onChange={(e) => onTypeChange(e.target.value)}
        placeholder="Cth : OT Crowded / Tolak OT lewat datang"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        className="h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-red-500"
      />
    </div>

    {/* JUMLAH JAM */}

    <div className="mb-2">
      <label className="mb-1 block text-[10px] font-bold uppercase text-slate-400">
        Jumlah Jam OT
      </label>

      <input
        type="text"
        name="ot-hours-manual"
        inputMode="decimal"
        value={otHours}
        onChange={(e) => onHoursChange(e.target.value)}
        placeholder="Cth : 2.5 / -0.5 / 3"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        className="h-10 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-red-500"
      />
    </div>

  <button
       type="button"
  onClick={onClose}
      className="mt-2 h-10 w-full 
      rounded-lg 
      border 
      whitespace-nowrap
    text-xs
    font-black
       border border-emerald-700
    bg-emerald-950
    text-emerald-400
    hover:bg-emerald-800
    hover:text-white"
    >
      💾 SIMPAN & TUTUP
    </button>

    {/* CLEAR INPUT */}

    <button
      type="button"
      onClick={() => {
        onTypeChange("");
        onHoursChange("");
      }}
      className="mt-2 h-10 w-full rounded-lg border border-red-800 bg-red-900/50 text-xs font-black text-red-300 transition hover:bg-red-900 hover:text-white"
    >
      🗑️ PADAM OT
    </button>
  </div>
</div>

);
}