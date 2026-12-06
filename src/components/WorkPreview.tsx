"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

function BrowserChrome({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-border px-3 py-2">
      <span className="h-2 w-2 rounded-full border border-border" />
      <span className="h-2 w-2 rounded-full border border-border" />
      <span className="h-2 w-2 rounded-full border border-border" />
      <span className="ml-2 truncate rounded-md bg-muted-bg px-2 py-0.5 text-[9px] text-muted">
        {url}
      </span>
    </div>
  );
}

function CheckBadge({ tone }: { tone: "done" | "active" | "pending" }) {
  const map = {
    done: "bg-foreground text-background",
    active: "border border-foreground text-foreground",
    pending: "bg-muted-bg text-muted",
  } as const;
  return (
    <span
      className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${map[tone]}`}
    >
      {tone === "done" ? "✓" : tone === "active" ? "●" : "·"}
    </span>
  );
}

function WorkflowApp() {
  const nodes: { label: string; tone: "done" | "active" | "pending" }[] = [
    { label: "Application In", tone: "done" },
    { label: "Auto-Verify", tone: "done" },
    { label: "Risk Check", tone: "active" },
    { label: "Approved", tone: "pending" },
  ];
  return (
    <div className="flex h-full flex-col">
      <BrowserChrome url="app.flowops.io/workflows/loan-intake" />
      <div className="flex flex-1 flex-col justify-between p-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold">Loan Intake Flow</span>
          <span className="rounded-full border border-border px-2 py-0.5 text-[9px] font-medium text-muted">
            Live
          </span>
        </div>

        <div className="flex items-center justify-between">
          {nodes.map((node, i) => (
            <div key={node.label} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div className="flex h-10 w-16 flex-col items-center justify-center gap-1 rounded-lg border border-border bg-background shadow-sm">
                  <CheckBadge tone={node.tone} />
                </div>
                <span className="w-16 text-center text-[8px] font-medium leading-tight text-muted">
                  {node.label}
                </span>
              </div>
              {i < nodes.length - 1 && (
                <svg
                  viewBox="0 0 24 10"
                  className="mx-0.5 h-2.5 w-4 shrink-0 text-border sm:w-6"
                >
                  <path
                    d="M1 5h18m0 0-4-4m4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg bg-muted-bg px-2.5 py-1.5 text-[9px] text-muted">
          <span>32 processed today</span>
          <span>Avg time 2m 14s</span>
        </div>
      </div>
    </div>
  );
}

function VendorCard({
  tag,
  title,
  progress,
}: {
  tag: string;
  title: string;
  progress: number;
}) {
  return (
    <div className="space-y-1.5 rounded-lg border border-border bg-background p-2 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-muted-bg px-1.5 py-0.5 text-[7px] font-semibold text-muted">
          {tag}
        </span>
        <span className="h-3.5 w-3.5 rounded-full bg-muted-bg" />
      </div>
      <p className="text-[8px] font-medium leading-tight">{title}</p>
      <div className="h-1 w-full rounded-full bg-muted-bg">
        <div
          className="h-1 rounded-full bg-foreground"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

function KanbanApp() {
  const columns = [
    {
      label: "New",
      count: 1,
      cards: [{ tag: "AWS", title: "DataSync Inc.", progress: 20 }],
    },
    {
      label: "In Review",
      count: 2,
      cards: [
        { tag: "Azure", title: "CloudForge Labs", progress: 55 },
        { tag: "GCP", title: "NimbusWare", progress: 70 },
      ],
    },
    {
      label: "Live",
      count: 1,
      cards: [{ tag: "AWS", title: "Vertex Analytics", progress: 100 }],
    },
  ];
  return (
    <div className="flex h-full flex-col">
      <BrowserChrome url="app.flywl.com/vendors/onboarding" />
      <div className="flex flex-1 flex-col p-3">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[11px] font-semibold">Vendor Onboarding</span>
          <div className="flex -space-x-1.5">
            <span className="h-4 w-4 rounded-full border-2 border-background bg-muted-bg" />
            <span className="h-4 w-4 rounded-full border-2 border-background bg-muted-bg" />
            <span className="h-4 w-4 rounded-full border-2 border-background bg-muted-bg" />
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2">
          {columns.map((col) => (
            <div key={col.label} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-1">
                <span className="text-[9px] font-semibold text-muted">
                  {col.label}
                </span>
                <span className="rounded bg-muted-bg px-1 text-[8px] text-muted">
                  {col.count}
                </span>
              </div>
              {col.cards.map((card) => (
                <VendorCard key={card.title} {...card} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LineChart() {
  const points = "0,32 14,26 28,30 42,18 56,22 70,10 84,14 100,4";
  const areaPoints = `0,40 ${points} 100,40`;
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-14 w-full">
      {[10, 20, 30].map((y) => (
        <line
          key={y}
          x1="0"
          x2="100"
          y1={y}
          y2={y}
          stroke="currentColor"
          strokeWidth="0.3"
          className="text-border"
        />
      ))}
      <polygon points={areaPoints} fill="currentColor" className="text-muted-bg" />
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-foreground"
      />
    </svg>
  );
}

function DashboardApp() {
  const kpis = [
    { label: "New Leads", value: "248", trend: "+12%" },
    { label: "Conversions", value: "36", trend: "+4%" },
    { label: "Avg Response", value: "1.8h", trend: "-18%" },
  ];
  const activity = [
    { name: "Acme Studio", status: "Qualified" },
    { name: "Blue Harbor", status: "New lead" },
  ];
  return (
    <div className="flex h-full flex-col">
      <BrowserChrome url="app.flywl.com/analytics/overview" />
      <div className="flex flex-1 flex-col gap-2 p-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold">Overview</span>
          <span className="rounded-full bg-muted-bg px-2 py-0.5 text-[8px] text-muted">
            Last 30 days
          </span>
        </div>

        <div className="flex gap-2">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="flex-1 space-y-0.5 rounded-lg border border-border bg-background p-1.5 shadow-sm"
            >
              <span className="block text-[8px] text-muted">{kpi.label}</span>
              <span className="block text-[11px] font-semibold">
                {kpi.value}
              </span>
              <span className="text-[7px] font-medium text-muted">
                {kpi.trend}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-border bg-background p-2 shadow-sm">
          <LineChart />
          <div className="mt-1 flex items-center gap-3 text-[8px] text-muted">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-foreground" /> Leads
            </span>
          </div>
        </div>

        <div className="space-y-1">
          {activity.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-md bg-muted-bg px-2 py-1"
            >
              <span className="flex items-center gap-1.5 text-[8px] font-medium">
                <span className="h-3.5 w-3.5 rounded-full bg-background" />
                {row.name}
              </span>
              <span className="rounded-full border border-border px-1.5 py-0.5 text-[7px] font-medium text-muted">
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const SLIDES = [
  { caption: "Loan ops automation — Klub", App: WorkflowApp },
  { caption: "Vendor onboarding pipeline — FlyWl", App: KanbanApp },
  { caption: "Analytics & CRM rollout — FlyWl", App: DashboardApp },
];

export default function WorkPreview() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const paused = useRef(false);

  function go(next: number, dir: "left" | "right") {
    setDirection(dir);
    setIndex((next + SLIDES.length) % SLIDES.length);
  }

  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current) go(index + 1, "right");
    }, 4500);
    return () => clearInterval(id);
  }, [index]);

  const { caption, App } = SLIDES[index];

  return (
    <div
      className="pb-4"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="relative mx-auto max-w-md">
        <div className="relative rounded-2xl border border-border bg-muted-bg p-1.5 shadow-lg shadow-black/5">
          <span className="absolute left-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-border" />
          <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-border" />
          <span className="absolute bottom-2.5 left-2.5 h-1.5 w-1.5 rounded-full bg-border" />
          <span className="absolute bottom-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-border" />
          <div className="aspect-[16/11] w-full overflow-hidden rounded-xl bg-background">
            <div
              key={index}
              className={
                direction === "right"
                  ? "animate-slide-in-right h-full"
                  : "animate-slide-in-left h-full"
              }
            >
              <App />
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-label="Previous"
          onClick={() => go(index - 1, "left")}
          className="absolute left-0 top-1/2 flex h-8 w-8 -translate-x-3 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-muted shadow-sm transition-colors hover:text-foreground"
        >
          <ChevronLeftIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => go(index + 1, "right")}
          className="absolute right-0 top-1/2 flex h-8 w-8 -translate-y-1/2 translate-x-3 items-center justify-center rounded-full border border-border bg-background text-muted shadow-sm transition-colors hover:text-foreground"
        >
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>

      <p className="mt-4 text-center text-xs text-muted">{caption}</p>

      <div className="mt-3 flex items-center justify-center gap-1.5">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.caption}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => go(i, i > index ? "right" : "left")}
            className={`h-1.5 rounded-full transition-all ${
              i === index ? "w-5 bg-foreground" : "w-1.5 bg-border"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
