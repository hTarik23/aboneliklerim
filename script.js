const GMAIL_TOOL = "mcp__56c9fe57-c39c-496d-bfb1-55e03c12bb9e__search_threads";
const STORE = "subtracker_v1", RKEY = "subtracker_rate";

const KNOWN = {
  "Netflix":{cat:"Eğlence",color:"#e50914",cancel:"https://www.netflix.com/cancelplan"},
  "Spotify":{cat:"Müzik",color:"#1db954",cancel:"https://www.spotify.com/account/subscription/"},
  "YouTube Premium":{cat:"Eğlence",color:"#ff0000",cancel:"https://www.youtube.com/paid_memberships"},
  "Disney+":{cat:"Eğlence",color:"#113ccf",cancel:"https://www.disneyplus.com/account/subscription"},
  "Amazon Prime":{cat:"Eğlence",color:"#00a8e1",cancel:"https://www.amazon.com.tr/gp/primecentral"},
  "Apple Music":{cat:"Müzik",color:"#fa243c",cancel:"https://music.apple.com/account"},
  "BluTV":{cat:"Eğlence",color:"#00b3ff",cancel:"https://www.blutv.com/hesabim"},
  "Exxen":{cat:"Eğlence",color:"#ffce00",cancel:"https://www.exxen.com/hesabim"},
  "Tabii":{cat:"Eğlence",color:"#e30613",cancel:"https://www.tabii.com"},
  "Microsoft 365":{cat:"Yazılım",color:"#0078d4",cancel:"https://account.microsoft.com/services"},
  "Google AI Pro":{cat:"Yazılım",color:"#4285f4",cancel:"https://one.google.com/settings"},
  "Google One":{cat:"Bulut & Depolama",color:"#4285f4",cancel:"https://one.google.com/settings"},
  "ChatGPT Plus":{cat:"Yazılım",color:"#10a37f",cancel:"https://play.google.com/store/account/subscriptions"},
  "Claude Pro":{cat:"Yazılım",color:"#d97757",cancel:"https://claude.ai/settings/billing"},
  "Meshy":{cat:"Yazılım",color:"#7c3aed",cancel:"https://www.meshy.ai/settings/subscription"},
  "CapCut":{cat:"Yazılım",color:"#000000",cancel:"https://www.capcut.com/my-subscriptions"},
  "Xbox Game Pass":{cat:"Oyun",color:"#107c10",cancel:"https://account.microsoft.com/services"},
  "Duolingo":{cat:"Eğitim",color:"#58cc02",cancel:"https://www.duolingo.com/settings"}
};
const PLANS = {
  "Netflix":[{name:"Temel",price:189.99,cycle:"monthly"},{name:"Standart",price:289.99,cycle:"monthly"},{name:"Premium",price:379.99,cycle:"monthly"}],
  "Spotify":[{name:"Bireysel",price:99,cycle:"monthly"},{name:"Öğrenci",price:55,cycle:"monthly"},{name:"Duo",price:135,cycle:"monthly"},{name:"Aile",price:165,cycle:"monthly"}],
  "YouTube Premium":[{name:"Bireysel",price:119.99,cycle:"monthly"},{name:"Aile",price:239.99,cycle:"monthly"},{name:"Öğrenci",price:79.99,cycle:"monthly"}],
  "Disney+":[{name:"Reklamlı",price:249.90,cycle:"monthly"},{name:"Reklamsız",price:449.90,cycle:"monthly"}],
  "Exxen":[{name:"Reklamlı",price:219,cycle:"monthly"},{name:"Reklamsız",price:309,cycle:"monthly"}],
  "Google AI Pro":[{name:"AI Pro",price:719.99,cycle:"monthly"}],
  "ChatGPT Plus":[{name:"Plus",price:649.99,cycle:"monthly"}],
  "Apple Music":[{name:"Öğrenci",price:32.99,cycle:"monthly"},{name:"Bireysel",price:59.99,cycle:"monthly"},{name:"Aile",price:99.99,cycle:"monthly"}],
  "Xbox Game Pass":[{name:"Essential",price:269,cycle:"monthly"},{name:"Premium",price:409,cycle:"monthly"},{name:"Ultimate",price:529,cycle:"monthly"}]
};
const CATS = ["Eğlence","Müzik","Yazılım","Oyun","Eğitim","Spor & Sağlık","Haber & Dergi","Bulut & Depolama","Diğer"];
const CAT_COLORS = {"Eğlence":"#4f46e5","Müzik":"#059669","Yazılım":"#7c3aed","Oyun":"#d97706","Eğitim":"#db2777","Spor & Sağlık":"#ea580c","Haber & Dergi":"#0891b2","Bulut & Depolama":"#9333ea","Diğer":"#6b7280"};
const CYCLE_LBL = {monthly:"aylık",yearly:"yıllık",weekly:"haftalık",quarterly:"3 aylık"};
const CYCLE_PER_YEAR = {monthly:12,yearly:1,weekly:52,quarterly:4};

