"use client";

import { useState, useEffect } from "react";
import jadualKWSP from "../data/kwsp.json";
import SaveSalaryPDF from "./SaveSalaryPDF";

const ELAUN_DOBI = 60;

function money(value) {
  return `RM ${Number(value || 0).toFixed(2)}`;
}

export default function SalaryModal({
  open,
  onClose,
  summary,
  months,
  selectedMonth,
}) {
  const [basic, setBasic] = useState(() => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("basicSalary") || "";
  }
  return "";
});

useEffect(() => {
  localStorage.setItem("basicSalary", basic);
}, [basic]);

if (!open) return null;

const basicValue =
  Number(
    String(basic)
      .replace(",", ".")
      .trim()
  ) || 0;

  const elaunSyif =
    Number(summary?.elaun) || 0;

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
    ELAUN_DOBI +
    otNormal +
    kerjaPh +
    otPh;

    const gajikwsp =
    basicValue +
    elaunSyif +
    ELAUN_DOBI;
  
const socso = gajiKasar * 1.25 / 100;
const eis = gajiKasar * 0.20 / 100;
const sukan = 2;

// Cari julat gaji dalam JSON
const rekodKWSP = jadualKWSP.jadual.find(item =>
    gajikwsp >= item.gaji_min &&
    gajikwsp <= item.gaji_maks
);

// Ambil caruman pekerja
const kwsp = rekodKWSP
    ? rekodKWSP.caruman_pekerja
    : 0;

