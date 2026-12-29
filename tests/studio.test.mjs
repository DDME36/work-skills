import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync,readFileSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../skills/ddme-thai-studio/',import.meta.url));
function run(...args){return spawnSync(process.execPath,[join(root,'scripts/studio.mjs'),...args],{encoding:'utf8'})}
function pair(th,en){
 const tmp=mkdtempSync(join(tmpdir(),'ddme-'));
 try {
 const f=join(tmp,'data.json');writeFileSync(f,JSON.stringify([{id:'A',th,en}]));
 return run('pairs',f).status;
 }finally{rmSync(tmp,{recursive:true,force:true})}
}
test('demo pairs',()=>assert.equal(run('pairs',join(root,'examples/paired-facts.json')).status,0));
test('Thai numerals, thousands and units',()=>assert.equal(pair('๑,๒๐๐ กก.','1,200 kg'),0));
for(const [id,th,en] of [
 ['different number','25 กก.','26 kg'],['wrong unit','25 กก.','25 mm'],['wrong tag','HP-01','HP-02'],['lost boundary','สูงสุด 78 ถุง/ชม.','78 bags/h'],['lost uncertainty','อาจรอ 45 วินาที','waits for 45 s'],['lost inequality','< 100','≤ 100'],['wrong revision','Rev. 2','Rev. 3'],['precision changed','3.0 มม.','3 mm'],['duplicated count','5 ถุง','5 bags and 5 bags']
])test(id,()=>assert.equal(pair(th,en),1));
test('malformed record',()=>assert.equal(pair('','missing'),2));
test('available stock and no feed',()=>{const r=JSON.parse(run('buffer','30','24','90').stdout);assert.equal(r.unmet_kg,6);assert.equal(r.unmet_seconds,15);assert.equal(r.served_kg,30)});
test('exact exhaustion',()=>assert.equal(JSON.parse(run('buffer','36','24','90').stdout).unmet_seconds,0));
test('zero demand',()=>assert.equal(JSON.parse(run('buffer','25','0','120').stdout).remaining_kg,25));
test('reject negative flow',()=>assert.equal(run('buffer','10','-3','2').status,2));
test('doctor',()=>assert.match(run('doctor').stdout,/Discovery only/));
test('no silent global installs',()=>{assert.doesNotMatch(run('plan','sim').stdout,/ -g/);assert.match(run('plan','sim','--global').stdout,/simpy -g/)});
test('unknown id fails',()=>assert.equal(run('plan','install-all').status,2));
test('local links resolve',()=>{for(const m of readFileSync(join(root,'SKILL.md'),'utf8').matchAll(/\]\(([^)]+)\)/g))assert.ok(existsSync(join(root,m[1])),m[1])});
test('extension previews',()=>{const reg=JSON.parse(readFileSync(join(root,'registry.json'),'utf8'));const ids=reg.extensions.map(e=>e.id);assert.equal(new Set(ids).size,ids.length);for(const id of ids)assert.equal(run('plan',id).status,0)});
test('portable edition matches the source',()=>assert.equal(spawnSync(process.execPath,[fileURLToPath(new URL('../tools/build.mjs',import.meta.url)),'--check']).status,0));
