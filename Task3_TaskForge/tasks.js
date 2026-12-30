import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

class Task {
  constructor(id, title, priority = "MEDIUM", completed = false) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.completed = completed;
  }
}

const rl = readline.createInterface({ input, output });
const tasks = [];
let nextId = 1;

function listTasks() {
  if (tasks.length === 0) {
    console.log("  -> No tasks yet.");
    return;
  }
  console.log("\n--- TASKFORGE LIST ---");
  for (const t of tasks) {
    const status = t.completed ? "[✓]" : "[ ]";
    console.log(`  #${t.id} ${status} ${t.title} (${t.priority})`);
  }
  console.log("");
}

async function main() {
  console.log("\n=== TASKFORGE CLI // COGNIFYZ TASK 3 ===");
  while (true) {
    console.log("\n1) Create Task  2) Read Tasks  3) Update Task  4) Delete Task  5) Exit");
    const choice = (await rl.question("Select option: ")).trim();

    if (choice === "1") {
      const title = (await rl.question("Title: ")).trim();
      const priority = (await rl.question("Priority (HIGH/MEDIUM/LOW): ")).trim().toUpperCase() || "MEDIUM";
      if (!title) {
        console.log("  -> Title cannot be empty.");
        continue;
      }
      tasks.push(new Task(nextId++, title, priority));
      console.log("  -> Task created.");
    } else if (choice === "2") {
      listTasks();
    } else if (choice === "3") {
      listTasks();
      const id = Number(await rl.question("Enter Task ID to toggle/update: "));
      const task = tasks.find((t) => t.id === id);
      if (!task) {
        console.log("  -> Task not found.");
        continue;
      }
      const newTitle = (await rl.question(`New title (blank to keep "${task.title}"): `)).trim();
      if (newTitle) task.title = newTitle;
      const toggle = (await rl.question("Toggle completed? (y/n): ")).trim().toLowerCase();
      if (toggle === "y") task.completed = !task.completed;
      console.log("  -> Task updated.");
    } else if (choice === "4") {
      listTasks();
      const id = Number(await rl.question("Enter Task ID to delete: "));
      const idx = tasks.findIndex((t) => t.id === id);
      if (idx === -1) {
        console.log("  -> Task not found.");
        continue;
      }
      tasks.splice(idx, 1);
      console.log("  -> Task deleted.");
    } else if (choice === "5") {
      break;
    } else {
      console.log("  -> Invalid option.");
    }
  }
  rl.close();
  console.log("TaskForge session closed.");
}

main();