// Tolak caruman daripada gaji
const gajiBersih = gajiKasar - kwsp - socso - eis - sukan ;

  // ==============================
  // INPUT BASIC
  // ==============================
  function handleBasicChange(e) {
    const value = e.target.value;
    setBasic(value);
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
                text-base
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

          <button
            type="button"
            onClick={handleClose}
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-lg
              border
              border-slate-700
              bg-slate-800
              text-big
              font-black
              text-blue-300
              hover:bg-red-900
              hover:text-white
            "
          >
            ❌
          </button>
        </div>

        {/* =========================
            MAIN CONTENT
        ========================== */}
        <div
          className="
            flex
            flex-1
            flex-col
            justify-center
            px-1
            py-2
          "
        >
          {/* =========================
              BASIC
          ========================== */}
          <div
            className="
              mb-1
              rounded-xl
              border
              border-slate-800
              bg-slate-950
              p-2
            "
          >
            <label
              htmlFor="basic-gaji"
              className="
                mb-1
                block
                text-[10px]
                font-black
                uppercase
                tracking-wide
                text-blue-300
                p-2
              "
            >
              MASUKKAN GAJI BASIC
            </label>

            <div className="relative">
              <span
                className="
                  pointer-events-none
                  absolute
                  left-3
                  top-1/2
                  z-10
                  -translate-y-1/2
                  text-sm
                  font-black
                  text-slate-400
                "
              >
                RM
              </span>

              <input
                id="basic-gaji"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={basic}
                onChange={handleBasicChange}
                placeholder="Masukkan Basic"
                autoFocus
                className="
                  block
                  h-11
                  w-full
                  rounded-lg
                  border
                  border-slate-600
                  bg-slate-900
                  pl-11
                  pr-3
                  text-base
                  font-black
                  text-white
                  outline-none
                  placeholder:text-slate-600
                  focus:border-blue-400
                  focus:ring-1
                  focus:ring-blue-500
                "
              />
            </div>
          </div>


{/* =========================
    KAWASAN PDF
========================== */}
<div
  id="salary-pdf"
  style={{
    backgroundColor: "#0f172a",
    color: "#ffffff",
  }}
  className="w-full p-3"
>
          {/* =========================
              PECAHAN GAJI GAJI MASUK
          ========================== */}
          <div
            className="
              rounded-xl
              border
              border-slate-800
              bg-slate-950
              p-2
            "
          >
            <div
              className="
                mb-1
                border-b
                border-slate-800
                pb-2
                text-[10px]
                font-black
                uppercase
                tracking-widest
                text-blue-300
              "
            >
              PECAHAN GAJI
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-900 px-3 pt-2 mb-1.5">

                   {/* BASIC */}
            <div
              className="
                flex
                items-center
                justify-between
              "
            >
              <span
                className="
                  text-[11px]
                  font-bold
                  text-white-300
                "
              >
                Basic
              </span>

              <span
                className="
                  text-[11px]
                  font-black
                  text-white
                "
              >
                {money(basicValue)}
              </span>
            </div>

            {/* ELAUN SYIF */}
            <div
              className="
                flex
                items-center
                justify-between
              "
            >
              <span
                className="
                  text-[11px]
                  font-bold
                  text-white-300
                "
              >
                Elaun Syif
              </span>

              <span
                className="
                  text-[11px]
                  font-black
                  text-white
                "
              >
                {money(elaunSyif)}
              </span>
            </div>

            {/* ELAUN DOBI */}
            <div
              className="
                mb-1
                flex
                items-center
                justify-between
              "
            >
              <span
                className="
                  text-[11px]
                  font-bold
                 text-white-300
                "
              >
                Elaun Dobi
              </span>

              <span
                className="
                  text-[11px]
                  font-black
                  text-white
                "
              >
                {money(ELAUN_DOBI)}
              </span>
            </div>

            </div>

     

            {/* =====================
                OT NORMAL
            ====================== */}
            <div
              className="
                mb-1.5
                rounded-lg
                border
                border-slate-800
                bg-slate-900
                px-3
                py-2
              "
            >
              <div
                className="
                  flex
                  items-center
                  justify-between
                "
              >
                <span
                  className="
                    text-[10px]
                    font-black
                    uppercase
                    text-yellow-400
                  "
                >
                  OT NORMAL (1.5)
                </span>

                <span
                  className="
                    text-[11px]
                    font-black
                    text-white-300
                  "
                >
                  {money(otNormal)}
                </span>
              </div>

              <div
                className="
                  mt-0.5
                  text-[11px]
                  font-bold
                  text-white-300
                "
              >
                Rate {money(rateOtNormal)} × {Math.min(jumlahOtNormal, 104)} JAM
              </div>
            </div>

            {/* =====================
                KERJA PH
            ====================== */}
            <div
              className="
                mb-1.5
                rounded-lg
                border
                border-slate-800
                bg-slate-900
                px-3
                py-2
              "
            >
              <div
                className="
                  flex
                  items-center
                  justify-between
                "
              >
                <span
                  className="
                    text-[10px]
                    font-black
                    uppercase
                    text-yellow-400
                  "
                >
                  KERJA PH (2.0)
                </span>

                <span
                  className="
                    text-[11px]
                    font-black
                    text-white-300
                  "
                >
                  {money(kerjaPh)}
                </span>
              </div>

              <div
                className="
                  mt-0.5
                  text-[11px]
                  font-bold
                  text-white-300
                "
              >
                Rate {money(rateKerjaPh)} × {jumlahHariPh} HARI
              </div>
            </div>

            {/* =====================
                OT PH
            ====================== */}
            <div
              className="
                rounded-lg
                border-slate-800
                bg-slate-900
                px-3
                py-2
              "
            >
              <div
                className="
                  flex
                  items-center
                  justify-between
                "
              >
                <span
                  className="
                    text-[10px]
                    font-black
                    uppercase
                    text-yellow-400
                  "
                >
                  OT PH (3.0)
                </span>

                <span
                  className="
                    text-[11px]
                    font-black
                    text-white
                  "
                >
                  {money(otPh)}
                </span>
              </div>

              <div
                className="
                  mt-0.5
                  text-[11px]
                  font-bold
                  text-white-300
                "
              >
                Rate {money(rateOtPh)} × {jumlahOtPh} JAM
              </div>
            </div>

            {/* =========================
    GAJI KASAR
========================== */}
<div className="mt-1.5 rounded-lg  px-3 py-1 text-center">
  <div className="text-[10px] font-black uppercase tracking-wider text-red-500">
    GAJI KASAR {nextMonth?.label}
  </div>

  <div className="text-xl font-black leading-tight text-white">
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