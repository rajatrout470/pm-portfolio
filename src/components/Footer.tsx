import { LinkedInIcon, MailIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-8 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left lg:px-16">
        <p className="text-sm text-muted">
          © 2026 Rajat Kumar Rout. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-muted">
          <a
            href="https://linkedin.com/in/rajatrout"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-foreground"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href="mailto:rajatrout470@gmail.com"
            aria-label="Email"
            className="transition-colors hover:text-foreground"
          >
            <MailIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
