// Claude Code PreToolUse hook: blocks dangerous git commands in Bash and PowerShell.
// Adapted from Matt Pocock's git-guardrails-claude-code skill. Node instead of jq.
// Policy: no force pushes, no pushes to main; feature branch pushes are allowed.
// This is a safety net against mistakes, not a sandbox against deliberate evasion.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const PROTECTED = new Set(["main", "master"]);
const FORCE = /^(--force(-with-lease|-if-includes)?(=.*)?|-[a-zA-Z]*f[a-zA-Z]*)$/;

// Split a command line into segments (one per command), each a list of tokens.
export function parse(command, shell) {
  const escape = shell === "PowerShell" ? "`" : "\\";
  const segments = [];
  let tokens = [];
  let token = null;
  const endToken = () => {
    if (token !== null) tokens.push(token);
    token = null;
  };
  const endSegment = () => {
    endToken();
    if (tokens.length) segments.push(tokens);
    tokens = [];
  };
  let quote = null;
  for (let i = 0; i < command.length; i++) {
    const c = command[i];
    if (c === escape && quote !== "'" && i + 1 < command.length) {
      const next = command[++i];
      if (next === "\r" && command[i + 1] === "\n") i++;
      if (next === "\n" || next === "\r") {
        if (!quote) endToken();
      } else token = (token ?? "") + next;
    } else if (quote) {
      if (c === quote) quote = null;
      else token += c;
    } else if (c === '"' || c === "'") {
      quote = c;
      token ??= "";
    } else if (/[;&|\n\r(){}`]/.test(c)) endSegment();
    else if (/\s/.test(c)) endToken();
    else token = (token ?? "") + c;
  }
  endSegment();
  return segments;
}

function checkPush(args, currentBranch) {
  const positional = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (FORCE.test(a)) return "force push";
    if (["--mirror", "--all", "--branches"].includes(a)) return `push ${a} includes main`;
    if (["-o", "--push-option", "--repo", "--receive-pack", "--exec"].includes(a)) i++;
    else if (!a.startsWith("-") && !/^\d?>/.test(a)) positional.push(a);
  }
  const refspecs = positional.slice(1);
  if (refspecs.length === 0) refspecs.push("HEAD");
  for (const spec of refspecs) {
    if (spec.startsWith("+")) return "force push (+refspec)";
    let target = spec.includes(":") ? spec.slice(spec.lastIndexOf(":") + 1) : spec;
    if (target === "HEAD" || target === "@") {
      target = currentBranch();
      if (!target) return "cannot tell which branch this pushes; name it explicitly";
    }
    target = target.replace(/^refs\/heads\//, "").replace(/^heads\//, "");
    if (PROTECTED.has(target)) return `push to ${target}; use a branch and a PR`;
    if (!target || /[$*]/.test(target)) return "unclear push target; name the branch explicitly";
  }
  return null;
}

function checkGit(args, currentBranch) {
  let i = 0;
  let dir = null;
  for (; i < args.length && args[i].startsWith("-"); i++) {
    if (args[i] === "-C") dir = args[++i];
    else if (["-c", "--git-dir", "--work-tree", "--namespace"].includes(args[i])) i++;
  }
  const sub = args[i];
  const rest = args.slice(i + 1);
  const short = (letter) => rest.some((a) => /^-[a-zA-Z]+$/.test(a) && a.includes(letter));
  const everything = rest.some((a) => [".", "./", ":/"].includes(a));
  switch (sub) {
    case "push":
      return checkPush(rest, () => currentBranch(dir));
    case "reset":
      return rest.includes("--hard") ? "reset --hard" : null;
    case "clean":
      return short("f") || rest.includes("--force") ? "clean --force" : null;
    case "branch": {
      const force = short("f") || rest.includes("--force");
      const del = short("d") || rest.includes("--delete");
      return short("D") || (force && del) ? "forced branch deletion" : null;
    }
    case "checkout":
    case "restore":
      return everything ? `${sub} of every file` : null;
    default:
      return null;
  }
}

// Returns the reason a command is blocked, or null when it is allowed.
export function check(command, { shell = "Bash", branchOf = () => null } = {}) {
  let moved = false; // an earlier segment may have changed directory or branch
  for (const tokens of parse(command, shell)) {
    for (const t of tokens) {
      // Nested commands: bash -c "git ...", "$(git ...)"
      if (/\s/.test(t) && /(^|[\s(`])git(\.exe)?\s/.test(t)) {
        const runsIt = /\$\(|`/.test(t) || /^(bash|sh|eval|cmd|iex|pwsh|powershell|invoke-expression)(\.exe)?$/i.test(tokens[0]);
        const reason = runsIt && check(t, { shell, branchOf: () => null });
        if (reason) return reason;
      }
    }
    const at = tokens.findIndex((t) => /^git(\.exe)?$/i.test(t.split(/[\\/]/).pop()));
    if (at >= 0) {
      const args = tokens.slice(at + 1);
      const reason = checkGit(args, (dir) => (moved ? null : branchOf(dir)));
      if (reason) return reason;
      if (args.includes("checkout") || args.includes("switch")) moved = true;
    }
    if (/^(cd|pushd|popd|sl|chdir|set-location|push-location|pop-location)$/i.test(tokens[0])) moved = true;
  }
  return null;
}

function main() {
  try {
    const input = JSON.parse(readFileSync(0, "utf8"));
    const command = input.tool_input.command;
    if (typeof command !== "string") throw new Error("no command in hook input");
    const branchOf = (dir) => {
      try {
        const args = [...(dir ? ["-C", dir] : []), "symbolic-ref", "--short", "HEAD"];
        return execFileSync("git", args, { cwd: input.cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
      } catch {
        return null;
      }
    };
    const reason = check(command, { shell: input.tool_name, branchOf });
    if (!reason) return;
    console.error(`BLOCKED by git guardrail: ${reason}.`);
  } catch (error) {
    console.error(`BLOCKED: git guardrail failed (${error.message}).`);
  }
  process.exitCode = 2;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
