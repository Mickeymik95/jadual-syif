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
}) {
  const data = getShiftData(shift);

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

  const totalOt =
    (Number(data.ot) || 0) +
    validExtraHours;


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

  function getDateBoxStyle() {

    if (shift === "DS") {
      return "bg-yellow-600 border-yellow-600 text-slate-950";
    }

    if (shift === "OD DS") {
      return "bg-yellow-300 border-yellow-300 text-slate-950";
    }

     if (shift === "NS") {
      return "bg-neutral-700 border-neutral-700 text-white";
    }

    if (shift === "OD NS") {
      return "bg-neutral-900 border-neutral-900 text-white";
    }

    if (shift === "PH DS") {
      return "bg-purple-500 border-purple-500 text-white";
    }

    if (shift === "PH NS") {
      return "bg-purple-900 border-purple-900 text-white";
    }

    if (shift === "CUTI/AL") {
      return "bg-blue-500 border-blue-500 text-white";
    }

    if (shift === "MC") {
      return "bg-red-600 border-red-600 text-white";
    }

    if (
      shift === "OFF" ||
      shift === "REST"
    ) {
      return "bg-slate-300 border-slate-300 text-black";
    }
    return "bg-slate-950 border-slate-950 text-white";

  }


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
  grid-cols-[90px_1fr_35px_35px_35px]
  items-center
  gap-0.5
  h-[38px]
  border-b
  border-slate-800
  px-1
  py-0
  ${menuOpen ? "z-50" : "z-0"}
`}
    >

      {/* =====================================
          TARIKH + HARI
          ===================================== */}

      <div
        className={`
          flex
          h-[38px]
          min-h-[38px]
          flex-row
          items-center
          gap-1
          rounded-md
          border-l-2
          px-1
          mb-2.5
          ${getDateBoxStyle()}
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
          h-[38px]
          mb-2.5
        "
      >

        {/* =================================
            OT SAMBUNG
            ================================= */}

        {hasExtra && (
          <div
            className="
              absolute
              left-0
              right-0
              top-0
              h-[14px]
              overflow-hidden
              pl-2
            "
          >

            <button
              type="button"
              onClick={() => onOpenOt(day)}
              className="
                block
                max-w-full
                truncate
                text-left
                text-[8px]
                font-black
                uppercase
                leading-[14px]
                text-red-500
                hover:text-red-300
              "
              title="Edit OT Sambung"
            >

              {String(
                extra.type || "OT SAMBUNG"
              )}

              {String(
                extra.hours ?? ""
              ).trim() !== "" && (
                <>
                  {" • "}
                  {String(extra.hours).trim()}
                  J
                </>
              )}

            </button>

          </div>
        )}


        {/* =================================
            SYIF
            ================================= */}

       

<div
  data-shift-day={day}
  className="absolute left-0 right-0 z-20"
  style={{ top: hasExtra ? "14px" : "0" }}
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
      ${shiftHeightClass}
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
    <span className="truncate">{displayShift}</span>
    <span>▾</span>
  </button>

{menuOpen && !isDragging && (
  <div
    className="
      fixed inset-0 z-[9999]
      flex items-end justify-center
      bg-black/60
    "
    onClick={() => setMenuOpen(false)}
  >
    <div
      className="
       w-full max-w-[200px]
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
              flex min-h-[30px] w-full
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

      <div
        className="
          flex
          h-[38px]
          items-center
          justify-center
          text-center
        "
      >

        {totalOt !== 0 ? (

          <span
            className={`
              text-[10px]
              font-black
              ${
                totalOt < 0
                  ? "text-red-400"
                  : "text-blue-200"
              }
            `}
          >
            {Number(totalOt.toFixed(1))}J
          </span>

        ) : (

          <span
            className="
              text-[10px]
              text-slate-700
            "
          >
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
          h-[38px]
          items-center
          justify-center
          text-center
        "
      >

        {data.elaun > 0 ? (

          <span
            className="
              text-[10px]
              font-black
              text-blue-200
            "
          >
            RM{data.elaun}
          </span>

        ) : (

          <span
            className="
              text-[10px]
              text-slate-700
            "
          >
            —
          </span>

        )}

      </div>


      {/* =====================================
          BUTTON OT SAMBUNG
          ===================================== */}

      <div
        className="
          flex
          h-[38px]
          items-center
          justify-center
        "
      >

        <button
          type="button"
          onClick={() => onOpenOt(day)}
          className="
            flex
            mb-2.5
            h-[38px]
            w-full
            items-center
            justify-center
            rounded-md
            border
            border-blue-800
            bg-blue-950
            text-[12px]
            font-black
            text-slate-300
            hover:bg-blue-800
          "
          title="OT Sambung"
        >
        OT
        </button>

      </div>

    </div>
  );
}