"use client";

export default function Header({
  summary,
  onOpenSalary,
  months,
  selectedMonth,
  onMonthChange,
}) {
  const jumlahOt =
    Number(summary.otNormal || 0) +
    Number(summary.otPh || 0);

const otLebihKurang = (() => {
  const ot = Number(summary.otNormal || 0);

  if (ot === 0) return null;

  if (ot > 104) {
    return {
      text: `⚠️ OT LEBIH 104 JAM`,
      color: "text-red-400"
    };
  }

  return {
    text: `BAKI OT : ${104 - ot} JAM`,
    color: "text-emerald-400"
  };
})();

  return (
    <section
      className="
        sticky
        top-0
        z-[100]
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
    mb-1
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


<h1
  className="
    w-full
    px-8
    py-0
    rounded-md
    text-base
    font-black
    tracking-[0.1em]
    mb-1
    flex
    items-center
    justify-center
  "
>

  {/* KANAN - LOGO EMAIL */}
  <a
    href="mailto:nazmi9598@outlook.my"
    aria-label="Email nazmi9598@outlook.my"
    className="text-sky-400 hover:opacity-80 transition-opacity"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className="w-6 h-6 fill-current shrink-0 mr-3"
      aria-hidden="true"
    >
      <path d="M64 64C28.7 64 0 92.7 0 128v32l256 160 256-160v-32c0-35.3-28.7-64-64-64H64zM0 208v176c0 35.3 28.7 64 64 64h384c35.3 0 64-28.7 64-64V208L256 368 0 208z" />
    </svg>
  </a>

  {/* LOGO WHATSAPP */}
  <a
    href="https://wa.link/x4v2da"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp 0149236577"
    className="text-green-400 hover:opacity-80 transition-opacity"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
      className="w-6 h-6 fill-current shrink-0 mr-3 "
      aria-hidden="true"
    >
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 3.2-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  </a>

  {/* TENGAH - CONTACT ADMIN */}
  <span className="
    text-center
    text-base
    font-black
    tracking-[0.1em]
    text-slate-300
    whitespace-nowrap
    mr-2
  ">
    CONTACT - ADMIN
  </span>

    {/* LOGO WHATSAPP */}
  <a
    href="https://wa.link/x4v2da"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="WhatsApp 0149236577"
    className="text-green-400 hover:opacity-80 transition-opacity"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
      className="w-6 h-6 fill-current shrink-0 mr-3 "
      aria-hidden="true"
    >
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 3.2-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  </a>

  {/* KANAN - LOGO EMAIL */}
  <a
    href="mailto:nazmi9598@outlook.my"
    aria-label="Email nazmi9598@outlook.my"
    className="text-sky-400 hover:opacity-80 transition-opacity"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className="w-6 h-6 fill-current shrink-0"
      aria-hidden="true"
    >
      <path d="M64 64C28.7 64 0 92.7 0 128v32l256 160 256-160v-32c0-35.3-28.7-64-64-64H64zM0 208v176c0 35.3 28.7 64 64 64h384c35.3 0 64-28.7 64-64V208L256 368 0 208z" />
    </svg>
  </a>

</h1>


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
      grid-cols-2
      gap-1
      sm:grid-cols-3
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

    {/* OT NORMAL */}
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
        OT NORMAL
      </div>
      <div className="flex items-center justify-between gap-1">
  <div className="text-[10px] font-black text-cyan-400">
    {summary.otNormal} Jam
  </div>

  {otLebihKurang && (
    <div className={`
      whitespace-nowrap
      text-[9px]
      font-black
      uppercase
      animate-pulse
      ${otLebihKurang.color}
    `}>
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

    {/* =================================
        JUMLAH OT (BERSEBELAHAN KIRI)
        ================================= */}
    <div
      className="
        rounded-md
        border
        border-slate-800
        bg-slate-950
        px-1.5
        py-0.5
        sm:col-span-2
      "
    >
      <div className="text-[10px] font-bold text-white-400">
        JUMLAH OT NORMAL + OT PH
      </div>
      <div className="flex items-center justify-between gap-1">
        <div
          className="
            whitespace-nowrap
            text-[12px]
            font-black
            text-cyan-400
          "
        >
          {jumlahOt} Jam
        </div>
      </div>
    </div>

    {/* =================================
        ELAUN SYIF (BERSEBELAHAN KANAN)
        ================================= */}
    <div
      className="
        rounded-md
        border
        border-slate-800
        bg-slate-950
        px-1.5
        py-0.5
        sm:col-span-1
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

  {/* =====================================
      BUTANG PILIH BULAN DAN KIRA GAJI
      ===================================== */}
<div className="flex items-center gap-1 mt-1">
  <select
    value={selectedMonth}
    onChange={(e) => onMonthChange(e.target.value)}
    className="
      h-9
  flex-1
  min-w-0
  truncate
  rounded-md
  border
  border-white/30
  px-2
  text-[12px]
  font-black
  uppercase
  tracking-wide
  text-white-300
  transition
  bg-cyan-800
    "
  >
    {months.map((month) => (
      <option
        key={month.key}
        value={month.key}
        className="bg-slate-900 text-white-300"
      >
       {month.label} 🗓️
      </option>
    ))}
  </select>

  {/* KIRA GAJI */}
  <button
    type="button"
    onClick={onOpenSalary}
    className="
     h-9
  flex-1
  min-w-0
  truncate
  rounded-md
  border
  border-white/30
  px-2
  text-[12px]
  font-black
  uppercase
  tracking-wide
  text-white-300
  transition
  bg-cyan-800
    "
  >ANGGARAN GAJI 💰</button>
</div>

{/* =====================================
      BUTANG PILIHAN BULAN
      ===================================== */}

  <div className="
  mt-1
  mb-0
  ">

<div
    className="
      grid
      grid-cols-[90px_1fr_35px_35px_35px]
      rounded-md
      items-center
      gap-1
      bg-slate-900
      py-1
      "
  >
    <div className="text-[9px] font-black uppercase text-blue-200 ml-1.5  ">
      TARIKH / HARI
    </div>

    <div className="text-[9px] font-black uppercase text-blue-200 ml-2">
      SYIF / MASA KERJA
    </div>

    <div className="text-center text-[9px] font-black uppercase text-blue-200">
      OT
    </div>

    <div className="text-center text-[9px] font-black uppercase text-blue-200">
      ELAUN
    </div>
    <div className="text-center text-[9px] font-black uppercase text-blue-200">
      +/-
    </div>
  </div>

      </div>
</div>

    </section>
  );
}