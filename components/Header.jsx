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



<div className="w-full overflow-hidden">
  <div className="flex w-max animate-announcement">

    {/* KUMPULAN PERTAMA */}
    <div className="flex shrink-0">
      <span className="announcement-emerald whitespace-nowrap px-4 font-black">
        🔒 Untuk tujuan privasi, jumlah Basic akan dihilangkan setiap kali anda menutup anggaran gaji.
      </span>
      <span className="announcement-emerald whitespace-nowrap px-4 font-black">
        🔒 Untuk tujuan privasi, jumlah Basic akan dihilangkan setiap kali anda menutup anggaran gaji.
      </span>
    </div>

    {/* KUMPULAN KEDUA */}
    <div className="flex shrink-0">
      <span className="announcement-emerald whitespace-nowrap px-4 font-black">
        🔒 Untuk tujuan privasi, jumlah Basic akan dihilangkan setiap kali anda menutup anggaran gaji.
      </span>
      <span className="announcement-emerald whitespace-nowrap px-4 font-black">
        🔒 Untuk tujuan privasi, jumlah Basic akan dihilangkan setiap kali anda menutup anggaran gaji.
      </span>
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