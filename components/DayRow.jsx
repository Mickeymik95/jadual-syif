"use client";

import {
  getShiftData,
  SHIFT_OPTIONS,
} from "../data/shifts";
import { useEffect, useState } from "react";

export default function DayRow({
  day,
  weekday,
  shift,
  extra,
  isToday,
  onShiftChange,
  onOpenOt,
  onShiftPointerDown,
  onShiftTouchStart,
  isDragSelected,
  isDragging,
  suppressClickRef,
  shiftSettings,
}) {
  const data = getShiftData(shift);

// OT MENGIKUT TETAPAN SYIF
const rawShiftOt = String(
  shiftSettings?.shifts?.[shift]?.ot ?? ""
).trim();

const shiftOt = rawShiftOt === ""
  ? 0
  : Number(rawShiftOt.replace(",", ".")) || 0;

// ELAUN MENGIKUT TETAPAN
const isMorning = ["DS", "OD DS", "PH DS"].includes(shift);
const isNight = ["NS", "OD NS", "PH NS"].includes(shift);

const rawAllowance = isMorning
  ? shiftSettings?.allowances?.pagi
  : isNight
    ? shiftSettings?.allowances?.malam
    : 0;

const shiftAllowance =
  Number(String(rawAllowance ?? "").replace(",", ".")) || 0;
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
  if (!menuOpen) return;

  function closeMenu() {
    setMenuOpen(false);
  }

  document.addEventListener("click", closeMenu);

  return () => {
    document.removeEventListener("click", closeMenu);
  };
}, [menuOpen]);

const currentShiftLabel = SHIFT_OPTIONS.find(
  (option) => option.value === shift
);

const displayShift = currentShiftLabel?.label || "PILIH SYIF";

  // =========================================
  // OT SAMBUNG
  // =========================================

  const rawExtraHours = String(
    extra?.hours ?? ""
  ).trim();

  const numericExtraHours =
    rawExtraHours === ""
      ? 0
      : Number(
          rawExtraHours
            .replace(",", ".")
            .replace(/[jJ]/g, "")
            .trim()
        );

  const validExtraHours =
    Number.isNaN(numericExtraHours)
      ? 0
      : numericExtraHours;

const totalOt = shiftOt + validExtraHours;


  // =========================================
  // SEMAK ADA OT SAMBUNG
  // =========================================

  const hasExtra =
    !!extra &&
    (
      String(extra.type ?? "").trim() !== "" ||
      String(extra.hours ?? "").trim() !== ""
    );


  // =========================================
  // WARNA TARIKH + HARI
  // =========================================

