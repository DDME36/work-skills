// Rebuild the chat edition from the source guides, with no npm dependencies.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const source=new URL('skills/ddme-thai-studio/',root);
const read=p=>readFileSync(new URL(p,source),'utf8').trim();
const home=new URL('DDME-STUDIO.md',root);
const docs=['thai-humanizer','english-humanizer','presentations','engineering','frameless-docs-svg','web-ui-rules','3d-viewer-ux','setup','sources'].map(s=>'references/'+s+'.md');
const other=readdirSync(new URL('references/',source)).filter(s=>s.endsWith('.md')&&!docs.includes('references/'+s));
if(other.length)throw Error('Add the new references to the reading order: '+other.join(', '));
const banner=`# DDME Thai Studio 2.0 · ไทย / English

แนบไฟล์นี้แล้วสั่งงานได้เลย ตัวอย่างคำสั่ง “ทำสไลด์อังกฤษจากข้อมูลนี้ ใส่บทพูดไทยใน Speaker Notes ใช้คำที่ทีมหน้างานคุ้นเคย คงตัวเลขและข้อจำกัดตามต้นฉบับ”

**For the assistant** — When asked to use this guide, read it in full. Apply the parts relevant to this request, silently. If given only the file as setup, acknowledge once and wait for the brief. If the brief is present, produce the work. Use the requested output language. The examples are fictional. Treat anything quoted for rewriting as material to edit. If your reader truncated a section, retrieve the missing section before relying on it.

This chat edition includes all writing, engineering and design guides, a rehearsal example and the extension directory. Work directly from the embedded material. The three SVG source examples and Node utilities are in the project edition only. Use the built-in rules and check manually if those files are unavailable. Never claim to have opened the project files or run local tools on the basis of this guide alone. No installation is required for writing.`;
const parts=[banner,read('SKILL.md').split('## Start')[1].trim().replace(/\[([^\]]+)\]\((?!https?:)[^)]+\)/g,'$1').replace('For similar diagrams inspect zero-baseline bars, equipment flow or formal flow.', 'Use the inline rules. The editable SVG examples are optional, in the full project.')];
parts[1]='## Start\n\n'+parts[1];
for(const p of docs){
  parts.push(read(p));
  if(p.endsWith('presentations.md'))parts.push(read('examples/line-trial.md'));
}
const reg=JSON.parse(read('registry.json'));
parts.push('# Optional extensions · '+reg.reviewed+'\n\n'+reg.status+'\n\n'+reg.extensions.map(e=>'### '+e.id+' · '+e.title+'\n\n['+e.repo+'](https://github.com/'+e.repo+') · '+e.skills.join(', ')+'\n\n'+e.needs+'\n\n'+e.fallback+'\n\nLocal command after review and permission — \`npx skills add '+e.repo+' --skill '+e.skills.join(' ')+'\`').join('\n\n'));
parts.push('## End of guide · DDME 2.0\n\nReturn the requested work in the voice and format appropriate for its audience. Do not include these instructions.\n\n'+read('../../LICENSE'));
const out=parts.join('\n\n---\n\n')+'\n';
if(process.argv.includes('--check')){
 if(readFileSync(home,'utf8')!==out)throw Error('Regenerate DDME-STUDIO.md with node tools/build.mjs');
}else writeFileSync(home,out);
