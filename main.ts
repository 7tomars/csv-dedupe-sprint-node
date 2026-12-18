// Entry for make.fun "Fastest CSV Dedupe Sprint in Node".
// Writes entry.txt: the complete main.mjs program the judge reads
// (gate: 1-1000 chars). It dedupes /input/<id>.in to
// /output/<id>.out in one read, one indexOf scan and one join:
// whole lines are Set keys (no field parsing or trimming), each
// slice carries its newline so it serves as both key and output
// piece, and seen.size gives a single hash lookup per row instead
// of has() + add(). Ids come from argv (bare id, <id>.in, or a
// path), else every /input/*.in is processed. Benchmarked against
// split/Set/join and scan/concat variants on 300k-1M row inputs;
// this scan won or tied on duplicate-heavy and unique-heavy data.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = String.raw`// main.mjs: CSV dedupe, one read/scan/join. Exact whole lines
// are keys (no field parsing/trimming); first occurrence wins.
import * as fs from "node:fs";
const args=process.argv.slice(2).map(a=>a.replace(/^.*\/|\.in$/g,""));
const ids=args.length?args:fs.readdirSync("/input")
 .filter(f=>f.endsWith(".in")).map(f=>f.slice(0,-3));
fs.mkdirSync("/output",{recursive:true});
for(const id of ids){
 const text=fs.readFileSync("/input/"+id+".in","utf8");
 const seen=new Set(),kept=[];
 // Slice carries its newline: Set key + output piece in one.
 // Header kept first (a repeat drops); an unterminated last
 // row gains "\n"; no trailing empty piece is produced.
 for(let s=0,e;s<text.length;s=e){
  const nl=text.indexOf("\n",s);
  e=nl<0?text.length:nl+1;
  const line=nl<0?text.slice(s)+"\n":text.slice(s,e),n=seen.size;
  seen.add(line); // one hash lookup per row, not has()+add()
  if(seen.size>n)kept.push(line);
 }
 fs.writeFileSync("/output/"+id+".out",kept.join(""));
}
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", entry);
