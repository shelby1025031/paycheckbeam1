import Link from "next/link";
import FaqAccordion, { type FaqItem } from "@/components/FaqAccordion";
import TaxBracketWidget from "@/components/TaxBracketWidget";

const faqs: FaqItem[] = [
  {
    q: "What are the 2027 tax brackets?",
    a: "The seven federal rates stay the same — 10%, 12%, 22%, 24%, 32%, 35%, and 37% — but every threshold moves up about 3.2% for inflation. For a single filer in 2027, the 10% bracket covers taxable income up to $12,800, 12% runs to $52,025, 22% to $109,125, 24% to $208,325, 32% to $264,550, 35% to $661,375, and 37% applies above that. Married filing jointly thresholds are exactly double the single thresholds through the 32% bracket, then narrow at the top: the 37% rate starts above $793,650. These are the IRS figures in Revenue Procedure 2026-35, announced November 5, 2026 in IR-2026-133.",
  },
  {
    q: "What is the standard deduction for 2027?",
    a: "$16,600 for single filers and married filing separately, $33,200 for married filing jointly, and $24,925 for heads of household. That is up $500, $1,000, and $775 from 2026. If you are 65 or older, or blind, add $1,700 per condition — $2,100 if you are unmarried and not a surviving spouse. So a single filer who is 65 gets an $18,700 standard deduction in 2027 ($16,600 + $2,100). Separately, the temporary enhanced deduction for seniors adds up to $6,000 per person age 65 or older for 2025 through 2028, whether you itemize or not, phasing out above $75,000 of modified AGI ($150,000 joint) — it is not part of the standard deduction.",
  },
  {
    q: "Do the 2027 brackets apply to the tax return I file in early 2027?",
    a: "No — and this is the most common mix-up. The return you file in early 2027 covers tax year 2026, so it uses the 2026 brackets and the 2026 standard deduction ($16,100 single). The 2027 figures in this guide apply to income you earn during 2027, reported on the return you file in 2028. The one place they touch you sooner is withholding: your employer switches to the 2027 withholding tables for wages paid in 2027, so your January paychecks already reflect the new numbers.",
  },
  {
    q: "Can a raise push me into a higher bracket and leave me with less money?",
    a: "No. Brackets are marginal: only the dollars above a threshold are taxed at the higher rate. A single filer with $52,025 of taxable income in 2027 owes $5,987. Earn $1,000 more and only that $1,000 is taxed at 22% instead of 12% — the bill becomes $6,207, so you keep $780 of the raise before payroll and state taxes. The bracket structure alone never makes an extra dollar cost more than a dollar in federal income tax. Credits or deductions that phase out as income rises can take back part of a raise, but that is the phaseout working, not the bracket.",
  },
  {
    q: "What is the difference between my marginal rate and my effective rate?",
    a: "Your marginal rate is the rate on your last dollar of taxable income — the bracket you are 'in'. Your effective rate is your total federal income tax divided by your total income, and it is always lower, because the standard deduction shelters the first chunk and the early brackets tax the next chunks at 10% and 12%. A single filer earning $100,000 in 2027 is in the 22% bracket, but owes $12,889.50 of federal income tax — an effective rate of 12.89% of the salary. When someone says they are 'in the 22% bracket', they do not pay 22% of everything.",
  },
  {
    q: "What changed for the child tax credit in 2027?",
    a: "The maximum child tax credit rises to $2,300 per qualifying child under age 17 for 2027, up $100 from 2026, and the refundable portion rises to $1,800, also up $100. It begins to phase out above $200,000 of modified AGI, or $400,000 married filing jointly. The credit reduces your tax after the brackets have done their work, and the refundable part can come back to you even if it takes your tax below zero, subject to the earned-income formula. Through withholding it belongs in Step 3 of Form W-4 — the final 2027 form, posted December 18, 2026, uses $2,300 per qualifying child under 17.",
  },
  {
    q: "We both work. How do the 2027 brackets apply to a two-income couple?",
    a: "On a joint return your incomes stack into one set of brackets: $33,200 standard deduction, 12% up to $104,050 of taxable income, 22% to $218,250. A couple earning $100,000 together owes $7,504 of federal income tax for 2027 before credits, versus $7,640 under 2026 figures. The trap is withholding, not the brackets: if each employer withholds as if that paycheck were the household's only income, you can be under-withheld, which is what Step 2 of Form W-4 (multiple jobs / spouse works) exists to fix. The child tax credit phaseout also uses combined income: $400,000 joint. And Additional Medicare Tax is figured on combined wages above $250,000 joint, even though each employer only starts withholding it above $200,000 paid by that employer.",
  },
  {
    q: "Do I need to file a new W-4 for the 2027 brackets?",
    a: "Not because of the brackets alone. Your employer applies the 2027 withholding tables automatically to wages paid in 2027, and a W-4 already on file stays in effect. File a new one if your life changed — marriage, a new child, a second job, a spouse starting or stopping work — or if last year's refund or balance due was far from zero and you want withholding closer to the real bill. The IRS Tax Withholding Estimator works out the Step 3 and Step 4 amounts.",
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

export default function TaxBrackets2027() {
  return (
    <>
      <p className="mt-6 leading-relaxed text-slate-600">
        The <strong>2027 tax brackets</strong> keep the same seven federal
        rates — 10% up to 37% — but every threshold moves up about 3.2% for
        inflation, and the standard deduction rises to{" "}
        <strong>$16,600 single</strong> and <strong>$33,200 married filing
        jointly</strong>. The IRS published the figures on November 5, 2026
        in Revenue Procedure 2026-35 (news release IR-2026-133). They apply
        to income you earn in 2027 — the return you file in 2028 — and to
        the withholding in your 2027 paychecks. This guide gives you every
        bracket table by filing status, the standard deduction including
        the 65-and-blind additions, what actually changes in a paycheck at
        $40,000 to $150,000 of single salary, plus married-joint
        worked examples, and the two ideas that make brackets
        stop being confusing: marginal versus effective rate, and why
        moving into a higher tax bracket alone can never leave you with
        less take-home pay.
      </p>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-sm font-extrabold uppercase tracking-wide text-slate-700">
          Short answer
        </p>
        <p className="mt-2 leading-relaxed text-slate-700">
          Under the 2027 federal tax brackets, a single filer pays 10% on taxable income up to{" "}
          <strong>$12,800</strong>, 12% to <strong>$52,025</strong>, 22% to{" "}
          <strong>$109,125</strong>, 24% to <strong>$208,325</strong>, 32%
          to <strong>$264,550</strong>, 35% to <strong>$661,375</strong>,
          and 37% above that. The standard deduction is{" "}
          <strong>$16,600 single / $33,200 joint / $24,925 head of
          household</strong>. A single filer on a $78,000 salary owes{" "}
          <strong>$8,049.50</strong> of federal income tax for 2027 — in
          the 22% bracket, but an effective rate of just{" "}
          <strong>10.32%</strong> of the salary, and $280.50 less than the
          same salary cost under the 2026 figures.
        </p>
      </div>

      <TaxBracketWidget />

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-3xl font-extrabold text-slate-900">$16,600</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            2027 standard deduction, single and married filing separately
            (up $500 from 2026)
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-3xl font-extrabold text-slate-900">10–37%</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            The seven marginal rates are unchanged; only the thresholds
            moved, about 3.2% wider
          </p>
        </div>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
          <p className="text-3xl font-extrabold text-red-700">$192,300</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            2027 Social Security wage base, up from $184,500 — a higher cap that can raise Social Security tax for high earners later in the year
          </p>
        </div>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        2027 federal tax brackets by filing status
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Brackets apply to <strong>taxable income</strong>, not to your
        salary. Roughly: start with pay and other income, subtract pre-tax
        payroll deductions such as traditional 401(k) contributions and
        cafeteria-plan premiums, then above-the-line adjustments, to reach
        adjusted gross income; then subtract the standard deduction (or
        itemized deductions) and any additional deductions that apply. That distinction is where most bracket confusion starts: a
        single filer earning $68,625 does not touch the 22% bracket at all,
        because $68,625 − $16,600 = $52,025 of taxable income is exactly
        the top of the 12% band. The tables below are the §1 rate schedules
        from Rev. Proc. 2026-35, section 3.01.
      </p>

      <h3 className="mt-6 text-xl font-bold text-slate-900">
        Single filers
      </h3>
      <Table
        headers={["Rate", "Taxable income"]}
        rows={[
          ["10%", "Up to $12,800"],
          ["12%", "Over $12,800 to $52,025"],
          ["22%", "Over $52,025 to $109,125"],
          ["24%", "Over $109,125 to $208,325"],
          ["32%", "Over $208,325 to $264,550"],
          ["35%", "Over $264,550 to $661,375"],
          ["37%", "Over $661,375"],
        ]}
      />

      <h3 className="mt-6 text-xl font-bold text-slate-900">
        Married filing jointly (and qualifying surviving spouses)
      </h3>
      <Table
        headers={["Rate", "Taxable income"]}
        rows={[
          ["10%", "Up to $25,600"],
          ["12%", "Over $25,600 to $104,050"],
          ["22%", "Over $104,050 to $218,250"],
          ["24%", "Over $218,250 to $416,650"],
          ["32%", "Over $416,650 to $529,100"],
          ["35%", "Over $529,100 to $793,650"],
          ["37%", "Over $793,650"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        Joint thresholds are exactly double the single ones through the 32%
        bracket, then stop doubling: the 35% band ends at $793,650 joint
        versus $661,375 single, which is where the so-called marriage
        penalty still lives for very high earners.
      </p>

      <h3 className="mt-6 text-xl font-bold text-slate-900">
        Head of household
      </h3>
      <Table
        headers={["Rate", "Taxable income"]}
        rows={[
          ["10%", "Up to $18,250"],
          ["12%", "Over $18,250 to $69,650"],
          ["22%", "Over $69,650 to $109,100"],
          ["24%", "Over $109,100 to $208,300"],
          ["32%", "Over $208,300 to $264,550"],
          ["35%", "Over $264,550 to $661,350"],
          ["37%", "Over $661,350"],
        ]}
      />

      <p className="mt-3 leading-relaxed text-slate-600">
        Head of household is generally for an unmarried taxpayer who pays
        more than half the cost of keeping up a home for a qualifying
        person, such as a child or other dependent relative. It sits
        between single and joint: wider early brackets and a $24,925
        standard deduction, so a head of household can earn up to{" "}
        <strong>$94,575</strong> of salary ($69,650 + $24,925) before any
        dollar is taxed at 22% — versus $68,625 single.
      </p>

      <h3 className="mt-6 text-xl font-bold text-slate-900">
        Married filing separately
      </h3>
      <Table
        headers={["Rate", "Taxable income"]}
        rows={[
          ["10%", "Up to $12,800"],
          ["12%", "Over $12,800 to $52,025"],
          ["22%", "Over $52,025 to $109,125"],
          ["24%", "Over $109,125 to $208,325"],
          ["32%", "Over $208,325 to $264,550"],
          ["35%", "Over $264,550 to $396,825"],
          ["37%", "Over $396,825"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        Separate filers get the single thresholds through the 32% bracket,
        but the 35% band ends at{" "}
        <strong>$396,825</strong>, exactly half the joint figure, with 37%
        above it. Filing separately also halves or eliminates several
        credits, which is why it rarely wins for couples; it exists mainly
        for liability protection and a handful of student-loan and medical
        expense situations. One trap: if your spouse itemizes on a separate return, your standard deduction is $0 — you must itemize too, even if your itemized deductions are small. The $6,000 enhanced senior deduction is also unavailable married filing separately; married couples must file jointly to claim it.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The 2027 standard deduction
      </h2>
      <Table
        headers={["Filing status", "2026", "2027", "Increase"]}
        rows={[
          ["Single", "$16,100", "$16,600", "+$500"],
          ["Married filing jointly", "$32,200", "$33,200", "+$1,000"],
          ["Head of household", "$24,150", "$24,925", "+$775"],
          ["Married filing separately", "$16,100", "$16,600", "+$500"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        Two additions ride on top of those amounts. If you are{" "}
        <strong>65 or older</strong> at the end of 2027, or{" "}
        <strong>blind</strong>, add <strong>$1,700</strong> for each
        condition — or <strong>$2,100</strong> each if you are unmarried
        and not a surviving spouse. A single filer who is both 65 and blind
        therefore gets $16,600 + $2,100 + $2,100 = $20,800. And if someone
        else can claim you as a <strong>dependent</strong>, your standard
        deduction is capped at the greater of $1,400 or $500 plus your
        earned income, and never more than the regular basic standard
        deduction for your filing status. Personal exemptions stay at
        zero, as they have since 2018.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Do not confuse the aged-or-blind addition with the{" "}
        <strong>enhanced deduction for seniors</strong>: a separate,
        temporary deduction of up to <strong>$6,000 per person age 65 or
        older</strong> ($12,000 joint if both spouses qualify) for tax
        years <strong>2025 through 2028</strong>, created by the One Big
        Beautiful Bill Act. It stacks on top of the standard deduction
        and the §63(f) aged-or-blind addition, applies whether you
        itemize or not, and phases out above $75,000 of modified AGI
        ($150,000 joint). A single 65-year-old under that line could
        shelter $16,600 + $2,100 + $6,000 = $24,700 before brackets
        apply.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        The standard deduction is also the reason your first dollars of
        salary are taxed at 0%. A single filer can earn $16,600 in 2027 and
        owe no federal income tax at all (though 7.65% Social Security and
        Medicare taxes still apply from dollar one of W-2 wages); the 10%
        bracket only starts on
        dollar $16,601. When you read your{" "}
        <Link
          href="/blog/how-to-read-a-pay-stub"
          className="font-semibold text-blue-600 hover:underline"
        >
          pay stub
        </Link>
        , the withholding tables have already spread that $16,600 across
        your paychecks — it is why federal withholding on a modest salary
        looks so much smaller than the bracket rates suggest.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        Marginal rate versus effective rate: the only two numbers that
        matter
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Your <strong>marginal rate</strong> is the rate on your next dollar
        of taxable income. It is the number that prices a raise, a bonus,
        or a Roth conversion. Your <strong>effective rate</strong> is total
        federal income tax divided by total income — what you actually
        paid on average. Because the standard deduction shelters the first
        chunk and the 10% and 12% brackets tax the next chunks cheaply, the
        effective rate is always well below the marginal rate for wage
        earners. Here is the gap at five salaries, single filer, standard
        deduction, 2027 figures, computed bracket by bracket:
      </p>
      <Table
        headers={[
          "Salary (single)",
          "Taxable income",
          "Federal tax 2027",
          "Marginal rate",
          "Effective rate",
        ]}
        rows={[
          ["$40,000", "$23,400", "$2,552.00", "12%", "6.38%"],
          ["$60,000", "$43,400", "$4,952.00", "12%", "8.25%"],
          ["$78,000", "$61,400", "$8,049.50", "22%", "10.32%"],
          ["$100,000", "$83,400", "$12,889.50", "22%", "12.89%"],
          ["$150,000", "$133,400", "$24,375.00", "24%", "16.25%"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        Step by step for the $78,000 row: taxable income is $78,000 −
        $16,600 = $61,400. The first $12,800 is taxed at 10% = $1,280.
        The next $39,225 (up to $52,025) is taxed at 12% = $4,707. Only
        the remaining $9,375 is taxed at 22% = $2,062.50. Total $1,280 +
        $4,707 + $2,062.50 = <strong>$8,049.50</strong> — a 22% marginal
        rate, a 10.32% effective rate.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Read the $100,000 row slowly, because it kills the most expensive
        myth in personal finance. That worker is &ldquo;in the 22%
        bracket&rdquo; and pays 12.89% of salary in federal income tax. If
        they get a $5,000 raise, the raise is taxed at 22% — $1,100 of
        federal tax, $3,900 kept before payroll and state taxes — not their whole
        salary re-taxed at some higher rate. Crossing a threshold only
        changes the price of the dollars above it. The same logic prices a
        bonus: it stacks on top of salary at the marginal rate, whatever
        the flat 22% withholding suggested, as our{" "}
        <Link
          href="/blog/bonus-tax-calculator"
          className="font-semibold text-blue-600 hover:underline"
        >
          bonus tax guide
        </Link>{" "}
        works through line by line. Overtime is similar: it is generally withheld at your marginal rate and reconciled on the return, and for 2025 through 2028 qualified overtime may also qualify for the §225 deduction of up to $12,500 ($25,000 joint) for the premium half — claimed on your tax return rather than automatically excluded from
        payroll withholding — although you can account for the expected
        deduction in advance on Form W-4 Step 4(b) so withholding
        reflects it during the year (IRS FS-2026-13).
      </p>

      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">
        <p className="text-sm font-extrabold uppercase tracking-wide text-red-700">
          ⚠ The common mistake
        </p>
        <p className="mt-2 leading-relaxed text-slate-700">
          <strong>A raise cannot make you poorer through the brackets alone.</strong>{" "}
          Only the dollars above a threshold pay the higher rate. Single
          filer, $52,025 of taxable income: tax $5,987. Add $1,000: tax
          $6,207. You paid $220 more federal income tax and kept $780 more before payroll and state taxes. Turning down a
          raise, overtime, or a bonus &ldquo;to stay in my bracket&rdquo;
          usually means giving up money for nothing — the bracket is a staircase, not a cliff. Phaseouts of credits or deductions can claw back part of a raise, so check those, but they are a separate mechanism.
        </p>
      </div>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        2026 versus 2027: what the inflation adjustment is worth
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Nothing about the rates changed. What changed is where each rate
        starts, plus the standard deduction — together worth a small,
        automatic tax cut at the same salary. Single filer, standard
        deduction, same salary both years:
      </p>
      <Table
        headers={[
          "Salary (single)",
          "Federal tax 2026",
          "Federal tax 2027",
          "You keep extra",
          "Per biweekly paycheck",
        ]}
        rows={[
          ["$40,000", "$2,620.00", "$2,552.00", "$68.00", "$2.62"],
          ["$60,000", "$5,020.00", "$4,952.00", "$68.00", "$2.62"],
          ["$78,000", "$8,330.00", "$8,049.50", "$280.50", "$10.79"],
          ["$100,000", "$13,170.00", "$12,889.50", "$280.50", "$10.79"],
          ["$150,000", "$24,734.00", "$24,375.00", "$359.00", "$13.81"],
        ]}
      />
      <p className="mt-3 leading-relaxed text-slate-600">
        Be honest about the size: this is coffee money per paycheck, not a
        windfall. Its real job is defensive — without the adjustment,
        inflation alone would push the same real income into higher
        brackets year after year, a stealth tax increase economists call
        bracket creep. The 3.2% widening keeps the tax on a
        cost-of-living-sized raise roughly flat. The threshold moves that
        matter most to paycheck earners: the 22% bracket now starts at
        $52,025 of taxable income instead of $50,400, so a single filer
        needs a salary above $68,625 before any dollar is taxed at 22% — in 2026 that line was $66,500 of salary ($50,400 + $16,100). Married filing jointly, a $100,000 household salary owes $7,504 for 2027 versus $7,640 for 2026, keeping $136 more, about $5.23 per biweekly paycheck; at $150,000 joint the tax is $14,779 for 2027 versus $15,340 for
        2026, a saving of $561, about $21.58 per biweekly paycheck.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        What the 2027 brackets do to your paycheck
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Withholding is where brackets meet your bank account. For wages
        paid in 2027, your employer uses the IRS Publication 15-T
        withholding tables built on these brackets and the $16,600 /
        $33,200 standard deduction, adjusted by whatever you put on Form
        W-4. You do not need to file a new W-4 for the bracket change
        itself — the tables update on the employer&apos;s side, and the
        first January paycheck simply withholds a little less at the same
        salary: about $2.62 less per biweekly check at $60,000 single,
        $10.79 less at $78,000 to $100,000, per the table above. Small,
        automatic, and easy to miss next to January&apos;s other changes.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        Three January changes can swamp the bracket adjustment. First,
        Social Security withholding itself: the 6.2% tax restarts on
        January 1 for everyone, because the wage-base cap resets each
        calendar year — high earners who hit the cap in late 2026 and saw
        6.2% disappear from their paychecks will see it return in
        January, and that reset, not the brackets, is usually the main
        federal payroll increase in a January paycheck. The{" "}
        <strong>wage base rising to $192,300</strong> is a separate,
        later-year effect: it only matters once 2027 wages pass the old
        $184,500 line, adding up to $483.60 a year more Social Security
        tax at the very top, for a maximum employee Social Security tax
        of $11,922.60 in 2027. Second,{" "}
        <strong>state taxes do not follow the federal brackets</strong>:
        states set their own rates, brackets, and standard deductions,
        several changed for 2027, and nine states have no wage income tax
        at all — the same $78,000 salary keeps very different amounts in
        <Link href="/texas-paycheck-calculator" className="font-semibold text-blue-600 hover:underline">Texas</Link>{" "}
        and{" "}
        <Link href="/california-paycheck-calculator" className="font-semibold text-blue-600 hover:underline">California</Link>
        , which is what the state pages on this site model. Third, your own elections reset: 401(k) contribution rates,
        health premiums, and HSA or FSA amounts often change in January
        and move take-home pay far more than $10.79. If your first 2027
        paycheck looks wrong, check those three before blaming the
        brackets — and our{" "}
        <Link
          href="/blog/how-to-calculate-overtime-pay"
          className="font-semibold text-blue-600 hover:underline"
        >
          overtime guide
        </Link>{" "}
        walks through how extra hours are withheld on your paycheck and
        reconciled with the 2025–2028 §225 overtime deduction at tax
        time.
      </p>
      <p className="mt-3 leading-relaxed text-slate-600">
        One timing warning. As of this guide&apos;s December 25, 2026
        review, PaycheckBeam&apos;s main calculator still models 2026 and
        updates to the 2027 federal figures on January 1, 2027. The widget
        at the top of this guide already runs the verified 2027 brackets,
        so use it for 2027 estimates and the main calculator for a 2026
        paycheck. Either way, withholding
        is a prepayment, not the bill: the real 2027 tax is settled on the
        return you file in 2028.
      </p>

      <h2 className="mt-10 text-2xl font-bold text-slate-900">
        The other 2027 numbers worth knowing
      </h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        Rev. Proc. 2026-35 adjusted dozens of provisions, and related IRS notices set retirement and HSA limits. Key 2027 inflation adjustments beyond the rate tables:
      </p>
      <ul className="mt-4 list-disc space-y-3 pl-5 text-slate-600">
        <li className="leading-relaxed">
          <strong>Child tax credit:</strong> maximum $2,300 per qualifying
          child under age 17, refundable portion $1,800 — both up $100.
          It begins to phase out above $200,000 of modified AGI ($400,000
          joint) and comes off your tax after the brackets, dollar for
          dollar.
        </li>
        <li className="leading-relaxed">
          <strong>Capital gains:</strong> for long-term gains and
          qualified dividends, the 0% rate can apply up to $51,050 of
          taxable income single, $102,100 joint, $68,350 head of
          household, $51,050 married filing separately; the 15% rate up
          to $563,200 / $633,600 / $598,400 / $316,800 respectively, 20%
          above. Short-term gains are taxed as ordinary income. High earners
          may also owe the 3.8% Net Investment Income Tax once modified AGI
          exceeds $200,000 single ($250,000 joint, $125,000 separate), on
          the lesser of net investment income or the amount above that
          threshold.
        </li>
        <li className="leading-relaxed">
          <strong>Medicare:</strong> 1.45% uncapped, plus 0.9% Additional
          Medicare Tax. Employers must withhold the extra 0.9% on wages
          above $200,000 paid by that employer, but the tax itself is
          figured on the return above $200,000 single/head of household,
          $250,000 joint, or $125,000 married filing separately — so
          withholding and liability can differ, especially for
          two-income couples. (Social Security wage base: see the
          paycheck section above.)
        </li>
        <li className="leading-relaxed">
          <strong>Estate and gift:</strong> basic estate exclusion
          $15,480,000 for deaths in 2027; annual gift exclusion $20,000
          per recipient, up from $19,000.
        </li>
        <li className="leading-relaxed">
          <strong>Earned income credit:</strong> maximum $8,496 with three
          or more qualifying children, up from $8,231.
        </li>
        <li className="leading-relaxed">
          <strong>Health FSA:</strong> salary-reduction limit $3,500,
          carryover up to $700 where the plan allows it.
        </li>
      </ul>
      <p className="mt-3 leading-relaxed text-slate-600">
        Retirement and HSA limits are announced separately: for 2027 the
        401(k) employee deferral limit is <strong>$25,500</strong> (plus
        $8,500 catch-up at 50+, $11,750 at ages 60–63), the IRA limit
        is <strong>$7,500</strong>, unchanged from 2026 (plus $1,100 at 50+), and HSA limits
        are <strong>$4,500 self-only / $9,000 family</strong> (IRS
        IR-2026-136 / Notice 2026-66; Rev. Proc. 2026-24). A pre-tax
        401(k) dollar escapes federal income tax at your marginal rate —
        if the whole $100 would otherwise be taxed in the 22% bracket,
        deferring it saves $22 of federal tax now — while Social
        Security and Medicare generally still apply to 401(k) deferrals.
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
          All 2027 federal bracket, standard deduction, capital gains,
          child tax credit, earned income credit, health FSA, and
          estate/gift figures are from IRS Revenue Procedure 2026-35,
          announced November 5, 2026 in news release IR-2026-133: the
          §1 rate tables (section 3.01), capital gains thresholds
          (3.03), child tax credit $2,300 / refundable $1,800 (3.05),
          earned income credit (3.06), standard deduction and the
          $1,700 / $2,100 aged-or-blind additions (3.15), health FSA
          limit and carryover (3.16), estate exclusion (3.44), and gift
          exclusion (3.46). The
          $192,300 Social Security wage base is from the SSA 2027 COLA
          fact sheet; note the wage base itself is set by the national
          average wage index formula, not by the 3.6% COLA. Maximum
          employee tax $11,922.60 = 6.2% × $192,300. The $6,000 senior
          deduction is IRS FS-2025-03 / Topic No. 551 guidance for
          2025–2028. Retirement limits are IR-2026-136 / Notice 2026-66;
          HSA limits Rev. Proc. 2026-24. Withholding mechanics are
          Publication 15-T (2027) and the final 2027 Form W-4 (Step 3:
          $2,300 per qualifying child under 17); the §225 overtime
          withholding mechanics are IRS FS-2026-13. Worked examples assume wages only, standard deduction,
          no credits, no pre-tax deductions, and no other income, and are
          computed bracket by bracket — for example $78,000 single:
          taxable $61,400; tax $1,280 + $4,707 + 22% × $9,375 =
          $8,049.50. The 2026 comparison uses Rev. Proc. 2025-32 (IR-2025-103):
          single thresholds ($12,400 / $50,400 / $105,700 / $201,775 /
          $256,225 / $640,600) and $16,100 standard deduction, and the
          corresponding 2026 married-joint figures ($32,200 standard
          deduction; 10% bracket to $24,800, 12% to $100,800, 22% to
          $211,400) and
          head-of-household standard deduction ($24,150). Effective rate means federal
          income tax divided by gross salary; it excludes Social
          Security, Medicare, and state tax throughout.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed">
          <li>
            <a href="https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS IR-2026-133 — tax inflation adjustments for tax year 2027
            </a>{" "}
            — standard deduction, marginal rates, child tax credit, estate
            and gift exclusions
          </li>
          <li>
            <a href="https://www.irs.gov/pub/irs-drop/rp-26-35.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Revenue Procedure 2026-35 (PDF)
            </a>{" "}
            — the full rate tables for every filing status, capital gains
            thresholds, aged-or-blind additions
          </li>
          <li>
            <a href="https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Revenue Procedure 2025-32 (PDF)
            </a>{" "}
            — the 2026 brackets and standard deductions used in every
            2026-versus-2027 comparison above
          </li>
          <li>
            <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS IR-2026-136 — 2027 401(k) and IRA limits
            </a>{" "}
            — $25,500 deferral limit, $7,500 IRA limit, catch-ups
          </li>
          <li>
            <a href="https://www.irs.gov/pub/irs-drop/rp-26-24.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Rev. Proc. 2026-24 (PDF)
            </a>{" "}
            — 2027 HSA limits, $4,500 self-only / $9,000 family
          </li>
          <li>
            <a href="https://www.irs.gov/newsroom/working-families-tax-cuts-tax-deductions-for-working-americans-and-seniors" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS FS-2025-03 — deductions for working Americans and seniors
            </a>{" "}
            — $6,000 enhanced senior deduction, 2025–2028, phaseout
          </li>
          <li>
            <a href="https://www.irs.gov/publications/p15t" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS Publication 15-T (2027)
            </a>{" "}
            and{" "}
            <a href="https://www.irs.gov/pub/irs-pdf/fw4.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              final 2027 Form W-4
            </a>{" "}
            — withholding tables and Step 3 child amount
          </li>
          <li>
            <a href="https://www.irs.gov/pub/taxpros/fs-2026-13.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              IRS FS-2026-13 (PDF) — qualified overtime compensation FAQs
            </a>{" "}
            — §225 overtime deduction and Form W-4 Step 4(b) withholding
            mechanics
          </li>
          <li>
            <a href="https://www.ssa.gov/cola/factsheets/2027.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:underline">
              SSA 2027 COLA fact sheet
            </a>{" "}
            — $192,300 Social Security wage base, 3.6% COLA
          </li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          Last reviewed: December 25, 2026. All figures are estimates for
          informational purposes only and are not tax, legal, or financial
          advice. See the{" "}
          <Link href="/disclaimer" className="font-semibold text-blue-600 hover:underline">
            Disclaimer
          </Link>
          .
        </p>
      </div>

      <div className="mt-10 rounded-2xl bg-navy-950 p-6 text-white">
        <p className="text-xl font-extrabold tracking-tight">
          See the bracket inside your paycheck
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-300">
          Your bracket prices your next dollar; your paycheck shows the
          average. The main calculator models 2026 until its January 1,
          2027 update — run your salary and state through it for a 2026
          paycheck, and use the widget above for 2027 brackets.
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
