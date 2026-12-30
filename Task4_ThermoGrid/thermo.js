import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

function convertTemperature(value, unit) {
  const u = unit.toUpperCase();
  let c;
  if (u === "C") c = value;
  else if (u === "F") c = (value - 32) * (5 / 9);
  else if (u === "K") c = value - 273.15;
  else throw new Error("Unsupported unit. Use C, F, or K.");

  if (c < -273.15) {
    throw new Error("Temperature cannot be below absolute zero (-273.15°C / 0 K).");
  }

  return {
    celsius: Number(c.toFixed(2)),
    fahrenheit: Number(((c * 9) / 5 + 32).toFixed(2)),
    kelvin: Number((c + 273.15).toFixed(2)),
  };
}

async function main() {
  console.log("\n=== THERMOGRID CLI // COGNIFYZ TASK 4 ===");
  while (true) {
    const rawVal = await rl.question("Enter temperature (or 'q' to quit): ");
    if (rawVal.trim().toLowerCase() === "q") break;
    const val = Number(rawVal.trim());
    if (Number.isNaN(val)) {
      console.log("  -> Invalid number.");
      continue;
    }
    const unit = (await rl.question("Unit (C / F / K): ")).trim();
    try {
      const res = convertTemperature(val, unit);
      console.log(`  -> ${res.celsius}°C | ${res.fahrenheit}°F | ${res.kelvin} K\n`);
    } catch (err) {
      console.log(`  -> ${err.message}\n`);
    }
  }
  rl.close();
}

main();
