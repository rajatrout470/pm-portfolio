"use client";

import { FormEvent } from "react";

export default function Contact() {
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name")?.toString() ?? "";
    const email = form.get("email")?.toString() ?? "";
    const message = form.get("message")?.toString() ?? "";

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:rajatrout470@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="py-14">
      <h2 className="text-2xl font-semibold tracking-tight lg:text-3xl">
        Get in Touch
      </h2>
      <p className="mt-3 max-w-md text-base text-muted">
        I&apos;m always interested in exploring new roles, collaborating, or
        exchanging ideas. Feel free to reach out directly or use the form
        below.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 max-w-xl space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="name"
            type="text"
            required
            placeholder="Full Name"
            className="rounded-xl border border-border bg-muted-bg/60 px-4 py-3 text-sm outline-none placeholder:text-muted focus:border-foreground/30"
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Email Address"
            className="rounded-xl border border-border bg-muted-bg/60 px-4 py-3 text-sm outline-none placeholder:text-muted focus:border-foreground/30"
          />
        </div>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Write your Message"
          className="w-full rounded-xl border border-border bg-muted-bg/60 px-4 py-3 text-sm outline-none placeholder:text-muted focus:border-foreground/30"
        />
        <button
          type="submit"
          className="w-full rounded-xl bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          Send Message
        </button>
      </form>

      <div className="mt-8 flex flex-wrap gap-3 text-sm text-muted">
        <a href="mailto:rajatrout470@gmail.com" className="hover:text-foreground">
          rajatrout470@gmail.com
        </a>
        <span>·</span>
        <a href="tel:+919408142406" className="hover:text-foreground">
          +91 9408142406
        </a>
        <span>·</span>
        <a
          href="https://linkedin.com/in/rajatrout"
          target="_blank"
          rel="noreferrer"
          className="hover:text-foreground"
        >
          linkedin.com/in/rajatrout
        </a>
      </div>
    </section>
  );
}
