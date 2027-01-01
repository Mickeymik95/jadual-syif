
"use client";

const SHIFT_LIST = [
  { value: "DS", label: "DS PAGI" },
  { value: "OD DS", label: "KERJA OD PAGI" },
  { value: "NS", label: "NS MALAM" },
  { value: "OD NS", label: "KERJA  OD MALAM" },
  { value: "PH DS", label: "PH PAGI" },
  { value: "PH NS", label: "PH MALAM" },
];

export default function ShiftSettingsModal({
  open,
  onClose,
  settings,
  onChange,
}) {
  if (!open) return null;

  function updateShift(shift, value) {
    onChange({
      ...settings,
      shifts: {
        ...settings.shifts,
        [shift]: {
          ...settings.shifts[shift],
          ot: value,
        },
      },
    });
  }

  function updateAllowance(field, value) {
    onChange({
      ...settings,
      allowances: {
        ...settings.allowances,
        [field]: value,
      },
    });
  }

  return (
    <div className="
      fixed inset-0 z-[9999]
      flex items-center justify-center
      bg-black/80 p-3
    ">
      <div className="
        w-full max-w-md
        rounded-xl border border-slate-700
        bg-slate-900 p-3
      ">

        <div className="
          mb-3 flex items-center justify-center
        ">
          <h2 className="
            text-sm font-black tracking-wider
            text-cyan-400
          ">
            TETAPAN SYIF
          </h2>

        </div>

        {/* BASIC GAJI */}
<div className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2">
  <label className="mb-1 block text-xs font-bold text-white">
    BASIC GAJI (RM)
  </label>

  <input
    type="text"
    inputMode="decimal"
    placeholder="Contoh: 1800"
    value={settings.basic ?? ""}
    onChange={(e) =>
      onChange({
        ...settings,
        basic: e.target.value,
      })
    }
    className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white outline-none"
  />
</div>

        {/* OT SETIAP SYIF */}

        <div className="
          mb-3 rounded-lg border
          border-slate-700 bg-slate-950 p-2
        ">
          <h3 className="
            mb-2 text-xs font-black text-cyan-400
          ">
            A. TETAPAN OT (JAM)
          </h3>

          <div className="grid grid-cols-2 gap-2">
            {SHIFT_LIST.map((shift) => (
              <div key={shift.value}>
                <label className="
                  mb-1 block text-[10px]
                  font-bold text-slate-300
                ">
                  {shift.label}
                </label>

                <input
                  type="text"
                  inputMode="decimal"
                  value={
                    settings.shifts[shift.value]?.ot ?? ""
                  }
                  onChange={(e) =>
                    updateShift(
                      shift.value,
                      e.target.value
                    )
                  }
                  placeholder="Jam OT"
                  className="
                    w-full rounded-md
                    border border-slate-700
                    bg-slate-800 px-2 py-1.5
                    text-sm font-bold text-white
                    outline-none focus:border-cyan-400
                  "
                />
              </div>
            ))}
          </div>
        </div>

        {/* ELAUN */}

        <div className="
          rounded-lg border border-slate-700
          bg-slate-950 p-2
        ">
          <h3 className="
            mb-2 text-xs font-black text-cyan-400
          ">
            B. TETAPAN ELAUN (RM)
          </h3>

          {[
            { key: "pagi", label: "ELAUN SYIF PAGI" },
            { key: "malam", label: "ELAUN SYIF MALAM" },
            { key: "dobi", label: "ELAUN DOBI" },
            { key: "lain", label: "LAIN-LAIN ELAUN" },
          ].map((item) => (
            <div
              key={item.key}
              className="
                mb-2 grid grid-cols-[1fr_110px]
                items-center gap-2
              "
            >
              <label className="
                text-[10px] font-bold
                text-slate-300
              ">
                {item.label}
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={
                  settings.allowances[item.key] ?? ""
                }
                onChange={(e) =>
                  updateAllowance(
                    item.key,
                    e.target.value
                  )
                }
                placeholder="RM"
                className="
                  w-full rounded-md
                  border border-slate-700
                  bg-slate-800 px-2 py-1.5
                  text-sm font-bold text-white
                  outline-none focus:border-cyan-400
                "
              />
            </div>
          ))}
        </div>

        <p className="
          mt-3 text-center text-[10px]
          font-bold text-emerald-400
        ">
          ✓ TETAPAN DISIMPAN SECARA AUTOMATIK
        </p>
        {/* BUTANG TUTUP */}
<button
  type="button"
  onClick={onClose}
  className="
    mt-3
    w-full
    rounded-md
    border border-red-900
    bg-red-900/50
    px-3 py-2
    text-sm
    font-black
    text-white
    active:scale-95
  "
>
  TUTUP
</button>

      </div>
    </div>
  );
}
