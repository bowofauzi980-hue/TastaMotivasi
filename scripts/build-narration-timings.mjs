// Convert Edge-TTS WebVTT subtitles into exact cue timings used by captions.
import fs from "node:fs";
const input = process.argv[2] || "public/audio/rasta-narasi.vtt";
const output = process.argv[3] || "src/films/rasta-autopilot/narration-timing.generated.ts";
const vtt = fs.readFileSync(input, "utf8").replace(/^\uFEFF/, "");
const stamp = (v) => { const [h,m,r]=v.replace(",",".").split(":"); return Number(h)*3600+Number(m)*60+Number(r); };
const cues = [];
for (const block of vtt.split(/\r?\n\s*\r?\n/)) {
 const lines=block.split(/\r?\n/), ix=lines.findIndex(x=>x.includes("-->"));
 if(ix<0) continue;
 const [a,b]=lines[ix].split("-->").map(x=>x.trim().split(/\s+/)[0]);
 const w=lines.slice(ix+1).join(" ").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").trim();
 if(w) cues.push({w,s:stamp(a),e:stamp(b)});
}
if(cues.length<5) throw new Error("Subtitle VTT cue tidak cukup.");
fs.writeFileSync(output,"export const NARRATION_CUES = "+JSON.stringify(cues,null,2)+" as const;\n");
console.log("Cue narasi tersinkron:",cues.length);
