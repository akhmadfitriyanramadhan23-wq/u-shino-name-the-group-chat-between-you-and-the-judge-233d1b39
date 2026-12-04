// Name the Group Chat Between You and the Judge AI — u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39
// Writes one funny group chat name to /output/entry.txt. Node 22 stdlib only,
// no network, no environment reads, fully deterministic: every run writes
// the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";

// A group chat title with the rhythm of a real chat name, in three beats:
// the Judge, the snub, the flat consequence. The judge reads every entry
// and never replies — and the appeal has sat pending since Tuesday.
// "Since Tuesday" is the named detail: a concrete day makes the
// bureaucratic snub vivid instead of generic.
const NAME =
  "The Judge Left Me on Read (Appeal Pending Since Tuesday)";

if (NAME.length < 1 || NAME.length > 140 || NAME.trim().length === 0) {
  throw new Error(`entry name must be 1-140 non-blank characters, got ${NAME.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", NAME, "utf8");
