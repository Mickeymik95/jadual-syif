"use client";

import { useEffect, useMemo, useState } from "react";

import Header from "../components/Header";
import Calendar from "../components/Calendar";
import OtModal from "../components/OtModal";
import SalaryModal from "../components/SalaryModal";
import { getShiftData, getShiftOt } from "../data/shifts";
import Footer from "@/components/Footer";
export const dynamic = "force-dynamic";
import BudgetModal from "../components/BudgetModal";
import ShiftSettingsModal from "../components/ShiftSettingsModal";
const STORAGE_KEY = "jadual-syif-data-v4";

const SHIFT_SETTINGS_KEY = "jadual-syif-settings-v1";

const DEFAULT_SHIFT_SETTINGS = {
  basic: "0",

  shifts: {
    DS: { ot: "3.5" },
    "OD DS": { ot: "11.5" },
    NS: { ot: "3.5" },
    "OD NS": { ot: "11.5" },
    "PH DS": { ot: "3.5" },
    "PH NS": { ot: "3.5" },
  },

  allowances: {
    pagi: "15",
    malam: "20",
    lain: "",
    dobi: "",
  },
};

const MONTHS = [
  "JANUARI",
  "FEBRUARI",
  "MAC",
  "APRIL",
  "MEI",
  "JUN",
  "JULAI",
  "OGOS",
  "SEPTEMBER",
  "OKTOBER",
  "NOVEMBER",
  "DISEMBER",
];

function toMonthKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

function createMonthOptions(currentDate) {
  return Array.from({ length: 13 }, (_, index) => {
    const offset = index - 6;
    const date = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + offset,
      1
    );

    return {
      key: toMonthKey(date),
      label: `${MONTHS[date.getMonth()]} ${date.getFullYear()}`,
      year: date.getFullYear(),
      month: date.getMonth(),
    };
  });
}

function parseMonthKey(key) {
  const [year, month] = String(key).split("-").map(Number);

  if (!year || !month) return null;

  return {
    year,
    month: month - 1,
  };
}

function createEmptyMonths(monthOptions) {
  return monthOptions.reduce((result, month) => {
    result[month.key] = {
      shifts: {},
      otSambung: {},
    };

    return result;
  }, {});
}

export default function Home() {
  // =========================================
  // TARIKH SEMASA
  // =========================================

  const [currentDate] = useState(() => new Date());

  const monthOptions = useMemo(
    () => createMonthOptions(currentDate),
    [currentDate]
  );
  const [showBudget, setShowBudget] = useState(false);

  // =========================================
  // BULAN DIPILIH
  // DEFAULT = BULAN SEMASA
  // =========================================

  const [selectedMonth, setSelectedMonth] =
    useState(() => toMonthKey(new Date()));

  const selectedMonthDetails =
    parseMonthKey(selectedMonth) || {
      year: currentDate.getFullYear(),
      month: currentDate.getMonth(),
    };

 const budgetMonthIndex = monthOptions.findIndex(
  (month) => month.key === selectedMonth
);

const budgetNextMonth =
  budgetMonthIndex >= 0
    ? monthOptions[budgetMonthIndex + 1]
    : null;

  // =========================================
  // DATA 13 BULAN
  // =========================================

  const [monthData, setMonthData] =
    useState(() => createEmptyMonths(createMonthOptions(new Date())));

  const [loaded, setLoaded] = useState(false);

  const [shiftSettings, setShiftSettings] =
  useState(DEFAULT_SHIFT_SETTINGS);

const [shiftSettingsOpen, setShiftSettingsOpen] =
  useState(false);

  // =========================================
  // DATA BULAN SEMASA
  // =========================================

  const currentMonthData =
    monthData[selectedMonth] || {
      shifts: {},
      otSambung: {},
    };

  const shifts = currentMonthData.shifts || {};

  const otSambung = currentMonthData.otSambung || {};

  // =========================================
  // MODAL OT
  // =========================================

  const [selectedDay, setSelectedDay] = useState(null);

  const [otType, setOtType] = useState("");

  const [otHours, setOtHours] = useState("");

  // =========================================
  // MODAL KIRA GAJI
  // =========================================

  const [salaryModalOpen, setSalaryModalOpen] = useState(false);
  const [normalOtPerDay, setNormalOtPerDay] = useState(() => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("normalOtPerDay") ?? "";
  }
  return "";
});

