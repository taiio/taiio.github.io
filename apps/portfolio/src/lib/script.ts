import type { Resume } from "../data/resume.ts";
import type { AppRegistryEntry } from "../types/app";
import { banner } from "./ascii.ts";

/**
 * Everything the terminal prints, as data (no DOM, no timers): unit-tested, and the Terminal component only plays it back.
 * A line is a list of parts so one line can mix colours and links.
 */
export type Tone = "dim" | "ok" | "warn" | "accent" | "link" | "cmd";
/** `big`: an ASCII-art row; the page scales its font so the whole row fits the screen width. */
export interface Part { text: string; tone?: Tone; href?: string; big?: boolean }
export type Line = Part[];
export type App = Pick<AppRegistryEntry, "slug" | "name" | "description" | "tags" | "path">;
export interface Context { resume: Resume; apps: App[] }
export type Action = { type: "clear" } | { type: "open"; href: string };
export interface Result { lines: Line[]; action?: Action }

const t = (text: string, tone?: Tone, href?: string): Part => ({ text, tone, href });
const line = (...parts: Part[]): Line => parts;
const blank: Line = [t("")];
export const PROMPT = "visitor@portfolio:~$";

/** The commands the page types by itself after booting. */
export const INTRO = ["whoami", "cat about.txt", "ls -l apps/", "cat contact.txt"];

const ALIASES: Record<string, string> = { "cat about.txt": "about", "ls -l apps/": "ls", "ls apps/": "ls", "ls -l": "ls", apps: "ls", "cat contact.txt": "contact", links: "contact", "cat skills.txt": "skills", "cat experience.txt": "experience" };

const HELP: [string, string][] = [
  ["whoami", "who am I"], ["about", "a few words about me"], ["skills", "what I work with"], ["experience", "where I have worked"],
  ["education", "where I studied"], ["ls", "list the apps hosted on this site"], ["open <name|number>", "open an app"],
  ["contact", "email and links"], ["banner", "print the banner again"], ["clear", "clear the screen"],
];

const appUrl = (a: App) => `${a.path}/`;

function listApps(apps: App[]): Line[] {
  if (apps.length === 0) return [line(t("(no apps yet)", "dim"))];
  return [
    line(t(`total ${apps.length}`, "dim")),
    ...apps.flatMap((a, i): Line[] => [
      line(t(`[${i + 1}] `, "dim"), t(a.name, "accent"), t("  ->  ", "dim"), t(appUrl(a), "link", appUrl(a))),
      line(t("    " + a.description)),
      line(t("    " + (a.tags.length ? a.tags.map((x) => `#${x}`).join(" ") : ""), "dim")),
    ]),
  ];
}

export function banners(name: string): Line[] {
  return [...banner(name).map((r): Line => [{ ...t(r, "accent"), big: true }]), blank];
}

/** Runs one command line. Unknown input is a normal "command not found", as in a shell. */
export function run(input: string, ctx: Context): Result {
  const raw = input.trim().replace(/\s+/g, " ");
  const { resume: r, apps } = ctx;
  const [first, ...rest] = (ALIASES[raw] ?? raw).split(" ");
  const arg = rest.join(" ");
  switch (first.toLowerCase()) {
    case "":
      return { lines: [] };
    case "help":
      return { lines: [line(t("Available commands:", "dim")), ...HELP.map(([c, d]) => line(t("  " + c.padEnd(22), "ok"), t(d)))] };
    case "whoami":
      return { lines: [line(t(r.name, "accent"), t("  -  " + r.title)), line(t(r.location, "dim")), line(t(r.summary))] };
    case "about":
      return { lines: r.about.map((p) => line(t(p))) };
    case "skills":
      return { lines: r.skills.map((g) => line(t(g.label.padEnd(16), "ok"), t(g.items.join(", ")))) };
    case "experience":
      return { lines: r.experience.flatMap((x): Line[] => [line(t(x.role, "accent"), t(` @ ${x.company}  `), t(x.period, "dim")), ...x.bullets.map((b) => line(t("  - " + b))), blank]) };
    case "education":
      return { lines: r.education.map((e) => line(t(e.degree, "accent"), t(` @ ${e.school}  `), t(e.period, "dim"))) };
    case "contact":
      return { lines: [line(t("email   ", "ok"), t(r.email, "link", `mailto:${r.email}`)), ...r.links.map((l) => line(t(l.label.toLowerCase().padEnd(8), "ok"), t(l.href, "link", l.href)))] };
    case "ls":
      return { lines: listApps(apps) };
    case "banner":
      return { lines: banners(r.name) };
    case "clear":
      return { lines: [], action: { type: "clear" } };
    case "open": {
      const key = arg.toLowerCase();
      const app = apps.find((a, i) => a.slug === key || a.name.toLowerCase() === key || String(i + 1) === key);
      if (!app) return { lines: [line(t(key ? `open: no such app: ${arg}` : "usage: open <name|number>", "warn"))] };
      return { lines: [line(t("opening ", "dim"), t(appUrl(app), "link", appUrl(app)), t(" ...", "dim"))], action: { type: "open", href: appUrl(app) } };
    }
    case "sudo":
      return { lines: [line(t("visitor is not in the sudoers file. This incident will be reported.", "warn"))] };
    default:
      return { lines: [line(t(`${first}: command not found. Type `, "warn"), t("help", "ok"), t(".", "warn"))] };
  }
}

/** The boot log. `rand` is injected so tests are deterministic. */
export function bootLines(appCount: number, rand: () => number = Math.random): Line[] {
  const hex = () => Array.from({ length: 8 }, () => Math.floor(rand() * 256).toString(16).padStart(2, "0")).join(" ");
  const stream = (n: number): Line[] => Array.from({ length: n }, (_, i) => line(t(`0x${(0x7f3a0000 + i * 16).toString(16)}  ${hex()}  `, "dim"), t(Array.from({ length: 8 }, () => String.fromCharCode(33 + Math.floor(rand() * 90))).join(""), "dim")));
  const step = (label: string, status: string, tone: Tone = "ok"): Line => line(t("[ "), t(status.padEnd(4), tone), t(" ] " + label));
  return [
    line(t("PORTFOLIO-OS 1.0  (tty1)", "accent")),
    step("initialising kernel", "OK"),
    ...stream(8),
    step("mounting /dev/apps", "OK"),
    step(`scanning apps/*/app.json ... ${appCount} found`, "OK"),
    ...stream(8),
    step("decrypting resume.enc", "OK"),
    step("opening secure channel", "OK"),
    ...stream(6),
    line(t("ACCESS GRANTED", "ok")),
    blank,
  ];
}
