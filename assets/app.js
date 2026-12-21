"use strict";
{
/* ---------- modüller ---------- */
const SYM = {
  dag: "M0,-7L6.5,5H-6.5Z",
  maden: "M0,-6.5L6.5,0L0,6.5L-6.5,0Z",
  ova: "M-5.5,0a5.5,5.5 0 1,0 11,0a5.5,5.5 0 1,0 -11,0",
  unesco: "M-5,-5H5V5H-5Z",
  gol: "M-5,0a5,5 0 1,0 10,0a5,5 0 1,0 -10,0",
  plato: "M-7.5,-3.5H7.5V3.5H-7.5Z",
  sinir: "M-7.5,7V-8H-3.5V7ZM3.5,7V-8H7.5V7ZM-3.5,-6H3.5V-2H-3.5Z"
};
const DAG = {
  volkan: {d:"M-8.5,6.5L-2.8,-6H2.8L8.5,6.5Z", c:"#c42b23", n:"Volkanik dağ"},
  kirik:  {d:"M-9,6.5V0.5H-4.5V-6.5H4.5V0.5H9V6.5Z", c:"#3f5f86", n:"Kırık dağ"},
  kivrim: {d:"M-9.5,6.5Q-7,-8 -2.5,1.5Q0.5,-9.5 4.5,0.5Q7,-5 9.5,6.5Z", c:"#7a5230", n:"Kıvrım dağ"}
};
const dagKey = () => `<div class="dagkey">${Object.values(DAG).map(t => `<span><svg viewBox="-11 -10 22 19" width="22" height="19" aria-hidden="true"><path d="${t.d}" fill="${t.c}" stroke="#fff" stroke-width="1.2"/></svg>${t.n}</span>`).join("")}</div>`;
const KEY = {
  il: '<rect x="3" y="5" width="22" height="16" fill="#e6e9cf" stroke="#2b2a1f"/><path d="M14 5v16M3 13h11" stroke="#8a8b62"/>',
  bolge: '<rect x="3" y="5" width="11" height="16" fill="#9cb7d6" stroke="#2b2a1f"/><rect x="14" y="5" width="11" height="16" fill="#e3cf82" stroke="#2b2a1f"/>',
  urun: '<path d="M14 23V11M14 15c-6 0-8-5-8-9 5 0 8 3 8 9zM14 13c5 0 7-4 7-8-4 0-7 3-7 8z" fill="#7aa35a" stroke="#2b2a1f"/>',
  maden: '<path d="M14 6L22 14L14 22L6 14Z" fill="#c42b23" stroke="#fff"/>',
  dag: '<path d="M14 6L22.5 21H5.5Z" fill="#c42b23" stroke="#fff"/>',
  gol: '<path d="M5 14c0-5 6-8 11-7s8 5 6 9-8 6-12 5-5-3-5-7z" fill="#3f88b5" stroke="#1f5f8a"/>',
  akarsu: '<path d="M2 20c5 0 4-8 9-8s4 6 8 6 5-9 8-9" fill="none" stroke="#3f88b5" stroke-width="2.4"/>',
  ova: '<circle cx="14" cy="14" r="6" fill="#c42b23" stroke="#fff"/>',
  unesco: '<rect x="8" y="8" width="12" height="12" fill="#c42b23" stroke="#fff"/>',
  birinci: '<path d="M14 4l2.6 6.2 6.4.5-4.9 4.2 1.5 6.4L14 18l-5.6 3.3 1.5-6.4L5 10.7l6.4-.5z" fill="#e3b341" stroke="#2b2a1f"/>',
  hayvan: '<ellipse cx="13" cy="15" rx="8" ry="5.5" fill="#fff" stroke="#2b2a1f"/><circle cx="21" cy="11" r="3" fill="#fff" stroke="#2b2a1f"/><path d="M9 20v3M17 20v3" stroke="#2b2a1f"/>',
  enerji: '<path d="M16 3L7 16h6l-2 9 9-13h-6z" fill="#e3b341" stroke="#2b2a1f"/>',
  plato: '<rect x="5" y="10" width="18" height="8" fill="#c42b23" stroke="#fff"/>',
  sinir: '<path d="M6 24V7h4v17zM18 24V7h4v17zM10 9h8v4h-8z" fill="#c42b23" stroke="#fff"/>',
  grup: '<rect x="3" y="5" width="10" height="9" fill="#e39b8f" stroke="#2b2a1f"/><rect x="13" y="5" width="12" height="9" fill="#9cb7d6" stroke="#2b2a1f"/><rect x="3" y="14" width="22" height="9" fill="#e3cf82" stroke="#2b2a1f"/>'
};
const MODS = [
  {g:"İller ve bölgeler"},
  {id:"il", t:"İller", n:"81 il, plaka ve bölge"},
  {id:"bolge", t:"Bölgeler", n:"7 coğrafi bölge"},
  {id:"grup", t:"İl grupları", n:"GAP, DAP, KOP, büyükşehir, sınır illeri"},
  {id:"sinir", t:"Sınır kapıları", n:"27 kapı, il ve komşu ülke"},
  {g:"Ekonomik coğrafya"},
  {id:"urun", t:"Tarım ürünleri", n:"26 ürün, başlıca iller"},
  {id:"birinci", t:"Üretimde 1. il", n:"50 ürün, en çok üreten il"},
  {id:"hayvan", t:"Hayvancılık", n:"2023 sıralaması, ilk 4 il"},
  {id:"maden", t:"Madenler", n:"24 maden, yatak illeri"},
  {id:"enerji", t:"Enerji kaynakları", n:"kömür, petrol, gaz, yenilenebilir"},
  {g:"Fiziki coğrafya"},
  {id:"dag", t:"Dağlar", n:"volkanik, kıvrım, kırık"},
  {id:"gol", t:"Göller ve barajlar", n:"oluşum tipleriyle"},
  {id:"akarsu", t:"Akarsular", n:"26 akarsu ve barajları"},
  {id:"ova", t:"Ovalar", n:"delta, karstik, tektonik, volkanik"},
  {id:"plato", t:"Platolar", n:"18 plato"},
  {g:"Kültür"},
  {id:"unesco", t:"UNESCO mirası", n:"Dünya Mirası alanları"}
];
const REG_FILL = {"Marmara":"#9cb7d6","Ege":"#a9cfa4","Akdeniz":"#efb98a","İç Anadolu":"#e3cf82","Karadeniz":"#7fb8a6","Doğu Anadolu":"#c3a6cf","Güneydoğu Anadolu":"#e39b8f"};
const POINTSETS = {dag:MOUNTAINS, ova:PLAINS, plato:PLATEAUS, unesco:HERITAGE, sinir:GATES};
const SETS = {urun:PRODUCTS, birinci:FIRSTS, hayvan:LIVESTOCK, maden:MINERALS, enerji:ENERGY, grup:GROUPS};
const isSet = m => !!SETS[m];
const ASK = {
  il:["Haritada bul","ilini tıkla"], bolge:["Sarı ilin bölgesi","hangisi?"], urun:["Başlıca üretim illerini işaretle",""], birinci:["Türkiye'de en çok üreten ili bul",""],
  hayvan:["İlk 4 ili işaretle",""], maden:["Yataklarının bulunduğu illeri işaretle",""],
  enerji:["Bulunduğu illeri işaretle",""], grup:["Bu gruptaki illeri işaretle",""], sinir:["Haritada bul","sınır kapısını tıkla"],
  plato:["Haritada bul","işaretini tıkla"], dag:["Haritada bul","zirvesini tıkla"], gol:["Haritada bul","gölünü tıkla"],
  akarsu:["Haritada bul","hattını tıkla"], ova:["Haritada bul","işaretini tıkla"], unesco:["Haritada bul","işaretini tıkla"]
};

/* ---------- yardımcılar ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const provRegion = {}; Object.entries(REGIONS).forEach(([r, ps]) => ps.forEach(p => provRegion[p] = r));
const plate = n => String(PLATES.indexOf(n) + 1).padStart(2, "0");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = {
  get(k){ try { return JSON.parse(localStorage.getItem("dh-" + k)); } catch(e){ return null; } },
  set(k, v){ try { localStorage.setItem("dh-" + k, JSON.stringify(v)); } catch(e){} }
};
const settings = Object.assign({tries: 0, keep: true}, store.get("settings") || {});
const provFeat = Object.fromEntries(GEO.provinces.map(f => [f.properties.name, f]));
function provOf(lon, lat){ const f = GEO.provinces.find(p => d3.geoContains(p, [lon, lat])); return f ? f.properties.name : null; }

/* ---------- harita ---------- */
const svg = d3.select("#map");
const root = svg.append("g");
const L = {};
["sea","grat","nb","nblbl","sealbl","prov","coast","plbl","water","riv","sym","lbl","fx"].forEach(k => L[k] = root.append("g"));
let W, H, proj, path, K = 1;
const mobile = () => innerWidth <= 900;

function fit(){
  W = innerWidth; H = innerHeight;
  svg.attr("viewBox", `0 0 ${W} ${H}`);
  const pad = mobile() ? [[10, 60], [W - 10, H - 290]] : [[348 + 20, 60], [W - 90, H - 200]];
  proj = d3.geoMercator().fitExtent(pad, BASE.outline);
  path = d3.geoPath(proj);
}

function drawBase(){
  L.sea.selectAll("*").remove();
  L.sea.append("rect").attr("class","d0").attr("x",-W*3).attr("y",-H*3).attr("width",W*7).attr("height",H*7);
  L.sea.selectAll("path.dd").data(BASE.depth).join("path").attr("class",(d,i)=>"dd d"+(i+1)).attr("d",path);
  L.grat.selectAll("path").data([d3.geoGraticule().step([2,2]).extent([[8,22],[64,54]])()]).join("path").attr("class","grat").attr("d",path);
  L.nb.selectAll("path").data(BASE.neighbors).join("path").attr("class","nb").attr("d",path);
  L.nblbl.selectAll("text").data(BASE.neighbors.filter(d => d.properties.neighbor || d.properties.name === "Kıbrıs")).join("text")
    .attr("class","nb-lbl").attr("text-anchor","middle").text(d => d.properties.name)
    .attr("transform", d => { const p = proj(nbAnchor(d.properties)); return `translate(${p})`; });
  const seas = [["Karadeniz",35,42.85,0],["Akdeniz",30.4,35.25,0],["Ege Denizi",25.25,38.5,-90]];
  L.sealbl.selectAll("text").data(seas).join("text").attr("class","sea-lbl").attr("text-anchor","middle").text(d => d[0])
    .attr("transform", d => `translate(${proj([d[1], d[2]])}) rotate(${d[3]})`);
  L.prov.selectAll("path").data(GEO.provinces).join("path").attr("class","prov").attr("d",path)
    .on("click", (e, d) => onProv(d.properties.name, e))
    .on("mouseenter", function(){ if (L.prov.classed("pick")) d3.select(this).raise().classed("hov", true); })
    .on("mousemove", (e, d) => { if (canName(d.properties.name)) tip(e, `${plate(d.properties.name)} ${d.properties.name}`); })
    .on("mouseleave", function(){ d3.select(this).classed("hov", false); untip(); });
  L.coast.selectAll("path").data([BASE.outline]).join("path").attr("class","coast").attr("d",path);
  L.plbl.selectAll("text").data(GEO.provinces).join("text").attr("class","plbl").attr("text-anchor","middle")
    .attr("x", d => proj([d.properties.cx, d.properties.cy])[0]).attr("y", d => proj([d.properties.cx, d.properties.cy])[1] + 3)
    .text(d => d.properties.name);
  L.water.selectAll("path").data(GEO.lakes).join("path").attr("class","lake").attr("d",path)
    .on("click", (e, d) => { if (mod === "gol") onPick(d.properties.name, e); })
    .on("mousemove", (e, d) => { if (mod === "gol" && canName(d.properties.name)) tip(e, d.properties.name); })
    .on("mouseleave", untip);
  const rg = L.riv.selectAll("g").data(GEO.rivers).join(en => { const g = en.append("g"); g.append("path").attr("class","river"); g.append("path").attr("class","rhit"); return g; });
  rg.each(function(d){ d3.select(this).selectAll("path").attr("d", path(d)); });
  rg.select(".rhit")
    .on("click", (e, d) => { if (mod === "akarsu") onPick(d.properties.name, e); })
    .on("mousemove", function(e, d){ if (mod !== "akarsu") return; d3.select(this.parentNode).select(".river").classed("hov", true); if (canName(d.properties.name)) tip(e, d.properties.name); })
    .on("mouseleave", function(){ d3.select(this.parentNode).select(".river").classed("hov", false); untip(); });
}
function nbAnchor(p){
  const fix = {"Yunanistan":[22.6,39.4],"Bulgaristan":[25.2,42.7],"Gürcistan":[43.4,42.1],"Ermenistan":[44.9,40.3],"Azerbaycan":[47.4,40.6],"İran":[46.6,37.2],"Irak":[43.6,35.4],"Suriye":[38.6,35.3],"Kıbrıs":[33.1,34.85]};
  return fix[p.name] || [p.cx, p.cy];
}

const zoom = d3.zoom().scaleExtent([0.8, 16]).on("zoom", e => {
  root.attr("transform", e.transform); K = e.transform.k; rescale(); scaleBar(e.transform);
});
svg.call(zoom).on("dblclick.zoom", null);
function rescale(){
  const s = 1 / K, s2 = 1.35 / Math.pow(K, .8);
  L.sym.selectAll(".sym .inner").attr("transform", `scale(${s2})`);
  L.lbl.selectAll("text").attr("font-size", 12 * s).attr("stroke-width", 3 * s);
  L.lbl.selectAll("text.w").attr("font-size", 13 * s);
  L.plbl.selectAll("text").attr("font-size", Math.max(4, 9.5 / Math.pow(K, .75)));
  L.nblbl.selectAll("text").attr("font-size", 12 * s);
  L.sealbl.selectAll("text").attr("font-size", 22 * s);
  L.fx.selectAll("text").attr("font-size", 13 * s).attr("stroke-width", 4 * s);
}
function scaleBar(t){
  const cx = W / 2, cy = H / 2;
  const a = proj.invert([(cx - t.x) / t.k, (cy - t.y) / t.k]), b = proj.invert([(cx + 100 - t.x) / t.k, (cy - t.y) / t.k]);
  const kmPer100 = d3.geoDistance(a, b) * 6371;
  const nice = [10,20,25,50,100,200,250,500].find(v => v / kmPer100 * 100 >= 60) || 500;
  $("scaleBar").style.width = Math.round(nice / kmPer100 * 100) + "px";
  $("scaleTxt").textContent = nice + " km";
}
function flyTo(b, maxK = 7, fill = 0.55){
  const [[x0, y0], [x1, y1]] = b;
  const avail = mobile() ? [W, H - 320] : [W - 420, H - 240];
  const ox = mobile() ? 0 : 174, oy = mobile() ? -110 : -80;
  const k = Math.max(1, Math.min(maxK, fill / Math.max((x1 - x0) / avail[0], (y1 - y0) / avail[1])));
  const t = d3.zoomIdentity.translate(W / 2 + ox, H / 2 + oy).scale(k).translate(-(x0 + x1) / 2, -(y0 + y1) / 2);
  svg.transition().duration(matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 850).call(zoom.transform, t);
}
function home(){
  if (mod === "il" && region) return flyTo(regionBounds(), 6, .9);
  if (mod === "sinir") return flyTo(gateBounds(), 4, .95);
  svg.transition().duration(600).call(zoom.transform, d3.zoomIdentity);
}
const gateBounds = () => { const ps = GATES.map(g => proj([g[2], g[1]])); return [[d3.min(ps, p => p[0]), d3.min(ps, p => p[1])], [d3.max(ps, p => p[0]), d3.max(ps, p => p[1])]]; };
const regionBounds = () => path.bounds({type:"FeatureCollection", features: REGIONS[region].map(p => provFeat[p])});
$("zin").onclick = () => svg.transition().call(zoom.scaleBy, 1.6);
$("zout").onclick = () => svg.transition().call(zoom.scaleBy, 1 / 1.6);
$("zreset").onclick = home;
{
  const panel = $("settings"), sTries = $("sTries"), sKeep = $("sKeep");
  sTries.value = String(settings.tries); sKeep.checked = settings.keep;
  const save = () => store.set("settings", settings);
  $("zset").onclick = e => { e.stopPropagation(); panel.hidden = !panel.hidden; $("zset").setAttribute("aria-expanded", !panel.hidden); };
  panel.onclick = e => e.stopPropagation();
  addEventListener("click", () => { panel.hidden = true; $("zset").setAttribute("aria-expanded", false); });
  sTries.onchange = () => { settings.tries = +sTries.value; save(); toast(settings.tries ? `Her soru için ${settings.tries} hak` : "Hak sayısı sınırsız"); };
  sKeep.onchange = () => { settings.keep = sKeep.checked; save();
    if (mode === "test" && S.cur) { clearMarks(); if (mod === "bolge" && !S.locked) L.prov.selectAll("path").filter(d => d.properties.name === S.cur.name).classed("hl", true); } };
}

/* ---------- ipucu, toast ---------- */
const tipEl = $("tip");
function tip(e, t){ tipEl.textContent = t; tipEl.style.opacity = 1; tipEl.style.left = (e.clientX + 14) + "px"; tipEl.style.top = (e.clientY + 14) + "px"; }
function untip(){ tipEl.style.opacity = 0; }
function toast(t){ const el = $("toast"); el.textContent = t; el.classList.add("on"); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove("on"), 1600); }
function canName(n){ return mode === "study" || S.named?.has(n); }
function flash(e, text){
  const [mx, my] = d3.pointer(e, root.node());
  const t = L.fx.append("text").attr("class","flash").attr("x", mx).attr("y", my - 10).attr("text-anchor","middle").text(text);
  rescale(); setTimeout(() => t.remove(), 1400);
}
function ping(x, y){
  const c = L.fx.append("circle").attr("class","ping").attr("cx", x).attr("cy", y).attr("r", 10 / Math.sqrt(K)).style("transform-origin", `${x}px ${y}px`);
  setTimeout(() => c.remove(), 2900);
}