useEffect(() => {
  try {
    // ==============================
    // LOAD DATA JADUAL SYIF
    // ==============================

    const saved =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem("jadual-syif-data-v3");

    if (saved) {
      const parsed = JSON.parse(saved);

      // LOAD BULAN TERAKHIR DIPILIH
      if (
        parsed?.selectedMonth !== undefined &&
        parsed?.selectedMonth !== null
      ) {
        const savedKey = String(parsed.selectedMonth);
        const savedDetails = parseMonthKey(savedKey);

        if (savedDetails) {
          queueMicrotask(() => setSelectedMonth(savedKey));
        } else {
          const oldMonth = Number(savedKey);

          if (oldMonth >= 0 && oldMonth <= 11) {
            const now = new Date();

            queueMicrotask(() =>
              setSelectedMonth(
                toMonthKey(new Date(now.getFullYear(), oldMonth, 1))
              )
            );
          }
        }
      }

      // LOAD DATA 13 BULAN
      if (parsed?.months) {
        const emptyMonths = createEmptyMonths(
          createMonthOptions(new Date())
        );

        Object.keys(parsed.months).forEach((month) => {
          const monthDetails = parseMonthKey(month);

          if (monthDetails) {
            emptyMonths[month] = parsed.months[month];
          } else {
            const oldMonth = Number(month);

            if (oldMonth >= 0 && oldMonth <= 11) {
              const now = new Date();

              const migratedKey = toMonthKey(
                new Date(now.getFullYear(), oldMonth, 1)
              );

              emptyMonths[migratedKey] = parsed.months[month];
            }
          }
        });

        queueMicrotask(() => setMonthData(emptyMonths));
      }
    }

    // ==============================
    // LOAD TETAPAN SYIF
    // ==============================

    const savedSettings = localStorage.getItem(
      SHIFT_SETTINGS_KEY
    );

    if (savedSettings) {
      const parsedSettings = JSON.parse(savedSettings);

      setShiftSettings({
        ...DEFAULT_SHIFT_SETTINGS,
        ...parsedSettings,

        shifts: {
          ...DEFAULT_SHIFT_SETTINGS.shifts,
          ...parsedSettings.shifts,
        },

        allowances: {
          ...DEFAULT_SHIFT_SETTINGS.allowances,
          ...parsedSettings.allowances,
        },
      });
    }

  } catch (error) {
    console.error("Gagal membaca LocalStorage:", error);
  }

  queueMicrotask(() => setLoaded(true));

}, []);


  // =========================================
  // SAVE LOCAL STORAGE
  // =========================================

  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,

        JSON.stringify({
          selectedMonth,

          months: monthData,
        })
      );
    } catch (error) {
      console.error("Gagal menyimpan LocalStorage:", error);
    }
  }, [monthData, selectedMonth, loaded]);

  useEffect(() => {
  if (!loaded) return;

  localStorage.setItem(
    SHIFT_SETTINGS_KEY,
    JSON.stringify(shiftSettings)
  );

}, [shiftSettings, loaded]);

  // =========================================
  // TUKAR BULAN
  // =========================================

  function handleMonthChange(value) {
    setSelectedMonth(value);

    // Tutup modal OT

    setSelectedDay(null);

    setOtType("");

    setOtHours("");
  }

  // =========================================
  // JUMLAH HARI BULAN
  // =========================================

  const daysInMonth = new Date(
    selectedMonthDetails.year,
    selectedMonthDetails.month + 1,
    0
  ).getDate();

  // =========================================
  // SENARAI HARI
  // =========================================

  const days = useMemo(
    () => {
      const weekdays = ["AHD", "ISN", "SEL", "RAB", "KHA", "JUM", "SAB"];

      return Array.from(
        {
          length: daysInMonth,
        },

        (_, index) => {
          const day = index + 1;

          const date = new Date(
            selectedMonthDetails.year,
            selectedMonthDetails.month,
            day
          );

          return {
            day,

            weekday: weekdays[date.getDay()],
          };
        }
      );
    },
    [selectedMonthDetails, daysInMonth]
  );

  // =========================================
  // KIRAAN
  // =========================================


