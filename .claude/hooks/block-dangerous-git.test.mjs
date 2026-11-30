// Run: node --test .claude/hooks/block-dangerous-git.test.mjs
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { check } from "./block-dangerous-git.mjs";

const on = (branch, shell = "Bash") => ({ shell, branchOf: () => branch });
const blocked = [
  "git push origin main", "git push origin HEAD:main", "git push origin feat:refs/heads/main",
  "git push origin :main", "git push origin --delete main", "git -C some/dir push origin main",
  "git push --force origin feat", "git push -f origin feat", "git push -uf origin feat",
  "git push --force-with-lease=feat:abc origin feat", "git push origin +feat",
  "git push --all", "git push --mirror", "git push origin $BRANCH",
  "git add . && git push origin main", "cd x && git push", "git switch main && git push",
  'bash -c "git push origin main"', 'echo "$(git push origin main)"', "git push origin \\\n main",
  "git reset --hard", "git reset --hard HEAD~1", "git clean -fd", "git clean -xdf",
  "git branch -D feat", "git branch -d --force feat", "git checkout .", "git checkout -- .", "git restore .",
];
const allowed = [
  "git push", "git push -u origin feat", "git push origin HEAD", "git push origin feat 2>&1",
  "git push origin feature/main-menu", "git push origin fix-force", "cd x && git push origin feat",
  "git status", "git fetch --force", "git reset --soft HEAD~1", "git clean -n", "git branch -d feat",
  "git checkout main", "git restore README.md", 'git commit -m "explain git push --force"',
  "git log --oneline", "npm test",
];
for (const c of blocked) test(`blocks: ${c}`, () => assert.ok(check(c, on("feat"))));
for (const c of allowed) test(`allows: ${c}`, () => assert.equal(check(c, on("feat")), null));
test("bare push on main is blocked", () => assert.ok(check("git push", on("main"))));
test("push HEAD on main is blocked", () => assert.ok(check("git push origin HEAD", on("main"))));
test("push from an unknown branch is blocked", () => assert.ok(check("git push", on(null))));
test("PowerShell: chained push", () => assert.ok(check("git add .; if ($?) { git push origin main }", on("feat", "PowerShell"))));
test("PowerShell: path to git.exe", () => assert.ok(check('& "C:\\Program Files\\Git\\cmd\\git.exe" push origin main', on("feat", "PowerShell"))));

const run = (input) =>
  spawnSync(process.execPath, [fileURLToPath(new URL("./block-dangerous-git.mjs", import.meta.url))], { input, encoding: "utf8" });
const hook = (command) => JSON.stringify({ tool_name: "Bash", tool_input: { command } });
test("hook exits 2 when blocking", () => assert.equal(run(hook("git push origin main")).status, 2));
test("hook exits 0 when allowing", () => assert.equal(run(hook("git status")).status, 0));
test("hook fails closed on bad input", () => assert.equal(run("not json").status, 2));
