"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { DayConfig } from "./HolidayForm";
import React from "react";

type Props = {
  index: number;
  day: DayConfig;
  isShabbos: boolean;
  hasOptions: boolean;
  options: string[];           // cleaned (no -Select-/Other)
  value: string;               // final stored value (predefined or custom)
  onChange: (index: number, value: string) => void;
};

/** Map 1..30 to Hebrew date strings. */
const HEBREW_DAY_MAP: Record<number, string> = {
  1: "א",  2: "ב",  3: "ג",  4: "ד",  5: "ה",
  6: "ו",  7: "ז",  8: "ח",  9: "ט",  10: "י",
  11: "יא", 12: "יב", 13: "יג", 14: "יד", 15: "טו",
  16: "טז", 17: "יז", 18: "יח", 19: "יט", 20: "כ",
  21: "כא", 22: "כב", 23: "כג", 24: "כד", 25: "כה",
  26: "כו", 27: "כז", 28: "כח", 29: "כט", 30: "ל"
};
const toHebrewDay = (n: number) => HEBREW_DAY_MAP[n] ?? String(n);

export default function DayCell({
  index, day, isShabbos, hasOptions, options, value, onChange
}: Props) {
  const [selectChoice, setSelectChoice] = useState<string>("");   // "", option, or "Other"
  const [otherText, setOtherText] = useState<string>("");
  const [justSelected, setJustSelected] = useState<boolean>(false); // brief hide after concrete pick
  const [forceOpen, setForceOpen] = useState<boolean>(false);       // keep overlay open in Other mode
  const [suppressSync, setSuppressSync] = useState<boolean>(false); // prevent effect from resetting during Other flow

  const selectRef = useRef<HTMLSelectElement | null>(null);
  const otherRef   = useRef<HTMLTextAreaElement | null>(null);

  const hasSelection = Boolean((value ?? "").trim());

  // Normalized dropdown: -Select- + options + Other
  const normalized = useMemo(() => {
    if (!hasOptions) return [] as string[];
    const uniq = Array.from(new Set(options));
    return ["-Select-", ...uniq, "Other"];
  }, [hasOptions, options]);

  // Sync UI from parent value — but DON'T override while we're interacting in "Other" mode
  useEffect(() => {
    if (!hasOptions) { setSelectChoice(""); setOtherText(""); setForceOpen(false); return; }
    if (suppressSync) return;

    if (!value) {
      setSelectChoice(""); setOtherText(""); setForceOpen(false);
      return;
    }
    if (normalized.includes(value) && value !== "Other" && value !== "-Select-") {
      setSelectChoice(value); setOtherText(""); setForceOpen(false);
      return;
    }
    // Saved custom value → reflect "Other"
    setSelectChoice("Other"); setOtherText(value); setForceOpen(false);
  }, [value, hasOptions, normalized, suppressSync]);

  // Focus & autosize textarea when we enter forced "Other" mode
  useEffect(() => {
    if (forceOpen && selectChoice === "Other" && otherRef.current) {
      requestAnimationFrame(() => {
        otherRef.current?.focus();
        autoGrow(otherRef.current!);
      });
    }
  }, [forceOpen, selectChoice]);

  const onSelectChange = (v: string) => {
    setSelectChoice(v);

    if (v === "" || v === "-Select-") {
      setOtherText("");
      setSuppressSync(true);
      onChange(index, "");
      return;
    }

    if (v === "Other") {
      // Enter Other mode: DON'T push empty value yet (prevents reset).
      setForceOpen(true);
      setSuppressSync(true);
      return;
    }

    // Concrete option → save and auto-hide overlay immediately
    setOtherText("");
    setSuppressSync(false);
    onChange(index, v);

    selectRef.current?.blur();
    setForceOpen(false);
    setJustSelected(true);
    setTimeout(() => setJustSelected(false), 350);
  };

  const onOtherChange = (txt: string) => {
    setOtherText(txt);
    setSuppressSync(true);         // keep guarding while editing
    onChange(index, txt);          // update parent as user types
    if (otherRef.current) autoGrow(otherRef.current);
  };

  const onOtherBlur = () => {
    // Close overlay; footer shows custom value
    setForceOpen(false);
    setSuppressSync(false);
  };

  const footer = value || ""; // show nothing if blank
  const isHolidayLike = day.holiday || isShabbos;

  return (
    <td className={`hf-cell ${isHolidayLike ? "is-holiday" : ""} ${justSelected ? "just-selected" : ""} ${forceOpen ? "force-open" : ""}`}>
      <div className="hf-cell-body" tabIndex={-1}>
        <div className="hf-cell-header">
          {/* ▼ Only change: render Hebrew glyphs for the hebrew_date */}
          <div className="hf-hd">{toHebrewDay(day.hebrew_date)}</div>
          <div className="hf-gd">{day.gregorian_date}</div>
        </div>

        <div className="hf-cell-content">
          <div className="hf-daytext">{day.day_text}</div>

          {/* HINT: show only if has options and no selection yet */}
          {!hasSelection && hasOptions && (
            <div className="hf-select-hint" aria-hidden="true" title="Select an option">
              <span className="hf-hint-text">Select</span>
              <svg className="hf-hint-icon" viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
                <path d="M5 7l5 6 5-6H5z" fill="currentColor"/>
              </svg>
            </div>
          )}
        </div>

        {/* Absolute overlay inside the cell; fixed-height cell + overflow hidden in CSS */}
        {hasOptions && (
          <div className="hf-popover">
            <label className="sr-only" htmlFor={`sel-${index}`}>Select schedule</label>
            <select
              id={`sel-${index}`}
              ref={selectRef}
              className="hf-select"
              value={selectChoice}
              onChange={(e) => onSelectChange(e.target.value)}
            >
              <option value="" disabled>-Select-</option>
              {normalized
                .filter(o => o !== "-Select-" && o !== "Other")
                .map(o => (<option key={o} value={o}>{o}</option>))}
              <option value="Other">Other</option>
            </select>

            {selectChoice === "Other" && (
              <div className="hf-other">
                <label htmlFor={`oth-${index}`} className="hf-other-label">Custom value</label>
                <textarea
                  id={`oth-${index}`}
                  ref={otherRef}
                  className="hf-other-input"
                  value={otherText}
                  onChange={(e) => onOtherChange(e.target.value)}
                  onBlur={onOtherBlur}
                  rows={1}
                />
              </div>
            )}
          </div>
        )}

        <div className="hf-cell-footer">
          {footer ? <div className="hf-selection">{footer}</div> : null}
        </div>
      </div>
    </td>
  );
}

function autoGrow(el: HTMLTextAreaElement) {
  el.style.height = "auto";
  el.style.height = `${el.scrollHeight}px`;
}
