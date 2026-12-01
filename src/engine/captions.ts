// RobMotion — caption per kata dari words.json (hasil scripts/transcribe.py).
// Potongan berawalan "-" digabung ke kata sebelumnya, salah dengar dibetulkan lewat `fix`,
// tanda baca di ujung dibuang (gaya caption game showcase).
export type Word = { w: string; s: number; e: number };
export type Captions = { words: Word[]; wordAt: (t: number) => { w: string; s: number } | null; lineAt: (t: number) => { words: Word[]; active: number; start: number } | null };

export const makeCaptions = (raw: { words: Word[] }, fix: Record<string, string> = {}, post?: (w: string) => string): Captions => {
  const out: Word[] = [];
  for (const src of raw.words) {
    let txt = fix[src.w] ?? src.w;
    if (txt.startsWith("-") && out.length) {
      const prev = out[out.length - 1];
      prev.w += txt;
      prev.e = src.e;
      continue;
    }
    txt = txt.replace(/^-/, "");
    out.push({ w: txt, s: src.s, e: src.e });
  }
  const words = out.map((w) => {
    let t = w.w.replace(/[.,!?;:]+$/, "");
    if (post) t = post(t);
    return { ...w, w: t };
  });
  /** Kata yang tampil di detik VO t (ditahan sampai kata berikut, hilang saat jeda panjang). */
  const wordAt = (t: number) => {
    let lo = -1;
    for (let i = 0; i < words.length; i++) if (words[i].s <= t) lo = i;
    if (lo < 0) return null;
    const cur = words[lo];
    const next = words[lo + 1];
    const hold = next ? Math.min(next.s, cur.e + 0.35) : cur.e + 0.4;
    return t < hold ? { w: cur.w, s: cur.s } : null;
  };
  // Multi-word entries are sentence captions, rendered one phrase per line.
  const phraseMode = words.some((w) => w.w.includes(" "));
  const lines: Word[][] = [];
  if (phraseMode) lines.push(...words.map((w) => [w]));
  else for (let i = 0; i < words.length; i += 4) lines.push(words.slice(i, i + 4));
  const lineAt = (t: number) => {
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const next = lines[i + 1];
      if (t < line[0].s) continue;
      const end = next ? Math.min(line[line.length - 1].e + 0.45, next[0].s) : line[line.length - 1].e + 0.45;
      if (t <= end) {
        let active = 0;
        for (let j = 0; j < line.length; j++) if (line[j].s <= t) active = j;
        return { words: line, active, start: line[0].s };
      }
    }
    return null;
  };
  return { words, wordAt, lineAt };
};
