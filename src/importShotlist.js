// Leest een shotlist van de Shotlist-agent (build_shotlist.py) en maakt er een Shotz-project van.
// Pure functie op rijen (arrays van cellen), zodat hij zonder browser te testen is: node src/importShotlist.check.js

const KOPPEN = {
  "shot": "nr",
  "tijdvlak": "tijd", "time slot": "tijd",
  "scene / actie": "desc", "scene / action": "desc",
  "type shot": "size", "shot type": "size",
  "camerabeweging": "movement", "camera movement": "movement",
  "medium": "medium",
  "locatie": "location", "location": "location",
  "voice-overtekst": "dialog", "voice-over text": "dialog", "voice-over": "dialog",
  "soort shot": "type", "lens": "lens",
  "opmerkingen": "notes", "notes": "notes",
  "gedraaid": "gedraaid",
};

export function parseShotlistRows(rows) {
  let titel = "", kols = null, sectie = "";
  const shots = [];
  for (const row of rows) {
    const cellen = (row || []).map(c => String(c ?? "").trim());
    const gevuld = cellen.filter(Boolean);
    if (!gevuld.length) continue;
    if (!titel) { titel = gevuld[0]; continue; }
    const laag = cellen.map(c => c.toLowerCase());
    if (laag.includes("shot") && laag.some(c => c.startsWith("scene /"))) {
      kols = laag.map(c => KOPPEN[c] || null);
      continue;
    }
    if (gevuld.length === 1 && cellen[0]) {
      if (/^(suggestieshots|suggested shots)$/i.test(cellen[0])) break; // suggesties zijn nog niet goedgekeurd
      sectie = cellen[0].replace(/^\d+\.\s*/, "");
      continue;
    }
    if (!kols) continue;
    const r = {};
    kols.forEach((k, i) => { if (k) r[k] = cellen[i] || ""; });
    const num = Number(r.nr);
    if (!Number.isInteger(num) || num <= 0) continue; // blokrij (aankomst, pauze, uitloop)
    const [start = "", end = ""] = (r.tijd || "").split(/\s*-\s*/);
    shots.push({
      id: shots.length + 1, num, /* eigen id: shotnummers kunnen dubbel voorkomen */ scene: sectie, subject: "", desc: r.desc || "", size: r.size || "", type: r.type || "",
      location: r.location || "", movement: r.movement || "", lens: r.lens || "", inout: "Binnen", prep: 0,
      start, end, people: 0, props: "", dialog: r.dialog || "", notes: r.notes || "", medium: r.medium || "",
      status: r.gedraaid === "✓" ? "Klaar" : "Niet klaar", img: null, comments: [],
    });
  }
  const naam = titel.replace(/^shotlist\s+/i, "");
  return { name: naam, client: naam.split("·")[0].trim(), shots };
}

export async function importShotlistFile(file) {
  const XLSX = await import("xlsx");
  const wb = XLSX.read(await file.arrayBuffer());
  const blad = wb.SheetNames.find(n => /^shotlist/i.test(n)) || wb.SheetNames[0];
  const rows = XLSX.utils.sheet_to_json(wb.Sheets[blad], { header: 1, defval: "" });
  return parseShotlistRows(rows);
}
