// Voegt wijzigingen van dit apparaat samen met die van een ander apparaat.
// base = laatst bekende online versie, local = dit apparaat, remote = wat nu online staat.
// Per project en per shot: wat hier veranderd is wint, de rest komt van online.
// ponytail: per hele shot, niet per veld; twee apparaten die hetzelfde shot tegelijk wijzigen -> dit apparaat wint.

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function mergeById(base = [], local = [], remote = []) {
  const byId = arr => new Map(arr.map(x => [x.id, x]));
  const B = byId(base), L = byId(local), R = byId(remote);
  const out = [];
  for (const r of remote) {
    const b = B.get(r.id), l = L.get(r.id);
    if (b && !l) continue;                         // hier verwijderd
    out.push(l && b && !same(l, b) ? l : r);       // hier gewijzigd -> lokale versie
  }
  for (const l of local) {
    if (R.has(l.id)) continue;
    const b = B.get(l.id);
    if (!b || !same(l, b)) out.push(l);            // nieuw hier (of hier gewijzigd, online verwijderd)
  }
  return out;
}

export function mergeState(base, local, remote) {
  const projects = mergeById(base.projects, local.projects, remote.projects);
  const shotsByProject = {};
  for (const p of projects) {
    shotsByProject[p.id] = mergeById(
      base.shotsByProject?.[p.id], local.shotsByProject?.[p.id], remote.shotsByProject?.[p.id]);
  }
  return { projects, shotsByProject };
}
