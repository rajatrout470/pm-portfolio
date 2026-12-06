const STATS = [
  { value: "4 yrs", label: "at fast-moving startups" },
  { value: "20+", label: "workflows redesigned" },
  { value: "90%", label: "cut in manual ops work" },
  { value: "3", label: "teams coordinated" },
  { value: "3+ yrs", label: "hands-on software engineering" },
];

export default function About() {
  return (
    <section id="about" className="py-14">
      <h2 className="text-2xl font-semibold tracking-tight lg:text-3xl">
        About
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        I&apos;ve spent the last 4 years inside fintech and B2B SaaS startups,
        sitting at the intersection of product, engineering and operations.
        I&apos;ve run 0-to-1 initiatives directly with founders and
        leadership, redesigned and automated ops-heavy workflows that cut
        manual work by up to 90%, and managed partner and vendor
        relationships end to end — onboarding, approvals, and keeping
        delivery on schedule.
      </p>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        I&apos;m comfortable owning ambiguity: taking a messy, manual process
        or a half-formed idea and turning it into something that runs on its
        own, with the data to prove it&apos;s working. That instinct is why
        I&apos;m moving toward project management and operations roles —
        it&apos;s the part of the job I was already doing.
      </p>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        Before that, I spent 3+ years as a software engineer building the
        backend systems these processes actually ran on — microservices,
        automation pipelines, and AI features. That technical background is
        part of what makes me effective in this role: I can scope what&apos;s
        feasible, talk shop with engineering, and know exactly what to ask
        for when a project needs a technical fix.
      </p>

      <div className="mt-8 flex flex-wrap gap-6 border-t border-border pt-6">
        {STATS.map((stat) => (
          <div key={stat.label}>
            <span className="text-lg font-semibold">{stat.value}</span>
            <span className="ml-2 text-sm text-muted">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