const summary = useMemo(() => {
  let normalDays = 0;
  let phDays = 0;
  let otNormal = 0;
  let otPh = 0;
  let elaun = 0;

  Object.entries(shifts).forEach(([day, shift]) => {
    if (!shift) return;

    const data = getShiftData(shift);

    if (data.type === "NORMAL") normalDays++;
    if (data.type === "PH") phDays++;

    // ELAUN SYIF BERDASARKAN TETAPAN
    const isMorning = ["DS", "OD DS", "PH DS"].includes(shift);
    const isNight = ["NS", "OD NS", "PH NS"].includes(shift);

    if (isMorning) {
      elaun += Number(
        String(shiftSettings.allowances.pagi).replace(",", ".")
      ) || 0;
    }

    if (isNight) {
      elaun += Number(
        String(shiftSettings.allowances.malam).replace(",", ".")
      ) || 0;
    }

    // OT ASAS MENGIKUT SETIAP SYIF
  const rawOt = String(
  shiftSettings.shifts[shift]?.ot ?? ""
).trim();

const baseOt = rawOt === ""
  ? 0
  : Number(rawOt.replace(",", ".")) || 0;

    if (data.type === "PH") {
      otPh += baseOt;
    } else if (data.type === "NORMAL") {
      otNormal += baseOt;
    }

    // OT SAMBUNG
    const extra = otSambung[day];
    if (!extra) return;

    const rawHours = String(extra.hours ?? "").trim();
    if (!rawHours) return;

    const numericHours = Number(
      rawHours.replace(",", ".").replace(/[jJ]/g, "").trim()
    );

    if (!Number.isFinite(numericHours)) return;

    const extraType = String(extra.type ?? "").trim().toUpperCase();

    if (data.type === "PH" || extraType.includes("PH")) {
      otPh += numericHours;
    } else {
      otNormal += numericHours;
    }
  });

  return {
    normalDays,
    phDays,
    otNormal: Number(otNormal.toFixed(1)),
    otPh: Number(otPh.toFixed(1)),
    elaun: Number(elaun.toFixed(2)),
    elaunLain:
  Number(
    String(shiftSettings.allowances.lain).replace(",", ".")
  ) || 0,

elaunDobi:
  Number(
    String(shiftSettings.allowances.dobi).replace(",", ".")
  ) || 0,
  };
  
}, [shifts, otSambung, shiftSettings]);


  // =========================================
  // TUKAR SYIF
  // =========================================

  function handleShiftChange(day, value) {
    setMonthData((prev) => ({
      ...prev,

      [selectedMonth]: {
        ...(prev[selectedMonth] || {
          shifts: {},

          otSambung: {},
        }),

        shifts: {
          ...((prev[selectedMonth]?.shifts || {})),

          [day]: value,
        },
      },
    }));
  }

  // =========================================
  // BUKA OT
  // =========================================

  function openOtModal(day) {
    setSelectedDay(day);

    const saved = otSambung[day];

    if (saved) {
      setOtType(String(saved.type ?? ""));

      setOtHours(String(saved.hours ?? ""));
    } else {
      setOtType("");

      setOtHours("");
    }
  }

  // =========================================
  // TUTUP OT
  // =========================================

  function closeOtModal() {
    setSelectedDay(null);

    setOtType("");

    setOtHours("");
  }

  // =========================================
  // SIMPAN OT SAMBUNG
  // =========================================

function saveOtSambung(field, value) {
  if (selectedDay === null || selectedDay === undefined) {
    return;
  }

  setMonthData((prev) => ({
    ...prev,

    [selectedMonth]: {
      ...(prev[selectedMonth] || {
        shifts: {},
        otSambung: {},
      }),

      otSambung: {
        ...(prev[selectedMonth]?.otSambung || {}),

        [selectedDay]: {
          ...(prev[selectedMonth]?.otSambung?.[selectedDay] || {}),

          [field]: value,
        },
      },
    },
  }));
}

  // =========================================
  // HARI MODAL
  // =========================================

  const selectedWeekday =
    selectedDay !== null
      ? days.find((item) => item.day === selectedDay)?.weekday || ""
      : "";

  // =========================================
  // UI
  // =========================================

  return (
    <main
      className="
        min-h-screen
        bg-slate-950
        text-white
        pb-8
        w-auto
      "
    >
      <Header
        summary={summary}  
        months={monthOptions}
        selectedMonth={selectedMonth}
          monthData={monthData}
          onMonthChange={handleMonthChange}
          onOpenShiftSettings={() => setShiftSettingsOpen(true)}
      />
<Calendar
  selectedMonthDetails={selectedMonthDetails}
  days={days}
  shifts={shifts}
  shiftSettings={shiftSettings}
  otSambung={otSambung}
  normalOtPerDay={normalOtPerDay}
  onShiftChange={handleShiftChange}
  onOpenOt={openOtModal}
  months={monthOptions}
  selectedMonth={selectedMonth}
  onMonthChange={handleMonthChange}
/>

     <OtModal
  selectedDay={selectedDay}
  weekday={selectedWeekday}
  otType={otType}
  otHours={otHours}

  onTypeChange={(value) => {
    setOtType(value);
    saveOtSambung("type", value);
  }}

  onHoursChange={(value) => {
    setOtHours(value);
    saveOtSambung("hours", value);
  }}

  onClose={closeOtModal}
/>

      {/* =====================================
          MODAL KIRA GAJI
      ===================================== */}
     <SalaryModal
  open={salaryModalOpen}
  onClose={() => setSalaryModalOpen(false)}
  summary={summary}
  basic={shiftSettings.basic}
  months={monthOptions}
  selectedMonth={selectedMonth}
/>

<BudgetModal
 open={showBudget}
  onClose={() => setShowBudget(false)}
  selectedMonth={selectedMonth}
  selectedMonthLabel={budgetNextMonth?.label}
/>

<ShiftSettingsModal
  open={shiftSettingsOpen}
  onClose={() => setShiftSettingsOpen(false)}
  settings={shiftSettings}
  onChange={setShiftSettings}
/>

      <Footer
         onOpenSalary={() => setSalaryModalOpen(true)}
            onOpenBudget={() => setShowBudget(true)}
            onOpenShiftSettings={() => setShiftSettingsOpen(true)}
      />
    </main>
  );
}