import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Thank you for reading this one to the end.

The lamp is still on, the tea is still warm, and nothing in this room is in a hurry — least of all you.

You gave a stranger's words your evening. I hope one of them keeps you company tonight.`;

const len = [...ENTRY].length;
if (len < 1 || len > 1000) {
  throw new Error(`entry length ${len} outside the 1-1000 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
