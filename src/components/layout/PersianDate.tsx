
"use client";

import { useEffect, useState } from "react";
import { toJalaali } from "jalaali-js";

export default function PersianDate() {
  const [date, setDate] = useState("");

  useEffect(() => {
    const today = new Date();

    const { jy, jm, jd } = toJalaali(
      today.getFullYear(),
      today.getMonth() + 1,
      today.getDate(),
    );

  const weekday = new Intl.DateTimeFormat("fa-IR", {
  weekday: "long",
}).format(today);

const numbers = (value: number) =>
  value.toLocaleString("fa-IR", {
    useGrouping: false,
  });

const year = numbers(jy);
const month = numbers(jm);
const day = numbers(jd);

    setDate(`${weekday} ${year}/${month}/${day}`);
  }, []);

  return (
    <time
      dir="rtl"
      className="text-sm font-medium text-[var(--color-text)] whitespace-nowrap"
    >
      {date}
    </time>
  );
}