let subs = [], activeFilter = "Tümü", catChart = null, barChart = null, USD_TRY = 46.2, BUDGET = 0;
const HKEY="subtracker_history", BKEY="subtracker_budget";

function seedData(){
  return [
    {id:uid(),name:"Claude Pro",price:1108.80,usd:24,cycle:"monthly",cat:"Yazılım",next:"2026-06-25",status:"active",cancel:"https://claude.ai/settings/billing",plan:"Pro"},
    {id:uid(),name:"ChatGPT Plus",price:649.99,cycle:"monthly",cat:"Yazılım",next:"2026-06-21",status:"active",cancel:"https://play.google.com/store/account/subscriptions",plan:"Plus"},
    {id:uid(),name:"Google AI Pro",price:719.99,cycle:"monthly",cat:"Yazılım",next:"2026-06-20",status:"active",cancel:"https://one.google.com/settings",plan:"AI Pro (5TB)"},
    {id:uid(),name:"Meshy",price:615.30,cycle:"monthly",cat:"Yazılım",next:"2026-07-12",status:"active",cancel:"https://www.meshy.ai/settings/subscription",plan:"Pro"},
    {id:uid(),name:"CapCut",price:94.95,cycle:"monthly",cat:"Yazılım",next:"2026-07-02",status:"active",cancel:"https://www.capcut.com/my-subscriptions",plan:"Pro"}
  ];
}
function load(){
  try{ var raw=localStorage.getItem(STORE); subs = raw?JSON.parse(raw):null; }catch(e){ subs=null; }
  if(!Array.isArray(subs)){ subs=seedData(); save(); }
  try{ var r=parseFloat(localStorage.getItem(RKEY)); if(!isNaN(r)&&r>0) USD_TRY=r; }catch(e){}
  try{ var bb=parseFloat(localStorage.getItem(BKEY)); if(!isNaN(bb)&&bb>0) BUDGET=bb; }catch(e){}
}
function save(){ try{ localStorage.setItem(STORE, JSON.stringify(subs)); }catch(e){} }
function uid(){ return Math.random().toString(36).slice(2,9); }
function setRate(){ var r=parseFloat(document.getElementById("rate").value); if(!isNaN(r)&&r>0){ USD_TRY=r; try{localStorage.setItem(RKEY,String(r));}catch(e){} subs.forEach(s=>{ if(s.usd) s.price=+(s.usd*USD_TRY).toFixed(2); }); save(); render(); } }

const fmt = n => new Intl.NumberFormat("tr-TR",{style:"currency",currency:"TRY"}).format(n);
function monthlyOf(s){ return s.price*CYCLE_PER_YEAR[s.cycle]/12; }
function colorOf(s){ return (KNOWN[s.name]&&KNOWN[s.name].color)||CAT_COLORS[s.cat]||"#4f46e5"; }
function initials(n){ return n.trim().slice(0,2).toUpperCase(); }
function daysUntil(d){ if(!d) return null; var t=new Date();t.setHours(0,0,0,0); return Math.round((new Date(d+"T00:00:00")-t)/86400000); }
const esc = s => String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
function fmtDate(d){ return new Date(d+"T00:00:00").toLocaleDateString("tr-TR",{day:"numeric",month:"long",year:"numeric"}); }

