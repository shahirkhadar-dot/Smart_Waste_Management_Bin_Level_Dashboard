const bins = [
  {id:"BIN-01",name:"Main Entrance",place:"North Campus · Gate A",level:92},
  {id:"BIN-02",name:"Food Court",place:"Central Campus · Block C",level:84},
  {id:"BIN-03",name:"Library Garden",place:"Academic Zone · East",level:47},
  {id:"BIN-04",name:"Sports Complex",place:"Activity Zone · South",level:21}
];
const $ = id => document.getElementById(id);
function state(level){return level>80?["Full","state-full","#dc765d"]:level>=50?["Nearly full","state-warn","#e8a83e"]:["Normal","state-ok","#5c9a6c"];}
function render(){
  $("binList").innerHTML=bins.map(b=>{const s=state(b.level);return `<div class="bin-row"><div><div class="bin-name">${b.name} <span style="color:#9ba69d;font-size:9px">· ${b.id}</span></div><div class="bin-place">${b.place}</div></div><div style="text-align:right"><div class="bin-percent">${b.level}%</div><span class="bin-state ${s[1]}">${s[0]}</span></div><div class="meter"><span style="width:${b.level}%;background:${s[2]}"></span></div></div>`}).join("");
  const alerts=bins.filter(b=>b.level>80);
  $("alerts").innerHTML=alerts.length?alerts.map(b=>`<div class="alert-item"><span class="alert-symbol">⚠</span><div><b>${b.name} · ${b.level}% full</b><p>Collection recommended. Bin capacity is above the 80% alert threshold.</p></div></div>`).join(""):`<div class="alert-item"><span class="alert-symbol">✓</span><div><b>No urgent collection alerts</b><p>All demo bins are below the alert threshold.</p></div></div>`;
  $("totalBins").textContent=String(bins.length).padStart(2,"0");
  $("attention").textContent=String(alerts.length).padStart(2,"0");
  $("alertCount").textContent=alerts.length;
  $("average").textContent=Math.round(bins.reduce((a,b)=>a+b.level,0)/bins.length)+"%";
  $("bars").innerHTML=bins.map(b=>{const s=state(b.level);return `<div class="bar-item"><div class="bar-top"><b>${b.id}</b><strong>${b.level}%</strong></div><div class="bar-track"><span style="width:${b.level}%;background:${s[2]}"></span></div><div class="bar-caption">${b.name}</div></div>`}).join("");
}
function tick(){$("clock").textContent=new Date().toLocaleTimeString("en-IN",{hour12:true});}
render();tick();setInterval(tick,1000);
// Demo readings gently change to illustrate a live dashboard. No physical sensor is connected.
setInterval(()=>{bins.forEach(b=>{b.level=Math.max(8,Math.min(98,b.level+(Math.random()*4-1.4)));b.level=Math.round(b.level)});render()},12000);