/* ---------- durum ---------- */
let mod = "il", mode = "test", S = {}, region = null;
const outOfTries = () => settings.tries > 0 && S.tries >= settings.tries;
const triesMsg = () => settings.tries > 0 ? `${settings.tries - S.tries} hakkın kaldı.` : "Tekrar dene.";
function items(){
  if (mod === "il" && region) return REGIONS[region].map(name => ({name}));
  if (mod === "il" || mod === "bolge") return GEO.provinces.map(f => ({name: f.properties.name}));
  if (isSet(mod)) return SETS[mod].map(p => ({name: p.name, provs: p.provs, info: p.note}));
  if (mod === "dag") return MOUNTAINS.map(p => ({name: p[0], lat: p[1], lon: p[2], t: p[4], info: `${DAG[p[4]].n} · ${p[3]}`}));
  if (POINTSETS[mod]) return POINTSETS[mod].map(p => ({name: p[0], lat: p[1], lon: p[2], info: p[3]}));
  if (mod === "gol") return GEO.lakes.map(l => ({name: l.properties.name, lat: l.properties.cy, lon: l.properties.cx, info: LAKE_INFO[l.properties.name] || "", poly: true}))
    .concat(EXTRA_LAKES.map(p => ({name: p[0], lat: p[1], lon: p[2], info: p[3]})));
  if (mod === "akarsu") return GEO.rivers.map(r => ({name: r.properties.name, info: RIVER_INFO[r.properties.name] || ""}));
}
function itemBounds(it){
  if (mod === "il" || mod === "bolge") return path.bounds(provFeat[it.name]);
  if (isSet(mod)) { const fs = it.provs.map(p => provFeat[p]); return path.bounds({type:"FeatureCollection", features: fs}); }
  if (mod === "akarsu") return path.bounds(GEO.rivers.find(r => r.properties.name === it.name));
  if (it.poly) return path.bounds(GEO.lakes.find(l => l.properties.name === it.name));
  const [x, y] = proj([it.lon, it.lat]); return [[x - 60, y - 45], [x + 60, y + 45]];
}

