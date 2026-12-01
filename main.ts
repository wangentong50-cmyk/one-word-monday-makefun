// One word for Monday, second take: there is no skipping it.
// The word does the whole job on its own — no explanation needed.
import * as fs from "node:fs";

function mondayInOneWord(): string {
  return "Inescapable";
}

const word = mondayInOneWord();
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", word, "utf8");
console.log(word);
