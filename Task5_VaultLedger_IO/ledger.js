import fs from "node:fs/promises";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const DB_FILE = path.resolve("./ledger.json");

async function loadLedger() {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === "ENOENT") {
      const seed = [
        { id: 501, title: "WOCS 2026 Contributor Grant", type: "IN", amount: 25000, category: "Grant / Stipend" },
        { id: 502, title: "Domain & Hosting Renewal", type: "OUT", amount: 8500, category: "Cloud / Infra" },
        { id: 503, title: "Sprint Server Reserve", type: "IN", amount: 15000, category: "Hackathon / Ops" },
      ];
      await saveLedger(seed);
      return seed;
    }
    throw err;
  }
}

async function saveLedger(entries) {
  const tmpFile = `${DB_FILE}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(entries, null, 2), "utf8");
  await fs.rename(tmpFile, DB_FILE);
}

const rl = readline.createInterface({ input, output });

async function main() {
  let entries = await loadLedger();
  console.log("\n=== VAULTLEDGER IO CLI // COGNIFYZ TASK 5 ===");
  console.log(`Loaded ${entries.length} record(s) from ${DB_FILE}`);

  while (true) {
    console.log("\n1) Add Entry  2) List Entries  3) Delete Entry  4) Exit");
    const choice = (await rl.question("Select option: ")).trim();

    if (choice === "1") {
      const title = (await rl.question("Title: ")).trim();
      const type = ((await rl.question("Type (IN/OUT): ")).trim().toUpperCase() === "OUT") ? "OUT" : "IN";
      const amount = Math.max(1, Number((await rl.question("Amount: ")).trim()) || 0);
      if (title.length < 2) {
        console.log("  -> Title must be at least 2 characters.");
        continue;
      }
      const nextId = entries.length ? Math.max(...entries.map((e) => e.id)) + 1 : 501;
      entries.unshift({ id: nextId, title, type, amount, category: "Revenue / Expense" });
      await saveLedger(entries);
      console.log("  -> Persisted atomically to ledger.json.");
    } else if (choice === "2") {
      console.table(entries);
    } else if (choice === "3") {
      const id = Number((await rl.question("Enter ID to delete: ")).trim());
      const before = entries.length;
      entries = entries.filter((e) => e.id !== id);
      if (entries.length === before) {
        console.log("  -> Entry not found.");
        continue;
      }
      await saveLedger(entries);
      console.log("  -> Deleted & synced ledger.json.");
    } else if (choice === "4") {
      break;
    }
  }
  rl.close();
}

main();
