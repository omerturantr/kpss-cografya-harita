"use strict";
const MODS=[
 {id:'il',t:'İller',s:'81 il'},
 {id:'bolge',t:'Bölgeler',s:'7 coğrafi bölge'},
 {id:'urun',t:'Tarım & Hayvancılık',s:'ürün → iller'},
 {id:'maden',t:'Maden & Enerji',s:'yataklar, santraller'},
 {id:'dag',t:'Dağlar',s:'volkanik, kıvrım, kırık'},
 {id:'gol',t:'Göller & Barajlar',s:'oluşum tipleri'},
 {id:'akarsu',t:'Akarsular',s:'nehir hatları'},
 {id:'ova',t:'Ovalar',s:'tarım ovaları'},
 {id:'unesco',t:'UNESCO Mirası',s:'tarihi alanlar'}
];
const provRegion={};Object.entries(REGIONS).forEach(([r,ps])=>ps.forEach(p=>provRegion[p]=r));
const plate=n=>String(PLATES.indexOf(n)+1).padStart(2,'0');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const POINTSETS={maden:MINES,dag:MOUNTAINS,ova:PLAINS,unesco:HERITAGE};

let mod='il',mode='test',state={};
const svg=d3.select('#map'),tip=document.getElementById('tip');
const g=svg.append('g'),gProv=g.append('g'),gPL=g.append('g'),gWater=g.append('g'),gRiv=g.append('g'),gPts=g.append('g'),gLbl=g.append('g');
let W,H,proj,path;
function size(){const r=document.querySelector('main').getBoundingClientRect();W=r.width;H=r.height;svg.attr('viewBox',`0 0 ${W} ${H}`);
 proj=d3.geoMercator().fitExtent([[20,20],[W-20,H-20]],{type:'FeatureCollection',features:GEO.provinces});path=d3.geoPath(proj);}
size();
const zoom=d3.zoom().scaleExtent([1,14]).on('zoom',e=>{g.attr('transform',e.transform);const k=e.transform.k;
  gPts.selectAll('circle').attr('r',d=>(d.big?7:6)/Math.sqrt(k)).attr('stroke-width',1.5);
  gLbl.selectAll('text').attr('font-size',11/Math.sqrt(k)).attr('stroke-width',3/Math.sqrt(k));
  gPL.selectAll('text').attr('font-size',Math.max(5,9/Math.sqrt(k))).attr('stroke-width',2/Math.sqrt(k));
  gLbl.selectAll('text').attr('dy',-9/Math.sqrt(k));});
svg.call(zoom);
d3.select('#zin').on('click',()=>svg.transition().call(zoom.scaleBy,1.6));
d3.select('#zout').on('click',()=>svg.transition().call(zoom.scaleBy,1/1.6));
d3.select('#zreset').on('click',()=>svg.transition().call(zoom.transform,d3.zoomIdentity));

function showTip(e,t){tip.textContent=t;tip.style.opacity=1;const r=document.querySelector('main').getBoundingClientRect();tip.style.left=(e.clientX-r.left+12)+'px';tip.style.top=(e.clientY-r.top+12)+'px'}
function hideTip(){tip.style.opacity=0}

function draw(){
 gProv.selectAll('path').data(GEO.provinces).join('path').attr('class','prov').attr('d',path)
  .on('click',(e,d)=>onProv(d.properties.name))
  .on('mousemove',(e,d)=>{if(mode==='study'||showLabels||state.revealedProv?.has(d.properties.name))showTip(e,`${plate(d.properties.name)} ${d.properties.name} · ${provRegion[d.properties.name]}`)})
  .on('mouseleave',hideTip);
 gPL.selectAll('text').data(GEO.provinces).join('text').attr('class','plbl').attr('text-anchor','middle')
  .attr('x',d=>proj([d.properties.cx,d.properties.cy])[0]).attr('y',d=>proj([d.properties.cx,d.properties.cy])[1]).text(d=>d.properties.name);
 gWater.selectAll('path').data(GEO.lakes).join('path').attr('class','lake').attr('d',path);
 gRiv.selectAll('g').data(GEO.rivers).join(enter=>{const gg=enter.append('g');gg.append('path').attr('class','riverhit');gg.append('path').attr('class','river');return gg})
  .each(function(d){d3.select(this).selectAll('path').attr('d',path(d))});
 svg.call(zoom.transform,d3.zoomTransform(svg.node()));
}
let showLabels=false;
document.getElementById('lblToggle').onchange=e=>{showLabels=e.target.checked;gPL.style('display',showLabels?null:'none')};
gPL.style('display','none');

