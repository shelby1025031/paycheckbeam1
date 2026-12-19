import Link from "next/link";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";
import BonusTaxWidget from "@/components/BonusTaxWidget";

const faqs: FaqItem[] = [
  {
    q: "Why is my bonus taxed so much?",
    a: "It usually is not taxed more — it is withheld more. A bonus paid separately is normally withheld at a flat 22% for federal income tax, plus 6.2% Social Security and 1.45% Medicare, plus your state's rate. In a state with no income tax that is 29.65% off the top before you see a cent, which looks brutal next to a regular paycheck where the withholding tables spread your standard deduction across the year. The bonus itself is ordinary income, taxed at the same rates as your salary when you file. If 22% was more than your actual tax on that money, the difference comes back as a refund.",
  },
  {
    q: "How much tax is taken out of a $5,000 bonus?",
    a: "In a state with no income tax, and assuming your wages for the year are below the $184,500 Social Security wage base: federal income tax $1,100 (22%), Social Security $310 (6.2%), Medicare $72.50 (1.45%) — $1,482.50 withheld, and you keep $3,517.50. In California the state also withholds $511.50 (10.23%) plus $65 of State Disability Insurance (1.3%), so you keep $2,941.00. In New York State the state line is $585 (11.70%) and you keep $2,932.50.",
  },
  {
    q: "How much tax is taken out of a $10,000 bonus?",
    a: "Double the $5,000 figures. In a no-income-tax state: $2,200 federal, $620 Social Security, $145 Medicare — $2,965 withheld, $7,035 kept. In California add $1,023 of state withholding (10.23%) and $130 of SDI (1.3%), and you keep $5,882. In New York State add $1,170 (11.70%) and you keep $5,865. All of this assumes the bonus is paid separately at the flat rate and your year-to-date wages are below the Social Security wage base.",
  },
  {
    q: "What is the supplemental wages withholding rate of 22%?",
    a: "It is the optional flat rate in IRS Publication 15, section 7. Bonuses are 'supplemental wages' — pay that is not regular wages. When a bonus is paid separately from regular pay (or shown as its own line) and your employer withheld income tax from your regular wages this year or last year, the employer may withhold a flat 22% for federal income tax — no other percentage is allowed under that method — instead of running the bonus through the normal withholding tables. The other option is the aggregate method, which adds the bonus to a regular paycheck and withholds on the combined amount. Once your supplemental wages from one employer pass $1 million in a calendar year, withholding on the excess is a mandatory 37%, whatever your Form W-4 says.",
  },
  {
    q: "Is a bonus taxed at a higher rate than salary?",
    a: "No. A bonus is ordinary income. On your tax return it stacks on top of your salary and is taxed at your normal marginal rates — 10%, 12%, 22%, and so on — exactly like the same amount of salary. The 22% is only a withholding rate, a prepayment your employer sends to the IRS. Whether it was too much or too little is settled when you file: over-withholding becomes a refund, under-withholding becomes a balance due.",
  },
  {
    q: "Can I reduce the tax withheld from my bonus?",
    a: "You cannot change the flat 22% itself — your Form W-4 does not control it. What you can change is the rest of your withholding. If the bonus was over-withheld (common when your marginal rate is 12%), you can claim the difference back early by filing a new Form W-4 with a larger deduction amount in Step 4(b), which reduces withholding from your remaining regular paychecks. If it was under-withheld (common at a 24% or higher marginal rate), Step 4(c) adds extra withholding per paycheck. The IRS Tax Withholding Estimator works out the right numbers. One more lever: if your 401(k) plan lets you defer from a bonus, a pre-tax deferral reduces the amount subject to income tax withholding — though Social Security and Medicare still apply to the full bonus.",
  },
  {
    q: "Does a December bonus count for this year or next year?",
    a: "The year it is paid, not the year you earned it. A bonus deposited on December 30 is this year's income and lands on this year's W-2; a bonus announced in December but paid on January 5 is next year's income. The trap is constructive receipt: if the money was made available to you in December without restrictions and you simply chose to collect it in January, the IRS still treats it as December income. You cannot pick your tax year by leaving a check uncashed.",
  },
  {
    q: "Why did my employer withhold more than 22% federal tax from my bonus?",
    a: "Probably the aggregate method. Instead of the flat 22%, your employer may add the bonus to your regular wages for the pay period, figure withholding on the combined total as if you earned that much every period, and subtract the tax on your regular pay alone. Because the tables annualize the combined check, the result is often higher than 22% — on a $3,000 biweekly salary with a $5,000 bonus, roughly $1,166 instead of $1,100. The aggregate method is also required when the bonus is folded into your paycheck without being shown separately, or when no income tax was withheld from your regular wages this year or last year.",
  },
  {
    q: "Do I pay Social Security and Medicare tax on a bonus?",
    a: "Yes. Regardless of the income tax method, supplemental wages are subject to Social Security and Medicare tax. For 2026 that is 6.2% for Social Security on wages up to the $184,500 wage base — if your wages already passed that line before the bonus, no Social Security tax comes out of it — and 1.45% for Medicare on the whole bonus, plus the 0.9% Additional Medicare Tax on the part that takes your wages from that employer past $200,000 in the year. That $200,000 is the withholding trigger for every filing status; the tax itself is settled on your return against $200,000 single, $250,000 married filing jointly, or $125,000 married filing separately, reconciled on Form 8959.",
  },
  {
    q: "Does the PaycheckBeam calculator handle bonuses?",
    a: "The bonus tax calculator in this guide handles the bonus check itself: enter the bonus, your wages so far this year, and your state, and it applies the 2026 flat-rate rules line by line. For the rest of your pay, the main paycheck calculator models your regular salary or hourly pay, overtime, 401(k), and state taxes — run your salary through it to see the marginal rate your bonus will actually be taxed at when you file.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="bg-slate-50">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-bold text-slate-900">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50/60"}>
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`border-t border-slate-200 px-4 py-3 leading-relaxed text-slate-600 ${
                    j === 0 ? "font-semibold text-slate-900" : ""
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function BonusTaxCalculator() {
  return (
    <>
      <p className="mt-6 leading-relaxed text-slate-600">
        A $5,000 bonus that lands as $3,517.50 feels like a tax
        penalty. It is not one. Your employer withheld federal income
        tax at a flat <strong>22%</strong>, then took{" "}
        <strong>6.2%</strong> for Social Security and{" "}
        <strong>1.45%</strong> for Medicare — <strong>29.65%</strong>{" "}
        gone before your state takes anything. That is the standard
        treatment for a bonus paid on its own check in 2026, and this
        bonus tax calculator guide shows every line of it: the IRS
        rule behind the 22%, worked examples for $5,000 and $10,000
        bonuses in Texas, California, and New York, the aggregate
        method that can withhold even more, and the part almost nobody
        tells you — the 22% is only a prepayment, and for many
        workers a slice of it comes back at filing time.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Every rate below comes from a primary source: IRS Publication
        15 for the supplemental-wage rules, the Social Security
        Administration&apos;s 2026 wage base, and the California EDD
        and New York tax department guides for the state rates. The
        calculator under the short answer runs on exactly those
        figures, so you can check your own bonus against every example
        in this guide.
      </p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm font-extrabold uppercase tracking-wide text-slate-700">
          Short answer
        </p>
        <p className="mt-2 leading-relaxed text-slate-700">
          A bonus paid separately is usually withheld at{" "}
          <strong>22% federal income tax + 6.2% Social Security +
          1.45% Medicare = 29.65%</strong>, plus your state&apos;s
          rate. On a <strong>$5,000 bonus</strong> in a state with no
          income tax you keep <strong>$3,517.50</strong>; in
          California you keep <strong>$2,941.00</strong>; in New York
          State <strong>$2,932.50</strong>. The bonus is{" "}
          <strong>not taxed at a higher rate</strong> than salary — 22%
          is withholding, not your final tax, and the difference is
          settled on your return.
        </p>
      </div>

      <BonusTaxWidget />

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-3xl font-extrabold text-slate-900">22%</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Flat federal withholding on a separately paid bonus
            (IRS Publication 15, section 7)
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-3xl font-extrabold text-slate-900">29.65%</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Federal + Social Security + Medicare, before any state tax
          </p>
        </div>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
          <p className="text-3xl font-extrabold text-red-700">37%</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Mandatory withholding once supplemental wages from one
            employer pass $1 million in a year
          </p>
        </div>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Why your bonus check looks so small: the 22% rule
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        The IRS does not have a special tax rate for bonuses. What it
        has is a special <em>withholding</em> rule. In Publication 15,
        the Employer&apos;s Tax Guide, bonuses fall under{" "}
        <strong>supplemental wages</strong> — wage payments that
        aren&apos;t regular wages, a list that also includes
        commissions, severance pay, awards, prizes, and back pay.
        Section 7 of the publication gives your employer two ways to
        withhold federal income tax from a bonus that is paid
        separately from regular pay, or combined in one payment with
        each amount specified:
      </p>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-slate-600">
        <li className="leading-relaxed">
          <strong>The flat-rate method.</strong> Withhold a flat{" "}
          <strong>22%</strong> — the publication adds, in parentheses,
          &ldquo;no other percentage allowed.&rdquo; Your Form W-4,
          your filing status, your dependents: none of it matters.
          This is the method most large employers use, and it is why
          two coworkers with very different tax situations see the
          same 22% come out.
        </li>
        <li className="leading-relaxed">
          <strong>The aggregate method.</strong> Add the bonus to your
          regular wages for the pay period, figure withholding on the
          combined total as if it were one regular paycheck, then
          subtract the tax already withheld from the regular wages.
          The remainder comes out of the bonus. More on this below —
          it often withholds <em>more</em> than 22%.
        </li>
      </ol>
      <p className="mt-3 leading-relaxed text-slate-600">
        Two conditions gate the choice. The flat rate is only
        available if your employer withheld income tax from your
        regular wages in the current or immediately preceding
        calendar year; if it didn&apos;t, the aggregate method is
        mandatory. And if the bonus is simply folded into your
        paycheck without being specified separately, there is no
        choice at all: the employer withholds on the total as if it
        were a single regular payment.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Then there is the ceiling. Once the supplemental wages one
        employer pays you in a calendar year exceed{" "}
        <strong>$1 million</strong>, the excess must be withheld at{" "}
        <strong>37%</strong> — the top individual rate — without
        regard to your Form W-4. It is not optional and it cannot be
        waived. For almost everyone reading this that line never
        comes into play, but it is the reason the 22% is always
        described as the rate &ldquo;up to $1 million.&rdquo;
      </p>

      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <p className="text-sm font-extrabold uppercase tracking-wide text-red-700">
          ⚠ The common mistake
        </p>
        <p className="mt-2 leading-relaxed text-slate-700">
          <strong>A bonus is not taxed at a higher rate than your
          salary.</strong> It is <em>withheld</em> at a flat rate that
          ignores your actual tax situation. On your return the bonus
          is ordinary income, taxed at your normal marginal rates
          like any other wages. If 22% overshot your real rate, the
          excess is refunded; if it undershot, you owe the
          difference. The check is smaller because of the prepayment,
          not because the IRS punishes bonuses.
        </p>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        How much tax is taken out of a bonus: $5,000 and $10,000
        worked examples
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Start with the federal lines, which are the same in every
        state. Social Security and Medicare come out of a bonus just
        as they come out of salary — Publication 15 is explicit that
        supplemental wages are subject to both, whichever income-tax
        method the employer uses. For 2026, Social Security is{" "}
        <strong>6.2%</strong> on wages up to the{" "}
        <strong>$184,500</strong> wage base, and Medicare is{" "}
        <strong>1.45%</strong> on all of it, plus the{" "}
        <strong>0.9%</strong> Additional Medicare Tax on the part of
        the bonus that takes your wages from that employer past{" "}
        <strong>$200,000</strong> for the year — that $200,000 is
        only the withholding trigger, and it applies whatever your
        filing status. The tax itself is figured on your return
        against a filing-status threshold: $200,000 if you file
        single, $250,000 married filing jointly, $125,000 married
        filing separately, with any over- or under-withholding
        reconciled on Form 8959 when you file. The examples below
        assume your wages so far this year are below both lines, the
        bonus is paid separately at the flat rate, and no 401(k) or
        other deduction comes out of it.
      </p>
      <Table
        headers={["Line", "$5,000 bonus", "$10,000 bonus"]}
        rows={[
          ["Federal income tax (22%)", "−$1,100.00", "−$2,200.00"],
          ["Social Security (6.2%)", "−$310.00", "−$620.00"],
          ["Medicare (1.45%)", "−$72.50", "−$145.00"],
          ["Total federal withholding", "−$1,482.50", "−$2,965.00"],
          ["You keep (no state income tax)", "$3,517.50", "$7,035.00"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        That is <strong>70.35 cents kept of every bonus dollar</strong>{" "}
        before state tax. The same math scales linearly — a $1,000
        bonus keeps $703.50, a $25,000 bonus keeps $17,587.50 — as
        long as the Social Security wage base and the $200,000
        Medicare line stay out of the way. Where those lines do bite,
        the picture changes in opposite directions: if your wages
        already passed $184,500 before the bonus, no Social Security
        tax comes out at all and a $10,000 bonus keeps $7,655 before
        state tax; if the bonus itself pushes you past $200,000, the
        extra 0.9% Medicare tax starts applying to the part above the
        line.
      </p>

      <h3 className="mt-8 text-xl font-bold text-slate-900">
        Then your state takes its cut
      </h3>
      <p className="mt-3 leading-relaxed text-slate-600">
        States run their own supplemental-wage rules, and several
        publish a flat bonus rate that is higher than what most
        residents actually owe — California and New York are the two
        famous cases. California&apos;s Employment Development
        Department withholds <strong>10.23%</strong> on bonuses and
        stock options paid separately (6.6% on other supplemental
        pay), and California employees also pay{" "}
        <strong>1.3%</strong> State Disability Insurance on every
        dollar of wages in 2026, with no wage cap. New York State
        withholds <strong>11.70%</strong> on supplemental wages, and
        New York City residents pay a further <strong>4.25%</strong>{" "}
        (New York employees who have not yet hit the annual cap
        also see a small Paid Family Leave deduction — 0.432% of
        gross wages in 2026, capped at $411.91 for the year — which
        is not in the table below). Texas, Florida, Washington, and
        the other no-income-tax
        states take nothing at this step.
      </p>
      <Table
        headers={[
          "State",
          "State withholding",
          "You keep of $5,000",
          "You keep of $10,000",
        ]}
        rows={[
          ["Texas / Florida / Washington", "$0", "$3,517.50", "$7,035.00"],
          [
            "California (10.23% + 1.3% SDI)",
            "−$576.50 / −$1,153.00",
            "$2,941.00",
            "$5,882.00",
          ],
          [
            "New York State (11.70%)",
            "−$585.00 / −$1,170.00",
            "$2,932.50",
            "$5,865.00",
          ],
          [
            "New York City (11.70% + 4.25%)",
            "−$797.50 / −$1,595.00",
            "$2,720.00",
            "$5,440.00",
          ],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        So a New York City employee keeps barely{" "}
        <strong>54.4%</strong> of a bonus check on the day it
        arrives. That is withholding, not final tax — New York&apos;s
        11.70% is the state&apos;s top withholding rate, so most
        residents get a chunk of it back when they file their state
        return. For your own state&apos;s rules, start from its{" "}
        <Link
          href="/california-paycheck-calculator"
          className="font-semibold text-blue-600 hover:underline"
        >
          California
        </Link>
        ,{" "}
        <Link
          href="/new-york-paycheck-calculator"
          className="font-semibold text-blue-600 hover:underline"
        >
          New York
        </Link>
        , or{" "}
        <Link
          href="/texas-paycheck-calculator"
          className="font-semibold text-blue-600 hover:underline"
        >
          Texas
        </Link>{" "}
        paycheck calculator page, and use the custom-rate option in
        the bonus tax calculator above for any other state.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Flat 22% vs the aggregate method
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        If your federal withholding on a bonus came out above 22%,
        your employer probably used the aggregate method. Here is
        what it does to a concrete case. Say you earn{" "}
        <strong>$78,000 a year</strong>, paid biweekly —{" "}
        <strong>$3,000 a paycheck</strong> — and you receive a{" "}
        <strong>$5,000 bonus</strong>. Under the flat method, federal
        withholding on the bonus is simply 22% × $5,000 ={" "}
        <strong>$1,100</strong>.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Under the aggregate method, payroll adds the bonus to your
        regular paycheck — $3,000 + $5,000 = $8,000 — and figures
        withholding as if you earned $8,000 every two weeks, which
        annualizes to $208,000. The withholding tables treat that as
        a high earner&apos;s paycheck, deep into the 24% bracket.
        Payroll then subtracts the tax on your regular $3,000
        paycheck alone and withholds the rest from the bonus.
        Approximating the Publication 15-T tables with the 2026
        single-filer brackets and the $16,100 standard deduction,
        that comes to roughly <strong>$1,166</strong> withheld from
        the bonus — about <strong>$66 more</strong> than the flat
        method, on top of the same Social Security and Medicare.
      </p>
      <Table
        headers={["", "Flat 22% method", "Aggregate method (approx.)"]}
        rows={[
          ["Federal withheld from $5,000 bonus", "$1,100", "≈ $1,166"],
          ["Effective federal rate on the bonus", "22.0%", "≈ 23.3%"],
          ["Who chooses", "Your employer", "Your employer"],
          ["Your W-4 matters?", "No", "Yes — it drives the tables"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        The aggregate figure is an approximation, labelled as such:
        real payroll uses the Publication 15-T tables with your exact
        Form W-4, pre-tax deductions, and rounding, so your number
        will differ by a few dollars. The direction is the point.
        The aggregate method annualizes a one-off payment, so it
        systematically over-withholds relative to your real tax —
        which is exactly why the flat 22% exists as the alternative.
        Neither method changes what you ultimately owe. Both are
        prepayments, trued up on your return.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Withholding is not your tax: the refund (or bill) at filing
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        On your tax return there is no bonus line. The bonus is added
        to your salary, the standard deduction comes off, and the
        2026 brackets apply to the total. So the real tax on your
        bonus is your <strong>marginal rate</strong> — the bracket
        your last dollars fall into — and whether the 22% was too
        much or too little depends entirely on which side of 22% that
        rate sits.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>Over-withheld:</strong> a single filer earning
        $60,000 who gets a $5,000 bonus. Taxable income rises from
        $43,900 to $48,900 after the $16,100 standard deduction —
        entirely inside the 12% bracket (which runs to $50,400 of
        taxable income for single filers in 2026). The actual extra
        federal tax on the bonus is 12% × $5,000 ={" "}
        <strong>$600</strong>. The employer withheld{" "}
        <strong>$1,100</strong>. That <strong>$500 difference</strong>{" "}
        comes back as part of the refund. This is the most common
        bonus experience in America: a disappointing check in
        December, a quiet correction the following spring.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        <strong>Under-withheld:</strong> a single filer earning
        $120,000 who gets a $10,000 bonus. Taxable income rises from
        $103,900 to $113,900, crossing from the 22% bracket into the
        24% bracket at $105,700. The actual extra tax is{" "}
        <strong>$2,364</strong> — an effective 23.64% on the bonus —
        against <strong>$2,200</strong> withheld. That worker owes
        an extra <strong>$164</strong> at filing, before anything
        else on the return is considered. Higher earners should
        expect the flat 22% to undershoot and plan for it, rather
        than treating the full bonus check as spendable.
      </p>
      <Table
        headers={[
          "Single filer, 2026",
          "Withheld at 22%",
          "Actual extra tax",
          "Settled at filing",
        ]}
        rows={[
          [
            "$60,000 salary + $5,000 bonus (12% bracket)",
            "$1,100",
            "$600",
            "$500 back",
          ],
          [
            "$120,000 salary + $10,000 bonus (22%→24%)",
            "$2,200",
            "$2,364",
            "$164 owed",
          ],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        You do not have to wait for filing season to fix either
        direction. The flat 22% itself is untouchable — your Form
        W-4 does not control it — but the withholding on your{" "}
        <em>regular</em> paychecks is yours to adjust. Over-withheld
        on the bonus? A new Form W-4 with a larger amount in Step
        4(b), the deductions step, reduces withholding from your
        remaining paychecks and hands the money back early.
        Under-withheld? Step 4(c) adds a fixed extra amount to every
        paycheck. The IRS Tax Withholding Estimator does this math
        properly, and IRS Publication 505 explains the supplemental
        wage rules from the employee&apos;s side. Just remember to
        revisit the W-4 in January, or next year&apos;s withholding
        will be calibrated for a bonus that already happened.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        One more lever, if your plan allows it: deferring part of
        the bonus into a pre-tax 401(k). Elective deferrals are not
        subject to income tax withholding when deferred, so a 20%
        deferral from a $5,000 bonus takes $1,000 out of the amount
        the 22% applies to. Social Security and Medicare still apply
        to the full $5,000 — pre-tax treatment covers income tax
        only — and whether bonuses are even eligible compensation,
        and whether you must elect before the bonus is paid, depends
        on your plan&apos;s rules. Ask HR before the payout date, not
        after.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        December bonus or January bonus: which tax year?
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Year-end bonuses raise a timing question every December, and
        the rule is simpler than most people expect:{" "}
        <strong>a bonus is taxed in the year it is paid, not the
        year you earned it.</strong> A bonus deposited on December 30,
        2026 is 2026 income on your 2026 W-2. The same bonus
        announced in December but deposited on January 5, 2027 is
        2027 income. For most workers with a similar salary in both
        years, the total tax over the two years is nearly identical —
        the bonus simply lands in a different annual bucket. Timing
        starts to matter when the two years look different: a big
        raise, a job change, a year already over the Social Security
        wage base, or a bracket boundary the bonus would cross in
        one year but not the other.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        What you cannot do is choose the year yourself by sitting on
        the money. Under the constructive receipt rule (Treasury
        Regulation §1.451-2), income credited to your account, set
        apart for you, or otherwise made available without
        substantial restrictions is taxed in that year even if you
        never touch it. A bonus check ready for pickup on December
        30 that you collect on January 2 is December income. The pay
        date your employer sets controls the year; your preference
        does not.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        A related December effect is worth knowing before you
        compare offers or plan spending: a bonus paid late in the
        year, after your wages have already passed the $184,500
        Social Security wage base, arrives with no Social Security
        tax withheld at all — 6.2% more of it in your hand than the
        same bonus paid in March. The identical bonus paid in
        January, when the wage base resets, has the full 6.2% taken
        out again. Same bonus, same employer, different month,
        different check.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        How the bonus tax calculator works (and how to do it by
        hand)
      </h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-slate-600">
        <li className="leading-relaxed">
          <strong>Federal income tax:</strong> bonus × 22%. (37% only
          on supplemental wages above $1 million from one employer in
          the year.)
        </li>
        <li className="leading-relaxed">
          <strong>Social Security:</strong> bonus × 6.2%, but only on
          the part that keeps your year-to-date wages at or below
          $184,500. Already past it? Zero.
        </li>
        <li className="leading-relaxed">
          <strong>Medicare:</strong> bonus × 1.45%, plus 0.9% on any
          part that takes your wages from this employer past
          $200,000.
        </li>
        <li className="leading-relaxed">
          <strong>State:</strong> bonus × your state&apos;s
          supplemental rate — 10.23% in California (plus 1.3% SDI),
          11.70% in New York State, 0% in Texas — or your
          state&apos;s regular withholding if it has no flat bonus
          rate.
        </li>
        <li className="leading-relaxed">
          <strong>Subtract the total from the bonus.</strong> That is
          your check. Then compare the 22% against your marginal
          bracket to know whether a refund or a bill is coming at
          filing.
        </li>
      </ol>
      <p className="mt-3 leading-relaxed text-slate-600">
        The bonus tax calculator at the top of this guide does those
        five steps for you. For everything else on your paycheck —
        how the bonus lines sit next to your regular withholding,
        deductions, and year-to-date totals — read{" "}
        <Link
          href="/blog/how-to-read-a-pay-stub"
          className="font-semibold text-blue-600 hover:underline"
        >
          how to read a pay stub
        </Link>
        , and run your regular pay through the{" "}
        <Link
          href="/#calculator"
          className="font-semibold text-blue-600 hover:underline"
        >
          paycheck calculator
        </Link>{" "}
        to find the marginal rate your bonus will really be taxed at.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Frequently asked questions
      </h2>
      <div className="mt-6">
        <FaqAccordion faqs={faqs} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Sources &amp; methodology
      </h2>
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm leading-relaxed text-slate-600">
          All figures are tax year 2026. The 22% flat rate, the
          aggregate method, the mandatory 37% above $1 million of
          supplemental wages, and the rule that supplemental wages
          remain subject to Social Security and Medicare tax are from
          IRS Publication 15 (2026), section 7; the aggregate-method
          estimate approximates the Publication 15-T withholding
          tables using the 2026 single-filer brackets and $16,100
          standard deduction from Rev. Proc. 2025-32, and is labelled
          approximate wherever it appears. The 6.2% Social Security
          rate, $184,500 wage base, 1.45% Medicare rate, and 0.9%
          Additional Medicare Tax withholding above $200,000 are IRS
          Topic No. 751 and Publication 15, section 9. California&apos;s
          10.23% bonus rate and 1.3% SDI rate are the EDD
          Employer&apos;s Guide (DE 44) for 2026; New York&apos;s
          11.70% state and 4.25% New York City supplemental rates are
          NYS-50-T-NYS and NYS-50-T-NYC. The December/January timing
          rule is the constructive receipt regulation, 26 CFR
          §1.451-2. Every worked example is hand-computed from those
          rates: $5,000 × 22% = $1,100; $5,000 × 6.2% = $310;
          $5,000 × 1.45% = $72.50; $5,000 − $1,482.50 = $3,517.50.
          This guide will be refreshed for tax year 2027 when the
          site&apos;s figures roll over in January.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed">
          <li>
            <a href="https://www.irs.gov/publications/p15" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Publication 15, Employer&apos;s Tax Guide — section 7, Supplemental Wages
            </a>{" "}
            — flat 22% method, aggregate method, mandatory 37% above $1 million
          </li>
          <li>
            <a href="https://www.irs.gov/publications/p505" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Publication 505, Tax Withholding and Estimated Tax
            </a>{" "}
            — supplemental wages from the employee&apos;s side; adjusting Form W-4
          </li>
          <li>
            <a href="https://www.irs.gov/taxtopics/tc424" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Topic No. 424, 401(k) Plans
            </a>{" "}
            — elective deferrals escape income tax withholding, not Social Security and Medicare
          </li>
          <li>
            <a href="https://www.irs.gov/pub/irs-pdf/p15b.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Publication 15-B (2026)
            </a>{" "}
            — confirms the supplemental withholding rate remains 22% (37% over $1 million)
          </li>
          <li>
            <a href="https://www.ssa.gov/oact/cola/cbb.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              Social Security Administration, Contribution and Benefit Base
            </a>{" "}
            — the $184,500 Social Security wage base for 2026
          </li>
          <li>
            <a href="https://edd.ca.gov/en/payroll_taxes/rates_and_withholding/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              California EDD, Payroll Tax Rates and Withholding
            </a>{" "}
            — California&apos;s 10.23% bonus withholding rate and 1.3% SDI rate
          </li>
          <li>
            <a href="https://www.tax.ny.gov/bus/wt/wtidx.htm" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              New York State Tax Department, Withholding Tax
            </a>{" "}
            — New York&apos;s 11.70% state and 4.25% New York City supplemental withholding rates
          </li>
        </ul>
        {/* Maintenance: refresh all 2026 figures (wage base, SDI, state supplemental rates) with the January 2027 rollover. */}
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Last reviewed: December 19, 2026. All figures are estimates
          for informational purposes only and are not tax, legal, or
          financial advice. See the{" "}
          <Link href="/disclaimer" className="font-semibold text-blue-600 hover:underline">
            Disclaimer
          </Link>
          .
        </p>
      </div>

      <div className="mt-10 rounded-2xl bg-navy-950 p-6 text-white">
        <p className="text-xl font-extrabold tracking-tight">
          See the paycheck behind the bonus
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">
          Your bonus is withheld at 22%, but it is taxed at your
          marginal rate. Run your regular salary through the paycheck
          calculator to see your bracket, your take-home pay, and
          whether that 22% is coming back to you at filing time.
        </p>
        <Link
          href="/#calculator"
          className="mt-4 inline-block rounded-full bg-white px-5 py-3 text-sm font-extrabold text-navy-900 shadow-lg transition hover:bg-beam-100"
        >
          Calculate my paycheck →
        </Link>
      </div>
    </>
  );
}
