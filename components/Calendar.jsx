"use client";

import { useEffect, useRef, useState } from "react";
import DayRow from "./DayRow";

export default function Calendar({
  currentDate,
  selectedMonth,
  selectedMonthDetails,
  days,
  shifts,
  otSambung,
  onShiftChange,
  onOpenOt,
}) {
  const [dragDays, setDragDays] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const timerRef = useRef(null);
  const dragRef = useRef(false);
  const selectedDaysRef = useRef([]);
  const shiftRef = useRef("");
  const suppressClickRef = useRef(false);

  // MULA TEKAN LAMA
  function handlePointerDown(day, shift, event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (!shift) return;

    clearTimeout(timerRef.current);

    suppressClickRef.current = false;
    shiftRef.current = shift;
    selectedDaysRef.current = [day];
    dragRef.current = false;

    timerRef.current = setTimeout(() => {
      dragRef.current = true;
      setIsDragging(true);
      setDragDays([day]);
    }, 1000);
  }

  // TAMBAH HARI SEMASA DRAG
  function addDragDay(day) {
    if (!dragRef.current) return;

    if (!selectedDaysRef.current.includes(day)) {
      selectedDaysRef.current.push(day);
      setDragDays([...selectedDaysRef.current]);
    }
  }

  // SELESAI DRAG
  function finishDrag() {
    clearTimeout(timerRef.current);

    if (dragRef.current) {
      const selected = [...selectedDaysRef.current];
      const selectedShift = shiftRef.current;

      suppressClickRef.current = true;

      selected.forEach((day) => {
        onShiftChange(day, selectedShift);
      });
    }

    dragRef.current = false;
    selectedDaysRef.current = [];

    setIsDragging(false);
    setDragDays([]);
  }

  useEffect(() => {
    function handlePointerMove(event) {
      if (!dragRef.current) return;

      const element = document.elementFromPoint(
        event.clientX,
        event.clientY
      );

      const target = element?.closest("[data-shift-day]");

      if (target) {
        addDragDay(Number(target.dataset.shiftDay));
      }
    }

    function handlePointerUp() {
      clearTimeout(timerRef.current);

      if (dragRef.current) {
        finishDrag();
      } else {
        selectedDaysRef.current = [];
      }
    }

    function handlePointerCancel() {
      clearTimeout(timerRef.current);

      dragRef.current = false;
      selectedDaysRef.current = [];

      setDragDays([]);
      setIsDragging(false);
    }

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("pointercancel", handlePointerCancel);

    return () => {
      clearTimeout(timerRef.current);

      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointercancel", handlePointerCancel);
    };
  }, [onShiftChange]);

  const today = new Date();

  return (
    <section className="mx-auto max-w-md px-1 py-1">
      <div className="overflow-visible rounded-lg border border-blue-900/40 bg-slate-900">
        {days.map((item) => {
          const isToday =
            today.getFullYear() === selectedMonthDetails.year &&
            today.getMonth() === selectedMonthDetails.month &&
            today.getDate() === item.day;

          return (
            <DayRow
              key={item.day}
              day={item.day}
              weekday={item.weekday}
              shift={shifts[item.day] || ""}
              extra={otSambung[item.day]}
              isToday={isToday}
              onShiftChange={onShiftChange}
              onOpenOt={onOpenOt}
              onShiftPointerDown={handlePointerDown}
              isDragSelected={dragDays.includes(item.day)}
              isDragging={isDragging}
              suppressClickRef={suppressClickRef}
            />
          );
        })}
      </div>
    </section>
  );
}