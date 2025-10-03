module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DayCell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
/** Map 1..30 to Hebrew date strings (as requested). */ const HEBREW_DAY_MAP = {
    1: "א",
    2: "ב",
    3: "ג",
    4: "ד",
    5: "ה",
    6: "ו",
    7: "ז",
    8: "ח",
    9: "ט",
    10: "י",
    11: "יא",
    12: "יב",
    13: "יג",
    14: "יד",
    15: "טו",
    16: "טז",
    17: "יז",
    18: "יח",
    19: "יט",
    20: "כ",
    21: "כא",
    22: "כב",
    23: "כג",
    24: "כד",
    25: "כה",
    26: "כו",
    27: "כז",
    28: "כח",
    29: "כט",
    30: "ל"
};
const toHebrewDay = (n)=>HEBREW_DAY_MAP[n] ?? String(n);
function DayCell({ index, day, isShabbos, hasOptions, options, value, onChange }) {
    const [selectChoice, setSelectChoice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(""); // "", option, or "Other"
    const [otherText, setOtherText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [justSelected, setJustSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false); // brief hide after concrete pick
    const [forceOpen, setForceOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false); // keep overlay open in Other mode
    const [suppressSync, setSuppressSync] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false); // prevent effect from resetting during Other flow
    const selectRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const otherRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Normalized dropdown: -Select- + options + Other
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!hasOptions) return [];
        const uniq = Array.from(new Set(options));
        return [
            "-Select-",
            ...uniq,
            "Other"
        ];
    }, [
        hasOptions,
        options
    ]);
    // Sync UI from parent value — but DON'T override while we're interacting in "Other" mode
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!hasOptions) {
            setSelectChoice("");
            setOtherText("");
            setForceOpen(false);
            return;
        }
        if (suppressSync) return;
        if (!value) {
            setSelectChoice("");
            setOtherText("");
            setForceOpen(false);
            return;
        }
        if (normalized.includes(value) && value !== "Other" && value !== "-Select-") {
            setSelectChoice(value);
            setOtherText("");
            setForceOpen(false);
            return;
        }
        // Saved custom value → reflect "Other"
        setSelectChoice("Other");
        setOtherText(value);
        setForceOpen(false);
    }, [
        value,
        hasOptions,
        normalized,
        suppressSync
    ]);
    // Focus & autosize textarea when we enter forced "Other" mode
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (forceOpen && selectChoice === "Other" && otherRef.current) {
            requestAnimationFrame(()=>{
                otherRef.current?.focus();
                autoGrow(otherRef.current);
            });
        }
    }, [
        forceOpen,
        selectChoice
    ]);
    const onSelectChange = (v)=>{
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
        setTimeout(()=>setJustSelected(false), 350);
    };
    const onOtherChange = (txt)=>{
        setOtherText(txt);
        setSuppressSync(true); // keep guarding while editing
        onChange(index, txt); // update parent as user types
        if (otherRef.current) autoGrow(otherRef.current);
    };
    const onOtherBlur = ()=>{
        // Close overlay; footer shows custom value
        setForceOpen(false);
        setSuppressSync(false);
    };
    const footer = value || ""; // show nothing if blank
    const isHolidayLike = day.holiday || isShabbos;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
        className: `hf-cell ${isHolidayLike ? "is-holiday" : ""} ${justSelected ? "just-selected" : ""} ${forceOpen ? "force-open" : ""}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "hf-cell-body",
            tabIndex: -1,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-cell-header",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hf-hd",
                            children: toHebrewDay(day.hebrew_date)
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hf-gd",
                            children: day.gregorian_date
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                            lineNumber: 124,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                    lineNumber: 121,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-cell-content",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hf-daytext",
                        children: day.day_text
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                        lineNumber: 128,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                    lineNumber: 127,
                    columnNumber: 9
                }, this),
                hasOptions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-popover",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "sr-only",
                            htmlFor: `sel-${index}`,
                            children: "Select schedule"
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                            lineNumber: 134,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            id: `sel-${index}`,
                            ref: selectRef,
                            className: "hf-select",
                            value: selectChoice,
                            onChange: (e)=>onSelectChange(e.target.value),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "",
                                    disabled: true,
                                    children: "-Select-"
                                }, void 0, false, {
                                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                                    lineNumber: 142,
                                    columnNumber: 15
                                }, this),
                                normalized.filter((o)=>o !== "-Select-" && o !== "Other").map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: o,
                                        children: o
                                    }, o, false, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                                        lineNumber: 145,
                                        columnNumber: 28
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "Other",
                                    children: "Other"
                                }, void 0, false, {
                                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                                    lineNumber: 146,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                            lineNumber: 135,
                            columnNumber: 13
                        }, this),
                        selectChoice === "Other" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hf-other",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    htmlFor: `oth-${index}`,
                                    className: "hf-other-label",
                                    children: "Custom value"
                                }, void 0, false, {
                                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                                    lineNumber: 151,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                    id: `oth-${index}`,
                                    ref: otherRef,
                                    className: "hf-other-input",
                                    value: otherText,
                                    onChange: (e)=>onOtherChange(e.target.value),
                                    onBlur: onOtherBlur,
                                    rows: 1
                                }, void 0, false, {
                                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                                    lineNumber: 152,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                            lineNumber: 150,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                    lineNumber: 133,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-cell-footer",
                    children: footer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hf-selection",
                        children: footer
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                        lineNumber: 167,
                        columnNumber: 21
                    }, this) : null
                }, void 0, false, {
                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                    lineNumber: 166,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
            lineNumber: 120,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
function autoGrow(el) {
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
}
}),
"[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CalendarTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$app$2f$hf$2f$DayCell$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
const WEEKDAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Shabbos"
];
function chunk7(arr) {
    const rows = [];
    for(let i = 0; i < arr.length; i += 7)rows.push(arr.slice(i, i + 7));
    return rows;
}
function CalendarTable({ jsonPath }) {
    const [days, setDays] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selections, setSelections] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({}); // final per-day values
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let alive = true;
        fetch(jsonPath).then((r)=>r.json()).then((data)=>{
            if (!alive) return;
            setDays(Array.isArray(data) ? data : []);
        }).catch(()=>setDays([]));
        return ()=>{
            alive = false;
        };
    }, [
        jsonPath
    ]);
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>chunk7(days), [
        days
    ]);
    const handleChange = (index, value)=>{
        setSelections((prev)=>({
                ...prev,
                [index]: value
            }));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "hf-calendar",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                className: "hf-table",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: WEEKDAYS.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    children: d
                                }, d, false, {
                                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                                    lineNumber: 44,
                                    columnNumber: 37
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                            lineNumber: 44,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                        children: rows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                colSpan: 7,
                                className: "hf-empty",
                                children: "Loading…"
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                                lineNumber: 48,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                            lineNumber: 48,
                            columnNumber: 13
                        }, this) : rows.map((row, rIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    row.map((day, cIdx)=>{
                                        const i = rIdx * 7 + cIdx;
                                        const raw = (day.options ?? day.oprtions ?? []).filter(Boolean);
                                        const hasOptions = raw.length > 0;
                                        const cleaned = raw.filter((o)=>o !== "-Select-" && o !== "Other");
                                        const isShabbos = cIdx === 6;
                                        return(// IMPORTANT: DayCell returns a <td>, so do NOT wrap it in another <td>.
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$app$2f$hf$2f$DayCell$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            index: i,
                                            day: day,
                                            isShabbos: isShabbos,
                                            hasOptions: hasOptions,
                                            options: cleaned,
                                            value: selections[i] ?? "",
                                            onChange: handleChange
                                        }, i, false, {
                                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                                            lineNumber: 62,
                                            columnNumber: 21
                                        }, this));
                                    }),
                                    row.length < 7 && Array.from({
                                        length: 7 - row.length
                                    }).map((_, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "hf-pad"
                                        }, `pad-${k}`, false, {
                                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                                            lineNumber: 77,
                                            columnNumber: 21
                                        }, this))
                                ]
                            }, rIdx, true, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                                lineNumber: 51,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            days.map((day, i)=>{
                const weekday = WEEKDAYS[i % 7] ?? "";
                const label = `${weekday} ${day?.gregorian_date ?? ""}`;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: "none"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "hidden",
                            name: `schedule[${i}]`,
                            value: selections[i] ?? ""
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                            lineNumber: 92,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "hidden",
                            name: `schedule_daylabel[${i}]`,
                            value: label
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                            lineNumber: 93,
                            columnNumber: 13
                        }, this)
                    ]
                }, `hidden-${i}`, true, {
                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                    lineNumber: 91,
                    columnNumber: 11
                }, this);
            })
        ]
    }, void 0, true, {
        fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
}),
"[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HolidayForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$app$2f$hf$2f$CalendarTable$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Your Make.com webhook URL
const MAKE_WEBHOOK_URL = "https://hook.us2.make.com/pd8d6sd4el3jv174hldz7dzlfjwk37u5";
function HolidayForm() {
    // Voicemail select + “Other” value
    const [vmSelect, setVmSelect] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [vmOther, setVmOther] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    // Inline errors & submit state
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [submitting, setSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [submitError, setSubmitError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    // Success UI
    const [showSuccess, setShowSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false); // fallback overlay
    const dialogRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null); // preferred <dialog>
    // Reset calendar after submit
    const [calendarKey, setCalendarKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const setFieldError = (name, msg)=>setErrors((prev)=>({
                ...prev,
                [name]: msg
            }));
    // --- per-field validation helpers ---
    const validateSingle = (name, value)=>{
        const v = (value ?? "").trim();
        switch(name){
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
    const validateVoicemail = ()=>{
        if (!vmSelect) return {
            field: "Voicemail",
            msg: "This field may not remain empty."
        };
        if (vmSelect === "Other" && !vmOther.trim()) {
            return {
                field: "Voicemail_Other",
                msg: "This field may not remain empty."
            };
        }
        return null;
    };
    const validateForm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((form)=>{
        const fd = new FormData(form);
        const fields = [
            "CompanyName",
            "Email",
            "CompanyPhoneNumber",
            "Extension",
            "Name_First",
            "Name_Last"
        ];
        const next = {};
        for (const f of fields){
            const err = validateSingle(f, String(fd.get(f) ?? ""));
            if (err) next[f] = err;
        }
        const vmErr = validateVoicemail();
        if (vmErr) next[vmErr.field] = vmErr.msg;
        setErrors(next);
        return Object.keys(next).length === 0;
    }, [
        vmSelect,
        vmOther
    ]);
    // --- input wiring: clear on type, validate on blur ---
    const onInputDigitsOnly = (e)=>{
        const el = e.currentTarget;
        const only = el.value.replace(/\D+/g, "");
        if (el.value !== only) el.value = only;
        if (el.value.length) setFieldError(el.name, undefined);
    };
    const onInputClearError = (e)=>{
        if (e.currentTarget.value.trim()) setFieldError(e.currentTarget.name, undefined);
    };
    const onBlurValidate = (e)=>{
        const err = validateSingle(e.currentTarget.name, e.currentTarget.value);
        setFieldError(e.currentTarget.name, err);
    };
    // --- submit to Make + success popup ---
    const handleSubmit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(async (e)=>{
        e.preventDefault();
        setSubmitError("");
        const form = e.currentTarget;
        if (!validateForm(form)) return;
        // Build payload from FormData
        const fd = new FormData(form);
        // Collect schedule values and labels
        const valueMap = {};
        const labelMap = {};
        fd.forEach((value, key)=>{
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
        const allIdx = Array.from(new Set([
            ...Object.keys(valueMap).map(Number),
            ...Object.keys(labelMap).map(Number)
        ])).sort((a, b)=>a - b);
        const schedule = allIdx.map((i)=>({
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
                headers: {
                    "Content-Type": "application/json"
                },
                mode: "cors",
                body: JSON.stringify(payload)
            });
            if (!resp.ok) {
                const txt = await resp.text().catch(()=>"");
                throw new Error(`Make webhook error ${resp.status} ${txt}`);
            }
            // SUCCESS → show modal (prefer <dialog>, else overlay)
            try {
                if (dialogRef.current && typeof dialogRef.current.showModal === "function") {
                    dialogRef.current.showModal();
                } else {
                    setShowSuccess(true);
                }
            } catch  {
                setShowSuccess(true);
            }
            // Reset form/UI
            form.reset();
            setVmSelect("");
            setVmOther("");
            setErrors({});
            setCalendarKey((k)=>k + 1); // remount CalendarTable to clear selections
        } catch (err) {
            setSubmitError(err?.message || "Submit failed. Please try again.");
        } finally{
            setSubmitting(false);
        }
    }, [
        validateForm,
        vmOther,
        vmSelect
    ]);
    const Err = (name)=>errors[name] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "hf-error",
            children: errors[name]
        }, void 0, false, {
            fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
            lineNumber: 208,
            columnNumber: 49
        }, this) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "hf-form",
                onSubmit: handleSubmit,
                noValidate: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Company & Contact Info"
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 213,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Company Name",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "*"
                                    }, void 0, false, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                        lineNumber: 216,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 216,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                name: "CompanyName",
                                maxLength: 255,
                                onInput: onInputClearError,
                                onBlur: onBlurValidate,
                                "aria-invalid": !!errors["CompanyName"]
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 217,
                                columnNumber: 11
                            }, this),
                            Err("CompanyName")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 215,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Email",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "*"
                                    }, void 0, false, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                        lineNumber: 229,
                                        columnNumber: 22
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 229,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "email",
                                name: "Email",
                                maxLength: 255,
                                onInput: onInputClearError,
                                onBlur: onBlurValidate,
                                "aria-invalid": !!errors["Email"]
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 230,
                                columnNumber: 11
                            }, this),
                            Err("Email")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 228,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Company Phone",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "*"
                                    }, void 0, false, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                        lineNumber: 242,
                                        columnNumber: 30
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 242,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "tel",
                                name: "CompanyPhoneNumber",
                                maxLength: 11,
                                onInput: onInputDigitsOnly,
                                onBlur: onBlurValidate,
                                "aria-invalid": !!errors["CompanyPhoneNumber"]
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 243,
                                columnNumber: 11
                            }, this),
                            Err("CompanyPhoneNumber")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Your Extension"
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 255,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                name: "Extension",
                                maxLength: 4,
                                inputMode: "numeric",
                                onInput: onInputDigitsOnly,
                                onBlur: onBlurValidate,
                                "aria-invalid": !!errors["Extension"]
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 256,
                                columnNumber: 11
                            }, this),
                            Err("Extension")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 254,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hf-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "First Name",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 270,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                        lineNumber: 270,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        name: "Name_First",
                                        maxLength: 255,
                                        onInput: onInputClearError,
                                        onBlur: onBlurValidate,
                                        "aria-invalid": !!errors["Name_First"]
                                    }, void 0, false, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                        lineNumber: 271,
                                        columnNumber: 13
                                    }, this),
                                    Err("Name_First")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 269,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Last Name",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 283,
                                                columnNumber: 28
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                        lineNumber: 283,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        name: "Name_Last",
                                        maxLength: 255,
                                        onInput: onInputClearError,
                                        onBlur: onBlurValidate,
                                        "aria-invalid": !!errors["Name_Last"]
                                    }, void 0, false, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                        lineNumber: 284,
                                        columnNumber: 13
                                    }, this),
                                    Err("Name_Last")
                                ]
                            }, void 0, true, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 282,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 268,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Yom Tov Schedule"
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 296,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hf-hint",
                        children: "Hover on a day to select"
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 297,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$app$2f$hf$2f$CalendarTable$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        jsonPath: "https://cfg.theteklink.com/holiday_form/sample.json"
                    }, calendarKey, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 300,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Voicemails should be sent to:",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "*"
                                    }, void 0, false, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                        lineNumber: 303,
                                        columnNumber: 46
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 303,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hf-stack",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        name: "VoicemailSelect",
                                        value: vmSelect,
                                        onChange: (e)=>{
                                            const v = e.target.value;
                                            setVmSelect(v);
                                            setFieldError("Voicemail", undefined);
                                            setFieldError("Voicemail_Other", undefined);
                                            if (v !== "Other") setVmOther("");
                                        },
                                        onBlur: ()=>{
                                            if (!vmSelect) setFieldError("Voicemail", "This field may not remain empty.");
                                            else setFieldError("Voicemail", undefined);
                                        },
                                        "aria-invalid": !!errors["Voicemail"],
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                disabled: true,
                                                children: "-Select-"
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 321,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "Same voice mail as night",
                                                children: "Same voice mail as night"
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 322,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "Other",
                                                children: "Other"
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 323,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                        lineNumber: 305,
                                        columnNumber: 13
                                    }, this),
                                    vmSelect === "Other" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "sr-only",
                                                htmlFor: "vm-other",
                                                children: "Custom value"
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 328,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                id: "vm-other",
                                                type: "text",
                                                value: vmOther,
                                                onInput: (e)=>{
                                                    const val = e.currentTarget.value;
                                                    setVmOther(val);
                                                    if (val.trim()) setFieldError("Voicemail_Other", undefined);
                                                },
                                                onBlur: (e)=>{
                                                    const val = e.currentTarget.value.trim();
                                                    setFieldError("Voicemail", undefined);
                                                    setFieldError("Voicemail_Other", val ? undefined : "This field may not remain empty.");
                                                },
                                                "aria-invalid": !!errors["Voicemail_Other"]
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 329,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 304,
                                columnNumber: 11
                            }, this),
                            Err("Voicemail"),
                            Err("Voicemail_Other")
                        ]
                    }, void 0, true, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 302,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Notes"
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 353,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                name: "Notes",
                                maxLength: 65535,
                                onInput: onInputClearError,
                                onBlur: onBlurValidate
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 354,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 352,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "hidden",
                        name: "Voicemail",
                        value: vmSelect === "Other" ? vmOther : vmSelect
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 363,
                        columnNumber: 9
                    }, this),
                    submitError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hf-error",
                        role: "alert",
                        children: submitError
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 365,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "submit",
                        className: "hf-submit",
                        disabled: submitting,
                        children: submitting ? "Submitting..." : "Submit"
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 367,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                lineNumber: 212,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialogRef,
                className: "hf-dialog",
                "aria-label": "Submission result",
                onClose: ()=>setShowSuccess(false),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "hf-dialog-title",
                        children: "Submitted"
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 379,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "hf-dialog-text",
                        children: "Thanks! Your holiday schedule was submitted."
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 380,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        method: "dialog",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "hf-submit",
                            children: "Close"
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                            lineNumber: 382,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 381,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                lineNumber: 373,
                columnNumber: 7
            }, this),
            showSuccess && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hf-modal-overlay",
                role: "dialog",
                "aria-modal": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-modal",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "hf-modal-title",
                            children: "Submitted"
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                            lineNumber: 390,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "hf-modal-text",
                            children: "Thanks! Your holiday schedule was submitted."
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                            lineNumber: 391,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "hf-submit",
                            onClick: ()=>setShowSuccess(false),
                            children: "Close"
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                            lineNumber: 392,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                    lineNumber: 389,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                lineNumber: 388,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/teklink/holiday/holidays_form/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c08de2c2._.js.map