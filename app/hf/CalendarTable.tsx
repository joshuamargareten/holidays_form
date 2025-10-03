"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import DayCell from "./DayCell";
import type { DayConfig } from "./HolidayForm";
import React from "react";

type Props = { jsonPath: string };

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Shabbos"];

function chunk7<T>(arr: T[]): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < arr.length; i += 7) rows.push(arr.slice(i, i + 7));
  return rows;
}

export default function CalendarTable({ jsonPath }: Props) {
  const [days, setDays] = useState<DayConfig[]>([]);
  const [selections, setSelections] = useState<Record<number, string>>({}); // final per-day values

  useEffect(() => {
    let alive = true;
    fetch(jsonPath)
      .then((r) => r.json())
      .then((data: DayConfig[]) => {
        if (!alive) return;
        setDays(Array.isArray(data) ? data : []);
      })
      .catch(() => setDays([]));
    return () => { alive = false; };
  }, [jsonPath]);

  const rows = useMemo(() => chunk7(days), [days]);

  const handleChange = (index: number, value: string) => {
    setSelections((prev) => ({ ...prev, [index]: value }));
  };

  return (
    // .hf-calendar is the HORIZONTAL SCROLL CONTAINER (CSS will flip it on mobile)
    <div className="hf-calendar" tabIndex={0} aria-label="Holiday calendar">
      {/* Flip-back wrapper so content stays upright when container is flipped */}
      <div className="hf-cal-inner">
      <table className="hf-table">
        <thead>
          <tr>{WEEKDAYS.map((d) => (<th key={d}>{d}</th>))}</tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={7} className="hf-empty">Loading…</td></tr>
          ) : (
            rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((day, cIdx) => {
                  const i = rIdx * 7 + cIdx;

                  const raw = (day.options ?? (day as any).oprtions ?? []).filter(Boolean);
                  const hasOptions = raw.length > 0;
                  const cleaned = raw.filter((o) => o !== "-Select-" && o !== "Other");
                  const isShabbos = cIdx === 6;

                  return (
                    // IMPORTANT: DayCell returns a <td>, so do NOT wrap it in another <td>.
                    <DayCell
                      key={i}
                      index={i}
                      day={day}
                      isShabbos={isShabbos}
                      hasOptions={hasOptions}
                      options={cleaned}
                      value={selections[i] ?? ""}
                      onChange={handleChange}
                    />
                  );
                })}
                {/* If the last row has fewer than 7 days, pad with empty cells */}
                {row.length < 7 &&
                  Array.from({ length: 7 - row.length }).map((_, k) => (
                    <td key={`pad-${k}`} className="hf-pad" />
                  ))
                }
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>

      {/* Hidden inputs outside the table to avoid invalid markup */}
      {days.map((day, i) => {
        const weekday = WEEKDAYS[i % 7] ?? "";
        const label = `${weekday} ${day?.gregorian_date ?? ""}`;
        return (
          <div key={`hidden-${i}`} style={{ display: "none" }}>
            <input type="hidden" name={`schedule[${i}]`} value={selections[i] ?? ""} />
            <input type="hidden" name={`schedule_daylabel[${i}]`} value={label} />
          </div>
        );
      })}
    </div>
  );
}
