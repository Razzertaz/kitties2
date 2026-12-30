"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Load classic browser scripts into one shared context, as tests.html does.
const context = vm.createContext({ structuredClone, console });
for (const file of ["genetics.js", "game.js", "cats.js", "scene.js", "tests.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, file), "utf8"), context, { filename: file });
}

const results = vm.runInContext("runTests()", context);
for (const result of results) {
  console.log(result.ok ? "PASS " + result.name : "FAIL " + result.name + ": " + result.error);
}
const passed = results.filter(result => result.ok).length;
console.log(passed + "/" + results.length + " automated checks passed");
if (!results.length || passed !== results.length) process.exitCode = 1;