function renderLegend(){
  $("mods").innerHTML = MODS.map(m => {
    if (m.g) return `<li class="grp">${m.g}</li>`;
    const b = store.get("best-" + m.id);
    return `<li><button data-id="${m.id}" aria-current="${m.id === mod}"><svg class="key" viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">${KEY[m.id]}</svg><span><span class="t">${m.t}</span><span class="n">${m.n}</span></span>${b != null ? `<span class="best" title="En iyi isabet">%${b}</span>` : ""}</button></li>`;
  }).join("");
  document.querySelectorAll("#mods button").forEach(b => b.onclick = () => { mod = b.dataset.id; setup(); });
  $("mStudy").setAttribute("aria-selected", mode === "study");
  $("mTest").setAttribute("aria-selected", mode === "test");
}
$("mStudy").onclick = () => { mode = "study"; setup(); };
$("mTest").onclick = () => { mode = "test"; setup(); };

function setup(){
  untip(); $("karne").hidden = true;
  S = {items: items(), named: new Set(), solved: new Map(), score: 0, miss: 0, done: 0, streak: 0, bestStreak: 0, misses: {}, t0: Date.now()};
  renderLegend();
  const pickProv = ["il","bolge"].includes(mod) || isSet(mod) || mode === "study";
  L.prov.classed("pick", pickProv);
  L.prov.selectAll("path").attr("class","prov").style("fill", null);
  const provMode = ["il","bolge","sinir"].includes(mod) || isSet(mod);
  const focus = provMode ? "prov" : mod === "akarsu" ? "riv" : mod === "gol" ? "lake" : "pt";
  $("stage").className = "focus-" + focus;
  L.riv.classed("on-r", mod === "akarsu"); L.riv.style("opacity", null).style("display", mod === "akarsu" ? null : "none");
  L.water.style("opacity", null);
  const inReg = d => !(mod === "il" && region) || REGIONS[region].includes(d.properties.name);
  L.prov.classed("regmode", mod === "il" && !!region);
  L.prov.selectAll("path").classed("dim", d => !inReg(d)).style("pointer-events", d => inReg(d) ? null : "none");
  L.riv.selectAll(".rhit").style("pointer-events", mod === "akarsu" ? "stroke" : "none");
  L.water.classed("on-l", mod === "gol"); L.water.selectAll("path").style("pointer-events", mod === "gol" ? "all" : "none");
  L.plbl.selectAll("text").style("display", null);
  L.plbl.style("display", (POINTSETS[mod] || ["gol","akarsu"].includes(mod) || (mode === "study" && (mod === "bolge" || isSet(mod)))) ? null : "none");
  drawSymbols(); L.lbl.selectAll("*").remove(); L.fx.selectAll("*").remove();
  if (mode === "study") study(); else { S.queue = shuffle(S.items); next(); }
  S.zoomed = false; svg.call(zoom.transform, d3.zoomIdentity);
  if (mod === "il" && region) flyTo(regionBounds(), 6, .9);
  if (mod === "sinir") flyTo(gateBounds(), 4, .95);
}
function regionPicker(){
  if (mod !== "il") return "";
  return `<label class="regsel">Bölge <select id="regSel" class="sel"><option value="">Tüm Türkiye (81)</option>${Object.keys(REGIONS).map(r => `<option value="${r}"${r === region ? " selected" : ""}>${r} (${REGIONS[r].length})</option>`).join("")}</select></label>`;
}
function bindRegion(){ const r = $("regSel"); if (r) r.onchange = () => { region = r.value || null; setup(); }; }

