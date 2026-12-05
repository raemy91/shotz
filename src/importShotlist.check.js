// Zelftest: node src/importShotlist.check.js ["pad/naar/Shotlist.xlsx" aantal]
import assert from "node:assert";
import { parseShotlistRows } from "./importShotlist.js";

const kop = ["Tijdvlak", "Shot", "Scene / Actie", "Type shot", "Medium", "Locatie", "Opmerkingen", "Gedraaid"];
const p = parseShotlistRows([
  ["Shotlist Test BV · fotoshoot 1 januari"], [],
  ["Nog in te vullen", "Aankomst en opbouw"], [],
  ["1. Portretten"], kop,
  ["13:00 - 13:05", 1, "Portret van Anna", "Portret", "Foto", "Hal", "Lachen", "✓"],
  ["13:05 - 13:10", "Uitloop", "", "", "", "", "", ""],
  ["2. Blok 1: Sales"], kop,
  ["14:00 - 14:10", 2, "Overleg", "Wide", "Foto", "Spreekkamer", "", ""],
  ["SUGGESTIESHOTS"], kop,
  ["", "S1", "Extra", "Wide", "Foto", "Hal", "", ""],
]);
assert.equal(p.name, "Test BV · fotoshoot 1 januari");
assert.equal(p.client, "Test BV");
assert.equal(p.shots.length, 2, "blokrij en suggesties tellen niet mee");
assert.deepEqual([p.shots[0].start, p.shots[0].end, p.shots[0].status], ["13:00", "13:05", "Klaar"]);
assert.equal(p.shots[1].scene, "Blok 1: Sales");
assert.equal(p.shots[0].notes, "Lachen");

const [pad, aantal] = process.argv.slice(2);
if (pad) {
  const XLSX = await import("xlsx");
  const fs = await import("node:fs");
  const wb = XLSX.read(fs.readFileSync(pad));
  const blad = wb.SheetNames.find(n => /^shotlist/i.test(n)) || wb.SheetNames[0];
  const echt = parseShotlistRows(XLSX.utils.sheet_to_json(wb.Sheets[blad], { header: 1, defval: "" }));
  if (aantal) assert.equal(echt.shots.length, Number(aantal));
  console.log(echt.name, "|", echt.client, "|", echt.shots.length, "shots");
}
console.log("OK");
