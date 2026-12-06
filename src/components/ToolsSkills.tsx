import {
  SiNotion,
  SiClickup,
  SiMixpanel,
  SiPosthog,
  SiHubspot,
  SiCamunda,
  SiTypescript,
  SiNodedotjs,
  SiNestjs,
  SiPostgresql,
  SiApachekafka,
} from "@icons-pack/react-simple-icons";
import {
  ChartIcon,
  ChatIcon,
  ChecklistIcon,
  UsersIcon,
  CloudIcon,
  SlackHashIcon,
  SpreadsheetIcon,
  BellIcon,
  DatabaseIcon,
} from "./icons";

const SERVICES = [
  { icon: ChecklistIcon, title: "Workflow Automation" },
  { icon: UsersIcon, title: "Vendor & Partner Management" },
  { icon: ChatIcon, title: "Cross-functional Coordination" },
  { icon: ChartIcon, title: "Analytics & Reporting" },
];

const TOOL_GROUPS = [
  {
    label: "Project & task management",
    tools: [
      { name: "Notion", icon: SiNotion },
      { name: "ClickUp", icon: SiClickup },
    ],
  },
  {
    label: "Analytics & CRM",
    tools: [
      { name: "Mixpanel", icon: SiMixpanel },
      { name: "PostHog", icon: SiPosthog },
      { name: "HubSpot", icon: SiHubspot },
      { name: "SQL", icon: DatabaseIcon },
      { name: "Spreadsheets", icon: SpreadsheetIcon },
    ],
  },
  {
    label: "Process & workflow",
    tools: [
      { name: "Camunda", icon: SiCamunda },
      { name: "SuprSend", icon: BellIcon },
      { name: "Slack", icon: SlackHashIcon },
    ],
  },
  {
    label: "Engineering background",
    tools: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Kafka", icon: SiApachekafka },
      { name: "AWS", icon: CloudIcon },
    ],
  },
];

const SKILLS = [
  "Client & partner management",
  "Cross-functional coordination",
  "Process design & automation",
  "Stakeholder communication",
  "Data-driven reporting",
  "0-to-1 ownership",
  "Quality & review workflows",
];

function isBrandIcon(
  icon: unknown
): icon is React.ComponentType<{ size?: number; color?: string; title?: string }> {
  return (icon as { $$typeof?: symbol })?.$$typeof !== undefined;
}

export default function ToolsSkills() {
  return (
    <section id="tools" className="py-14">
      <h2 className="text-2xl font-semibold tracking-tight lg:text-3xl">
        How I Can Help
      </h2>
      <p className="mt-3 max-w-xl text-base text-muted">
        The parts of a project I keep coming back to, whatever the team.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="flex items-center gap-4 rounded-2xl border border-border bg-muted-bg/60 p-5 lg:flex-col lg:items-start lg:gap-6"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background">
              <service.icon className="h-5 w-5" />
            </div>
            <span className="font-medium">{service.title}</span>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-muted-bg/60 p-6">
        <h3 className="text-sm font-medium">
          How I run my own system in Notion &amp; ClickUp
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          I run my own planning and documentation in Notion, and I&apos;m
          deliberately building fluency in ClickUp for sprint-style task
          tracking — the same instinct that led me to redesign 20 operations
          workflows at Klub: find the clunky process, systemize it, and check
          with real numbers whether it actually got faster.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-muted-bg/60 p-6">
        <h3 className="text-sm font-medium">
          Why the engineering background matters here
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          3+ years writing the backend systems behind these workflows means I
          don&apos;t just hand off a request and hope — I can scope what&apos;s
          technically feasible, push back on estimates with context, and keep
          a project moving without waiting on a translator between ops and
          engineering.
        </p>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {TOOL_GROUPS.map((group) => (
          <div key={group.label}>
            <h3 className="text-sm font-medium text-muted">{group.label}</h3>
            <ul className="mt-3 flex flex-col gap-2">
              {group.tools.map((tool) => (
                <li
                  key={tool.name}
                  className="flex items-center gap-2.5 rounded-xl border border-border px-3 py-2 text-sm font-medium"
                >
                  {isBrandIcon(tool.icon) ? (
                    <tool.icon size={16} color="default" />
                  ) : (
                    <tool.icon className="h-4 w-4 text-muted" />
                  )}
                  {tool.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h3 className="text-sm font-medium text-muted">Core skills</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <li
              key={skill}
              className="rounded-full bg-muted-bg px-3 py-1 text-sm font-medium text-muted"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