function drawSymbols(){
  let pts = [];
  if (POINTSETS[mod] || mod === "gol") pts = S.items;
  const g = L.sym.selectAll("g.sym").data(pts, d => mod + d.name).join(en => {
    const s = en.append("g").attr("class","sym");
    const i = s.append("g").attr("class","inner");
    i.append("circle").attr("class","halo").attr("r", 13);
    i.append("path").attr("class","s");
    return s;
  });
  g.attr("transform", d => `translate(${proj([d.lon, d.lat])})`)
   .classed("ghost", d => !!d.poly)
   .on("click", (e, d) => { e.stopPropagation(); onPick(d.name, e); })
   .on("mousemove", (e, d) => { if (canName(d.name)) tip(e, d.name); }).on("mouseleave", untip);
  g.select(".s").attr("d", d => mod === "dag" ? DAG[d.t].d : SYM[mod]).style("--c", d => mod === "dag" ? DAG[d.t].c : mod === "gol" ? "#3f88b5" : null).style("fill", null);
  g.attr("class", d => "sym" + (d.poly ? " ghost" : ""));
  rescale();
}

/* ---------- SINA ---------- */
function next(){
  if (!S.queue) return;
  S.cur = S.queue.shift(); S.tries = 0; S.found = new Set(); S.locked = false; S.revealed = false;
  clearMarks();
  if (!S.cur) return finish();
  if (S.zoomed) { home(); S.zoomed = false; }
  if (mod === "bolge") { L.prov.selectAll("path").filter(d => d.properties.name === S.cur.name).classed("hl", true); }
  hud();
}
function clearMarks(){
  L.prov.selectAll("path").classed("found", false).classed("hl", false).classed("miss", false).classed("rev", false).classed("rev2", false);
  L.sym.selectAll("g.sym").each(function(d){ this.setAttribute("class", "sym" + (d.poly ? " ghost" : "")); });
  L.water.selectAll("path").classed("ok", false).classed("miss", false).classed("rev", false).classed("rev2", false);
  L.riv.selectAll(".river").classed("ok", false).classed("miss", false).classed("rev", false).classed("rev2", false);
  L.lbl.selectAll("*").remove();
  applySolved();
}
// Doğru bilinen (yeşil) ve cevabı gösterilen (sarı) yerler sorudan soruya haritada kalır.
function applySolved(){
  if (mode !== "test" || !S.solved) return;
  const keep = settings.keep && !isSet(mod);
  const st = n => keep ? S.solved.get(n) : undefined;
  if (mod === "bolge") L.prov.selectAll("path").style("fill", d => st(d.properties.name) ? REG_FILL[provRegion[d.properties.name]] : null).classed("revmark", d => st(d.properties.name) === "rev");
  if (mod === "il") {
    L.prov.selectAll("path").each(function(d){ const v = st(d.properties.name); if (v) this.classList.add(v === "ok" ? "found" : "rev2"); else this.classList.remove("rev2"); });
  }
  if (mod === "il" || mod === "bolge") {
    L.plbl.style("display", keep && S.solved.size ? null : "none");
    L.plbl.selectAll("text").style("display", d => st(d.properties.name) ? null : "none");
  }
  if (!keep) return;
  S.solved.forEach((v, n) => {
    const cls = v === "ok" ? "ok" : "rev2";
    if (POINTSETS[mod] || mod === "gol") {
      L.sym.selectAll("g.sym").filter(d => d.name === n).each(function(d){ this.setAttribute("class", "sym " + cls + (d.poly ? " ghost" : "")); });
      L.water.selectAll("path").filter(d => d.properties.name === n).classed(cls, true);
      const it = S.items.find(i => i.name === n); if (it) label(n, ...proj([it.lon, it.lat]), mod === "gol");
    }
    if (mod === "akarsu") {
      const g = L.riv.selectAll("g").filter(d => d.properties.name === n); g.select(".river").classed(cls, true);
      const r = GEO.rivers.find(x => x.properties.name === n); if (r) { const [x, y] = riverLabelPos(r); label(n, x, y, true); }
    }
  });
}
function riverLabelPos(r){
  const c = path.centroid(r); let best, bd = 1e12;
  const cs = r.geometry.type === "LineString" ? r.geometry.coordinates : r.geometry.coordinates.flat();
  cs.forEach(p => { const q = proj(p), dd = (q[0] - c[0]) ** 2 + (q[1] - c[1]) ** 2; if (dd < bd) { bd = dd; best = q; } });
  return [best[0], best[1] + 16];
}
function hud(fb = "", cls = ""){
  const c = S.cur, total = S.items.length, pct = 100 * S.done / total;
  const [ask, tail] = ASK[mod];
  let q = esc(c.name);
  if (isSet(mod) && c.provs.length > 1) q += `<small>${S.found.size} / ${c.provs.length} il</small>`;
  const regs = mod === "bolge" ? `<div class="regs">${Object.keys(REGIONS).map(r => `<button data-r="${r}"><i style="background:${REG_FILL[r]}"></i>${r}</button>`).join("")}</div>` : "";
  const acts = S.revealed
    ? `<button class="btn go" id="bNext">Sonraki soru</button><span class="kbd">Enter ile geç</span>`
    : `<button class="btn" id="bShow">Cevabı göster</button><button class="btn" id="bSkip">Atla</button><button class="btn" id="bRe">Baştan başla</button>${regionPicker()}`;
  $("hud").innerHTML = `<div class="prog"><i style="width:${pct}%"></i></div><div class="hud-in">
    <div><div class="ask">${ask}${tail ? " · " + tail : ""}</div><div class="q">${q}</div>${mod === "dag" ? dagKey() : ""}</div>
    <div class="meters"><div class="meter streak"><b>${S.streak}</b><span>seri</span></div><div class="meter"><b>${S.score}</b><span>doğru</span></div><div class="meter"><b>${S.done}/${total}</b><span>soru</span></div></div>
    ${regs}<div class="fb ${cls}">${fb}</div><div class="acts">${acts}</div></div>`;
  document.querySelectorAll(".regs button").forEach(b => { b.onclick = () => onRegion(b.dataset.r, b); if (S.wrongRegs?.has(b.dataset.r)) b.classList.add("wrong"); });
  const bn = $("bNext"); if (bn) { bn.onclick = next; bn.focus({preventScroll: true}); }
  const bs = $("bShow"); if (bs) bs.onclick = reveal;
  const bk = $("bSkip"); if (bk) bk.onclick = () => { addMiss(c.name); S.streak = 0; S.done++; next(); };
  const br = $("bRe"); if (br) br.onclick = setup;
  bindRegion();
}
function addMiss(n){ S.misses[n] = (S.misses[n] || 0) + 1; }
function correct(msg, x, y){
  if (S.tries === 0) { S.score++; S.streak++; S.bestStreak = Math.max(S.bestStreak, S.streak); } else S.streak = 0;
  S.done++; S.named.add(S.cur.name); S.locked = true;
  if (!isSet(mod)) S.solved.set(S.cur.name, "ok");
  if (x != null) ping(x, y);
  hud(`Doğru. ${msg}`, "ok");
  const st = S; setTimeout(() => { if (S === st && mode === "test") next(); }, isSet(mod) ? 1700 : 1000);
}
function wrong(e, clicked, extra = ""){
  S.tries++; S.miss++; S.streak = 0; addMiss(S.cur.name);
  if (clicked && e) flash(e, clicked);
  if (outOfTries()) return reveal();
  hud(`Bu <em>${esc(clicked || "")}</em>. ${extra}${triesMsg()}`, "miss");
}
function reveal(){
  const c = S.cur; S.named.add(c.name); S.revealed = true; S.locked = true; S.streak = 0;
  if (!isSet(mod)) S.solved.set(c.name, "rev");
  if (S.tries === 0) addMiss(c.name);
  if (mod === "il") L.prov.selectAll("path").filter(d => d.properties.name === c.name).classed("rev", true);
  if (isSet(mod)) L.prov.selectAll("path").filter(d => c.provs.includes(d.properties.name) && !S.found.has(d.properties.name)).classed("rev", true);
  if (POINTSETS[mod] || mod === "gol") {
    L.sym.selectAll("g.sym").filter(d => d.name === c.name).each(function(d){ this.setAttribute("class", "sym rev" + (d.poly ? " ghost" : "")); });
    L.water.selectAll("path").filter(d => d.properties.name === c.name).classed("rev", true);
    const [x, y] = proj([c.lon, c.lat]); ping(x, y); label(mod === "sinir" ? `${c.name} · ${c.info.split(" · ")[0]}` : c.name, x, y, mod === "gol");
  }
  if (mod === "akarsu") L.riv.selectAll("g").filter(d => d.properties.name === c.name).select(".river").classed("rev", true);
  if (mod !== "bolge") { flyTo(itemBounds(c), mod === "il" ? 3.5 : 5); S.zoomed = true; }
  S.done++;
  const ans = mod === "bolge" ? `${esc(c.name)} → <em>${provRegion[c.name]}</em>.` : isSet(mod) ? `${c.provs.length > 1 ? "Eksikler" : "Doğru il"} sarıyla gösterildi: ${c.provs.filter(p => !S.found.has(p)).map(esc).join(", ")}.` : `Yeri sarıyla gösterildi.`;
  hud(`${ans} ${c.info ? esc(c.info) : ""}`, "miss");
}
function label(text, x, y, water){
  L.lbl.append("text").attr("class", "lbl" + (water ? " w" : "")).attr("x", x).attr("y", y).attr("dy", -13 / K).attr("text-anchor","middle").text(text);
  rescale();
}
function onProv(name, e){
  if (mode === "study") return fis(name);
  if (!S.cur || S.locked) return;
  const sel = L.prov.selectAll("path").filter(d => d.properties.name === name);
  const [x, y] = path.centroid(provFeat[name]);
  if (mod === "il") {
    if (name === S.cur.name) { sel.classed("found", true); correct(`${plate(name)} ${name}, ${provRegion[name]} Bölgesi.`, x, y); }
    else { if (S.solved.has(name) && settings.keep) { flash(e, name + " (zaten bulundu)"); S.tries++; S.miss++; S.streak = 0; addMiss(S.cur.name); if (outOfTries()) return reveal(); return hud(`Bu <em>${esc(name)}</em>. ${triesMsg()}`, "miss"); }
      sel.classed("miss", true); setTimeout(() => sel.classed("miss", false), 800); wrong(e, name); }
  } else if (isSet(mod)) {
    const c = S.cur;
    if (c.provs.includes(name)) {
      if (S.found.has(name)) return;
      S.found.add(name); sel.classed("found", true); ping(x, y);
      if (S.found.size === c.provs.length) correct(esc(c.info), null);
      else hud(`${esc(name)} doğru.`, "ok");
    } else {
      sel.classed("miss", true); setTimeout(() => sel.classed("miss", false), 800);
      S.tries++; S.miss++; S.streak = 0; addMiss(c.name); flash(e, name);
      if (outOfTries()) return reveal();
      hud(`${esc(name)} bu listede yok. ${triesMsg()}`, "miss");
    }
  }
}
function onRegion(r, btn){
  const c = S.cur; if (S.locked) return;
  if (provRegion[c.name] === r) {
    L.prov.selectAll("path").filter(d => d.properties.name === c.name).classed("hl", false).classed("found", true);
    S.wrongRegs = null; correct(`${esc(c.name)}, ${r} Bölgesi'nde.`);
  } else {
    S.wrongRegs = S.wrongRegs || new Set(); S.wrongRegs.add(r);
    S.tries++; S.miss++; S.streak = 0; addMiss(c.name);
    if (outOfTries()) { S.wrongRegs = null; reveal(); } else hud(`${r} değil. ${triesMsg()}`, "miss");
  }
}
function onPick(name, e){
  if (mode === "study") return fisItem(name);
  if (!S.cur || S.locked) return;
  const c = S.cur;
  const mark = cls => {
    L.sym.selectAll("g.sym").filter(d => d.name === name).each(function(d){ this.setAttribute("class", "sym " + cls + (d.poly ? " ghost" : "")); });
    L.water.selectAll("path").filter(d => d.properties.name === name).classed(cls, true);
    L.riv.selectAll("g").filter(d => d.properties.name === name).select(".river").classed(cls, true);
  };
  const unmark = () => {
    L.sym.selectAll("g.sym").filter(d => d.name === name).each(function(d){ this.setAttribute("class", "sym" + (d.poly ? " ghost" : "")); });
    L.water.selectAll("path").filter(d => d.properties.name === name).classed("miss", false);
    L.riv.selectAll("g").filter(d => d.properties.name === name).select(".river").classed("miss", false);
    const v = settings.keep && S.solved.get(name);
    if (v) { const cls = v === "ok" ? "ok" : "rev2";
      L.sym.selectAll("g.sym").filter(d => d.name === name).each(function(d){ this.setAttribute("class", "sym " + cls + (d.poly ? " ghost" : "")); });
      L.water.selectAll("path").filter(d => d.properties.name === name).classed(cls, true);
      L.riv.selectAll("g").filter(d => d.properties.name === name).select(".river").classed(cls, true); }
  };
  if (name === c.name) {
    mark("ok");
    const [x, y] = d3.pointer(e, root.node());
    if (mod !== "akarsu") label(mod === "sinir" ? `${name} · ${c.info.split(" · ")[0]}` : name, ...(c.lon != null ? proj([c.lon, c.lat]) : [x, y]), mod === "gol");
    correct(c.info ? esc(c.info) : "", x, y);
  } else { mark("miss"); setTimeout(unmark, 900); wrong(e, name); }
}
function finish(){
  const total = S.items.length, pct = Math.round(100 * S.score / total);
  const secs = Math.round((Date.now() - S.t0) / 1000);
  const best = store.get("best-" + mod);
  if (best == null || pct > best) store.set("best-" + mod, pct);
  const missList = Object.entries(S.misses).sort((a, b) => b[1] - a[1]);
  const m = MODS.find(x => x.id === mod);
  $("karne").innerHTML = `<div class="k-in" role="dialog" aria-modal="true" aria-labelledby="kt">
    <h2 id="kt">Karne</h2><div class="who">${m.t}${best != null && pct > best ? " · yeni rekor" : best != null ? ` · önceki en iyi %${best}` : ""}</div>
    <div class="k-grid"><div><b>%${pct}</b><span>ilk denemede doğru</span></div><div><b>${S.bestStreak}</b><span>en uzun seri</span></div><div><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}</b><span>süre</span></div></div>
    ${missList.length ? `<div class="k-miss"><h3>Tekrar et (${missList.length})</h3><ul>${missList.map(([n, k]) => `<li>${esc(n)}${k > 1 ? `<span>${k} hata</span>` : ""}</li>`).join("")}</ul></div>` : `<p>Hepsini ilk denemede bildin.</p>`}
    <div class="k-acts">${missList.length ? `<button class="btn go" id="kWrong">Sadece bunları çöz</button>` : ""}<button class="btn ${missList.length ? "" : "go"}" id="kAgain">Baştan başla</button><button class="btn" id="kStudy">Keşfet moduna geç</button></div></div>`;
  $("karne").hidden = false; renderLegend();
  const kw = $("kWrong");
  if (kw) { kw.focus(); kw.onclick = () => { const ms = new Set(missList.map(x => x[0])); const its = S.items.filter(i => ms.has(i.name)); setup(); S.items = its; S.queue = shuffle(its); S.done = 0; next(); }; }
  $("kAgain").onclick = setup;
  $("kStudy").onclick = () => { mode = "study"; setup(); };
  $("hud").innerHTML = "";
}

