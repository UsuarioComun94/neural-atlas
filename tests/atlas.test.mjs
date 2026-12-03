import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import test from 'node:test';

const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const code=html.match(/<script>([\s\S]+)<\/script>/)[1];
const read=name=>JSON.parse(readFileSync(new URL('../'+name,import.meta.url),'utf8'));
const before=read('examples/before.json'),after=read('examples/after.json');
const vics=read('audits/vics.json'),portfolio=read('audits/portfolio.json');
const api=read('audits/vics-auditor-sample.json');
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.events={};this.attrs={};this.value='';this.files=[];this.content='';}
 set textContent(v){this.content=String(v);this.children=[];}
 get textContent(){return this.content+this.children.map(x=>x.textContent).join(' ');}
 append(...x){this.children.push(...x);}
 replaceChildren(...x){this.children=x;this.content='';}
 addEventListener(k,v){this.events[k]=v;}
 setAttribute(k,v){this.attrs[k]=v;}
 querySelectorAll(tag){return this.children.filter(x=>x.tag===tag);}
 focus(){}
}
function app(){
 const el=new Map();
 const get=id=>{if(!el.has(id))el.set(id,new Element('div'));return el.get(id);};
 const document={getElementById:get,createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t)};
 return {...runInNewContext(code+'\n;({engine,adaptSeoReport})',{URL,document}),get};
}
test('demostración: tres cruces y acciones',()=>assert.equal(app().engine.actions(before).length,3));
test('una corrida completa confirma la corrección',()=>assert.equal(app().engine.compare(before,after)[0].lifecycle,'resolved'));
test('una corrida parcial no confirma la corrección',()=>assert.equal(app().engine.compare(before,{...after,complete:false})[0].lifecycle,'unverified'));
test('una regla no reejecutada no se marca resuelta',()=>assert.equal(app().engine.compare(before,{...after,pages:after.pages.map(p=>({...p,checked:[]}))})[0].lifecycle,'unverified'));
test('no cruza proyectos distintos alojados en Google Sites',()=>assert.throws(()=>app().engine.compare({...portfolio,date:'2026-12-01',scope:'https://sites.google.com/view/otro/',pages:[],issues:[]},portfolio),/alcance/));
test('no admite URL ajenas al alcance de un proyecto',()=>assert.throws(()=>app().engine.validate({...portfolio,pages:[{...portfolio.pages[0],url:'https://sites.google.com/view/otro/home'}]}),/Página inválida/));
test('muestras reales válidas y parciales',()=>{const {engine}=app();assert.equal(engine.validate(vics).issues.length,8);assert.equal(engine.validate(portfolio).issues.length,2);assert.equal(engine.validate(vics).complete,false);assert.equal(engine.validate(portfolio).complete,false);});
test('importa resultado real del motor, con cobertura parcial',()=>{const {engine,adaptSeoReport}=app();const audit=engine.validate(adaptSeoReport(api,'2026-12-02'));assert.equal(audit.pages.length,5);assert.equal(audit.issues.length,8);assert.equal(audit.complete,false);assert.ok(audit.pages.every(p=>!p.checked.length));assert.ok(audit.issues.some(x=>x.rule==='ONP-005'));});
test('una exportación sin fecha no inventa cuándo se midió',()=>assert.throws(()=>app().adaptSeoReport(api,''),/fecha/));
test('no se muestra diagnóstico de CTR o LCP sin datos',()=>{const {engine}=app();assert.equal(engine.actions(vics).filter(a=>!a.rule).length,0);});
test('controles de interfaz y evidencia real',()=>{const {get}=app();get('vics').events.click();assert.match(get('actions').textContent,/Botones principales/);assert.match(get('scopeNotes').textContent,/429/);assert.equal(get('actions').children.length,3);assert.match(get('geo').textContent,/No medido/);get('portfolio').events.click();assert.match(get('actions').textContent,/Contenido principal incrustado/);get('compareDemo').events.click();assert.match(get('history').textContent,/Resuelto/);get('partialDemo').events.click();assert.match(get('history').textContent,/Sin verificar/);});
test('la interfaz importa el JSON del motor con fecha separada',async()=>{const {get}=app();get('reportDate').value='2026-12-02';get('current').files=[{size:4200,text:async()=>JSON.stringify(api)}];await get('current').events.change();assert.match(get('status').textContent,/parcial/);assert.match(get('history').textContent,/ONP-005/);});

test('el adaptador mantiene el alcance y el objetivo de Google Sites',()=>{
 const {engine,adaptSeoReport}=app();
 const make=(n,date,url)=>adaptSeoReport({...api,url:'https://sites.google.com/view/'+n+'/home',pages:[{url:url??'https://sites.google.com/view/'+n+'/home',title:n}],issues:[]},date);
 const a=make('uno','2026-12-01'),b=make('uno','2026-12-02'),c=make('dos','2026-12-02');
 assert.equal(a.scope,'https://sites.google.com/view/uno/');assert.equal(a.target,'https://sites.google.com/view/uno/home');
 assert.equal(engine.compare(a,b).length,0);assert.throws(()=>engine.compare(a,c),/alcance/);
 assert.throws(()=>engine.validate(make('uno','2026-12-02','https://sites.google.com/view/unomas/home')),/Página inválida/);
});
test('el adaptador conserva cifras y advertencias de cobertura',()=>{
 const {adaptSeoReport}=app();const report=adaptSeoReport({...api,errors:[{code:'upstream_parse_failed'}]},'2026-12-02');
 assert.match(report.notes.join(' '),/HTML analizados: 5/);assert.match(report.notes.join(' '),/upstream_parse_failed/);
});
