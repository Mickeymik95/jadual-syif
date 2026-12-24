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
        <h2 className="text-sm font-black uppercase tracking-wide text-red-400">
          OT Sambung / Tolak OT
        </h2>

        <p className="mt-1 text-xs font-bold uppercase text-cyan-300">
          {String(selectedDay).padStart(2, "0")} {weekday}
        </p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 font-black text-slate-300 hover:bg-red-900 hover:text-white"
      >
        ❌
      </button>
    </div>

    {/* JENIS OT */}

    <div className="mb-4">
      <label className="mb-1 block text-[10px] font-bold uppercase text-slate-400">
        Jenis OT / Perkara
      </label>

      <input
        type="text"
        name="ot-type-manual"
        value={otType}
        onChange={(e) => onTypeChange(e.target.value)}
        placeholder="Cth : OT Crowded / Malam Tahun Baru"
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

    {/* SIMPAN OT */}

    <button
  type="button"
  onClick={() => {
    onSave();
    onClose();
  }}
  className="mt-4 h-10 w-full rounded-lg border border-emerald-700 bg-emerald-950 text-xs font-black text-emerald-400 transition hover:bg-emerald-800 hover:text-white"
>
  💾 SIMPAN OT
</button>

    {/* CLEAR INPUT */}

    <button
      type="button"
      onClick={() => {
        onTypeChange("");
        onHoursChange("");
      }}
      className="mt-2 h-10 w-full rounded-lg border border-red-800 bg-red-950 text-xs font-black text-red-400 transition hover:bg-red-900 hover:text-white"
    >
      🗑️ PADAM OT
    </button>

  </div>
</div>

);
}