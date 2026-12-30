import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

function createSecretCode(min = 1, max = 100) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getThermalHint(guess, target) {
  const diff = Math.abs(guess - target);
  if (diff === 0) return "LOCKED";
  if (diff <= 5) return "SCORCHING";
  if (diff <= 15) return "WARM";
  return "COLD";
}

async function runVaultBreaker() {
  const maxAttempts = 7;
  let streak = 0;

  console.log("\n=== VAULTBREAKER // COGNIFYZ TASK 1 ===");
  console.log("Crack the hidden vault code (1–100) within 7 attempts.\n");

  while (true) {
    const target = createSecretCode(1, 100);
    let attemptsLeft = maxAttempts;
    let solved = false;

    while (attemptsLeft > 0) {
      const raw = await rl.question(`[Streak ${streak} | Left ${attemptsLeft}] Enter guess: `);
      const guess = Number(raw.trim());

      if (!Number.isInteger(guess) || guess < 1 || guess > 100) {
        console.log("  -> Invalid input. Enter an integer between 1 and 100.");
        continue;
      }

      attemptsLeft -= 1;

      if (guess === target) {
        streak += 1;
        solved = true;
        console.log(`  -> Congratulations! Tumne vault break kar liya. (Code: ${target}) Streak: ${streak}\n`);
        break;
      }

      const direction = guess < target ? "HIGHER" : "LOWER";
      const heat = getThermalHint(guess, target);
      console.log(`  -> Hint: Go ${direction} | Thermal: ${heat}`);
    }

    if (!solved) {
      streak = 0;
      console.log(`  -> VAULT SEALED. Code was ${target}. Streak reset.\n`);
    }

    const again = (await rl.question("Play another round? (y/n): ")).trim().toLowerCase();
    if (again !== "y") break;
  }

  rl.close();
  console.log("Session closed.");
}

runVaultBreaker();
