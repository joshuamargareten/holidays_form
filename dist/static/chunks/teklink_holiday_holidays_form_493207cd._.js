(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DayCell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
const toHebrewDay = (n)=>{
    var _HEBREW_DAY_MAP_n;
    return (_HEBREW_DAY_MAP_n = HEBREW_DAY_MAP[n]) !== null && _HEBREW_DAY_MAP_n !== void 0 ? _HEBREW_DAY_MAP_n : String(n);
};
function DayCell(param) {
    let { index, day, isShabbos, hasOptions, options, value, onChange } = param;
    _s();
    const [selectChoice, setSelectChoice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(""); // "", option, or "Other"
    const [otherText, setOtherText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [justSelected, setJustSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // brief hide after concrete pick
    const [forceOpen, setForceOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // keep overlay open in Other mode
    const [suppressSync, setSuppressSync] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // prevent effect from resetting during Other flow
    const selectRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const otherRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Normalized dropdown: -Select- + options + Other
    const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DayCell.useMemo[normalized]": ()=>{
            if (!hasOptions) return [];
            const uniq = Array.from(new Set(options));
            return [
                "-Select-",
                ...uniq,
                "Other"
            ];
        }
    }["DayCell.useMemo[normalized]"], [
        hasOptions,
        options
    ]);
    // Sync UI from parent value — but DON'T override while we're interacting in "Other" mode
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DayCell.useEffect": ()=>{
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
        }
    }["DayCell.useEffect"], [
        value,
        hasOptions,
        normalized,
        suppressSync
    ]);
    // Focus & autosize textarea when we enter forced "Other" mode
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DayCell.useEffect": ()=>{
            if (forceOpen && selectChoice === "Other" && otherRef.current) {
                requestAnimationFrame({
                    "DayCell.useEffect": ()=>{
                        var _otherRef_current;
                        (_otherRef_current = otherRef.current) === null || _otherRef_current === void 0 ? void 0 : _otherRef_current.focus();
                        autoGrow(otherRef.current);
                    }
                }["DayCell.useEffect"]);
            }
        }
    }["DayCell.useEffect"], [
        forceOpen,
        selectChoice
    ]);
    const onSelectChange = (v)=>{
        var _selectRef_current;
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
        (_selectRef_current = selectRef.current) === null || _selectRef_current === void 0 ? void 0 : _selectRef_current.blur();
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
        className: "hf-cell ".concat(isHolidayLike ? "is-holiday" : "", " ").concat(justSelected ? "just-selected" : "", " ").concat(forceOpen ? "force-open" : ""),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "hf-cell-body",
            tabIndex: -1,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-cell-header",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hf-hd",
                            children: toHebrewDay(day.hebrew_date)
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-cell-content",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                hasOptions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-popover",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "sr-only",
                            htmlFor: "sel-".concat(index),
                            children: "Select schedule"
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                            lineNumber: 134,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            id: "sel-".concat(index),
                            ref: selectRef,
                            className: "hf-select",
                            value: selectChoice,
                            onChange: (e)=>onSelectChange(e.target.value),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "",
                                    disabled: true,
                                    children: "-Select-"
                                }, void 0, false, {
                                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                                    lineNumber: 142,
                                    columnNumber: 15
                                }, this),
                                normalized.filter((o)=>o !== "-Select-" && o !== "Other").map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: o,
                                        children: o
                                    }, o, false, {
                                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                                        lineNumber: 145,
                                        columnNumber: 28
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                        selectChoice === "Other" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hf-other",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    htmlFor: "oth-".concat(index),
                                    className: "hf-other-label",
                                    children: "Custom value"
                                }, void 0, false, {
                                    fileName: "[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx",
                                    lineNumber: 151,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                    id: "oth-".concat(index),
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-cell-footer",
                    children: footer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
_s(DayCell, "tEnp+4qZ5ogcwWqPYJzJ7tFohMc=");
_c = DayCell;
function autoGrow(el) {
    el.style.height = "auto";
    el.style.height = "".concat(el.scrollHeight, "px");
}
var _c;
__turbopack_context__.k.register(_c, "DayCell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CalendarTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$app$2f$hf$2f$DayCell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/app/hf/DayCell.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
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
function CalendarTable(param) {
    let { jsonPath } = param;
    _s();
    const [days, setDays] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selections, setSelections] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({}); // final per-day values
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CalendarTable.useEffect": ()=>{
            let alive = true;
            fetch(jsonPath).then({
                "CalendarTable.useEffect": (r)=>r.json()
            }["CalendarTable.useEffect"]).then({
                "CalendarTable.useEffect": (data)=>{
                    if (!alive) return;
                    setDays(Array.isArray(data) ? data : []);
                }
            }["CalendarTable.useEffect"]).catch({
                "CalendarTable.useEffect": ()=>setDays([])
            }["CalendarTable.useEffect"]);
            return ({
                "CalendarTable.useEffect": ()=>{
                    alive = false;
                }
            })["CalendarTable.useEffect"];
        }
    }["CalendarTable.useEffect"], [
        jsonPath
    ]);
    const rows = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "CalendarTable.useMemo[rows]": ()=>chunk7(days)
    }["CalendarTable.useMemo[rows]"], [
        days
    ]);
    const handleChange = (index, value)=>{
        setSelections((prev)=>({
                ...prev,
                [index]: value
            }));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "hf-calendar",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                className: "hf-table",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: WEEKDAYS.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                        children: rows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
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
                        }, this) : rows.map((row, rIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    row.map((day, cIdx)=>{
                                        const i = rIdx * 7 + cIdx;
                                        var _day_options, _ref;
                                        const raw = ((_ref = (_day_options = day.options) !== null && _day_options !== void 0 ? _day_options : day.oprtions) !== null && _ref !== void 0 ? _ref : []).filter(Boolean);
                                        const hasOptions = raw.length > 0;
                                        const cleaned = raw.filter((o)=>o !== "-Select-" && o !== "Other");
                                        const isShabbos = cIdx === 6;
                                        var _selections_i;
                                        return(// IMPORTANT: DayCell returns a <td>, so do NOT wrap it in another <td>.
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$app$2f$hf$2f$DayCell$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            index: i,
                                            day: day,
                                            isShabbos: isShabbos,
                                            hasOptions: hasOptions,
                                            options: cleaned,
                                            value: (_selections_i = selections[i]) !== null && _selections_i !== void 0 ? _selections_i : "",
                                            onChange: handleChange
                                        }, i, false, {
                                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                                            lineNumber: 62,
                                            columnNumber: 21
                                        }, this));
                                    }),
                                    row.length < 7 && Array.from({
                                        length: 7 - row.length
                                    }).map((_, k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "hf-pad"
                                        }, "pad-".concat(k), false, {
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
                var _WEEKDAYS_;
                const weekday = (_WEEKDAYS_ = WEEKDAYS[i % 7]) !== null && _WEEKDAYS_ !== void 0 ? _WEEKDAYS_ : "";
                var _day_gregorian_date;
                const label = "".concat(weekday, " ").concat((_day_gregorian_date = day === null || day === void 0 ? void 0 : day.gregorian_date) !== null && _day_gregorian_date !== void 0 ? _day_gregorian_date : "");
                var _selections_i;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: "none"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "hidden",
                            name: "schedule[".concat(i, "]"),
                            value: (_selections_i = selections[i]) !== null && _selections_i !== void 0 ? _selections_i : ""
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                            lineNumber: 92,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "hidden",
                            name: "schedule_daylabel[".concat(i, "]"),
                            value: label
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx",
                            lineNumber: 93,
                            columnNumber: 13
                        }, this)
                    ]
                }, "hidden-".concat(i), true, {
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
_s(CalendarTable, "zMPk0/1M07YvJr/kEtg0PQlrDkM=");
_c = CalendarTable;
var _c;
__turbopack_context__.k.register(_c, "CalendarTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HolidayForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$app$2f$hf$2f$CalendarTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/teklink/holiday/holidays_form/app/hf/CalendarTable.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Your Make.com webhook URL
const MAKE_WEBHOOK_URL = "https://hook.us2.make.com/pd8d6sd4el3jv174hldz7dzlfjwk37u5";
function HolidayForm() {
    _s();
    // Voicemail select + “Other” value
    const [vmSelect, setVmSelect] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [vmOther, setVmOther] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    // Inline errors & submit state
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [submitting, setSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [submitError, setSubmitError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    // Success UI
    const [showSuccess, setShowSuccess] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false); // fallback overlay
    const dialogRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null); // preferred <dialog>
    // Reset calendar after submit
    const [calendarKey, setCalendarKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const setFieldError = (name, msg)=>setErrors((prev)=>({
                ...prev,
                [name]: msg
            }));
    // --- per-field validation helpers ---
    const validateSingle = (name, value)=>{
        const v = (value !== null && value !== void 0 ? value : "").trim();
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
    const validateForm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "HolidayForm.useCallback[validateForm]": (form)=>{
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
                var _fd_get;
                const err = validateSingle(f, String((_fd_get = fd.get(f)) !== null && _fd_get !== void 0 ? _fd_get : ""));
                if (err) next[f] = err;
            }
            const vmErr = validateVoicemail();
            if (vmErr) next[vmErr.field] = vmErr.msg;
            setErrors(next);
            return Object.keys(next).length === 0;
        }
    }["HolidayForm.useCallback[validateForm]"], [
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
    const handleSubmit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "HolidayForm.useCallback[handleSubmit]": async (e)=>{
            e.preventDefault();
            setSubmitError("");
            const form = e.currentTarget;
            if (!validateForm(form)) return;
            // Build payload from FormData
            const fd = new FormData(form);
            // Collect schedule values and labels
            const valueMap = {};
            const labelMap = {};
            fd.forEach({
                "HolidayForm.useCallback[handleSubmit]": (value, key)=>{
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
                }
            }["HolidayForm.useCallback[handleSubmit]"]);
            const allIdx = Array.from(new Set([
                ...Object.keys(valueMap).map(Number),
                ...Object.keys(labelMap).map(Number)
            ])).sort({
                "HolidayForm.useCallback[handleSubmit].allIdx": (a, b)=>a - b
            }["HolidayForm.useCallback[handleSubmit].allIdx"]);
            const schedule = allIdx.map({
                "HolidayForm.useCallback[handleSubmit].schedule": (i)=>{
                    var _labelMap_i, _valueMap_i;
                    return {
                        index: i,
                        day: (_labelMap_i = labelMap[i]) !== null && _labelMap_i !== void 0 ? _labelMap_i : "",
                        selected: (_valueMap_i = valueMap[i]) !== null && _valueMap_i !== void 0 ? _valueMap_i : ""
                    };
                }
            }["HolidayForm.useCallback[handleSubmit].schedule"]);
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
                    const txt = await resp.text().catch({
                        "HolidayForm.useCallback[handleSubmit]": ()=>""
                    }["HolidayForm.useCallback[handleSubmit]"]);
                    throw new Error("Make webhook error ".concat(resp.status, " ").concat(txt));
                }
                // SUCCESS → show modal (prefer <dialog>, else overlay)
                try {
                    if (dialogRef.current && typeof dialogRef.current.showModal === "function") {
                        dialogRef.current.showModal();
                    } else {
                        setShowSuccess(true);
                    }
                } catch (e) {
                    setShowSuccess(true);
                }
                // Reset form/UI
                form.reset();
                setVmSelect("");
                setVmOther("");
                setErrors({});
                setCalendarKey({
                    "HolidayForm.useCallback[handleSubmit]": (k)=>k + 1
                }["HolidayForm.useCallback[handleSubmit]"]); // remount CalendarTable to clear selections
            } catch (err) {
                setSubmitError((err === null || err === void 0 ? void 0 : err.message) || "Submit failed. Please try again.");
            } finally{
                setSubmitting(false);
            }
        }
    }["HolidayForm.useCallback[handleSubmit]"], [
        validateForm,
        vmOther,
        vmSelect
    ]);
    const Err = (name)=>errors[name] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "hf-error",
            children: errors[name]
        }, void 0, false, {
            fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
            lineNumber: 208,
            columnNumber: 49
        }, this) : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "hf-form",
                onSubmit: handleSubmit,
                noValidate: true,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Company & Contact Info"
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 213,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Company Name",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Email",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Company Phone",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Your Extension"
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 255,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hf-row",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "First Name",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "Last Name",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Yom Tov Schedule"
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 296,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hf-hint",
                        children: "Hover on a day to select"
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 297,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$app$2f$hf$2f$CalendarTable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        jsonPath: "https://cfg.theteklink.com/holiday_form/sample.json"
                    }, calendarKey, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 300,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Voicemails should be sent to:",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hf-stack",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                disabled: true,
                                                children: "-Select-"
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 321,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "Same voice mail as night",
                                                children: "Same voice mail as night"
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 322,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                    vmSelect === "Other" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "sr-only",
                                                htmlFor: "vm-other",
                                                children: "Custom value"
                                            }, void 0, false, {
                                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                                lineNumber: 328,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Notes"
                            }, void 0, false, {
                                fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                                lineNumber: 353,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "hidden",
                        name: "Voicemail",
                        value: vmSelect === "Other" ? vmOther : vmSelect
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 363,
                        columnNumber: 9
                    }, this),
                    submitError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "hf-error",
                        role: "alert",
                        children: submitError
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 365,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                ref: dialogRef,
                className: "hf-dialog",
                "aria-label": "Submission result",
                onClose: ()=>setShowSuccess(false),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "hf-dialog-title",
                        children: "Submitted"
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 379,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "hf-dialog-text",
                        children: "Thanks! Your holiday schedule was submitted."
                    }, void 0, false, {
                        fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                        lineNumber: 380,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        method: "dialog",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
            showSuccess && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "hf-modal-overlay",
                role: "dialog",
                "aria-modal": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "hf-modal",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "hf-modal-title",
                            children: "Submitted"
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                            lineNumber: 390,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "hf-modal-text",
                            children: "Thanks! Your holiday schedule was submitted."
                        }, void 0, false, {
                            fileName: "[project]/teklink/holiday/holidays_form/app/hf/HolidayForm.tsx",
                            lineNumber: 391,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
_s(HolidayForm, "oNwnXPjKBkQqpToQAzRd1fBvCxc=");
_c = HolidayForm;
var _c;
__turbopack_context__.k.register(_c, "HolidayForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
"use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        "object" === typeof node && null !== node && node.$$typeof === REACT_ELEMENT_TYPE && node._store && (node._store.validated = 1);
    }
    var React = __turbopack_context__.r("[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, trackActualOwner ? Error("react-stack-top-frame") : unknownOwnerDebugStack, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$teklink$2f$holiday$2f$holidays_form$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/teklink/holiday/holidays_form/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/teklink/holiday/holidays_form/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
]);

//# sourceMappingURL=teklink_holiday_holidays_form_493207cd._.js.map