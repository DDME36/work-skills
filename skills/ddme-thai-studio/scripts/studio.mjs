// Node 20+. Offline; no child process, network, or file writes.
import {existsSync,readFileSync,statSync,accessSync,constants} from 'node:fs';
import {join,delimiter} from 'node:path';
import {homedir} from 'node:os';
import {fileURLToPath} from 'node:url';

const base=fileURLToPath(new URL('../',import.meta.url));
const read=p=>JSON.parse(readFileSync(p,'utf8').replace(/^\uFEFF/,''));
const {extensions}=read(join(base,'registry.json'));
const byId=new Map(extensions.map(e=>[e.id,e]));
const [action='help',...args]=process.argv.slice(2);
const fail=msg=>{throw new Error(msg)};
function doctor(){
  console.log('Node '+process.version+' | '+process.cwd());
  const dirs=['.agents/skills','.claude/skills','.cursor/skills','.codex/skills','.agent/skills','.gemini/skills','.gemini/config/skills','.config/opencode/skills'];
  const roots=[...new Set([process.cwd(),homedir()].flatMap(r=>dirs.map(p=>join(r,p))))];
  if(process.env.CODEX_HOME)roots.push(join(process.env.CODEX_HOME,'skills'));
  for(const id of ['ddme-thai-studio',...extensions.flatMap(e=>e.skills)]){
    const seen=roots.map(r=>join(r,id,'SKILL.md')).filter(p=>existsSync(p));
    console.log(id+' | '+(seen.join(' | ')||'not seen in default paths'));
  }
  for(const name of ['npx','git','python3','python','uv','soffice','pdftoppm','chromium']){
    const suffixes=process.platform==='win32'?['.exe','.cmd','.bat']:[''];
    const seen=(process.env.PATH||'').split(delimiter).filter(Boolean).some(dir=>suffixes.some(s=>{
      try{const f=join(dir,name+s);accessSync(f,constants.X_OK);return statSync(f).isFile()}catch{return false}
    }));
    console.log(name+' | '+(seen?'on PATH':'not seen on PATH'));
  }
  console.log('Discovery only. Verify your agent, version, packages and actual output separately.');
}
function plan(){
  const ids=[...new Set(args.filter(x=>x!=='--global'))];
  if(!ids.length)fail('Choose one or more of '+[...byId.keys()].join(', '));
  for(const id of ids)if(!byId.has(id))fail('Unknown option '+id);
  console.log('Preview only. Review source, list and requirements first. Scope: '+(args.includes('--global')?'global':'current project'));
  for(const id of ids){
    const e=byId.get(id);
    if(!/^[\w-]+\/[\w.-]+$/.test(e.repo)||!e.skills.every(s=>/^[a-z\d-]+$/.test(s)))fail('Invalid registry name');
    const cmd='npx skills add '+e.repo;
    console.log('\n'+id+' | '+e.title+'\nhttps://github.com/'+e.repo+'\n'+e.needs+'\n'+cmd+' --list\n'+cmd+' --skill '+e.skills.join(' ')+(args.includes('--global')?' -g':'')+'\nAlternative: '+e.fallback);
  }
}
// Compare explicit numerals, familiar units, equipment IDs and selected qualifications.
// This is a reviewer aid, not a translator or an approval gate.
function signals(t){
  let s=t.normalize('NFC').replace(/[๐-๙]/g,c=>String(c.charCodeAt(0)-3664)).replace(/(\d),(?=\d{3}(?!\d))/g,'$1').replace(/−/g,'-').replace(/\s*\/\s*/g,'/').replace(/<=/g,'≤').replace(/>=/g,'≥');
  const out=[];
  const take=(rx,make)=>{s=s.replace(rx,(hit,...parts)=>{out.push(make(hit,...parts));return ' '})};
  take(/\b[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-\d+[A-Z]?\b/g,h=>'tag '+h);
  take(/(?:Rev\.?\s*|ฉบับแก้ไขที่\s*)([A-Za-z0-9.]+)/gi,(_,v)=>'rev '+v.replace(/\.$/,''));
  const units=[['bags/h',/ถุง\/(?:ชม\.?|ชั่วโมง)|bags?\/h(?:r)?\b|bags? per hour\b/gi],['kg/min',/กก\.?\/นาที|kg\/min\b/gi],['kg/h',/กก\.?\/(?:ชม\.?|ชั่วโมง)|kg\/h\b/gi],['kg',/กิโลกรัม|กก\.?|kg\b/gi],['mm',/มม\.?|มิลลิเมตร|mm\b/gi],['cm',/ซม\.?|เซนติเมตร|cm\b/gi],['s',/วินาที|seconds?\b|sec\b|s\b/gi],['min',/นาที|minutes?\b|min\b/gi],['h',/ชั่วโมง|ชม\.?|hours?\b|h\b/gi],['%',/%|percent\b/gi],['bags',/ถุง|bags?\b/gi]];
  for(const [unit,rx] of units)s=s.replace(new RegExp('(\\d)\\s*(?:'+rx.source+')','gi'),(_,d)=>d+'{'+unit+'}');
  take(/[≤≥<>~]?\s*[+-]?\d+(?:\.\d+)?(?:\{[^}]+\})?/g,h=>h.replace(/\s/g,''));
  for(const [label,rx] of [['max',/สูงสุด|ไม่เกิน|\b(?:up to|maximum|at most)\b/i],['min',/อย่างน้อย|ไม่น้อยกว่า|\b(?:at least|minimum)\b/i],['estimate',/คาดว่า|ประมาณ|\b(?:estimated?|expected|about|approximately)\b/i],['pending',/รอยืนยัน|ยังไม่ยืนยัน|\b(?:tbc|unconfirmed|pending confirmation)\b/i],['possible',/อาจ|\b(?:may|might|could)\b/i],['required',/ต้อง(?!การ)|\b(?:must|required|shall)\b/i]])if(rx.test(s))out.push(label);
  return out.sort();
}
function pairs(){
  if(args.length!==1)fail('pairs expects one JSON file');
  const rows=read(args[0]);
  if(!Array.isArray(rows)||!rows.length)fail('Expected a non-empty array');
  const seen=new Set();let flags=0;
  for(const row of rows){
    if(!row||!['id','th','en'].every(k=>typeof row[k]==='string'&&row[k].trim())||seen.has(row.id))fail('Use unique id, th and en strings');
    seen.add(row.id);
    const th=signals(row.th),en=signals(row.en);
    if(JSON.stringify(th)!==JSON.stringify(en)){
      flags++;console.log('REVIEW '+row.id+' | TH '+th.join(', ')+' | EN '+en.join(', '));
    }
  }
  console.log(rows.length+' pairs | '+flags+' flagged. Still check meaning, source, signs, negation and which value belongs to which item.');
  if(flags)process.exitCode=1;
}
function buffer(){
  if(args.length!==3||args.some(a=>!/^(?:\d+\.?\d*|\.\d+)$/.test(a)||!Number.isFinite(Number(a))))fail('buffer <usable kg> <demand kg/min> <no-feed seconds> (non-negative numbers)');
  const [stock,rate,seconds]=args.map(Number);
  const needed=rate*seconds/60, served=Math.min(needed,stock);
  const gap=Math.max(0,needed-stock);
  const empty=rate?Math.min(seconds,gap*60/rate):0;
  const clean=n=>{if(!Number.isFinite(n))fail('Input outside calculation range');return +n.toPrecision(12)};
  console.log(JSON.stringify({model:'constant demand, zero inflow and losses, usable stock only',required_kg:clean(needed),served_kg:clean(served),remaining_kg:clean(stock-served),unmet_kg:clean(gap),unmet_seconds:clean(empty)},null,2));
}
try{
 switch(action){
 case 'doctor': doctor();break;
 case 'plan': plan();break;
 case 'pairs': pairs();break;
 case 'buffer': buffer();break;
 case 'help': console.log('doctor | plan <ids> [--global] | pairs <file.json> | buffer <usable kg> <kg/min> <seconds>\n'+[...byId.keys()].join(' '));break;
 default: fail('Unknown command. Run help.');
 }
}catch(e){console.error(e.message);process.exitCode=2}
