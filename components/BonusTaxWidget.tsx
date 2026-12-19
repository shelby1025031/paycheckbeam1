"use client";

import { useMemo, useState } from "react";

// 2026 figures — IRS Publication 15 (2026), section 7 (supplemental wages)
// and section 9 (Social Security / Medicare). Refresh every January.
const SS_WAGE_BASE_2026 = 184500;
const SS_RATE = 0.062;
const MEDICARE_RATE = 0.0145;
const ADDL_MEDICARE_RATE = 0.009;
const ADDL_MEDICARE_TRIGGER = 200000;
const FLAT_RATE = 0.22;
const OVER_1M_RATE = 0.37;
const SUPPLEMENTAL_CAP = 1000000;

function money(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

type StatePreset = {
  id: string;
  label: string;
  // State income-tax supplemental withholding rate (flat, where published).
  rate: number;
  // Extra employee payroll deduction that is not income tax (CA SDI).
  extraRate: number;
  extraLabel?: string;
};

const STATE_PRESETS: StatePreset[] = [
  { id: "none", label: "No state income tax (TX, FL, WA…)", rate: 0, extraRate: 0 },
  { id: "ca", label: "California — 10.23% + 1.3% SDI", rate: 0.1023, extraRate: 0.013, extraLabel: "CA SDI (1.3%)" },
  { id: "ny", label: "New York State — 11.70%", rate: 0.117, extraRate: 0 },
  { id: "nyc", label: "New York City — 11.70% + 4.25%", rate: 0.1595, extraRate: 0 },
  { id: "custom", label: "Another state — enter my rate", rate: 0, extraRate: 0 },
];

export default function BonusTaxWidget() {
  const [bonus, setBonus] = useState("5000");
  const [ytd, setYtd] = useState("60000");
  const [presetId, setPresetId] = useState("none");
  const [customRate, setCustomRate] = useState("5");

  const result = useMemo(() => {
    const parseNum = (s: string) => {
      const cleaned = s.replace(/[$,\s%]/g, "");
      return cleaned === "" ? NaN : Number(cleaned);
    };
    const b = parseNum(bonus);
    const y = parseNum(ytd);
    if (!Number.isFinite(b) || b <= 0 || !Number.isFinite(y) || y < 0) {
      return null;
    }
    const preset =
      STATE_PRESETS.find((p) => p.id === presetId) ?? STATE_PRESETS[0];
    const stateRate =
      preset.id === "custom"
        ? Math.max(0, parseNum(customRate) || 0) / 100
        : preset.rate;

    // Federal: flat 22%, mandatory 37% on supplemental wages over $1M.
    // Assumes this is the first supplemental payment of the year.
    const overCap = Math.max(0, b - SUPPLEMENTAL_CAP);
    const federal = (b - overCap) * FLAT_RATE + overCap * OVER_1M_RATE;

    // Social Security only on wages up to the 2026 wage base.
    const ssTaxable = Math.min(b, Math.max(0, SS_WAGE_BASE_2026 - y));
    const socialSecurity = ssTaxable * SS_RATE;

    // Medicare on all of it, plus 0.9% on the part that takes
    // year-to-date wages past $200,000 with this employer.
    const medicare = b * MEDICARE_RATE;
    const addlTaxable = Math.max(
      0,
      y + b - Math.max(y, ADDL_MEDICARE_TRIGGER),
    );
    const addlMedicare = addlTaxable * ADDL_MEDICARE_RATE;

    const state = b * stateRate;
    const extra = b * preset.extraRate;
    const total =
      federal + socialSecurity + medicare + addlMedicare + state + extra;
    const net = b - total;

    const rows = [
      { label: "Federal income tax (flat 22%)", value: federal },
      { label: "Social Security (6.2%)", value: socialSecurity },
      { label: "Medicare (1.45%)", value: medicare },
    ];
    if (addlMedicare > 0) {
      rows.push({
        label: "Additional Medicare Tax (0.9% over $200,000)",
        value: addlMedicare,
      });
    }
    if (state > 0) {
      rows.push({
        label: `State withholding (${(stateRate * 100).toFixed(2)}%)`,
        value: state,
      });
    }
    if (extra > 0 && preset.extraLabel) {
      rows.push({ label: preset.extraLabel, value: extra });
    }

    return { rows, total, net, keptPct: (net / b) * 100 };
  }, [bonus, ytd, presetId, customRate]);

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";

  return (
    <div className="mt-6 rounded-2xl border border-blue-600/30 bg-blue-50 p-5">
      <p className="text-sm font-extrabold uppercase tracking-wide text-blue-700">
        Bonus tax calculator (2026)
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-semibold text-slate-700">
          Bonus amount
          <span className="relative block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
              $
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={bonus}
              onChange={(e) => setBonus(e.target.value)}
              aria-label="Bonus amount"
              className={`${inputClass} pl-7`}
            />
          </span>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Wages already paid this year
          <span className="relative block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
              $
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={ytd}
              onChange={(e) => setYtd(e.target.value)}
              aria-label="Wages already paid this year by this employer"
              className={`${inputClass} pl-7`}
            />
          </span>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          State
          <select
            value={presetId}
            onChange={(e) => setPresetId(e.target.value)}
            aria-label="State"
            className={inputClass}
          >
            {STATE_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {presetId === "custom" && (
        <label className="mt-4 block max-w-xs text-sm font-semibold text-slate-700">
          Your state&apos;s bonus withholding rate (%)
          <input
            type="text"
            inputMode="decimal"
            value={customRate}
            onChange={(e) => setCustomRate(e.target.value)}
            aria-label="State bonus withholding rate in percent"
            className={inputClass}
          />
        </label>
      )}
      {result ? (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-blue-600 p-4 text-white">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-100">
                You keep
              </p>
              <p className="mt-1 text-2xl font-extrabold">
                {money(result.net)}
              </p>
              <p className="mt-1 text-sm font-semibold text-blue-100">
                {result.keptPct.toFixed(1)}% of the bonus
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Total withheld
              </p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {money(result.total)}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-500">
                {(100 - result.keptPct).toFixed(1)}% of the bonus
              </p>
            </div>
          </div>
          <ul className="mt-4 space-y-2">
            {result.rows.map((row) => (
              <li
                key={row.label}
                className="flex items-baseline justify-between gap-4 rounded-xl border border-blue-200 bg-white px-4 py-3"
              >
                <span className="text-sm font-semibold text-slate-700">
                  {row.label}
                </span>
                <span className="text-sm font-extrabold text-slate-900">
                  −{money(row.value)}
                </span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-4 text-sm font-semibold text-slate-600">
          Enter a bonus above $0 to see what you keep.
        </p>
      )}
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        Flat-rate method, tax year 2026: federal 22% (37% on supplemental
        wages over $1 million), Social Security 6.2% up to the $184,500
        wage base, Medicare 1.45% plus 0.9% on wages over $200,000.
        Assumes the bonus is paid separately, it is your first
        supplemental payment of the year, and no 401(k) or other
        deductions come out of it. Withholding is a prepayment — your
        final tax is settled on your return.
      </p>
    </div>
  );
}