// ---------- module setup ----------
function items(){ // returns list of {name, info, kind}
 if(mod==='il')return GEO.provinces.map(f=>({name:f.properties.name,info:`Plaka ${plate(f.properties.name)} · ${provRegion[f.properties.name]} Bölgesi`}));
 if(mod==='bolge')return GEO.provinces.map(f=>({name:f.properties.name}));
 if(mod==='urun')return PRODUCTS.map(p=>({name:p.name,provs:p.provs,info:p.note}));
 if(POINTSETS[mod])return POINTSETS[mod].map(p=>({name:p[0],lat:p[1],lon:p[2],info:p[3]}));
 if(mod==='gol')return GEO.lakes.map(l=>({name:l.properties.name,info:LAKE_INFO[l.properties.name]||'',lake:l})).concat(EXTRA_LAKES.map(p=>({name:p[0],lat:p[1],lon:p[2],info:p[3]})));
 if(mod==='akarsu')return GEO.rivers.map(r=>({name:r.properties.name,info:RIVER_INFO[r.properties.name]||''}));
}
function setup(){
 hideTip();state={items:items(),score:0,wrongN:0,done:0,wrongs:[],revealedProv:new Set()};
 document.querySelectorAll('.mod').forEach(b=>b.classList.toggle('on',b.dataset.id===mod));
 document.getElementById('mStudy').classList.toggle('on',mode==='study');document.getElementById('mTest').classList.toggle('on',mode==='test');
 gProv.classed('clickprov',['il','bolge','urun'].includes(mod)||mode==='study');
 gProv.selectAll('path').attr('class','prov').style('fill',null);
 legend(false);
 // water layer visibility & interactivity
 const lakesActive=mod==='gol';
 gWater.selectAll('path').classed('act',lakesActive).attr('class',function(){return 'lake'+(lakesActive?' act':'')})
  .on('click',lakesActive?(e,d)=>onPick(d.properties.name):null)
  .on('mousemove',lakesActive?(e,d)=>{if(mode==='study'||state.revealed?.has(d.properties.name))showTip(e,d.properties.name)}:null).on('mouseleave',hideTip)
  .style('pointer-events',lakesActive?'all':'none');
 const rivActive=mod==='akarsu';
 gRiv.selectAll('g').each(function(d){const s=d3.select(this);s.select('.river').attr('class','river'+(rivActive?' act':''));
  s.select('.riverhit').style('pointer-events',rivActive?'stroke':'none').on('click',rivActive?()=>onPick(d.properties.name):null)
   .on('mousemove',rivActive?e=>{s.select('.river').classed('hov',true);if(mode==='study'||state.revealed?.has(d.properties.name))showTip(e,d.properties.name)}:null)
   .on('mouseleave',()=>{s.select('.river').classed('hov',false);hideTip()})});
 gRiv.style('opacity',mod==='akarsu'?1:.55);gWater.style('opacity',(mod==='gol'||mod==='akarsu')?1:.7);
 // points
 let pts=[];
 if(POINTSETS[mod])pts=state.items;
 if(mod==='gol')pts=state.items.map(it=>it.lake?{name:it.name,lat:it.lake.properties.cy,lon:it.lake.properties.cx,small:true,info:it.info}:it);
 const color={maden:'#6b4f9e',dag:'#8a5a2b',ova:'#3f8f3a',unesco:'#b0413e',gol:'#1d6fa5'}[mod];
 gPts.selectAll('g').remove();
 gPts.selectAll('g').data(pts,d=>d.name).join(en=>{const gg=en.append('g').attr('class','pt');gg.append('circle').attr('fill',color).attr('fill-opacity',d=>d.small?.0:1);return gg})
  .attr('transform',d=>`translate(${proj([d.lon,d.lat])})`)
  .on('click',(e,d)=>{e.stopPropagation();onPick(d.name)})
  .on('mousemove',(e,d)=>{if(mode==='study'||state.revealed?.has(d.name))showTip(e,d.name)}).on('mouseleave',hideTip);
 if(mod==='gol')gPts.selectAll('circle').attr('fill-opacity',d=>d.small?0.001:1).attr('stroke-opacity',d=>d.small?0:1);
 gLbl.selectAll('text').remove();
 state.revealed=new Set();
 if(mode==='study'){studyLabels(pts);renderStudy()}else{state.queue=makeQueue();next()}
 svg.call(zoom.transform,d3.zoomTransform(svg.node()));
 document.getElementById('lblToggleWrap').style.display=(mod==='il'||mod==='bolge')&&mode==='test'?'none':'flex';
 if((mod==='il'||mod==='bolge')&&mode==='test'){gPL.style('display','none')}else gPL.style('display',showLabels?null:'none');
}
function studyLabels(pts){
 let lab=[];
 if(pts.length)lab=pts.map(p=>({name:p.name,x:proj([p.lon,p.lat])[0],y:proj([p.lon,p.lat])[1]}));
 if(mod==='akarsu')lab=GEO.rivers.map(r=>{const c=path.centroid(r);let best=null,bd=1e9;
   const cs=r.geometry.type==='LineString'?r.geometry.coordinates:r.geometry.coordinates.flat();
   cs.forEach(p=>{const q=proj(p),dd=(q[0]-c[0])**2+(q[1]-c[1])**2;if(dd<bd){bd=dd;best=q}});return{name:r.properties.name,x:best[0],y:best[1]}});
 if(mod==='il'||mod==='bolge'||mod==='urun'){gPL.style('display',null)}
 gLbl.selectAll('text').data(lab).join('text').attr('class','lbl').attr('text-anchor','middle').attr('x',d=>d.x).attr('y',d=>d.y).attr('dy',-9).text(d=>d.name);
 if(mod==='bolge'||mod==='il'){gProv.selectAll('path').style('fill',d=>REGION_COLORS[provRegion[d.properties.name]]);legend(true)}
}
function legend(on){const L=document.getElementById('legend');L.style.display=on?'block':'none';
 if(on)L.innerHTML=Object.entries(REGION_COLORS).map(([r,c])=>`<div><i style="background:${c}"></i>${r}</div>`).join('')}

