export const SHIFT_OPTIONS = [
  {
    value: "DS",
    label: "PAGI / 0700 - 1500",
  },
  {
    value: "OD DS",
    label: "OD PAGI / 0630 - 0700",
  },
  {
    value: "NS",
    label: "MALAM / 1900 - 0300",
  },
  {
    value: "OD NS",
    label: "OD MALAM / 1830 - 0700",
  },
  {
    value: "OFF",
    label: "OFF DAY",
  },
  {
    value: "REST",
    label: "REST DAY",
  },
  {
    value: "PH DS",
    label: "PH PAGI / 0700 - 1500",
  },
  {
    value: "PH NS",
    label: "PH MALAM / 1900 - 0300",
  },
  {
    value: "CUTI/AL",
    label: "CUTI / AL / EL / ML",
  },
  {
    value: "MC",
    label: "MC",
  },
];


export function getShiftData(shift) {

  switch (shift) {

    // ==============================
    // DS
    // ==============================

    case "DS":
      return {
        type: "NORMAL",
        ot: 3.5,
        elaun: 15,
      };


    // ==============================
    // NS
    // ==============================

    case "NS":
      return {
        type: "NORMAL",
        ot: 3.5,
        elaun: 20,
      };


    // ==============================
    // OD DS
    // ==============================

    case "OD DS":
      return {
        type: "NORMAL",
        ot: 11.5,
        elaun: 15,
      };


    // ==============================
    // OD NS
    // ==============================

    case "OD NS":
      return {
        type: "NORMAL",
        ot: 11.5,
        elaun: 20,
      };


    // ==============================
    // PH DS
    // ==============================

    case "PH DS":
      return {
        type: "PH",
        ot: 3.5,
        elaun: 15,
      };


    // ==============================
    // PH NS
    // ==============================

    case "PH NS":
      return {
        type: "PH",
        ot: 3.5,
        elaun: 20,
      };


    // ==============================
    // CUTI / AL
    // ==============================

    case "CUTI/AL":
      return {
        type: "OFF",
        ot: 0,
        elaun: 0,
      };


    // ==============================
    // MC
    // ==============================

    case "MC":
      return {
        type: "OFF",
        ot: 0,
        elaun: 0,
      };


    // ==============================
    // OFF
    // ==============================

    case "OFF":
      return {
        type: "OFF",
        ot: 0,
        elaun: 0,
      };


    // ==============================
    // REST
    // ==============================

    case "REST":
      return {
        type: "OFF",
        ot: 0,
        elaun: 0,
      };


    // ==============================
    // DEFAULT
    // ==============================

    default:
      return {
        type: "OFF",
        ot: 0,
        elaun: 0,
      };
  }
}