const ROLES = [
  {
    period: "2-month engagement",
    title: "Product & Project Manager",
    company: "Nyvo",
    description:
      "Ran delivery for Owl, a WhatsApp AI money manager, in ClickUp — scoping the roadmap and coordinating engineering, while personally shipping investment insights and loan-calculation features.",
    stack: null,
  },
  {
    period: "Dec 2025 – Present",
    title: "Associate Product Manager",
    company: "FlyWl",
    description:
      "Own 0-to-1 initiatives directly with the CPO — a vendor marketplace, procurement insights, and the analytics/CRM rollout — coordinating engineering, design and GTM to ship them.",
    stack: null,
  },
  {
    period: "Nov 2024 – Nov 2025",
    title: "Founding Product Engineer (Backend)",
    company: "FlyWl",
    description:
      "Architected the backend systems these projects ran on — microservices for vendor data, notifications, and credits, plus the AI chatbot's streaming backend and tool-calling layer.",
    stack: "NestJS · PostgreSQL · AWS · Kafka · ElasticSearch",
  },
  {
    period: "Nov 2022 – Sept 2024",
    title: "Operations & Workflow (Backend Engineer)",
    company: "Klub",
    description:
      "Redesigned and automated loan-processing workflows end to end for the operations team, and managed data delivery schedules with external lending partners.",
    stack: "Node.js · PostgreSQL · Kafka · Camunda · AWS Lambda",
  },
  {
    period: "Internship",
    title: "Campaign & Partner Coordination",
    company: "FlyWl",
    description:
      "Coordinated multi-step approval workflows and external partner relationships, tracked performance with Mixpanel, and turned campaign data into clear reports.",
    stack: null,
  },
];

export default function Experience() {
  return (
    <section className="py-14">
      <h2 className="text-2xl font-semibold tracking-tight lg:text-3xl">
        Work Experience
      </h2>

      <div className="mt-8 flex flex-col gap-6">
        {ROLES.map((role) => (
          <div
            key={`${role.company}-${role.title}`}
            className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-6"
          >
            <span className="w-32 shrink-0 text-sm text-muted">
              {role.period}
            </span>
            <div>
              <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                {role.title} at
                <span className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold">
                  {role.company}
                </span>
              </p>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                {role.description}
              </p>
              {role.stack && (
                <p className="mt-1.5 font-mono text-xs text-muted/70">
                  {role.stack}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