// ---------- test flow ----------
function makeQueue(){return shuffle(state.items)}
function next(){
 if(!state.queue)return;
 state.cur=state.queue.shift();state.tries=0;state.found=new Set();
 clearMarks();
 if(!state.cur){return finish()}
 if(mod==='bolge'){gProv.selectAll('path').filter(d=>d.properties.name===state.cur.name).classed('hl',true)}
 renderTest();
}
function clearMarks(){
 gProv.selectAll('path').classed('found',false).classed('hl',false).classed('badf',false).classed('reveal',false);
 gPts.selectAll('g').attr('class','pt');gWater.selectAll('path').classed('ok',false).classed('bad',false).classed('rev',false);
 gRiv.selectAll('.river').classed('ok',false).classed('bad',false).classed('rev',false);
 gLbl.selectAll('text').remove();
}
const total=()=>state.items.length;
function renderTest(fb='',cls=''){
 const c=state.cur,P=document.getElementById('panel');
 let q,sub;
 if(mod==='il'){q=c.name;sub='Bu ili haritada tıkla.'}
 else if(mod==='bolge'){q=`${c.name}`;sub='Sarı renkli il hangi bölgede?'}
 else if(mod==='urun'){q=c.name;sub=`Başlıca üretim illerini bul: ${state.found.size} / ${c.provs.length}`}
 else if(mod==='akarsu'){q=c.name;sub='Bu akarsuyu haritada tıkla.'}
 else {q=c.name;sub=mod==='gol'?'Bu gölü/barajı haritada tıkla.':'Doğru noktayı haritada tıkla.'}
 P.innerHTML=`<div class="q-label">Soru ${state.done+1} / ${total()}</div><div class="q">${q}</div><div class="q-sub">${sub}</div>
 ${mod==='bolge'?`<div class="regbtns">${Object.keys(REGIONS).map(r=>`<button data-r="${r}"><i style="background:${REGION_COLORS[r]}"></i>${r}</button>`).join('')}</div>`:''}
 <div class="feedback ${cls}">${fb}</div>
 <div class="stats"><div class="stat"><b>${state.score}</b><span>doğru</span></div><div class="stat"><b>${state.wrongN}</b><span>yanlış tık</span></div><div class="stat"><b>${state.done}</b><span>tamamlanan</span></div></div>
 <div class="btns"><button class="btn" id="bShow">Cevabı göster</button><button class="btn" id="bSkip">Geç</button><button class="btn" id="bRestart">Baştan</button></div>`;
 P.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>onRegion(b.dataset.r));
 document.getElementById('bShow').onclick=reveal;document.getElementById('bSkip').onclick=()=>{addWrong(c.name);state.done++;next()};
 document.getElementById('bRestart').onclick=setup;
 renderWrongs();
}
function renderWrongs(){const W=document.getElementById('wrongCard');W.style.display=state.wrongs.length&&mode==='test'?'block':'none';
 document.getElementById('wrongList').textContent=[...new Set(state.wrongs)].join(' · ')}
