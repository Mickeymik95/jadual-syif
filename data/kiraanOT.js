
import { getShiftData } from "./shifts";

export function kiraOTNormal(shifts = {}, otSambung = {}) {
  let otNormal = 0;

  Object.entries(shifts).forEach(([day, shift]) => {
    if (!shift) return;

    const data = getShiftData(shift);

    // OT asas, tidak termasuk PH
    if (data.type !== "PH") {
      otNormal += Number(data.ot) || 0;
    }

    // OT sambung
    const extra = otSambung[day];

    if (!extra) return;

    const rawHours = String(extra.hours ?? "").trim();

    if (!rawHours) return;

    const hours = Number(
      rawHours
        .replace(",", ".")
        .replace(/[jJ]/g, "")
        .trim()
    );

    if (Number.isNaN(hours)) return;

    const extraType = String(extra.type ?? "")
      .trim()
      .toUpperCase();

    const isPhDay = data.type === "PH";
    const isPhExtra = extraType.includes("PH");

    if (!isPhDay && !isPhExtra) {
      otNormal += hours;
    }
  });

  return Number(otNormal.toFixed(1));
}