/* ---------- KEŞFET ---------- */
function study(){
  S.named = null;
  if (mod === "bolge") L.prov.selectAll("path").style("fill", d => REG_FILL[provRegion[d.properties.name]]);
  const labels = [];
  if (POINTSETS[mod] || mod === "gol") S.items.forEach(it => { const [x, y] = proj([it.lon, it.lat]); labels.push([it.name, x, y, mod === "gol"]); });
  if (mod === "akarsu") GEO.rivers.forEach(r => {
    const c = path.centroid(r); let best, bd = 1e12;
    const cs = r.geometry.type === "LineString" ? r.geometry.coordinates : r.geometry.coordinates.flat();
    cs.forEach(p => { const q = proj(p), dd = (q[0] - c[0]) ** 2 + (q[1] - c[1]) ** 2; if (dd < bd) { bd = dd; best = q; } });
    labels.push([r.properties.name, best[0], best[1] + 16, true]);
  });
  labels.forEach(l => label(...l));
  let body = "";
  if (mod === "il") body = `<p class="hint">Bir ile tıkla: plakası, bölgesi ve o ildeki ürün, maden, dağ ve göller.</p>${regionPicker()}`;
  else if (mod === "bolge") body = `<p class="hint">Bir ile tıkla ya da renklere bak.</p><div class="reglegend">${Object.keys(REGIONS).map(r => `<span><i style="background:${REG_FILL[r]}"></i>${r} (${REGIONS[r].length})</span>`).join("")}</div>`;
  else body = `${mod === "dag" ? dagKey() : ""}<p class="hint">${isSet(mod) ? "Listeden seç; illeri haritada boyanır. Bir ile tıklarsan o ile ait kayıtlar çıkar." : "Haritada bir işarete tıkla ya da listeden seç; harita oraya gider."}</p>
    <select class="sel" id="jump" aria-label="Listeden seç"><option value="">Listeden seç (${S.items.length})</option>${S.items.map((it, i) => `<option value="${i}">${esc(it.name)}</option>`).join("")}</select>`;
  $("hud").innerHTML = `<div class="hud-in"><div class="fis" id="fis"><h3>${MODS.find(m => m.id === mod).t}</h3><div class="sub">Keşfet modu: etiketler açık</div>${body}</div></div>`;
  bindRegion();
  const j = $("jump"); if (j) j.onchange = () => { if (j.value === "") return; const it = S.items[+j.value]; isSet(mod) ? showProduct(it) : fisItem(it.name, true); };
}
function crossRef(prov){
  const f = provFeat[prov], tags = [];
  PRODUCTS.filter(p => p.provs.includes(prov)).forEach(p => tags.push(p.name));
  FIRSTS.filter(p => p.provs[0] === prov).forEach(p => tags.push("En çok: " + p.name));
  LIVESTOCK.forEach(p => { const i = p.provs.indexOf(prov); if (i >= 0) tags.push(`${p.name} (${i + 1}.)`); });
  [...MINERALS, ...ENERGY].filter(p => p.provs.includes(prov)).forEach(p => tags.push(p.name));
  GROUPS.filter(p => p.provs.includes(prov) && /^[A-ZÇ]{2,} /.test(p.name)).forEach(p => tags.push(p.name.split(" ")[0]));
  [MOUNTAINS, PLAINS, PLATEAUS, HERITAGE, EXTRA_LAKES].forEach(arr => arr.forEach(p => { if (d3.geoContains(f, [p[2], p[1]])) tags.push(p[0]); }));
  GATES.filter(p => p[3].startsWith(prov + " ")).forEach(p => tags.push(p[0] + " sınır kapısı"));
  GEO.lakes.forEach(l => { if (d3.geoContains(f, [l.properties.cx, l.properties.cy])) tags.push(l.properties.name); });
  return tags;
}
function fis(prov){
  if (isSet(mod)) {
    const ps = SETS[mod].filter(p => p.provs.includes(prov));
    L.prov.selectAll("path").classed("hl", d => d.properties.name === prov).classed("found", false);
    return setFis(prov, `${plate(prov)} · ${provRegion[prov]} Bölgesi`, "", ps.length ? ps.map(p => p.name) : ["Bu listede kaydı yok"]);
  }
  L.prov.selectAll("path").classed("hl", d => d.properties.name === prov);
  const tags = crossRef(prov);
  setFis(`${plate(prov)} ${prov}`, `${provRegion[prov]} Bölgesi`, "", tags.length ? tags : ["Bu atlasta işaretli öğe yok"]);
}
function showProduct(p){
  L.prov.selectAll("path").classed("hl", false).classed("found", d => p.provs.includes(d.properties.name));
  flyTo(itemBounds(p), 3);
  setFis(p.name, p.provs.length > 1 ? `${p.provs.length} il` : "", p.info, p.provs);
}
function fisItem(name, fly){
  const it = S.items.find(i => i.name === name); if (!it) return;
  clearMarks(); study();
  L.sym.selectAll("g.sym").filter(d => d.name === name).each(function(d){ this.setAttribute("class", "sym rev" + (d.poly ? " ghost" : "")); });
  L.water.selectAll("path").filter(d => d.properties.name === name).classed("rev", true);
  L.riv.selectAll("g").filter(d => d.properties.name === name).select(".river").classed("rev", true);
  let sub = "";
  if (it.lon != null) { const p = provOf(it.lon, it.lat); if (p) sub = `${p} · ${provRegion[p]} Bölgesi`; }
  if (fly) flyTo(itemBounds(it), mod === "akarsu" ? 4 : 6);
  setFis(name, sub, it.info, []);
}
function setFis(title, sub, text, tags){
  $("fis").innerHTML = `<h3>${esc(title)}</h3>${sub ? `<div class="sub">${esc(sub)}</div>` : ""}${text ? `<p>${esc(text)}</p>` : ""}${tags.length ? `<div class="tags">${tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}`;
}

/* ---------- klavye, açılış ---------- */
addEventListener("keydown", e => {
  if (e.key === "Enter" && mode === "test" && S.revealed && document.activeElement?.id !== "bNext") { e.preventDefault(); next(); }
  if (e.key === "Escape" && !$("karne").hidden) setup();
});
fit(); drawBase(); setup(); scaleBar(d3.zoomIdentity);
let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { const keepMode = mode; fit(); drawBase(); mode = keepMode; setup(); scaleBar(d3.zoomIdentity); }, 200); });
}
