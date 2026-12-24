

export const SHIFT_OPTIONS = [
  { value: "DS", label: "PAGI (0700 - 1500)" },
  { value: "OD DS", label: "OD PAGI (0630 - 1900)" },
  { value: "NS", label: "MALAM (1900 - 0300)" },
  { value: "OD NS", label: "OD MALAM (1830 - 0700)" },
  { value: "OFF", label: "OFF DAY" },
  { value: "REST", label: "REST DAY" },
  { value: "PH DS", label: "PH PAGI (0700 - 1500)" },
  { value: "PH NS", label: "PH MALAM (1900 - 0300)" },
  { value: "CUTI/AL", label: "CUTI (AL / ML / EL)" },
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
      bgColor: "bg-neutral-700 border-neutral-700 text-white",
    },

    "OD NS": {
      type: "NORMAL",
      ot: 11.5,
      elaun: 20,
      bgColor: "bg-neutral-900 border-neutral-900 text-white",
    },

    "PH DS": {
      type: "PH",
      ot: 3.5,
      elaun: 15,
      color: "text-purple-400",
      bgColor: "bg-purple-500 border-purple-500 text-white",
    },

    "PH NS": {
      type: "PH",
      ot: 3.5,
      elaun: 20,
      color: "text-purple-300",
      bgColor: "bg-purple-900 border-purple-900 text-white",
    },

    "CUTI/AL": {
      type: "OFF",
      ot: 0,
      elaun: 0,
      color: "text-blue-400",
      bgColor: "bg-blue-500 border-blue-500 text-white",
    },

    "MC": {
      type: "OFF",
      ot: 0,
      elaun: 0,
      color: "text-red-400",
      bgColor: "bg-red-600 border-red-600 text-white",
    },

    "OFF": {
      type: "OFF",
      ot: 0,
      elaun: 0,
      color: "text-slate-400",
      bgColor: "bg-slate-300 border-slate-300 text-black",
    },

    "REST": {
      type: "OFF",
      ot: 0,
      elaun: 0,
      color: "text-slate-500",
      bgColor: "bg-slate-300 border-slate-300 text-black",
    },
  };

  return shifts[shift] || {
    type: "OFF",
    ot: 0,
    elaun: 0,
    color: "text-white",
    bgColor: "bg-slate-950 border-slate-950 text-white",
  };
}
