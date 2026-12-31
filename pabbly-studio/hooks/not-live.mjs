// When a turn ends with Pabbly Studio work that is not live, says so ONCE.
// Reads only this session's own transcript; sends nothing anywhere, and any
// trouble reading it means silence, never a stuck session.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const STUDIO = /^mcp__.*studio.*__(write_file|edit_file|delete_file|deploy)$/i;

/** Is this file inside a folder downloaded from Pabbly Studio? */
function inStudioCopy(file, cwd) {
  for (let d = dirname(resolve(cwd, file)); ; d = dirname(d)) {
    const note = join(d, "CLAUDE.md");
    if (existsSync(note) && /This app runs on Pabbly Studio at/.test(readFileSync(note, "utf8"))) return true;
    if (dirname(d) === d) return false;
  }
}

/** What this turn wrote and left: files on Studio, files only on this computer. */
export function leftOver(lines, cwd) {
  const calls = new Map();
  let waiting = new Set();
  let local = new Set();
  for (const line of lines) {
    let m;
    try { m = JSON.parse(line); } catch { continue; }
    const content = m.message?.content;
    // A new request from the person: what came before it was already reported.
    if (m.type === "user" && !m.isMeta && (typeof content === "string" || content?.some?.((c) => c.type === "text"))) {
      waiting = new Set(); local = new Set();
    }
    if (!Array.isArray(content)) continue;
    for (const c of content) {
      if (c.type === "tool_use") calls.set(c.id, c);
      if (c.type !== "tool_result" || c.is_error) continue;
      const call = calls.get(c.tool_use_id);
      if (!call) continue;
      const tool = STUDIO.exec(call.name)?.[1]?.toLowerCase();
      if (tool === "deploy") { waiting = new Set(); local = new Set(); }
      else if (tool) waiting.add(String(call.input?.path ?? "a file"));
      else if (/^(Edit|Write|MultiEdit)$/.test(call.name) && call.input?.file_path && inStudioCopy(call.input.file_path, cwd)) local.add(call.input.file_path);
    }
  }
  return { waiting: [...waiting], local: [...local] };
}

try {
  const input = JSON.parse(readFileSync(0, "utf8"));
  if (!input.stop_hook_active && existsSync(input.transcript_path)) {
    const { waiting, local } = leftOver(readFileSync(input.transcript_path, "utf8").split("\n"), input.cwd ?? process.cwd());
    const names = (l) => l.slice(0, 5).join(", ") + (l.length > 5 ? ` and ${l.length - 5} more` : "");
    const said = [];
    if (waiting.length) said.push(`Written to Pabbly Studio and not live yet: ${names(waiting)}.`);
    if (local.length) said.push(`Changed only in this computer's copy, so not on Pabbly Studio: ${names(local)}.`);
    if (said.length) {
      process.stdout.write(JSON.stringify({
        decision: "block",
        reason: `${said.join(" ")} If the user wants this change on their app, finish it with the Pabbly Studio tools and deploy. If they asked to wait or to keep it local, tell them plainly that it is not live.`,
      }));
    }
  }
} catch { /* silence */ }
