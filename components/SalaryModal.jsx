"use client";

import { useState, useEffect } from "react";
import jadualKWSP from "../data/kwsp.json";
import SaveSalaryPDF from "./SaveSalaryPDF";


function money(value) {
  return `RM ${Number(value || 0).toFixed(2)}`;
}

export default function SalaryModal({
  open,
  onClose,
  summary,
  months,
  selectedMonth,
  basic,
}) {
const basicValue =
  Number(
    String(basic ?? "")
      .replace(",", ".")
      .trim()
  ) || 0;

const elaunSyif = Number(summary?.elaun) || 0;

const elaunLain = Number(summary?.elaunLain) || 0;

const elaunDobi = Number(summary?.elaunDobi) || 0;

  const jumlahOtNormal =
    Number(summary?.otNormal) || 0;

  const jumlahOtPh =
    Number(summary?.otPh) || 0;

  const jumlahHariPh =
    Number(summary?.phDays) || 0;

  // ==============================
  // ASAS GAJI OT
  // (Basic + Elaun Syif) / 26 / 8
  // ==============================
  const asasGaji =
    (basicValue + elaunSyif) / 26 / 8;

  // ==============================
  // RATE OT NORMAL
  // /26 /8 × 1.5
  // ==============================
  const rateOtNormal =
    asasGaji * 1.5;

  // ==============================
  // RATE KERJA PH
  // /26 × 2
  // TIADA /8
  // ==============================
  const rateKerjaPh =
    ((basicValue + elaunSyif) / 26) * 2;

  // ==============================
  // RATE OT PH
  // /26 /8 × 3
  // ==============================
  const rateOtPh =
    asasGaji * 3;

  // ==============================
  // JUMLAH OT NORMAL
  // ==============================
  const otNormal =
  rateOtNormal * Math.min(jumlahOtNormal, 104);

  // ==============================
  // JUMLAH KERJA PH
  // ==============================
  const kerjaPh =
    rateKerjaPh * jumlahHariPh;

  // ==============================
  // JUMLAH OT PH
  // ==============================
  const otPh =
    rateOtPh * jumlahOtPh;

  // ==============================
  // GAJI KASAR
  // ==============================
const gajiKasar =
  basicValue +
  elaunSyif +
  elaunLain +
  elaunDobi +
  otNormal +
  kerjaPh +
  otPh;

    const gajikwsp =
    basicValue +
    elaunSyif;
  
const socso = gajiKasar * 1.25 / 100;
const eis = gajiKasar * 0.20 / 100;
const sukan = 2;

// Cari julat gaji dalam JSON
const rekodKWSP = jadualKWSP.jadual.find((item) => {
  return (
    gajikwsp >= Number(item.gaji_min) &&
    gajikwsp <= Number(item.gaji_maks)
  );
});

const kwsp = rekodKWSP?.caruman_pekerja ?? 0;

console.log("GAJI KWSP:", gajikwsp);
console.log("DATA KWSP:", jadualKWSP.jadual?.length);
console.log("REKOD KWSP:", rekodKWSP);
console.log("POTONGAN KWSP:", kwsp);

// Tolak caruman daripada gaji
const gajiBersih = gajiKasar - kwsp - socso - eis - sukan;

// MODAL HANYA PAPAR APABILA OPEN
if (!open) return null;

function handleClose() {
  onClose();
}

  function handleClose() {
    onClose();
  }

const monthIndex = months.findIndex(
  (month) => month.key === selectedMonth
);

const nextMonth = months[monthIndex + 1];

  return (
    <div
      className="
        fixed
        inset-0
        z-9999
        h-screen
        w-screen
        bg-slate-900
      "
    >
      <div
        className="
          flex
          h-full
          w-full
          flex-col
          bg-slate-800
        "
      >

        {/* =========================
            HEADER
        ========================== */}
        <div
          className="
            flex
            shrink-0
            items-center
            justify-between
            border-b
            border-blue-900/50
            bg-slate-950
            px-4
            py-1
          "
        >
          <div>
            <h2
              className="
                text-lg
                font-black
                uppercase
                tracking-wide
                text-blue-300
              "
            >
            PENGIRAAN GAJI 💶
            </h2>
          </div>

          <SaveSalaryPDF
    targetId="salary-pdf"
    filename={`Anggaran-Gaji-${nextMonth?.label || "Gaji"}.pdf`}
  />
        </div>

        {/* =========================
            MAIN CONTENT
        ========================== */}
        <div
        className="
  flex
  flex-1
  min-h-0
  flex-col
  items-stretch
  justify-start
  px-1
  py-1
  gap-1
"
        >



{/* =========================
    KAWASAN PDF
========================== */}
<div
  id="salary-pdf"
  style={{
    backgroundColor: "#0f172a",
    color: "#ffffff",
  }}
  className="w-full overflow-y-auto p-3"
>
       {/* =========================
    PECAHAN GAJI MASUK
========================== */}
<div className="rounded-xl border border-slate-800 bg-slate-950 p-2.5">

  {/* TAJUK */}
  <div className="mb-1.5 border-b border-slate-800 pb-2 text-sm font-black uppercase tracking-widest text-blue-300">
    PECAHAN GAJI
  </div>

  {/* PENDAPATAN */}
  <div className="mb-2 rounded-lg border border-slate-800 bg-slate-900 px-3 py-2">

    {/* BASIC */}
    <div className="flex items-center justify-between py-0.5">
      <span className="text-[13px] font-bold text-slate-300">Basic</span>
      <span className="text-[13px] font-black text-white">
        {money(basicValue)}
      </span>
    </div>

    {/* ELAUN SYIF */}
    <div className="flex items-center justify-between py-0.5">
      <span className="text-[13px] font-bold text-slate-300">Elaun Syif</span>
      <span className="text-[13px] font-black text-white">
        {money(elaunSyif)}
      </span>
    </div>

    {/* ELAUN LAIN */}
    <div className="flex items-center justify-between py-0.5">
      <span className="text-[13px] font-bold text-slate-300">Lain-lain Elaun</span>
      <span className="text-[13px] font-black text-white">
        {money(elaunLain)}
      </span>
    </div>

    {/* ELAUN DOBI */}
    <div className="flex items-center justify-between py-0.5">
      <span className="text-[13px] font-bold text-slate-300">Elaun Dobi</span>
      <span className="text-[13px] font-black text-white">
        {money(elaunDobi)}
      </span>
    </div>

  </div>

  {/* PECAHAN OT */}
  <div className="mb-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-1">

    {/* OT NORMAL */}
    <div className="mb-2 border-b border-slate-800 pb-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-black uppercase text-yellow-400">
          OT NORMAL (1.5)
        </span>
        <span className="text-[13px] font-black text-white">
          {money(otNormal)}
        </span>
      </div>
      <div className="mt-0.5 text-[11px] font-bold text-slate-300">
        Rate {money(rateOtNormal)} × {Math.min(jumlahOtNormal, 104)} JAM
      </div>
    </div>

    {/* KERJA PH */}
    <div className="mb-2 border-b border-slate-800 pb-2">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-black uppercase text-yellow-400">
          KERJA PH (2.0)
        </span>
        <span className="text-[13px] font-black text-white">
          {money(kerjaPh)}
        </span>
      </div>
      <div className="mt-0.5 text-[11px] font-bold text-slate-300">
        Rate {money(rateKerjaPh)} × {jumlahHariPh} HARI
      </div>
    </div>

    {/* OT PH */}
    <div>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-black uppercase text-yellow-400">
          OT PH (3.0)
        </span>
        <span className="text-[13px] font-black text-white">
          {money(otPh)}
        </span>
      </div>
      <div className="mt-0.5 text-[11px] font-bold text-slate-300">
        Rate {money(rateOtPh)} × {jumlahOtPh} JAM
      </div>
    </div>

  </div>

  {/* GAJI KASAR */}
  <div className="mt-1.5 rounded-lg bg-slate-900 px-3 py-1 text-center">
    <div className="text-[11px] font-black uppercase tracking-wider text-red-500">
      GAJI KASAR {nextMonth?.label}
    </div>
    <div className="mt-0.5 text-2xl font-black leading-tight text-white">
      {money(gajiKasar)}
    </div>
  </div>

</div>


{/* =========================
              PECAHAN GAJI
          ========================== */}
          <div
            className="
              rounded-xl
              border
              border-slate-800
              bg-slate-950
              p-2
              mt-1
              h-auto
            "
          >

          {/* =========================
    POTONGAN
========================== */}
  <span className="block text-[10px] font-bold text-red-500 tracking-widest">
    POTONGAN
  </span>
<div className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-2 mt-1 space-y-1">

  {/* ROW 1 - KWSP */}
  <div className="flex justify-between items-center leading-tight">
    <span className="text-[10px] font-bold  text-white">KWSP</span>
    <span className="text-[10px] font-black text-white">
      RM {kwsp.toFixed(2)}
    </span>
  </div>

  {/* ROW 2 - SOCSO */}
  <div className="flex justify-between items-center leading-tight">
    <span className="text-[10px] font-bold  text-white">SOCSO</span>
    <span className="text-[10px] font-black text-white">RM {socso.toFixed(2)}</span>
  </div>

  {/* ROW 3 - EIS */}
  <div className="flex justify-between items-center leading-tight">
    <span className="text-[10px] font-bold  text-white">EIS</span>
    <span className="text-[10px] font-black text-white">RM {eis.toFixed(2)}</span>
  </div>

  {/* ROW 4 - PCB */}
  <div className="flex justify-between items-center leading-tight">
    <span className="text-[10px] font-bold  text-white">PCB</span>
    <span className="text-[10px] font-black text-white">(LHDN tiada rumus tetap 🙏)</span>
  </div>

  {/* ROW 5 - KELAB SUKAN */}
  <div className="flex justify-between items-center leading-tight">
    <span className="text-[10px] font-bold text-white">KELAB SUKAN</span>
    <span className="text-[10px] font-black text-white">RM {sukan.toFixed(2)}</span>
  </div>

</div>

{/* =========================
    GAJI BERSIH
========================== */}
<div className="mt-1.5 rounded-lg  px-3 py-1 text-center">
  <div className="text-[10px] font-black uppercase tracking-wider text-green-400">
  ANGGARAN GAJI BERSIH {nextMonth?.label}
  </div>

  <div className="text-xl font-black leading-tight text-white">
    {money(gajiBersih)}
    <button
  type="button"
  onClick={handleClose}
  className="
    mt-3
    w-full
    rounded-xl
    border border-red-500/50
    bg-red-950
    py-3
    text-sm
    font-black
    tracking-widest
    text-blue-200
    shadow-lg
    hover:bg-red-900
    hover:text-white
  "
>
  TUTUP
</button>
  </div>
  <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
  </div>
</div>


</div>
</div>
        </div>
      </div>
    </div>
  );
}