
"use client";

import { useEffect, useRef, useState } from "react";
import DayRow from "./DayRow";

export default function Calendar({
  selectedMonthDetails,
  days,
  shifts,
  otSambung,
  onShiftChange,
  onOpenOt,
  months,
  selectedMonth,
  onMonthChange,
}) {
  const [dragDays, setDragDays] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartRef = useRef(null);
  const timerRef = useRef(null);
  const dragRef = useRef(false);
  const selectedDaysRef = useRef([]);
  const shiftRef = useRef("");
  const suppressClickRef = useRef(false);

  // RESET TIMER
  function clearDragTimer() {
    clearTimeout(timerRef.current);
    timerRef.current = null;
  }

  // AKTIFKAN DRAG SELEPAS 2 SAAT
  function startDragTimer(day, shift) {
    clearDragTimer();

    shiftRef.current = shift;
    selectedDaysRef.current = [day];
    dragRef.current = false;
    suppressClickRef.current = false;

    timerRef.current = setTimeout(() => {
      dragRef.current = true;
      suppressClickRef.current = true;

      setIsDragging(true);
      setDragDays([day]);
    }, 1000);
  }

  // MOUSE POINTER
  function handlePointerDown(day, shift, event) {
    if (event.pointerType === "touch") return;
    if (event.button !== 0 || !shift) return;

    startDragTimer(day, shift);
  }

  // TOUCH START
  function handleTouchStart(day, shift, event) {
    if (!shift) return;

    const touch = event.touches[0];

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };

    startDragTimer(day, shift);
  }

  // TAMBAH TARIKH KETIKA DRAG
  function addDragDay(day) {
    if (!dragRef.current) return;

    if (!selectedDaysRef.current.includes(day)) {
      selectedDaysRef.current.push(day);
      setDragDays([...selectedDaysRef.current]);
    }
  }

  // CARI TARIKH DI BAWAH JARI
  function selectDayAtPoint(x, y) {
    const element = document.elementFromPoint(x, y);
    const target = element?.closest("[data-shift-day]");

    if (target) {
      addDragDay(Number(target.dataset.shiftDay));
    }
  }

  // SELESAI DRAG
 
function finishDrag() {
  clearDragTimer();

  if (dragRef.current) {
    const selected = [...selectedDaysRef.current];
    const selectedShift = shiftRef.current;

    selected.forEach((day) => {
      onShiftChange(day, selectedShift);
    });

    suppressClickRef.current = true;
  }

  dragRef.current = false;
  selectedDaysRef.current = [];

  setIsDragging(false);
  setDragDays([]);
}


  useEffect(() => {

    // MOUSE MOVE
    function handlePointerMove(event) {
      if (!dragRef.current) return;

      selectDayAtPoint(event.clientX, event.clientY);
    }

    function handlePointerUp() {
      clearDragTimer();

      if (dragRef.current) {
        finishDrag();
      } else {
        selectedDaysRef.current = [];
      }
    }

    // TOUCH MOVE
    function handleTouchMove(event) {
      const touch = event.touches[0];

      if (!touch) return;

      // JIKA DRAG SUDAH AKTIF
      if (dragRef.current) {
        event.preventDefault();

        selectDayAtPoint(
          touch.clientX,
          touch.clientY
        );

        return;
      }

      // JIKA JARI BERGERAK SEBELUM 2 SAAT,
      // BATALKAN DRAG DAN BENARKAN SCROLL
      if (touchStartRef.current) {
        const moveX = Math.abs(
          touch.clientX - touchStartRef.current.x
        );

        const moveY = Math.abs(
          touch.clientY - touchStartRef.current.y
        );

        if (moveX > 10 || moveY > 10) {
          clearDragTimer();
          selectedDaysRef.current = [];
          touchStartRef.current = null;
        }
      }
    }

    // TOUCH END
    function handleTouchEnd() {
      clearDragTimer();

      if (dragRef.current) {
        finishDrag();
      } else {
        selectedDaysRef.current = [];
      }

      touchStartRef.current = null;
    }

    function handleTouchCancel() {
      clearDragTimer();

      dragRef.current = false;
      selectedDaysRef.current = [];
      touchStartRef.current = null;

      setDragDays([]);
      setIsDragging(false);
    }

    document.addEventListener(
      "pointermove",
      handlePointerMove
    );

    document.addEventListener(
      "pointerup",
      handlePointerUp
    );

    document.addEventListener(
      "touchmove",
      handleTouchMove,
      { passive: false }
    );

    document.addEventListener(
      "touchend",
      handleTouchEnd
    );

    document.addEventListener(
      "touchcancel",
      handleTouchCancel
    );

    return () => {
      clearDragTimer();

      document.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      document.removeEventListener(
        "pointerup",
        handlePointerUp
      );

      document.removeEventListener(
        "touchmove",
        handleTouchMove
      );

      document.removeEventListener(
        "touchend",
        handleTouchEnd
      );

      document.removeEventListener(
        "touchcancel",
        handleTouchCancel
      );
    };
  }, [onShiftChange]);

  const today = new Date();


  const monthSwipeRef = useRef(null);

function handleCalendarTouchStart(event) {
  if (dragRef.current) return;

 if (event.target.closest("button, input, select")) {
  // Benarkan swipe pada kawasan DayRow,
  // kecuali butang dan input
  const row = event.target.closest("[data-shift-day]");
  if (!row) return;
}

  const touch = event.touches[0];

  monthSwipeRef.current = {
    x: touch.clientX,
    y: touch.clientY,
  };
}

function handleCalendarTouchEnd(event) {
  if (!monthSwipeRef.current || dragRef.current) return;

  const touch = event.changedTouches[0];

  const diffX = touch.clientX - monthSwipeRef.current.x;
  const diffY = touch.clientY - monthSwipeRef.current.y;

  monthSwipeRef.current = null;

  if (Math.abs(diffX) < 60) return;
  if (Math.abs(diffX) < Math.abs(diffY) * 1.5) return;

  const index = months.findIndex(
    (month) => month.key === selectedMonth
  );

  if (index === -1) return;

  if (diffX < 0 && index < months.length - 1) {
    onMonthChange(months[index + 1].key);
  } else if (diffX > 0 && index > 0) {
    onMonthChange(months[index - 1].key);
  }
}

function handleCalendarTouchEnd(event) {
  if (!monthSwipeRef.current || dragRef.current) return;

  const touch = event.changedTouches[0];

  const diffX = touch.clientX - monthSwipeRef.current.x;
  const diffY = touch.clientY - monthSwipeRef.current.y;

  monthSwipeRef.current = null;

  // Pastikan gerakan mendatar
  if (Math.abs(diffX) < 80) return;
  if (Math.abs(diffX) < Math.abs(diffY) * 1.3) return;

  const index = months.findIndex(
    (month) => month.key === selectedMonth
  );

  if (index === -1) return;

  if (diffX < 0 && index < months.length - 1) {
    onMonthChange(months[index + 1].key);
  }

  if (diffX > 0 && index > 0) {
    onMonthChange(months[index - 1].key);
  }
}

  return (
    <section className="mx-auto max-w-md px-1 py-1">
      <div
  onTouchStart={handleCalendarTouchStart}
  onTouchEnd={handleCalendarTouchEnd}
  className="overflow-visible rounded-lg border border-blue-900/40 bg-slate-900"
>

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
              onShiftTouchStart={handleTouchStart}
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
