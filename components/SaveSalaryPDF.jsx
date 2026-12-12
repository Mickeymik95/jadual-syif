
"use client";

import { toPng } from "html-to-image";
import { jsPDF } from "jspdf";

export default function SaveSalaryPDF({
  targetId,
  filename = "Penyata-Gaji.pdf",
}) {
  async function handleSavePDF() {
    const element = document.getElementById(targetId);

    if (!element) {
      alert("Kawasan PDF tidak dijumpai!");
      return;
    }

    try {
      const image = await toPng(element, {
        pixelRatio: 2,
        backgroundColor: "#0f172a",
        cacheBust: true,
      });

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = 210;
      const pageHeight = 297;
      const margin = 10;

      const imageWidth = pageWidth - margin * 2;
      const imageHeight =
        (element.offsetHeight / element.offsetWidth) * imageWidth;

      const availableHeight = pageHeight - margin * 2;

      // Muatkan paparan ke satu halaman A4
      const scale = Math.min(
        1,
        availableHeight / imageHeight
      );

      const finalWidth = imageWidth * scale;
      const finalHeight = imageHeight * scale;

      const x = (pageWidth - finalWidth) / 2;
      const y = (pageHeight - finalHeight) / 2;

      pdf.addImage(
        image,
        "PNG",
        x,
        y,
        finalWidth,
        finalHeight
      );

      pdf.save(filename);

    } catch (error) {
      console.error("PDF ERROR:", error);
      alert("PDF gagal dijana. Sila semak Console.");
    }
  }

  return (
    <button
      type="button"
      onClick={handleSavePDF}
      className="rounded-lg bg-blue-700 px-3 py-2.5 text-xs font-black text-slate-300"
    >
      📄 SIMPAN PDF
    </button>
  );
}
