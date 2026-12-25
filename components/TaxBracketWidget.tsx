"use client";

import { useMemo, useState } from "react";

// 2027 federal brackets + standard deduction — IRS Rev. Proc. 2026-35
// (IR-2026-133, Nov. 5, 2026), section 3.01 rate tables and 3.15.
// Refresh every January when the IRS publishes the next year's figures.
type FilingStatus = "single" | "mfj" | "hoh" | "mfs";

const STANDARD_DEDUCTION_2027: Record<FilingStatus, number> = {
  single: 16600,
  mfj: 33200,
  hoh: 24925,
  mfs: 16600,
};

// [top of band (taxable income), marginal rate]
const BRACKETS_2027: Record<FilingStatus, [number, number][]> = {
  single: [
    [12800, 0.1],
    [52025, 0.12],
    [109125, 0.22],
    [208325, 0.24],
    [264550, 0.32],
    [661375, 0.35],
    [Infinity, 0.37],
  ],
  mfj: [
    [25600, 0.1],
    [104050, 0.12],
    [218250, 0.22],
    [416650, 0.24],
    [529100, 0.32],
    [793650, 0.35],
    [Infinity, 0.37],
  ],
  hoh: [
    [18250, 0.1],
    [69650, 0.12],
    [109100, 0.22],
    [208300, 0.24],
    [264550, 0.32],
    [661350, 0.35],
    [Infinity, 0.37],
  ],
  mfs: [
    [12800, 0.1],
    [52025, 0.12],
    [109125, 0.22],
    [208325, 0.24],
    [264550, 0.32],
    [396825, 0.35],
    [Infinity, 0.37],
  ],
};

function money(n: number): string {
  return n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function TaxBracketWidget() {
  const [income, setIncome] = useState("78000");
  const [status, setStatus] = useState<FilingStatus>("single");

  const result = useMemo(() => {
    const cleaned = income.replace(/[$,\s]/g, "");
    const gross = cleaned === "" ? NaN : Number(cleaned);
    if (!Number.isFinite(gross) || gross <= 0 || gross > 100_000_000) {
      return null;
    }
    const sd = STANDARD_DEDUCTION_2027[status];
    const taxable = Math.max(0, gross - sd);
    let tax = 0;
    let prev = 0;
    let marginal = taxable > 0 ? 0.1 : 0;
    for (const [cap, rate] of BRACKETS_2027[status]) {
      if (taxable > prev) {
        tax += (Math.min(taxable, cap) - prev) * rate;
        marginal = rate;
        prev = cap;
      } else {
        break;
      }
    }
    return {
      sd,
      taxable,
      tax,
      marginal,
      effective: (tax / gross) * 100,
      perBiweekly: tax / 26,
    };
  }, [income, status]);

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none";

  return (
    <div className="mt-6 rounded-2xl border border-blue-600/30 bg-blue-50 p-5">
      <p className="text-sm font-extrabold uppercase tracking-wide text-blue-700">
        2027 tax bracket calculator
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-700">
          Your 2027 income (wages, before tax)
          <span className="relative block">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-semibold text-slate-400">
              $
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              aria-label="Your 2027 income before tax"
              className={`${inputClass} pl-7`}
            />
          </span>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Filing status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as FilingStatus)}
            aria-label="Filing status"
            className={inputClass}
          >
            <option value="single">Single</option>
            <option value="mfj">Married filing jointly</option>
            <option value="hoh">Head of household</option>
            <option value="mfs">Married filing separately</option>
          </select>
        </label>
      </div>
      {result ? (
        <>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-blue-600 p-4 text-white">
              <p className="text-xs font-bold uppercase tracking-wide text-blue-100">
                Your marginal bracket
              </p>
              <p className="mt-1 text-2xl font-extrabold">
                {(result.marginal * 100).toFixed(0)}%
              </p>
              <p className="mt-1 text-sm font-semibold text-blue-100">
                on your last dollar of taxable income
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Federal income tax for 2027
              </p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {money(result.tax)}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-600">
                about {money(result.perBiweekly)} per biweekly paycheck
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                Effective rate
              </p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900">
                {result.effective.toFixed(2)}%
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-600">
                of your whole income, after the {money(result.sd)} standard
                deduction
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Taxable income used: {money(result.taxable)} (income minus the
            2027 standard deduction). This is federal income tax only — no
            Social Security, Medicare, state tax, credits, or pre-tax
            deductions like a 401(k). Your actual withholding is spread
            across paychecks by the IRS Publication 15-T tables and your
            Form W-4, so a single paycheck will not match this exactly.
          </p>
        </>
      ) : (
        <p className="mt-4 text-sm font-semibold text-slate-600">
          Enter an income above $0 to see your 2027 bracket.
        </p>
      )}
    </div>
  );
}
