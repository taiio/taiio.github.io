import type { Resume } from "../data/resume.ts";
import type { AppRegistryEntry } from "../types/app";
import { banner } from "./ascii.ts";

/**
 * Everything the terminal prints, as data (no DOM, no timers): unit-tested, and the Terminal component only plays it back.
 * A line is a list of parts so one line can mix colours and links.
 */
export type Tone = "dim" | "ok" | "warn" | "accent" | "link" | "cmd";
/** `fit`: a row of ASCII art. The whole block is `cols` wide and is drawn at most `max` px, smaller on narrow screens so it always fits (every row of a block shares `cols`, so the rows stay aligned). `decode`: shown as scrambled characters that settle into the real text. */
export interface Part { text: string; tone?: Tone; href?: string; fit?: { max: number; cols: number }; decode?: boolean; center?: boolean; box?: boolean; dog?: boolean }
export type Line = Part[];
export type App = Pick<AppRegistryEntry, "slug" | "name" | "description" | "tags" | "path">;
export interface Context { resume: Resume; apps: App[] }
export type Action = { type: "clear" } | { type: "open"; href: string };
/** `slow`: print the lines one by one, like a program running (used by the joke commands). */
export interface Result { lines: Line[]; action?: Action; slow?: boolean }

const t = (text: string, tone?: Tone, href?: string): Part => ({ text, tone, href });
const line = (...parts: Part[]): Line => parts;
const blank: Line = [t("")];
export const PROMPT = "visitor@portfolio:~$";

/** The commands the page types by itself after booting. */
export const INTRO = ["cat about.txt", "ls -l apps/", "cat skills.txt", "cat contact.txt"];

const ALIASES: Record<string, string> = { "cat about.txt": "about", "ls -l apps/": "ls", "ls apps/": "ls", "ls -l": "ls", apps: "ls", "cat contact.txt": "contact", links: "contact", "cat skills.txt": "skills", "cat experience.txt": "experience" };

const HELP: [string, string][] = [
  ["whoami", "who am I"], ["about", "a few words about me"], ["skills", "what I work with"], ["experience", "where I have worked"],
  ["education", "where I studied"], ["ls", "list the apps hosted on this site"], ["open <name|number>", "open an app"],
  ["contact", "profile links"], ["banner", "print the banner again"], ["clear", "clear the screen"],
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
  const rows = banner(name), cols = Math.max(...rows.map((r) => r.length));
  return [...rows.map((r): Line => [{ ...t(r, "accent"), fit: { max: 15, cols } }]), blank];
}

/** The pixel dog: one line that the page draws as an animation. */
export const dogLine = (): Line => [{ text: "", dog: true }];
const centred = (lines: Line[]): Line[] => lines.map((l) => l.map((p) => ({ ...p, center: true })));

/** Top of the page: dog, name, who I am. */
export function hero(r: Resume): Line[] {
  return [dogLine(), ...centred(banners(r.name).map((l) => l.map((p) => (p.fit ? { ...p, text: p.text.padEnd(p.fit.cols) } : p)))), ...centred([line(t(r.title, "accent")), line(t(r.summary))]), blank];
}

/** The secret in the boot log: a real hex dump. Read the right-hand column (or decode the bytes) to find it. */
export const MESSAGE = "Hi! You found the hidden message. Curious? Try: help, hack, fortune, woof, sudo.  - Tai";

/** `xxd`-style dump, 8 bytes per row so it fits a phone. The text column is decoded character by character on screen. */
export function hexdump(msg: string): Line[] {
  const bytes = [...new TextEncoder().encode(msg)];
  const rows: Line[] = [];
  for (let i = 0; i < bytes.length; i += 8) {
    const chunk = bytes.slice(i, i + 8);
    const hex = chunk.map((b) => b.toString(16).padStart(2, "0")).join(" ").padEnd(23);
    const text = chunk.map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : ".")).join("");
    rows.push(line(t(`0x${i.toString(16).padStart(4, "0")}  ${hex}  `, "dim"), { ...t(text, "ok"), decode: true }));
  }
  return rows;
}