function addWrong(n){state.wrongs.push(n)}
function correct(msg){state.score+=state.tries===0?1:0;state.done++;state.revealed.add(state.cur.name);
 renderTest(`✔ ${msg}`,'ok');const st=state;setTimeout(()=>{if(state===st&&mode==='test')next()},mod==='urun'?1400:900)}
function wrong(nameClicked){state.tries++;state.wrongN++;addWrong(state.cur.name);
 const extra=nameClicked?` Tıkladığın: <b>${nameClicked}</b>.`:'';
 if(state.tries>=3){reveal();return}
 renderTest(`✘ Yanlış.${extra} Tekrar dene.`,'bad')}
function reveal(){
 const c=state.cur;state.revealed.add(c.name);
 if(mod==='il')gProv.selectAll('path').filter(d=>d.properties.name===c.name).classed('reveal',true);
 if(mod==='bolge'){}
 if(mod==='urun')gProv.selectAll('path').filter(d=>c.provs.includes(d.properties.name)&&!state.found.has(d.properties.name)).classed('reveal',true);
 if(POINTSETS[mod]||mod==='gol'){gPts.selectAll('g').filter(d=>d.name===c.name).attr('class','pt rev');gWater.selectAll('path').filter(d=>d.properties.name===c.name).classed('rev',true);focusOn(c)}
 if(mod==='akarsu')gRiv.selectAll('g').filter(d=>d.properties.name===c.name).select('.river').classed('rev',true);
 const ans=mod==='bolge'?`${c.name} → <b>${provRegion[c.name]}</b>`:mod==='urun'?`${c.name}: ${c.provs.join(', ')}`:`Turuncu ile gösterildi.`;
 state.done++;
 renderTest(`Cevap: ${ans}${c.info?`<br><span style="color:#555">${c.info}</span>`:''}`,'bad');
 const P=document.getElementById('panel');P.querySelector('.q-label').textContent='Cevap';
 const btns=P.querySelector('.btns');btns.innerHTML='<button class="btn primary" id="bNext">Sonraki →</button>';
 document.getElementById('bNext').onclick=next;
 P.querySelectorAll('[data-r]').forEach(b=>b.disabled=true);
}
function focusOn(c){}
function onProv(name){
 if(mode==='study'){if(['il','bolge','urun'].includes(mod)||true)studyInfoProv(name);return}
 if(!state.cur||state.revealed.has(state.cur.name)&&mod!=='urun')return;
 const sel=gProv.selectAll('path').filter(d=>d.properties.name===name);
 if(mod==='il'){
  if(name===state.cur.name){sel.classed('found',true);correct(`${name} (${plate(name)}) · ${provRegion[name]}`)}
  else{sel.classed('badf',true);setTimeout(()=>sel.classed('badf',false),700);wrong(name)}
 } else if(mod==='urun'){
  const c=state.cur;if(state.revealed.has(c.name))return;
  if(c.provs.includes(name)){if(state.found.has(name))return;state.found.add(name);sel.classed('found',true);
   if(state.found.size===c.provs.length){correct(`${c.name} tamam! ${c.info}`)}else renderTest(`✔ ${name} doğru.`,'ok')}
  else{sel.classed('badf',true);setTimeout(()=>sel.classed('badf',false),700);state.wrongN++;state.tries++;addWrong(c.name);renderTest(`✘ ${name} başlıca üretim illerinden değil.`,'bad')}
 }
}
function onRegion(r){const c=state.cur;if(state.revealed.has(c.name))return;
 if(provRegion[c.name]===r){gProv.selectAll('path').filter(d=>d.properties.name===c.name).classed('hl',false).classed('found',true);correct(`${c.name} → ${r}`)}
 else{state.tries++;state.wrongN++;addWrong(c.name);if(state.tries>=2)reveal();else renderTest(`✘ ${r} değil. Tekrar dene.`,'bad')}}
