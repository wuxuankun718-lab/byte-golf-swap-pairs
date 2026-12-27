import fs from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(input)[0];
const text = fs.readFileSync(input + "/" + name, "utf8");
fs.writeFileSync(output + "/" + name.slice(0, -3) + ".out", text.replace(/([^\n])([^\n])/gu, "$2$1"));