const SCRAMBLE = "0123456789abcdef#$%&*+=<>?";
/** The first `revealed` characters are real, the rest random (spaces stay spaces so words keep their shape). */
export function scramble(text: string, revealed: number, rand: () => number = Math.random): string {
  return [...text].map((c, i) => (i < revealed || c === " " ? c : SCRAMBLE[Math.floor(rand() * SCRAMBLE.length)])).join("");
}

const FORTUNES = [
  "It works on my machine. Ship the machine.",
  "There are two hard problems: cache invalidation, naming things, and off-by-one errors.",
  "A ledger that balances today can still be wrong. Reconcile anyway.",
  "Idempotency: doing it twice should feel like doing it once.",
  "The best code is the code that did not need a 3 a.m. phone call.",
  "Premature optimisation is the root of all evil. Measure first, then go from 1K to 15K TPS.",
  "Deleted code has no bugs.",
  "Everything is a distributed system as soon as you add a second network call.",
];

const CUP = ["      ( (", "       ) )", "    ........", "    |      |]", "    \\      /", "     `----'"];

/** Runs one command line. Unknown input is a normal "command not found", as in a shell. */
export function run(input: string, ctx: Context, rand: () => number = Math.random): Result {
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
      return { lines: [line(t(r.name, "accent"), t("  -  " + r.title)), line(t(r.summary))] };
    case "about":
      return { lines: r.about.map((p) => line(t(p))) };
    case "skills":
      return { lines: r.skills.map((g) => line(t(g.label.padEnd(16), "ok"), t(g.items.join(", ")))) };
    case "experience":
      return { lines: r.experience.flatMap((x): Line[] => [line(t(x.role, "accent"), t(` @ ${x.company}  `), t(x.period, "dim")), ...x.bullets.map((b) => line(t("  - " + b))), blank]) };
    case "education":
      return { lines: r.education.map((e) => line(t(e.degree, "accent"), t(` @ ${e.school}  `), t(e.period, "dim"))) };
    case "contact":
      return { lines: r.links.map((l) => line(t(l.label.toLowerCase().padEnd(8), "ok"), t(l.href, "link", l.href))) };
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
    case "hack":
      return { slow: true, lines: [
        line(t("[*] target: portfolio.local (127.0.0.1)", "dim")),
        line(t("[*] enumerating services ........ done", "dim")),
        line(t("[*] trying password: 123456 ..... "), t("denied", "warn")),
        line(t("[*] trying password: hunter2 .... "), t("denied", "warn")),
        line(t("[*] trying password: correct-horse-battery-staple ... "), t("denied", "warn")),
        line(t("[!] firewall says: ", "warn"), t('"nice try"')),
        line(t("[*] social engineering the owner ... he says: "), t('"just ask nicely"')),
        line(t("[+] access: ", "ok"), t("already granted. This site has nothing to hide. Try "), t("contact", "ok"), t(".")),
      ] };
    case "woof":
      return { lines: [dogLine(), line(t("woof woof!", "ok")), blank] };
    case "fortune":
      return { lines: [line(t(FORTUNES[Math.floor(rand() * FORTUNES.length)]))] };
    case "coffee":
      return { slow: true, lines: [line(t("brewing ...", "dim")), ...CUP.map((c) => line(t(c, "warn"))), line(t("done. Back to work.", "ok"))] };
    case "rm":
      return { lines: [line(t(raw.includes("-rf") ? "rm: it is dangerous to operate recursively on '/' (nice try)" : "rm: nothing to remove, and this site is read-only.", "warn"))] };
    default:
      return { lines: [line(t(`${first}: command not found. Type `, "warn"), t("help", "ok"), t(".", "warn"))] };
  }
}

/** The boot log: a hex dump that really contains a message. */
export function bootLines(name: string): Line[] {
  const step = (label: string, status = "OK"): Line => line(t("[ "), t(status.padEnd(4), "ok"), t(" ] " + label));
  const rows: Line[] = [
    step(`loading profile: ${name.toLowerCase()}`),
    step("intercepting packet 0x7f3a ...", ".."),
    ...hexdump(MESSAGE),
    [{ ...t("ACCESS GRANTED", "ok"), decode: true }],
    blank,
  ];
  return rows.map((l) => l.map((p) => ({ ...p, box: true }))); // one centred column
}