function onPick(name){
 if(mode==='study'){studyInfo(name);return}
 const c=state.cur;if(!c||state.revealed.has(c.name))return;
 const mark=(cls)=>{gPts.selectAll('g').filter(d=>d.name===name).attr('class','pt '+cls);
  gWater.selectAll('path').filter(d=>d.properties.name===name).classed(cls,true);
  gRiv.selectAll('g').filter(d=>d.properties.name===name).select('.river').classed(cls,true)};
 if(name===c.name){mark('ok');correct(`${name}${c.info?' · '+c.info:''}`)}
 else{mark('bad');setTimeout(()=>{gPts.selectAll('g').filter(d=>d.name===name).attr('class','pt');gWater.selectAll('path').filter(d=>d.properties.name===name).classed('bad',false);gRiv.selectAll('g').filter(d=>d.properties.name===name).select('.river').classed('bad',false)},900);wrong(name)}
}
function finish(){
 const P=document.getElementById('panel'),pct=Math.round(100*state.score/total());
 P.innerHTML=`<div class="q-label">Bitti</div><div class="q">${state.score} / ${total()}</div><div class="done">İlk denemede doğru: %${pct}</div>
 <div class="q-sub" style="margin-top:6px">${state.wrongs.length?'Yanlışları aşağıda görebilir, sadece onlarla tekrar edebilirsin.':'Hepsini ilk denemede bildin! 🎉'}</div>
 <div class="btns"><button class="btn primary" id="bAgain">Yeniden başla</button>${state.wrongs.length?'<button class="btn" id="bWrong">Sadece yanlışlar</button>':''}</div>`;
 document.getElementById('bAgain').onclick=setup;
 const bw=document.getElementById('bWrong');if(bw)bw.onclick=()=>{const ws=new Set(state.wrongs);const its=state.items.filter(i=>ws.has(i.name));
  state.items=its;state.queue=shuffle(its);state.score=0;state.wrongN=0;state.done=0;state.wrongs=[];state.revealed=new Set();next()};
 renderWrongs();
}

