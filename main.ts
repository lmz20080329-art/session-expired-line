// The complaint deletes itself: meta-pain, deadpan survey twist.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Your session expired mid-complaint, so your 2,000-word essay on how bad this website is has been deleted by this website. Please log in again and tell us how we did.";
if (line.length < 1 || line.length > 199 || !line.trim() || /[\r\n]/.test(line)) {
  throw new Error(`entry must be a single non-empty line of 1-199 chars, got ${line.length}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
