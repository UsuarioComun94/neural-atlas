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

const lh=(patch={})=>({
 lighthouseVersion:'13.0.0',fetchTime:'2026-12-03T12:00:00.000Z',
 finalDisplayedUrl:'https://atlas.example/guia',configSettings:{formFactor:'mobile'},
 audits:{'largest-contentful-paint':{numericValue:4600,numericUnit:'millisecond',scoreDisplayMode:'numeric'}},...patch
});
test('Lighthouse enlaza la URL final exacta, marca laboratorio y no cambia cobertura',()=>{
 const {engine}=app();
 const report={...before,pages:before.pages.map(p=>({...p,speed:undefined}))};
 const joined=engine.withLighthouse(report,lh());
 assert.equal(joined.pages[0].lighthouse.speed.kind,'lab');
 assert.equal(joined.pages[0].lighthouse.speed.lcp_ms,4600);
 assert.equal(joined.pages[0].lighthouse.profile,'móvil');
 assert.equal(joined.complete,report.complete);
 assert.equal(joined.issues,report.issues);
 assert.equal(report.pages[0].lighthouse,undefined);
 assert.ok(engine.actions(joined).some(a=>a.title==='Rendimiento + alcance orgánico'));
});
test('Lighthouse no sobrescribe campo ni inventa clics',()=>{
 const {engine}=app();
 const report={...before,pages:before.pages.map(p=>({...p,search:undefined,speed:{...p.speed,kind:'field',lcp_ms:1800}}))};
 const joined=engine.withLighthouse(report,lh());
 assert.equal(engine.speedOf(joined.pages[0]).lcp_ms,1800);
 assert.equal(joined.pages[0].lighthouse.speed.lcp_ms,4600);
 assert.ok(!engine.actions(joined).some(a=>a.title==='Rendimiento + alcance orgánico'));
});
test('Lighthouse rechaza otra URL, errores, unidades incorrectas y datos más antiguos',()=>{
 const {engine}=app();
 assert.throws(()=>engine.withLighthouse(before,lh({finalDisplayedUrl:'https://atlas.example/guia?otra'})),/no coincide/);
 assert.throws(()=>engine.withLighthouse(before,lh({runtimeError:{code:'ERRORED_DOCUMENT_REQUEST'}})),/no terminó/);
 assert.throws(()=>engine.withLighthouse(before,lh({audits:{'largest-contentful-paint':{numericValue:4.6,numericUnit:'second'}}})),/milisegundos/);
 assert.throws(()=>engine.withLighthouse(before,lh({fetchTime:'2026-02-31T12:00:00Z'})),/fecha/);
 assert.throws(()=>engine.withLighthouse(engine.withLighthouse(before,lh()),lh({fetchTime:'2026-12-02T12:00:00Z'})),/más reciente/);
});
test('entrada local Lighthouse agrega evidencia y preserva la válida si se carga un archivo inválido',async()=>{
 const {get}=app();
 get('current').files=[{size:100,text:async()=>JSON.stringify(before)}];
 await get('current').events.change();
 assert.equal(get('lighthouse').disabled,false);
 const upload=async report=>{get('lighthouse').files=[{size:100,text:async()=>JSON.stringify(report)}];await get('lighthouse').events.change()};
 await upload(lh());
 assert.match(get('lab-results').textContent,/4600 ms · laboratorio/);
 await upload(lh({finalDisplayedUrl:'https://otra.example/guia'}));
 assert.match(get('lab-status').textContent,/No se agregó/);
 assert.match(get('lab-results').textContent,/4600 ms · laboratorio/);
 await get('demo').events.click();
 assert.equal(get('lighthouse').disabled,true);
 assert.match(get('lab-results').textContent,/no medido/);
});

test('Arquitectura VICS: cinco decisiones y fuentes sin trasladarlas al portfolio o demo',()=>{
 const {get}=app();
 assert.equal(get('architecture').hidden,true);
 get('vics').events.click();
 assert.equal(get('architecture').hidden,false);
 assert.equal(get('architecture-rows').children.length,5);
 assert.match(get('architecture-limits').textContent,/Sin Search Console/);
 assert.match(get('architecture-rows').textContent,/Posponer una landing separada/);
 assert.match(get('architecture-rows').textContent,/Cómo comprobarlo/);
 get('portfolio').events.click();
 assert.equal(get('architecture').hidden,true);
 assert.equal(get('architecture-rows').children.length,0);
});

const reviewFile=read('audits/vics-evidence.json');
test('Controles repetibles: procesa VICS y declara fuentes faltantes',()=>{
 const {get}=app(); get('vics').events.click();
 assert.equal(get('repeat-rows').children.length,5);
 assert.match(get('repeat-rows').textContent,/Hallazgos del informe/);
 assert.match(get('repeat-rows').textContent,/sin datos de demanda/i);
 assert.match(get('repeat-coverage').textContent,/Bing Keyword Research: No medido/);
 assert.match(get('repeat-coverage').textContent,/Métricas de búsqueda: No medido/);
 assert.match(get('repeat-coverage').textContent,/cobertura parcial/);
 get('portfolio').events.click();
 assert.equal(get('repeat-rows').children.length,5);
 assert.doesNotMatch(get('repeat-rows').textContent,/themexriver\.com|implementación, contrato, pagos/);
});
test('Controles repetibles: adjunta evidencia solo al mismo sitio, alcance y fecha',async()=>{
 const {engine,get}=app(); get('vics').events.click();
 const loadEvidence=async data=>{get('audit-evidence').files=[{size:200,text:async()=>JSON.stringify(data)}];await get('audit-evidence').events.change()};
 const obs={control:'agenda',source:'bing',date:'2026-12-03',note:'Idea de prueba, no demanda confirmada.'};
 const sample={...reviewFile,observations:[obs]};
 await loadEvidence(sample);
 assert.match(get('audit-evidence-status').textContent,/Evidencia aplicada/);
 assert.match(get('repeat-coverage').textContent,/Bing Keyword Research: 1/);
 await loadEvidence({...sample,auditDate:'2026-12-01'});
 assert.match(get('audit-evidence-status').textContent,/No se agregó/);
 assert.match(get('repeat-coverage').textContent,/Bing Keyword Research: 1/);
 assert.throws(()=>engine.validateEvidence(vics,{...sample,observations:[{...obs,url:'https://otro.example/'}]}),/fuera/);
 assert.throws(()=>engine.validateEvidence(vics,{...sample,scope:'https://vicsolutions.us/en/'}),/coincidir/);
 assert.throws(()=>engine.validateEvidence(vics,{...sample,observations:[{...obs,reference:'javascript:alert(1)'}]}),/inválida/);
});
test('Controles repetibles: reevaluación con Lighthouse no lo presenta como campo',async()=>{
 const {get}=app();
 get('current').files=[{size:100,text:async()=>JSON.stringify({...before,pages:before.pages.map(({speed,...p})=>p)})}];
 await get('current').events.change();
 get('lighthouse').files=[{size:100,text:async()=>JSON.stringify(lh())}];
 await get('lighthouse').events.change();
 assert.match(get('repeat-coverage').textContent,/Métricas de búsqueda: 1 URL/);
 assert.match(get('repeat-coverage').textContent,/laboratorio: 1 · Campo: No medido/);
 assert.match(get('repeat-rows').textContent,/Sin verificar/);
});
