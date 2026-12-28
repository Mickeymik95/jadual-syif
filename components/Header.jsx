"use client";
import { useState } from "react";
import { kiraOTNormal } from "../data/kiraanOT";

export default function Header({
  summary,
  onOpenSalary,
  months,
  selectedMonth,
  onMonthChange,
  monthData,
  onOpenBudget,
}) {

const monthIndex = months.findIndex(
  (month) => month.key === selectedMonth
);

const prevMonth = months[monthIndex - 1];

const prevMonthData = prevMonth
  ? monthData?.[prevMonth.key]
  : null;

const prevMonthOT = kiraOTNormal(
  prevMonthData?.shifts || {},
  prevMonthData?.otSambung || {}
);

const prevMonthOTLebih = Math.max(
  0,
  prevMonthOT - 104
);
  
  const jumlahOt =
    Number(summary.otNormal || 0) +
    Number(summary.otPh || 0);

const otLebihKurang = (() => {
  const ot = Number(summary.otNormal || 0);

  if (ot === 0) return null;

  if (ot < 104) {
    return {
      text: `🔊 BAKI OT ${104 - ot} JAM`,
      color: "text-emerald-400"
    };
  } else if (ot > 104) {
    return {
      text: `⚠️ OT LEBIH ${ot - 104} JAM`,
      color: "text-red-400"
    };
  } else {
    return {
      text: `HAD OT 104 JAM DICAPAI`,
      color: "text-amber-400"
    };
  }
})();

  return (
    <section
      className="
        sticky
        top-0
        z-100
        border
        border-slate-900
        bg-slate-950
        px-1
      "
    >
      <div
  className="
    rounded-lg
    border
    border-slate-900
    bg-slate-900
    mb-0.5
  "
><div className="flex flex-row items-center justify-center gap-1 p-1">

<div
  dir="ltr"
  className="w-full overflow-hidden py-0.5"
>
  <div className="flex w-max animate-selawat-sambung hover:[animation-play-state:paused]">
    
    {/* Kumpulan 1 */}
    <div className="flex shrink-0 items-center">
      <span dir="rtl" lang="ar" className="selawat-glow-blue px-2 text-base font-bold leading-relaxed">
        اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ
      </span>
      <span className="selawat-glow-blue px-2 text-xs">✦</span>
      <span dir="rtl" lang="ar" className="selawat-glow-blue px-2 text-base font-bold leading-relaxed">
       لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ
      </span>
      <span className="selawat-glow-blue px-2 text-xs">✦</span>
    </div>

    {/* Kumpulan 2 (Duplikat untuk sambungan tanpa putus) */}
    <div aria-hidden="true" className="flex shrink-0 items-center">
      <span dir="rtl" lang="ar" className="selawat-glow-blue px-2 text-base font-bold leading-relaxed">
        اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ
      </span>
      <span className="selawat-glow-blue px-2 text-xs">✦</span>
      <span dir="rtl" lang="ar" className="selawat-glow-blue px-2 text-base font-bold leading-relaxed">
         لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ   
      </span>
      <span className="selawat-glow-blue px-2 text-xs">✦</span>
    </div>

  </div>

</div>


</div>
</div>
    
      {/* =====================================
          DATA
          ===================================== */}

    <div
  className="
    rounded-lg
    border
    border-slate-900
    bg-slate-900
    p-0.5
  "
>

  <div
    className="
      grid
      grid-cols-[53%_47%]
      gap-0.5
      sm:grid-cols-2
    "
  >
    {/* KERJA NORMAL */}
    <div
      className="
        rounded-md
        border
        border-slate-800
        bg-slate-950
        px-1.5
        py-0.5
      "
    >
      <div className="text-[10px] font-bold text-white-500">
        KERJA NORMAL
      </div>
      <div className="text-[10px] font-black text-cyan-400">
        {summary.normalDays} Hari
      </div>
    </div>

    {/* KERJA PH */}
    <div
      className="
        rounded-md
        border
        border-slate-800
        bg-slate-950
        px-1.5
        py-0.5
      "
    >
      <div className="text-[10px] font-bold text-white-500">
        KERJA PH
      </div>
      <div className="text-[10px] font-black text-cyan-400">
        {summary.phDays} Hari
      </div>
    </div>


       {/* =================================
        ELAUN SYIF (BERSEBELAHAN KANAN)
        ================================= */}
        <div
    className="
      w-full
      rounded-md
      border
      border-slate-800
      bg-slate-950
      px-2
      py-0.5
    "
  >
    <div className="text-[10px] font-bold text-white-500">
      OT NORMAL
    </div>

    <div className="flex items-center justify-between gap-2">
      <div className="text-[10px] font-black text-cyan-400">
        {summary.otNormal} Jam
      </div>

      {otLebihKurang && (
        <div className={`${otLebihKurang.color} whitespace-nowrap text-[9px] font-black uppercase animate-pulse`}>
          {otLebihKurang.text}
        </div>
      )}
    </div>
  </div>

    {/* OT PH */}
    <div
      className="
        rounded-md
        border
        border-slate-800
        bg-slate-950
        px-1.5
        py-0.5
      "
    >
      <div className="text-[10px] font-bold text-white-500">
        OT PH
      </div>
      <div className="text-[10px] font-black text-cyan-400">
        {summary.otPh} Jam
      </div>
    </div>
  </div>
{/* WRAPPER KHAS ELAUN SYIF */}
<div className="w-full flex justify-center mt-0.5">

    <div
      className="
        w-full
        rounded-md
        border
        border-slate-800
        bg-slate-950
        px-1.5
        py-0.5
        sm:col-span-1
        justify-center
      "
    >
      <div className="text-[10px] font-bold text-white-500">
        ELAUN SYIF
      </div>
      <div className="text-[10px] font-black text-cyan-400">
        RM {Number(summary.elaun || 0).toFixed(2)}
      </div>
    </div>

</div>
{/* OT LEBIH BULAN SEBELUMNYA */}
{prevMonthOTLebih > 0 && (
<div className="text-center leading-none mt-0.5">
  <div className="text-[10px] font-black uppercase text-red-700 animate-pulse">
    📢 CARRY FORWARD OT {prevMonth?.label || ""} ➡️ {prevMonthOTLebih} Jam 🕒
  </div>
</div>
)}

 

{/* BAJET + GAJI */}
<div className="grid grid-cols-2 gap-1 mt-1">

  {/* PREVIOUS MONTH */}
  <button
    type="button"
    disabled={monthIndex <= 0}
    onClick={() =>
      onMonthChange(months[monthIndex - 1].key)
    }
    className="
      h-9 w-9 shrink-0
      text-white
      text-2xl font-black
      disabled:opacity-30
      rounded-md
    "
  >⬅️</button>

  {/* NAMA BULAN */}
  <div
    className="
      h-9
      flex-1
      min-w-0
      flex items-center justify-center
      text-[12px]
      font-black
      uppercase
      tracking-wide
      text-emerald-400
      border border-slate-700
    "
  >
    {months[monthIndex]?.label || "BULAN"}
  </div>

  {/* NEXT MONTH */}
  <button
    type="button"
    disabled={monthIndex >= months.length - 1}
    onClick={() =>
      onMonthChange(months[monthIndex + 1].key)
    }
    className="
      h-9 w-9 shrink-0
      text-white
      text-2xl font-black
      disabled:opacity-30
    "
  >➡️</button>

</div>

  {/* KIRA GAJI */}
  <button
    type="button"
    onClick={onOpenSalary}
    className="
      h-9 w-28
      shrink-0
      rounded-md
      px-2
      text-[12px]
      font-black
      uppercase
      tracking-wide
      text-amber-200
      transition
      border border-slate-700
      bg-slate-800
      hover:bg-amber-900/40
      active:scale-95
    "
  >
    💸 GAJI 💰
  </button>

</div>

{/* PILIH BULAN */}
<div className="
  mt-1
  flex w-full items-center
  rounded-md
  border border-slate-700
  bg-slate-800
  h-7
">
  {/* NAMA BULAN */}
  <div className="
    h-9 flex-1 min-w-0
    flex items-center justify-center
    text-[12px] font-black
    uppercase tracking-wide
    text-cyan-300
  ">
    {months[monthIndex]?.label || "BULAN"}
  </div>
</div>



  <div className="
  mt-0
  mb-0
  ">

<div
    className="
      grid
      grid-cols-[80px_1fr_35px_35px_35px]
      rounded-md
      items-center
      gap-1
      bg-slate-900
      py-1
      "
  >
    <div className="text-[9px] font-black uppercase text-slate-200 ml-1.5  ">
      TARIKH / HARI
    </div>

    <div className="text-[9px] font-black uppercase text-slate-200 ml-2">
      SYIF / MASA KERJA
    </div>

    <div className="text-center text-[9px] font-black uppercase text-slate-200">
      OT
    </div>

    <div className="text-center text-[9px] font-black uppercase text-slate-200">
      ELAUN
    </div>
    <div className="text-center text-[9px] font-black uppercase text-slate-200">
      +/-
    </div>
  </div>

      </div>
</div>

    </section>
  );
}