function render(){
  document.getElementById("rate").value = USD_TRY;
  const active = subs.filter(s=>s.status==="active");
  const mTotal = active.reduce((a,s)=>a+monthlyOf(s),0);
  const next7 = active.filter(s=>{var d=daysUntil(s.next);return d!=null&&d>=0&&d<=7});
  document.getElementById("stats").innerHTML = `
    <div class="stat accent"><div class="lbl">📅 Aylık Toplam</div><div class="val">${fmt(mTotal)}</div><div class="sub">${active.length} aktif abonelik</div></div>
    <div class="stat"><div class="lbl">📆 Yıllık Toplam</div><div class="val">${fmt(mTotal*12)}</div><div class="sub">tahmini</div></div>
    <div class="stat"><div class="lbl">🔔 7 Gün İçinde</div><div class="val">${next7.length}</div><div class="sub">yaklaşan ödeme</div></div>
    <div class="stat"><div class="lbl">⏸️ Duraklatılan</div><div class="val">${subs.filter(s=>s.status==="paused").length}</div><div class="sub">pasif</div></div>`;
  const used = [...new Set(subs.map(s=>s.cat))];
  document.getElementById("filters").innerHTML = ["Tümü",...CATS.filter(c=>used.includes(c))].map(c=>`<button class="chip ${activeFilter===c?'active':''}" onclick="setFilter('${c}')">${c}</button>`).join("");
  const q = document.getElementById("search").value.toLowerCase().trim();
  const up = active.filter(s=>s.next).map(s=>({...s,du:daysUntil(s.next)})).filter(s=>s.du!=null&&s.du>=0).sort((a,b)=>a.du-b.du).slice(0,6);
  document.getElementById("upcoming").innerHTML = up.length ? up.map(s=>{
    var pill = s.du===0?'<span class="pill today">Bugün</span>':s.du<=3?`<span class="pill soon">${s.du} gün</span>`:`<span class="pill ok">${s.du} gün</span>`;
    return `<div class="up-item"><div class="ico" style="background:${colorOf(s)}">${initials(s.name)}</div><div><div class="nm">${esc(s.name)}</div><div class="dt">${fmtDate(s.next)}</div></div><div class="amt"><b>${s.usd?('$'+s.usd):fmt(s.price)}</b><div>${pill}</div></div></div>`;
  }).join("") : `<div style="color:var(--muted);font-size:13px;padding:12px 0">Yaklaşan ödeme yok 🎉</div>`;
  let list = subs.slice();
  if(activeFilter!=="Tümü") list=list.filter(s=>s.cat===activeFilter);
  if(q) list=list.filter(s=>s.name.toLowerCase().includes(q)||s.cat.toLowerCase().includes(q));
  list.sort((a,b)=>(a.status===b.status?0:a.status==="active"?-1:1));
  document.getElementById("subs").innerHTML = list.length ? list.map(s=>{
    var du=daysUntil(s.next), cancel=s.cancel||(KNOWN[s.name]&&KNOWN[s.name].cancel)||"";
    return `<div class="sub ${s.status==='paused'?'paused':''}">
      <div class="sub-head"><div class="ico" style="background:${colorOf(s)}">${initials(s.name)}</div>
        <div class="meta"><div class="nm">${esc(s.name)} ${s.status==='paused'?'<span class="pill soon" style="font-size:9px">Duraklatıldı</span>':''}</div><div class="cat">${s.cat}${s.plan?' · '+esc(s.plan):''}</div></div>
        <div class="sub-price"><b>${s.usd?('$'+s.usd):fmt(s.price)}</b><span>${s.usd?('≈ '+fmt(s.price)+' '):''}/${CYCLE_LBL[s.cycle]}</span></div></div>
      <div class="sub-body"><div class="kv"><div class="k">Aylık karşılığı</div><div class="v">${fmt(monthlyOf(s))}</div></div>
        <div class="kv"><div class="k">Sonraki ödeme</div><div class="v">${s.next?fmtDate(s.next)+(du!=null&&du>=0?` · ${du}g`:''):'—'}</div></div></div>
      <div class="sub-actions">
        ${cancel?`<a class="a-pay" href="${cancel}" target="_blank" rel="noopener">💳 Öde / Yönet</a>`:''}
        <button class="a-manage" onclick="editSub('${s.id}')">✏️ Düzenle</button>
        ${cancel?`<a class="a-cancel" href="${cancel}" target="_blank" rel="noopener">İptal et ↗</a>`:`<button class="a-cancel" onclick="quickDel('${s.id}')">Sil</button>`}
      </div></div>`;
  }).join("") : `<div class="empty" style="grid-column:1/-1"><div class="e-ico">🗂️</div>Abonelik yok.<br><button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="openModal()">＋ Ekle</button></div>`;
  drawChart(active); drawBar(active); renderBudget(active); renderTips(active); recordHistory(active);
}
function drawChart(active){
  var byCat={}; active.forEach(s=>byCat[s.cat]=(byCat[s.cat]||0)+monthlyOf(s));
  var labels=Object.keys(byCat), data=labels.map(l=>+byCat[l].toFixed(2)), colors=labels.map(l=>CAT_COLORS[l]||"#6b7280");
  if(catChart) catChart.destroy();
  if(!labels.length) return;
  catChart = new Chart(document.getElementById("catChart"),{type:"doughnut",
    data:{labels,datasets:[{data,backgroundColor:colors,borderColor:"#fff",borderWidth:3}]},
    options:{responsive:true,maintainAspectRatio:false,cutout:"60%",plugins:{legend:{position:"right",labels:{color:"#374151",font:{size:11.5},usePointStyle:true,pointStyle:"circle",padding:10}},tooltip:{callbacks:{label:c=>` ${c.label}: ${fmt(c.parsed)}/ay`}}}}});
}
function setFilter(c){ activeFilter=c; render(); }
function openModal(){
  document.getElementById("modalTitle").textContent="Abonelik Ekle";
  ["editId","f-name","f-price","f-usd","f-cancel"].forEach(id=>document.getElementById(id).value="");
  document.getElementById("f-cycle").value="monthly"; document.getElementById("f-cat").value="Eğlence";
  document.getElementById("f-next").value=new Date().toISOString().slice(0,10);
  document.getElementById("f-status").value="active";
  document.getElementById("planField").style.display="none";
  document.getElementById("deleteBtn").style.display="none";
  document.getElementById("overlay").classList.add("show");
}
function closeModal(){ document.getElementById("overlay").classList.remove("show"); }
function usdToTl(){ var u=parseFloat(document.getElementById("f-usd").value); if(!isNaN(u)&&u>0) document.getElementById("f-price").value=(u*USD_TRY).toFixed(2); }
function autofill(){ var n=document.getElementById("f-name").value.trim(), k=KNOWN[n];
  if(k){ document.getElementById("f-cat").value=k.cat; if(k.cancel) document.getElementById("f-cancel").value=k.cancel; } buildPlans(n); }
