

export const SHIFT_OPTIONS = [
  { value: "DS", label: "PAGI" },
  { value: "OD DS", label: "OFF DAY PAGI" },
  { value: "NS", label: "MALAM" },
  { value: "OD NS", label: "OFF DAY MALAM" },
  { value: "OFF", label: "OFF" },
  { value: "REST", label: "REST" },
  { value: "PH DS", label: "PH PAGI" },
  { value: "PH NS", label: "PH MALAM" },
  { value: "CUTI/AL", label: "CUTI / AL / ML / EL" },
  { value: "MC", label: "MC" },
];


export function getShiftData(shift) {
  const shifts = {
    "DS": {
      type: "NORMAL",
      ot: 3.5,
      elaun: 15,
      bgColor: "bg-yellow-600 border-yellow-600 text-slate-950",
    },

    "OD DS": {
      type: "NORMAL",
      ot: 11.5,
      elaun: 15,
      bgColor: "bg-yellow-300 border-yellow-300 text-slate-950",
    },

    "NS": {
      type: "NORMAL",
      ot: 3.5,
      elaun: 20,
      bgColor: "bg-neutral-700 border-neutral-700 text-slate",
    },

    "OD NS": {
      type: "NORMAL",
      ot: 11.5,
      elaun: 20,
      bgColor: "bg-neutral-900 border-neutral-900 text-slate",
    },

    "PH DS": {
      type: "PH",
      ot: 3.5,
      elaun: 15,
      bgColor: "bg-purple-400 border-purple-400 text-slate",
      color: "text-purple-400"
    },

    "PH NS": {
      type: "PH",
      ot: 3.5,
      elaun: 20,
      bgColor: "bg-purple-500 border-purple-500 text-slate",
      color: "text-purple-500"
    },

    "CUTI/AL": {
      type: "OFF",
      ot: 0,
      elaun: 0,
      bgColor: "bg-blue-500 border-blue-500 text-slate",
    },

    "MC": {
      type: "OFF",
      ot: 0,
      elaun: 0,
      bgColor: "bg-red-600 border-red-600 text-slate",
    },

    "OFF": {
      type: "OFF",
      ot: 0,
      elaun: 0,
      bgColor: "bg-slate-200 border-slate-200 text-black",
    },

    "REST": {
      type: "OFF",
      ot: 0,
      elaun: 0,
      bgColor: "bg-slate-200 border-slate-200 text-black",
    },
  };

  return shifts[shift] || {
    type: "OFF",
    ot: 0,
    elaun: 0,
    color: "text-slate",
    bgColor: "bg-slate-950 border-slate-950 text-slate",
  };
}

// =========================================
// KIRA OT SETIAP SYIF
// =========================================

export function getShiftOt(shift, normalOtPerDay = "") {
  const data = getShiftData(shift);

  const input = String(normalOtPerDay).trim();

  // PH kekal menggunakan OT asal
  if (data.type === "PH") {
    return Number(data.ot) || 0;
  }

  // Syif Normal menggunakan input baharu
  if (data.type === "NORMAL" && input !== "") {
    const hours = Number(input.replace(",", "."));

    if (Number.isFinite(hours) && hours >= 0) {
      return hours;
    }
  }

  // Jika input kosong, gunakan OT asal
  return Number(data.ot) || 0;
}