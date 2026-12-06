export default function Hero() {
  return (
    <section id="top" className="pb-16 pt-14 lg:pt-20">
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border text-lg font-semibold">
        RR
      </div>

      <h1 className="mt-8 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
        Hey, I&apos;m Rajat.
        <br />
        Project Manager &amp; Ops.
      </h1>

      <p className="mt-5 max-w-md text-base leading-relaxed text-muted lg:text-lg">
        4 years running 0-to-1 initiatives, automating operations, and
        managing partner relationships at fast-moving startups. I find the
        clunky process, fix it, and show the numbers that prove it worked.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a
          href="#contact"
          className="inline-flex items-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          Get in Touch
        </a>
        <span className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Open to new roles
        </span>
      </div>
    </section>
  );
}