function buildPlans(n){ var p=PLANS[n], f=document.getElementById("planField"), sel=document.getElementById("f-plan");
  if(p){ sel.innerHTML='<option value="">— Paket seç —</option>'+p.map((x,i)=>`<option value="${i}">${x.name} · ${fmt(x.price)}/${CYCLE_LBL[x.cycle]}</option>`).join("")+'<option value="manual">Diğer / elle gir</option>'; sel.value=""; f.style.display="block"; } else f.style.display="none"; }
function applyPlan(){ var n=document.getElementById("f-name").value.trim(), v=document.getElementById("f-plan").value; if(v===""||v==="manual") return; var p=PLANS[n][+v]; if(p){ document.getElementById("f-price").value=p.price; document.getElementById("f-cycle").value=p.cycle; } }
function editSub(id){ var s=subs.find(x=>x.id===id); if(!s) return;
  document.getElementById("modalTitle").textContent="Aboneliği Düzenle";
  document.getElementById("editId").value=s.id; document.getElementById("f-name").value=s.name;
  document.getElementById("f-price").value=s.price; document.getElementById("f-cycle").value=s.cycle;
  document.getElementById("f-cat").value=s.cat; document.getElementById("f-next").value=s.next||"";
  document.getElementById("f-status").value=s.status; document.getElementById("f-cancel").value=s.cancel||"";
  document.getElementById("f-usd").value=s.usd||""; document.getElementById("deleteBtn").style.display="inline-flex";
  buildPlans(s.name); document.getElementById("overlay").classList.add("show"); }
function saveSub(){
  var name=document.getElementById("f-name").value.trim(), price=parseFloat(document.getElementById("f-price").value);
  if(!name){ alert("Servis adı gir."); return; } if(isNaN(price)||price<0){ alert("Geçerli tutar gir."); return; }
  var ps=document.getElementById("f-plan"), planName="";
  if(document.getElementById("planField").style.display!=="none"&&ps.value!==""&&ps.value!=="manual"){ var p=PLANS[name]&&PLANS[name][+ps.value]; if(p) planName=p.name; }
  var u=parseFloat(document.getElementById("f-usd").value);
  var obj={name,price,cycle:document.getElementById("f-cycle").value,cat:document.getElementById("f-cat").value,next:document.getElementById("f-next").value,status:document.getElementById("f-status").value,cancel:document.getElementById("f-cancel").value.trim(),plan:planName,usd:(!isNaN(u)&&u>0)?u:null};
  var id=document.getElementById("editId").value;
  if(id){ Object.assign(subs.find(x=>x.id===id),obj); } else { obj.id=uid(); subs.push(obj); }
  save(); closeModal(); render();
}
function deleteFromModal(){ var id=document.getElementById("editId").value; if(!id) return; var s=subs.find(x=>x.id===id);
  if(confirm('"'+s.name+'" aboneliğini panelden kaldır?\n(Sadece listenden siler, gerçek aboneliği iptal etmez.)')){ subs=subs.filter(x=>x.id!==id); save(); closeModal(); render(); } }
