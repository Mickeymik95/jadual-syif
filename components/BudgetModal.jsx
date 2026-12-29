
"use client";

import { useEffect, useState } from "react";

export default function BudgetModal({
  open,
  onClose,
  selectedMonth,
  selectedMonthLabel,
}) {
  const [pendapatan, setPendapatan] = useState([]);
  const [perbelanjaan, setPerbelanjaan] = useState([]);
const [loadedMonth, setLoadedMonth] = useState(null);

useEffect(() => {
  if (!open || !selectedMonth) return;

  const key = `jadual-syif-budget-${selectedMonth}`;

  try {
    const saved = localStorage.getItem(key);
    const data = saved ? JSON.parse(saved) : null;

    setPendapatan(data?.pendapatan || []);
    setPerbelanjaan(data?.perbelanjaan || []);
  } catch {
    setPendapatan([]);
    setPerbelanjaan([]);
  }

  setLoadedMonth(selectedMonth);
}, [open, selectedMonth]);

useEffect(() => {
  if (!open || loadedMonth !== selectedMonth) return;

  const key = `jadual-syif-budget-${selectedMonth}`;

  localStorage.setItem(
    key,
    JSON.stringify({
      pendapatan,
      perbelanjaan,
    })
  );
}, [pendapatan, perbelanjaan, open, selectedMonth, loadedMonth]);

  if (!open) return null;

  const jumlahPendapatan = pendapatan.reduce(
    (total, item) => total + (Number(item.jumlah) || 0),
    0
  );

  const jumlahPerbelanjaan = perbelanjaan.reduce(
    (total, item) => total + (Number(item.jumlah) || 0),
    0
  );

  const baki = jumlahPendapatan - jumlahPerbelanjaan;

  const formatRM = (nilai) =>
    `RM ${nilai.toLocaleString("en-MY", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const copyPreviousExpenses = () => {
  if (!selectedMonth) return;

  const [year, month] = selectedMonth.split("-").map(Number);

  const previousDate = new Date(year, month - 2, 1);

  const previousKey = `jadual-syif-budget-${
    previousDate.getFullYear()
  }-${String(previousDate.getMonth() + 1).padStart(2, "0")}`;

  try {
    const saved = localStorage.getItem(previousKey);
    const data = saved ? JSON.parse(saved) : null;

    if (!data?.perbelanjaan?.length) {
      alert("Tiada perbelanjaan bulan sebelumnya.");
      return;
    }

    setPerbelanjaan(
      data.perbelanjaan.map((item) => ({
        nama: item.nama || "",
        jumlah: item.jumlah || "",
      }))
    );
  } catch {
    alert("Gagal menyalin perbelanjaan.");
  }
};
  

return (
  <div className="fixed inset-0 z-[100] flex h-[100dvh] w-full flex-col bg-slate-950">
    <div className="mx-auto flex h-full w-full max-w-2xl min-h-0 flex-col overflow-hidden bg-slate-900 p-2">


{/* HEADER */}
<div className="mb-1 flex items-center justify-between rounded-lg border border-cyan-900/40 bg-cyan-950/30 px-2 py-2">
  <h2 className="text-sm font-black text-cyan-400">
    💰 BAJET
<span className="ml-1 text-cyan-400">
  {selectedMonthLabel || "BULAN SETERUSNYA"} 📊
</span>
  </h2>

  <button
    type="button"
    onClick={onClose}
    className="rounded-md bg-slate-800 px-3 py-1 text-xs text-slate-300 active:bg-slate-700"
  >
    ❌
  </button>
</div>



{/* RINGKASAN BAJET */}
<div className="mb-1 grid grid-cols-3 gap-2">

  {/* MASUK */}
  <div className="rounded-lg bg-slate-800 p-2">
    <p className="text-[10px] font-bold text-green-400">
      ↑ MASUK
    </p>
    <p className="mt-1 text-sm font-black text-green-300">
      {formatRM(jumlahPendapatan)}
    </p>
  </div>

  {/* KELUAR */}
  <div className="rounded-lg bg-slate-800 p-2">
    <p className="text-[10px] font-bold text-red-400">
      ↓ KELUAR
    </p>
    <p className="mt-1 text-sm font-black text-red-300">
      {formatRM(jumlahPerbelanjaan)}
    </p>
  </div>

  {/* BAKI */}
  <div className="rounded-lg bg-slate-800 p-2">
    <p className="text-[10px] font-bold text-blue-400">
      BAKI
    </p>
    <p className="mt-1 text-sm font-black text-blue-300">
      {formatRM(baki)}
    </p>
  </div>

</div>



      {/* PENDAPATAN */}
      <section className="mb-1 rounded-lg bg-slate-800/50 p-2">
        <h3 className="mb-2 text-xs font-bold text-slate-300">
          1. PENDAPATAN
        </h3>

        <div className="mb-1 grid grid-cols-[1fr_70px_30px] gap-2 text-[9px] text-slate-500">
          <span>PERKARA</span>
          <span>JUMLAH (RM)</span>
          <span></span>
        </div>

        {pendapatan.map((item, index) => (
          <div key={index} className="mb-1 grid grid-cols-[1fr_70px_30px] gap-2">
            <input
              value={item.nama}
              placeholder="Cth : gaji / bonus"
              onChange={(e) => {
                const baru = [...pendapatan];
                baru[index].nama = e.target.value;
                setPendapatan(baru);
              }}
              className="min-w-0 rounded-md border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-200 outline-none focus:border-slate-500"
            />

            <input
              type="number"
              value={item.jumlah}
              placeholder="0"
              onChange={(e) => {
                const baru = [...pendapatan];
                baru[index].jumlah = e.target.value;
                setPendapatan(baru);
              }}
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-200 outline-none focus:border-slate-500"
            />

            <button
              type="button"
              onClick={() => setPendapatan(pendapatan.filter((_, i) => i !== index))}
              className="rounded-md bg-slate-700 text-xs text-slate-300 active:bg-slate-600"
            >
              ✕
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={() => setPendapatan([...pendapatan, { nama: "", jumlah: "" }])}
          className="mt-1 w-full rounded-md bg-slate-700/70 p-2 text-[10px] font-semibold text-slate-300 active:bg-slate-600"
        >
          + TAMBAH PENDAPATAN
        </button>
      </section>

    

{/* PERBELANJAAN */}
<section className="mb-2 flex min-h-0 flex-1 flex-col rounded-lg bg-slate-800/50 p-2">

  <div className="mb-2 flex shrink-0 items-center justify-between">

  <h3 className="text-xs font-bold text-red-300">
    2. PERBELANJAAN
  </h3>

  <button
    type="button"
    onClick={copyPreviousExpenses}
    className="rounded-md border border-cyan-800/50 bg-cyan-950/50 px-2 py-1 text-[9px] font-bold text-cyan-300 active:bg-cyan-900"
  >
    📋 SALIN BULAN LEPAS
  </button>

</div>

  <div className="mb-1 grid shrink-0 grid-cols-[1fr_70px_30px] gap-2 text-[9px] text-slate-500">
    <span>PERKARA</span>
    <span>JUMLAH (RM)</span>
    <span></span>
  </div>

  {/* SENARAI SCROLL */}
  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">

    {perbelanjaan.map((item, index) => (
      <div
        key={index}
        className="mb-1 grid grid-cols-[1fr_70px_30px] gap-2"
      >

        <input
          value={item.nama}
          placeholder="Cth : Rumah / Kereta / Motor"
          onChange={(e) => {
            const baru = [...perbelanjaan];
            baru[index].nama = e.target.value;
            setPerbelanjaan(baru);
          }}
          className="min-w-0 rounded-md border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-200 outline-none focus:border-slate-500"
        />

        <input
          type="number"
          value={item.jumlah}
          placeholder="0"
          onChange={(e) => {
            const baru = [...perbelanjaan];
            baru[index].jumlah = e.target.value;
            setPerbelanjaan(baru);
          }}
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-200 outline-none focus:border-slate-500"
        />

        <button
          type="button"
          onClick={() =>
            setPerbelanjaan(
              perbelanjaan.filter((_, i) => i !== index)
            )
          }
          className="rounded-md bg-slate-700 text-xs text-slate-300 active:bg-slate-600"
        >
          ✕
        </button>

      </div>
    ))}

  </div>

  {/* TAMBAH */}
  <button
    type="button"
    onClick={() =>
      setPerbelanjaan([
        ...perbelanjaan,
        { nama: "", jumlah: "" }
      ])
    }
    className="mt-2 w-full shrink-0 rounded-md bg-slate-700/70 p-2 text-[10px] font-semibold text-slate-300 active:bg-slate-600"
  >
    + TAMBAH PERBELANJAAN
  </button>

</section>


{/* FOOTER */}
<div className="mt-auto pt-3">
  <button
    type="button"
    onClick={onClose}
    className="w-full rounded-md border border-slate-700 bg-slate-800 p-2.5 text-xs font-bold text-red-400 active:bg-slate-700"
  >
    TUTUP
  </button>
</div>

    </div>
  </div>
);

}