// ---------- study ----------
function renderStudy(html){
 const P=document.getElementById('panel');
 const intro={il:'Bir ile tıkla: plaka ve bölgesini gör. Renkler bölgeleri gösterir.',bolge:'Renkler 7 coğrafi bölgeyi gösterir. Bir ile tıkla.',
  urun:'Bir ürün seç; başlıca üretim illeri haritada boyanır.',akarsu:'Bir akarsuya tıkla ya da listeden seç.',gol:'Bir göle/baraja tıkla ya da listeden seç.'}[mod]||'Bir noktaya tıkla ya da listeden seç.';
 let body='';
 if(mod==='urun')body=`<select id="selP"><option value="">— ürün seç —</option>${PRODUCTS.map((p,i)=>`<option value="${i}">${p.name}</option>`).join('')}</select>`;
 else if(!['il','bolge'].includes(mod))body=`<ul class="list">${state.items.map(i=>`<li data-n="${i.name}">${i.name}</li>`).join('')}</ul>`;
 P.innerHTML=`<div class="q-label">Çalışma modu</div><div class="q-sub" style="margin:4px 0 8px">${intro}</div><div class="info" id="infoBox">${html||''}</div>${body}`;
 const sp=document.getElementById('selP');if(sp)sp.onchange=()=>studyProduct(sp.value);
 P.querySelectorAll('[data-n]').forEach(li=>li.onclick=()=>studyInfo(li.dataset.n));
 document.getElementById('wrongCard').style.display='none';
}
function studyProduct(i){gProv.selectAll('path').classed('found',false);if(i==='')return;const p=PRODUCTS[i];
 gProv.selectAll('path').classed('found',d=>p.provs.includes(d.properties.name));
 document.getElementById('infoBox').innerHTML=`<h3>${p.name}</h3><b>${p.provs.join(', ')}</b><br>${p.note}`;}
function studyInfoProv(name){
 if(mod==='urun'){const ps=PRODUCTS.filter(p=>p.provs.includes(name)).map(p=>p.name);
  document.getElementById('infoBox').innerHTML=`<h3>${name}</h3>${ps.length?'Öne çıkan: '+ps.join(', '):'Bu listede öne çıkan ürünü yok.'}`;return}
 if(mod==='il'||mod==='bolge'){gProv.selectAll('path').classed('hl',d=>d.properties.name===name);
  document.getElementById('infoBox').innerHTML=`<h3>${plate(name)} · ${name}</h3>${provRegion[name]} Bölgesi`}
}
function studyInfo(name){const it=state.items.find(i=>i.name===name);if(!it)return;
 clearMarks();studyLabels(mod==='akarsu'?[]:(mod==='gol'?state.items.map(i=>i.lake?{name:i.name,lat:i.lake.properties.cy,lon:i.lake.properties.cx}:i):state.items));
 gPts.selectAll('g').filter(d=>d.name===name).attr('class','pt rev');
 gWater.selectAll('path').filter(d=>d.properties.name===name).classed('rev',true);
 gRiv.selectAll('g').filter(d=>d.properties.name===name).select('.river').classed('rev',true);
 document.getElementById('infoBox').innerHTML=`<h3>${name}</h3>${it.info||''}`;
 svg.call(zoom.transform,d3.zoomTransform(svg.node()));}

// ---------- UI ----------
document.getElementById('mods').innerHTML=MODS.map(m=>`<button class="mod" data-id="${m.id}">${m.t}<small>${m.s}</small></button>`).join('');
document.querySelectorAll('.mod').forEach(b=>b.onclick=()=>{mod=b.dataset.id;setup()});
document.getElementById('mStudy').onclick=()=>{mode='study';setup()};
document.getElementById('mTest').onclick=()=>{mode='test';setup()};
draw();setup();
window.addEventListener('resize',()=>{size();draw();setup()});
