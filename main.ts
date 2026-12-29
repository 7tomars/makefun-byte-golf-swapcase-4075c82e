import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR;
const output = process.env.MAKEFUN_OUTPUT_DIR;
const name = readdirSync(input)[0];
const text = readFileSync(input + "/" + name, "utf8");
writeFileSync(output + "/" + name.slice(0, -2) + "out", text.replace(/[A-Za-z]/g, letter => letter < "a" ? letter.toLowerCase() : letter.toUpperCase()));