function quickDel(id){ var s=subs.find(x=>x.id===id); if(confirm('"'+s.name+'" silinsin mi?')){ subs=subs.filter(x=>x.id!==id); save(); render(); } }

/* ---------- Gmail otomatik tarama ---------- */
async function scanGmail(silent){
  if(!window.cowork || !window.cowork.callMcpTool){ if(!silent) showBanner("Gmail otomatik taraması yalnızca Cowork uygulaması içinde çalışır. Tarayıcıda manuel ekleme yapabilirsin.",[]); return; }
  var btn=document.getElementById("scanBtn"); btn.disabled=true; var old=btn.textContent; btn.textContent="⏳ Taranıyor...";
  try{
    var q='(from:(netflix.com OR spotify.com OR youtube.com OR google.com OR apple.com OR anthropic.com OR capcut.com OR meshy.ai OR disneyplus.com OR blutv.com OR exxen.com OR stripe.com) OR subject:(makbuz OR receipt OR yenilendi OR subscription OR abonelik OR fatura OR invoice OR zam OR reddedildi OR cancelled OR iptal)) newer_than:75d';
    var r=await window.cowork.callMcpTool(GMAIL_TOOL,{query:q,pageSize:45});
    var data=r.structuredContent ?? JSON.parse(r.content[0].text);
    var threads=(data&&data.threads)||[];
    var rows=threads.map(function(t){ var m=(t.messages&&t.messages[0])||{}; return (m.sender||"")+" | "+(m.subject||"")+" | "+(m.snippet||"").slice(0,150); }).slice(0,45);
    if(!rows.length){ if(!silent) showBanner("Yeni mail bulunamadı.",[]); renderAlerts([]); btn.disabled=false; btn.textContent=old; return; }
    var prompt='Aşağıda Gmail özetleri var (gönderen | konu | snippet). SADECE şu JSON nesnesini döndür, başka metin yok: {"subscriptions":[{"name":"servis","amount":sayi|null,"currency":"TRY"|"USD"|null,"cycle":"monthly"}],"alerts":[{"name":"servis","type":"zam"|"iptal"|"odeme_hatasi"|"deneme_bitti","detail":"kisa aciklama"}]}. subscriptions = tekrarlayan basarili dijital abonelikler. alerts = fiyat artisi (zam), abonelik iptali (iptal), basarisiz odeme (odeme_hatasi), deneme suresi bitisi (deneme_bitti) bildiren mailler. Banka FAST/havale, tek seferlik alisveris ve reklam maillerini hicbirine koyma.';
    var ans=await window.cowork.askClaude(prompt, rows);
    var obj=parseJsonObject(ans);
    renderAlerts(obj.alerts||[]);
    var found=(obj.subscriptions||[]);
    var existing=subs.map(function(s){return s.name.toLowerCase();});
    var fresh=found.filter(function(f){ return f&&f.name&&!existing.some(function(e){ return e.includes(f.name.toLowerCase().split(" ")[0])||f.name.toLowerCase().includes(e.split(" ")[0]); }); });
    if(!fresh.length){ if(!silent) showBanner("✓ Panel güncel — yeni abonelik yok.",[]); }
    else{ window.__fresh=fresh; showBanner("\U0001f50e Listende olmayan "+fresh.length+" olası abonelik: <b>"+fresh.map(function(f){return esc(f.name);}).join(", ")+"</b>", fresh); }
  }catch(e){ showBanner("Tarama yapılamadı: "+esc(String(e&&e.message||e)),[]); }
  btn.disabled=false; btn.textContent=old;
}
function parseJsonObject(txt){ try{ var m=String(txt).match(/\{[\s\S]*\}/); return m?JSON.parse(m[0]):{}; }catch(e){ return {}; } }
function parseJsonArray(txt){ try{ var m=String(txt).match(/\[[\s\S]*\]/); return m?JSON.parse(m[0]):[]; }catch(e){ return []; } }
function showBanner(html, items){
  var b=document.getElementById("banner"); var btns="";
  if(items&&items.length){ btns='<div class="row">'+items.map((f,i)=>`<button style="background:#4f46e5;color:#fff" onclick="addFound(${i})">+ ${esc(f.name)} ekle</button>`).join("")+'<button style="background:#e5e7eb;color:#374151" onclick="hideBanner()">Kapat</button></div>'; }
  else { btns='<div class="row"><button style="background:#e5e7eb;color:#374151" onclick="hideBanner()">Kapat</button></div>'; }
  b.innerHTML=html+btns; b.classList.add("show");
}
function hideBanner(){ document.getElementById("banner").classList.remove("show"); }
function addFound(i){
  var f=(window.__fresh||[])[i]; if(!f) return;
  var k=KNOWN[f.name]||{};
  var usd=f.currency==="USD"?f.amount:null;
  var price = usd ? +(usd*USD_TRY).toFixed(2) : (f.amount||0);
  var nx=new Date(); nx.setDate(nx.getDate()+30);
  subs.push({id:uid(),name:f.name,price:price,usd:usd,cycle:f.cycle||"monthly",cat:k.cat||"Di\u011fer",next:nx.toISOString().slice(0,10),status:"active",cancel:k.cancel||"",plan:""});
  save();
  window.__fresh=(window.__fresh||[]).filter(function(x,idx){return idx!==i;});
  render();
  if(window.__fresh.length) showBanner("Eklendi \u2713 Kalanlar: <b>"+window.__fresh.map(function(x){return esc(x.name);}).join(", ")+"</b>", window.__fresh);
  else { showBanner("Hepsi eklendi \u2713", null); setTimeout(hideBanner,1500); }
}

