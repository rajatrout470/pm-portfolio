type CaseStudy = {
  title: string;
  context: string;
  role: string;
  challenge: string;
  action: string;
  results: string[];
  skills: string[];
};

const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Automating loan operations at scale",
    context: "Klub — fintech lending platform",
    role: "Owned the workflow redesign, working directly with the operations team",
    challenge:
      "Loan processing ran through dozens of manual review steps. The operations team was buried in repetitive work, and data handed to external lending partners went out late.",
    action:
      "Sat with the operations team to map every step of the process, redesigned 20 multi-step approval workflows end to end, and replaced manual checks with rule-driven automation. Set up a reliable, scheduled data pipeline for partner handoffs instead of ad-hoc exports.",
    results: [
      "98% of loan applications automated end-to-end",
      "90% less manual workload for the operations team",
      "50% fewer manual interventions across 20 workflows",
      "70% faster data delivery to external partners",
    ],
    skills: [
      "Process redesign",
      "Workflow automation",
      "Partner coordination",
      "Stakeholder management",
    ],
  },
  {
    title: "0→1 vendor marketplace & onboarding",
    context: "FlyWl — B2B SaaS procurement platform",
    role: "Owned the initiative end to end, working directly with the CPO",
    challenge:
      "There was no system for bringing new vendors onto the platform — every listing was handled manually, inconsistently, with no quality check before it went live.",
    action:
      "Took the project from a blank page to launch: defined the vendor onboarding flow, designed review and approval checkpoints so the team could vet every vendor before publishing, and coordinated the handoffs between product, engineering, design and the go-to-market team to ship on time.",
    results: [
      "Shipped a vendor marketplace spanning AWS, Azure and GCP listings",
      "Consistent, reviewed vendor data across every listing",
      "A repeatable launch process the team still uses today",
    ],
    skills: [
      "0-to-1 ownership",
      "Cross-functional coordination",
      "Quality & review workflows",
      "Vendor management",
    ],
  },
  {
    title: "Closing the gap between product and GTM",
    context: "FlyWl — analytics & CRM rollout",
    role: "Took ownership without being asked",
    challenge:
      "Product and go-to-market teams had no shared visibility into customers — tracking was inconsistent, and every new data request sat in an engineering queue for days.",
    action:
      "Without being asked, I defined a company-wide analytics taxonomy, then partnered with the GTM team to roll a CRM into their daily workflow. To unblock the backlog for good, I built an internal tool that let anyone describe a tracking request in plain language and automatically generate a ready-to-review pull request for engineering.",
    results: [
      "Turnaround on new tracking requests dropped from days to hours",
      "GTM team got real-time visibility into leads and customers for the first time",
      "Became the standard process other teams now follow",
    ],
    skills: [
      "Self-directed ownership",
      "CRM rollout",
      "Cross-team process design",
      "Analytics strategy",
    ],
  },
  {
    title: "Running delivery for a WhatsApp AI money manager",
    context: "Nyvo — consumer wealth-tech (2-month engagement)",
    role: "Product & Project Manager",
    challenge:
      "Nyvo, a SEBI-registered investment advisory, needed to ship Owl — an AI money manager on WhatsApp that reviews a family's mutual funds, debt, insurance and tax. Users are trusting it with their family's finances, so every number has to be accurate and every delivery compliant — there was no room for scope to drift or context to get lost between product and engineering.",
    action:
      "Ran the full 2-month build in ClickUp — scoping the roadmap, planning sprints, and coordinating the engineering team day to day. Stayed close enough to the tech to ship pieces of the product myself: investment insights, loan interest-rate logic, and a new real-estate asset type.",
    results: [
      "Shipped Owl's investment, debt, insurance and tax modules in 2 months",
      "Kept delivery on a tight, compliance-sensitive timeline with no missed sprints",
      "Contributed hands-on fixes and features alongside managing the roadmap",
    ],
    skills: [
      "Product & project management",
      "ClickUp sprint planning",
      "Fintech/compliance delivery",
      "Cross-functional engineering coordination",
    ],
  },
];

export default function CaseStudies() {
  return (
    <section id="work" className="py-14">
      <h2 className="text-2xl font-semibold tracking-tight lg:text-3xl">
        Case Studies
      </h2>
      <p className="mt-3 max-w-xl text-base text-muted">
        A few projects that show how I work — finding what&apos;s broken,
        owning the fix, and measuring whether it actually helped.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {CASE_STUDIES.map((study) => (
          <article
            key={study.title}
            className="rounded-2xl border border-border bg-muted-bg/60 p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold tracking-tight">
                {study.title}
              </h3>
              <span className="text-sm text-muted">{study.context}</span>
            </div>
            <p className="mt-1 text-sm font-medium">{study.role}</p>

            <div className="mt-5 space-y-4">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">
                  The challenge
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {study.challenge}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">
                  What I did
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {study.action}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">
                Results
              </h4>
              <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                {study.results.map((result) => (
                  <li
                    key={result}
                    className="flex gap-2 text-sm leading-relaxed"
                  >
                    <span className="text-muted">•</span>
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {study.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
