// main.mjs — CSV dedupe: header once, first occurrence and order kept.
// Whole-line rows: no CSV parsing, so quoted commas/spacing stay intact.
import {readFileSync,writeFileSync,readdirSync,mkdirSync} from 'node:fs';
// <id>: from argv, else the .in file found in /input
const raw=process.argv[2]??readdirSync('/input').find(f=>f.endsWith('.in'))??'';
const id=raw.split('/').at(-1).replace(/\.in$/,'');
const text=readFileSync(`/input/${id}.in`,'utf8');
let result='';
if(text){
 const lines=text.split('\n'); // one read/split/pass/join, no per-row I/O
 if(lines.at(-1)==='')lines.pop(); // ignore single trailing empty line
 const seen=new Set([lines[0]]),out=[lines[0]]; // header once if repeated
 for(let i=1;i<lines.length;i++){
  const row=lines[i];
  if(!seen.has(row)){seen.add(row);out.push(row);} // keep first occurrence only
 }
 result=out.join('\n')+'\n'; // every line ends in a newline
}
mkdirSync('/output',{recursive:true});
writeFileSync(`/output/${id}.out`,result);