/* ---------- Bütçe, öneriler, grafik, dışa aktarma, uyarılar ---------- */
function setBudget(){ var b=parseFloat(document.getElementById("budget").value); BUDGET=(!isNaN(b)&&b>0)?b:0; try{localStorage.setItem(BKEY,String(BUDGET));}catch(e){} render(); }
function renderBudget(active){
  var el=document.getElementById("budgetBar"); document.getElementById("budget").value=BUDGET||"";
  if(!BUDGET){ el.innerHTML=""; return; }
  var used=active.reduce(function(a,s){return a+monthlyOf(s);},0);
  var pct=Math.min(100,Math.round(used/BUDGET*100)), over=used>BUDGET;
  el.innerHTML='<div class="card" style="margin-bottom:18px;padding:14px 16px">'+
    '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px"><span>Aylık bütçe kullanımı</span>'+
    '<span style="font-weight:700;color:'+(over?'var(--red)':'var(--txt)')+'">'+fmt(used)+' / '+fmt(BUDGET)+(over?' ⚠️':'')+'</span></div>'+
    '<div style="background:var(--panel2);border-radius:20px;height:10px;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:'+(over?'var(--red)':'linear-gradient(90deg,var(--accent),var(--accent2))')+'"></div></div>'+
    (over?'<div style="font-size:12px;color:var(--red);margin-top:6px">Bütçeyi '+fmt(used-BUDGET)+' aştın.</div>':'')+'</div>';
}
function renderTips(active){
  var tips=[], byCat={};
  active.forEach(function(s){ (byCat[s.cat]=byCat[s.cat]||[]).push(s.name); });
  Object.keys(byCat).forEach(function(c){ if(byCat[c].length>=2&&(c==="Müzik"||c==="Eğlence")) tips.push('🎭 <b>'+c+'</b> kategorisinde '+byCat[c].length+' aboneliğin var ('+byCat[c].join(", ")+'). Birini bırakmayı düşünebilirsin.'); });
  if(active.length){ var top=active.slice().sort(function(a,b){return monthlyOf(b)-monthlyOf(a);})[0]; tips.push('💰 En pahalı aboneliğin <b>'+esc(top.name)+'</b> — '+fmt(monthlyOf(top))+'/ay.'); }
  var mo=active.filter(function(s){return s.cycle==="monthly";}).length;
  if(mo>=1) tips.push('📆 '+mo+' aboneliğini aylık ödüyorsun; yıllık plana geçersen çoğu serviste ~%15-20 tasarruf edebilirsin.');
  var paused=subs.filter(function(s){return s.status==="paused";});
  if(paused.length) tips.push('⏸️ '+paused.length+' duraklatılmış abonelik listende: '+paused.map(function(s){return esc(s.name);}).join(", ")+'. Kullanmıyorsan silebilirsin.');
  var yr=active.reduce(function(a,s){return a+monthlyOf(s);},0)*12;
  tips.push('📊 Aktif aboneliklerin yılda toplam <b>'+fmt(yr)+'</b> tutuyor.');
  document.getElementById("tips").innerHTML = tips.length? tips.map(function(t){return '<div class="tip">'+t+'</div>';}).join("") : '<div style="color:var(--muted);font-size:13px">Öneri yok.</div>';
}
function drawBar(active){
  var arr=active.slice().sort(function(a,b){return monthlyOf(b)-monthlyOf(a);}).slice(0,8);
  var labels=arr.map(function(s){return s.name;}), data=arr.map(function(s){return +monthlyOf(s).toFixed(2);}), colors=arr.map(function(s){return colorOf(s);});
  if(barChart) barChart.destroy();
  if(!labels.length) return;
  barChart=new Chart(document.getElementById("barChart"),{type:"bar",
    data:{labels:labels,datasets:[{data:data,backgroundColor:colors,borderRadius:6}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:function(c){return " "+fmt(c.parsed.y)+"/ay";}}}},scales:{x:{ticks:{color:"#6b7280",font:{size:10}}},y:{ticks:{color:"#6b7280",callback:function(v){return v+"₺";}}}}}});
}
function recordHistory(active){ try{ var h=JSON.parse(localStorage.getItem(HKEY)||"{}"); var m=new Date().toISOString().slice(0,7); h[m]=+active.reduce(function(a,s){return a+monthlyOf(s);},0).toFixed(2); localStorage.setItem(HKEY,JSON.stringify(h)); }catch(e){} }
function exportCSV(){
  var head=["Servis","Paket","Tutar_TRY","USD","Periyot","Kategori","Sonraki_Odeme","Durum"];
  var lines=[head.join(",")].concat(subs.map(function(s){ return [s.name,s.plan||"",s.price,s.usd||"",s.cycle,s.cat,s.next||"",s.status].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(","); }));
  var blob=new Blob(["﻿"+lines.join("\n")],{type:"text/csv;charset=utf-8"});
  var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="aboneliklerim.csv"; a.click();
}
function setPaused(id){ var s=subs.find(function(x){return x.id===id;}); if(s){ s.status="paused"; save(); render(); } }
function renderAlerts(alerts){
  var card=document.getElementById("alertsCard"); window.__alerts=alerts||[];
  if(!alerts||!alerts.length){ card.style.display="none"; card.innerHTML=""; return; }
  var icon={zam:"📈",iptal:"❌",odeme_hatasi:"⚠️",deneme_bitti:"⏳"};
  var html='<h3>🚨 Gmail Uyarıları</h3>';
  alerts.forEach(function(al){
    var match=subs.find(function(s){ return al.name && s.name.toLowerCase().includes(al.name.toLowerCase().split(" ")[0]); });
    var btn="";
    if(match){
      if(al.type==="zam") btn='<button class="a-manage" onclick="editSub(\''+match.id+'\')">✏️ Tutarı güncelle</button>';
      else if(al.type==="iptal"||al.type==="odeme_hatasi") btn='<button style="background:#fee2e2;color:var(--red)" onclick="setPaused(\''+match.id+'\')">⏸️ Duraklat</button>';
      else if(al.type==="deneme_bitti") btn='<button class="a-manage" onclick="editSub(\''+match.id+'\')">İncele</button>';
    }
    html+='<div class="alert-item"><span>'+(icon[al.type]||"🔔")+'</span><div><b>'+esc(al.name||"")+'</b> — '+esc(al.detail||al.type||"")+'</div>'+btn+'</div>';
  });
  card.innerHTML=html; card.style.display="block";
}
/* ---------- Init ---------- */
document.getElementById("serviceList").innerHTML = Object.keys(KNOWN).map(n=>'<option value="'+n+'">').join("");
document.getElementById("overlay").addEventListener("click",function(e){ if(e.target.id==="overlay") closeModal(); });
load(); render();
setTimeout(function(){ scanGmail(true); }, 600);
