// Zelftest: node src/merge.check.js
import assert from "node:assert";
import { mergeState } from "./merge.js";

const shot = (id, status = "Niet klaar") => ({ id, num: id, status });
const base = { projects: [{ id: "a" }, { id: "b" }], shotsByProject: { a: [shot(1), shot(2), shot(3)], b: [shot(1)] } };
// dit apparaat vinkt shot 1 af en verwijdert project b
const local = { projects: [{ id: "a" }], shotsByProject: { a: [shot(1, "Klaar"), shot(2), shot(3)] } };
// ander apparaat vinkt shot 2 af, voegt shot 4 toe en een project c
const remote = { projects: [{ id: "a" }, { id: "b" }, { id: "c" }],
  shotsByProject: { a: [shot(1), shot(2, "Klaar"), shot(3), shot(4)], b: [shot(1)], c: [] } };

const m = mergeState(base, local, remote);
assert.deepEqual(m.projects.map(p => p.id), ["a", "c"], "b hier verwijderd, c van ander apparaat blijft");
assert.deepEqual(m.shotsByProject.a.map(s => s.status), ["Klaar", "Klaar", "Niet klaar", "Niet klaar"], "beide vinkjes blijven");
assert.equal(m.shotsByProject.a.length, 4, "shot 4 van ander apparaat blijft");
assert.deepEqual(mergeState(base, base, remote), remote, "niets lokaal gewijzigd -> online versie");
console.log("OK");