const dateBoxStyle = data.bgColor;


  // =========================================
  // SAIZ
  // =========================================

  const shiftHeightClass = hasExtra
    ? "h-[24px]"
    : "h-[38px]";


  // =========================================
  // UI
  // =========================================

  return (
    <div
     data-shift-day={day}
     className={`
  relative
  grid
  grid-cols-[60px_1fr_35px_35px_35px]
  items-center
  gap-0.5
  h-9.5
  border-b
  border-slate-800
  ${menuOpen ? "z-50" : "z-0"}
`}
    >

      {/* =====================================
          TARIKH + HARI
          ===================================== */}

      <div
        className={`
          flex
          h-9.5
          min-h-9.5
          flex-row
          items-center
          gap-1
          rounded-md
          border-l-2
          px-1
          mb-2.5
          ${dateBoxStyle}
          ${
            isToday
              ? "animate-pulse ring-2 ring-whitenpm-400 ring-offset-1 ring-offset-slate-600"
              : ""
          }
        `}
      >

        {/* TARIKH */}

        <div
          className="
            text-[14px]
            font-black
            leading-none
            w-auto
          "
        >
          {String(day).padStart(2, "0")}
        </div>


        {/* HARI */}

        <div
          className="
            truncate
            text-[10px]
            font-black
            uppercase
            leading-none
            w-auto
          "
        >
          {weekday}
        </div>

      </div>


      {/* =====================================
          SYIF + OT SAMBUNG
          JUMLAH RUANG = 38px
          ===================================== */}

      <div
        className="
          relative
          min-w-0
          h-9
          mb-3.5
        "
      >
        {/* =================================
            SYIF
            ================================= */}
<div
  data-shift-day={day}
  className="absolute left-0 right-0 z-20"
  style={{ top: 0 }}
>
  <button
    type="button"
    style={{ touchAction: "pan-y" }}
   onPointerDown={(e) => {
  onShiftPointerDown(day, shift, e);
}}

onTouchStart={(e) => {
  onShiftTouchStart(day, shift, e);
}}
    onClick={() => {
  if (suppressClickRef.current) {
    suppressClickRef.current = false;
    return;
  }

  setMenuOpen(!menuOpen);
}}
    className={`
      flex w-full items-center justify-between
      ${hasExtra ? "min-h-9.5" : shiftHeightClass}
      rounded-md border px-2
      text-[9px] font-bold
      select-none
      ${
        isDragSelected
          ? "border-cyan-400 bg-cyan-950 text-cyan-300"
          : "border-slate-800 bg-slate-950 text-slate-200"
      }
    `}
  >
  <div className="flex w-full min-w-0 flex-col items-stretch justify-center gap-y-1 leading-none">
  {hasExtra && (
    <span
      
      className="
        truncate
        text-left
        text-[8px]
        font-black
        uppercase
        leading-3]
        text-red-700
      "
    >
      {extra.type || "OT SAMBUNG"}
      {extra.hours ? ` ▫️ ${extra.hours} Jam` : ""}
    </span>
  )}

  <div className="flex w-full items-center justify-between">
    <span className={`truncate ${data.color}`}>
  {displayShift}
</span>
    <span>▾</span>
  </div>

</div>
  </button>

{menuOpen && !isDragging && (
  <div
    className="
      fixed inset-0 z-9999
      flex items-end justify-center
      bg-black/60
    "
    onClick={() => setMenuOpen(false)}
  >
    <div
      className="
       w-full max-w-50
       mb-20
rounded-lg
        border border-slate-600
        bg-slate-900
        p-1
        shadow-2xl
      "
      onClick={(e) => e.stopPropagation()}

    >

      <div className="flex flex-col gap-1">
        {SHIFT_OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => {
              onShiftChange(day, option.value);
              setMenuOpen(false);
            }}
            className={`
              flex min-h-7.5 w-full
              items-center justify-center
              rounded-md border
              px-2 py-1.5
              text-xs font-bold
              ${
                shift === option.value
                  ? "border-blue-400 bg-blue-900 text-white"
                  : "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
              }
            `}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  </div>
)}

</div>
      </div>



{/* =====================================
    JUMLAH OT
    ===================================== */}

<div className="
  flex
  h-9.5
  items-center
  justify-center
  text-center
  mb-2.5
">
  {totalOt !== 0 ? (
    <span
      className={`
        text-[10px]
        font-black
        text-slate-300
      `}
    >
      {Number(totalOt.toFixed(1))} J
    </span>
  ) : (
    <span className="text-[10px] text-slate-300">
      —
    </span>
  )}
</div>



      {/* =====================================
          ELAUN
          ===================================== */}

      <div
        className="
          flex
          h-9.5
          items-center
          justify-center
          text-center
          mb-2.5
        "
      >

        {shiftAllowance > 0 ? (
  <span className="text-[10px] font-black text-slate-300">
    RM {shiftAllowance.toFixed(2)}
  </span>
) : (
  <span className="text-[10px] text-slate-300">—</span>
)}

      </div>


      {/* =====================================
          BUTTON OT SAMBUNG
          ===================================== */}

      <div
        className="
          flex
          h-9.5
          items-center
          justify-center
        "
      >

        <button
  type="button"
  onClick={() => onOpenOt(day)}
  className="
    flex
    mb-3
    h-9.5
    w-full
    items-center
    justify-center
    rounded-md
    border border-slate-700
    bg-slate-800
    text-[12px]
    font-black
    text-slate-300

    transition-all duration-150
    hover:bg-blue-800
    active:scale-95
    active:opacity-70
    active:bg-blue-900
  "
  title="OT Sambung"
>
  ⚙️
</button>

      </div>

      

    </div>
  );
}