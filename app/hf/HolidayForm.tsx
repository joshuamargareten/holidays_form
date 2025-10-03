"use client";

import React, { useCallback, useRef, useState } from "react";
import CalendarTable from "./CalendarTable";
import "./hf.css";

export type DayConfig = {
  hebrew_date: number;
  gregorian_date: number;
  day_text: string;
  holiday: boolean;
  options?: string[];
  oprtions?: string[]; // misspelling support
};

type Errors = Partial<Record<string, string>>;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Your Make.com webhook URL
const MAKE_WEBHOOK_URL = "https://hook.us2.make.com/pd8d6sd4el3jv174hldz7dzlfjwk37u5";

export default function HolidayForm() {
  // Voicemail select + “Other” value
  const [vmSelect, setVmSelect] = useState<string>("");
  const [vmOther, setVmOther] = useState<string>("");

  // Inline errors & submit state
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>("");

  // Success UI
  const [showSuccess, setShowSuccess] = useState(false); // fallback overlay
  const dialogRef = useRef<HTMLDialogElement | null>(null); // preferred <dialog>

  // Reset calendar after submit
  const [calendarKey, setCalendarKey] = useState(0);

  const setFieldError = (name: string, msg?: string) =>
    setErrors(prev => ({ ...prev, [name]: msg }));

  // --- per-field validation helpers ---
  const validateSingle = (name: string, value: string) => {
    const v = (value ?? "").trim();

    switch (name) {
      case "CompanyName":
      case "Name_First":
      case "Name_Last":
        return v ? undefined : "This field may not remain empty.";

      case "Email":
        if (!v) return "This field may not remain empty.";
        return emailRegex.test(v) ? undefined : "Please enter a valid email address.";

      case "CompanyPhoneNumber":
        if (!v) return "This field may not remain empty.";
        if (!/^\d+$/.test(v)) return "Use digits only.";
        if (v.length < 10 || v.length > 11) return "Phone must be 10–11 digits.";
        return undefined;

      case "Extension":
        if (!v) return undefined; // optional
        if (!/^\d+$/.test(v)) return "Use digits only.";
        if (v.length > 4) return "Extension must be at most 4 digits.";
        return undefined;

      default:
        return undefined;
    }
  };

  const validateVoicemail = () => {
    if (!vmSelect) return { field: "Voicemail", msg: "This field may not remain empty." } as const;
    if (vmSelect === "Other" && !vmOther.trim()) {
      return { field: "Voicemail_Other", msg: "This field may not remain empty." } as const;
    }
    return null;
  };

  const validateForm = useCallback(
    (form: HTMLFormElement) => {
      const fd = new FormData(form);
      const fields = ["CompanyName", "Email", "CompanyPhoneNumber", "Extension", "Name_First", "Name_Last"];
      const next: Errors = {};

      for (const f of fields) {
        const err = validateSingle(f, String(fd.get(f) ?? ""));
        if (err) next[f] = err;
      }
      const vmErr = validateVoicemail();
      if (vmErr) next[vmErr.field] = vmErr.msg;

      setErrors(next);
      return Object.keys(next).length === 0;
    },
    [vmSelect, vmOther]
  );

  // --- input wiring: clear on type, validate on blur ---
  const onInputDigitsOnly = (e: React.FormEvent<HTMLInputElement>) => {
    const el = e.currentTarget;
    const only = el.value.replace(/\D+/g, "");
    if (el.value !== only) el.value = only;
    if (el.value.length) setFieldError(el.name, undefined);
  };
  const onInputClearError = (e: React.FormEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.currentTarget.value.trim()) setFieldError(e.currentTarget.name, undefined);
  };
  const onBlurValidate = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const err = validateSingle(e.currentTarget.name, e.currentTarget.value);
    setFieldError(e.currentTarget.name, err);
  };

  // --- submit to Make + success popup ---
  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setSubmitError("");
      const form = e.currentTarget;

      if (!validateForm(form)) return;

      // Build payload from FormData
      const fd = new FormData(form);

      // Collect schedule values and labels
      const valueMap: Record<number, string> = {};
      const labelMap: Record<number, string> = {};

      fd.forEach((value, key) => {
        let m = key.match(/^schedule\[(\d+)\]$/);
        if (m) {
          valueMap[Number(m[1])] = String(value);
          return;
        }
        m = key.match(/^schedule_daylabel\[(\d+)\]$/);
        if (m) {
          labelMap[Number(m[1])] = String(value);
          return;
        }
      });

      const allIdx = Array.from(
        new Set([...Object.keys(valueMap).map(Number), ...Object.keys(labelMap).map(Number)])
      ).sort((a, b) => a - b);

      const schedule = allIdx.map(i => ({
        index: i,
        day: labelMap[i] ?? "",
        selected: valueMap[i] ?? ""
      }));

      const payload = {
        CompanyName: fd.get("CompanyName"),
        Email: fd.get("Email"),
        CompanyPhoneNumber: fd.get("CompanyPhoneNumber"),
        Extension: fd.get("Extension"),
        Name_First: fd.get("Name_First"),
        Name_Last: fd.get("Name_Last"),
        Voicemail: vmSelect === "Other" ? vmOther : vmSelect,
        Notes: fd.get("Notes"),
        schedule,
        submitted_at: new Date().toISOString()
      };

      try {
        setSubmitting(true);
        const resp = await fetch(MAKE_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          mode: "cors",
          body: JSON.stringify(payload)
        });

        if (!resp.ok) {
          const txt = await resp.text().catch(() => "");
          throw new Error(`Make webhook error ${resp.status} ${txt}`);
        }

        // SUCCESS → show modal (prefer <dialog>, else overlay)
        try {
          if (dialogRef.current && typeof dialogRef.current.showModal === "function") {
            dialogRef.current.showModal();
          } else {
            setShowSuccess(true);
          }
        } catch {
          setShowSuccess(true);
        }

        // Reset form/UI
        form.reset();
        setVmSelect("");
        setVmOther("");
        setErrors({});
        setCalendarKey(k => k + 1); // remount CalendarTable to clear selections
      } catch (err: any) {
        setSubmitError(err?.message || "Submit failed. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
    [validateForm, vmOther, vmSelect]
  );

  const Err = (name: string) => (errors[name] ? <div className="hf-error">{errors[name]}</div> : null);

  return (
    <>
      <form className="hf-form" onSubmit={handleSubmit} noValidate>
        <h2>Company &amp; Contact Info</h2>

        <label>
          <span>Company Name<em>*</em></span>
          <input
            type="text"
            name="CompanyName"
            maxLength={255}
            onInput={onInputClearError}
            onBlur={onBlurValidate}
            aria-invalid={!!errors["CompanyName"]}
          />
          {Err("CompanyName")}
        </label>

        <label>
          <span>Email<em>*</em></span>
          <input
            type="email"
            name="Email"
            maxLength={255}
            onInput={onInputClearError}
            onBlur={onBlurValidate}
            aria-invalid={!!errors["Email"]}
          />
          {Err("Email")}
        </label>

        <label>
          <span>Company Phone<em>*</em></span>
          <input
            type="tel"
            name="CompanyPhoneNumber"
            maxLength={11}
            onInput={onInputDigitsOnly}
            onBlur={onBlurValidate}
            aria-invalid={!!errors["CompanyPhoneNumber"]}
          />
          {Err("CompanyPhoneNumber")}
        </label>

        <label>
          <span>Your Extension</span>
          <input
            type="text"
            name="Extension"
            maxLength={4}
            inputMode="numeric"
            onInput={onInputDigitsOnly}
            onBlur={onBlurValidate}
            aria-invalid={!!errors["Extension"]}
          />
          {Err("Extension")}
        </label>

        <div className="hf-row">
          <label>
            <span>First Name<em>*</em></span>
            <input
              type="text"
              name="Name_First"
              maxLength={255}
              onInput={onInputClearError}
              onBlur={onBlurValidate}
              aria-invalid={!!errors["Name_First"]}
            />
            {Err("Name_First")}
          </label>

          <label>
            <span>Last Name<em>*</em></span>
            <input
              type="text"
              name="Name_Last"
              maxLength={255}
              onInput={onInputClearError}
              onBlur={onBlurValidate}
              aria-invalid={!!errors["Name_Last"]}
            />
            {Err("Name_Last")}
          </label>
        </div>

        <h2>Yom Tov Schedule</h2>
        <div className="hf-hint">Hover on a day to select</div>

        {/* Remount via key after successful submit to clear selections */}
        <CalendarTable key={calendarKey} jsonPath={"https://cfg.theteklink.com/holiday_form/sample.json"} />

        <label>
          <span>Voicemails should be sent to:<em>*</em></span>
          <div className="hf-stack">
            <select
              name="VoicemailSelect"
              value={vmSelect}
              onChange={(e) => {
                const v = e.target.value;
                setVmSelect(v);
                setFieldError("Voicemail", undefined);
                setFieldError("Voicemail_Other", undefined);
                if (v !== "Other") setVmOther("");
              }}
              onBlur={() => {
                if (!vmSelect) setFieldError("Voicemail", "This field may not remain empty.");
                else setFieldError("Voicemail", undefined);
              }}
              aria-invalid={!!errors["Voicemail"]}
            >
              <option value="" disabled>-Select-</option>
              <option value="Same voice mail as night">Same voice mail as night</option>
              <option value="Other">Other</option>
            </select>

            {vmSelect === "Other" && (
              <>
                <label className="sr-only" htmlFor="vm-other">Custom value</label>
                <input
                  id="vm-other"
                  type="text"
                  value={vmOther}
                  onInput={(e) => {
                    const val = e.currentTarget.value;
                    setVmOther(val);
                    if (val.trim()) setFieldError("Voicemail_Other", undefined);
                  }}
                  onBlur={(e) => {
                    const val = e.currentTarget.value.trim();
                    setFieldError("Voicemail", undefined);
                    setFieldError("Voicemail_Other", val ? undefined : "This field may not remain empty.");
                  }}
                  aria-invalid={!!errors["Voicemail_Other"]}
                />
              </>
            )}
          </div>
          {Err("Voicemail")}
          {Err("Voicemail_Other")}
        </label>

        <label>
          <span>Notes</span>
          <textarea
            name="Notes"
            maxLength={65535}
            onInput={onInputClearError}
            onBlur={onBlurValidate}
          />
        </label>

        {/* Hidden final voicemail value for submission */}
        <input type="hidden" name="Voicemail" value={vmSelect === "Other" ? vmOther : vmSelect} />

        {submitError && <div className="hf-error" role="alert">{submitError}</div>}

        <button type="submit" className="hf-submit" disabled={submitting}>
          {submitting ? "Submitting..." : "Submit"}
        </button>
      </form>

      {/* Preferred popup: <dialog> */}
      <dialog
        ref={dialogRef}
        className="hf-dialog"
        aria-label="Submission result"
        onClose={() => setShowSuccess(false)}
      >
        <h3 className="hf-dialog-title">Submitted</h3>
        <p className="hf-dialog-text">Thanks! Your holiday schedule was submitted.</p>
        <form method="dialog">
          <button className="hf-submit">Close</button>
        </form>
      </dialog>

      {/* Fallback overlay (if <dialog> unsupported) */}
      {showSuccess && (
        <div className="hf-modal-overlay" role="dialog" aria-modal="true">
          <div className="hf-modal">
            <h3 className="hf-modal-title">Submitted</h3>
            <p className="hf-modal-text">Thanks! Your holiday schedule was submitted.</p>
            <button className="hf-submit" onClick={() => setShowSuccess(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
