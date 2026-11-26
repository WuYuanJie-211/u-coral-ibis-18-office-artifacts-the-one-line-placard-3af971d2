import { writeFileSync, chmodSync } from "node:fs";

const line =
  "Stapler, c. 2019, pressed steel. Donated by Karen from Accounts, who bound 47-page reports nobody read — then stapled her resignation letter to the office door.";

// Gate check: the placard must be a single line of at most 180 characters.
if (line.length > 180 || line.includes("\n") || line.trim().length === 0) {
  throw new Error(`placard fails the gate: ${line.length} characters`);
}

writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
