"use strict";

const $=id=>document.getElementById(id);
const escapeText=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const label=c=>escapeText(c.name);
const btn=(action,body,cls="",disabled=false,extra="")=>
  `<button type="button" class="${cls}" data-action="${action}" ${disabled?"disabled":""} ${extra}>${body}</button>`;
const price=n=>`<span class="price">${icon("coin")}${number(n)}</span>`;
const portrait=(c,wear=false)=>cat(field(c.g,c.sex),wear?c.wear:"",true,c.special||"");
const specialName=c=>c?.special?specialVariants.find(v=>v.id===c.special)?.name||"Special cat":"";
const specialTag=c=>c?.special?'<span class="special-name">★ Special · '+escapeText(specialName(c))+'</span>':"";
const catLabel=c=>label(c)+(c?.special?" ★ "+specialName(c):"");
const sex=c=>c.sex==="male"?"♂ Male":"♀ Female";
const roomName=r=>r+" · "+rooms[r-1].name;
const age=c=>adult(c,Date.now())?"Adult":"Kitten · "+Math.ceil((c.adultAt-Date.now())/1000)+"s";
const rest=c=>restSeconds(c,Date.now())?"Resting · "+restSeconds(c,Date.now())+"s":"";
const ageTag=c=>`<span data-age="${c.id}">${age(c)}</span><span class="rest" data-rest="${c.id}">${rest(c)}</span>`;
const status=c=>`<span class="status">${svg("0 0 48 48",bowl(c.food))}${c.food?"Fed":"Empty bowl"} ${svg("0 0 48 48",heart(c.love?"#ee786b":cream))}${c.love?"Petted":"Needs pets"}</span>`;
const heading=(title,body,id="heading")=>`<div class="dialogHead"><h2 id="${id}">${title}</h2>${btn("close","×","close",false,'aria-label="Close"')}</div>${body}`;
const panel=$("panel"),detail=$("detail"),confirmBox=$("confirm");
let storage;
try { storage=window.localStorage; } catch { storage=null; }
let {state:s,blocked,damaged}=loadGame(storage);
let selected=roomCats(s)[0]?.id, pair=[], wanted=1;
let screen="",color=0,onlyMissing=false,showColorpoint=false,showSpecial=false,showCarriers=false,guestTab=0,birth=[],birthIndex=0;
let confirmAction,lastBuy=null,nextDeadline=Infinity,shopTab="shop",archivePage=0,guestPageIndex=0;
let sortCats="seat",albumPage=0,awardGroup=0,showAllGenes=false;
let forecastKey="",forecastPage=0;
let catPage=0,filters=emptyFilters(),expanded=false,selectedSex={},bestCache=null;
let movingCats=false,moveRoom=0;
const moveSelection=new Set();
function resetMoveSelection() {
  movingCats=false;
  moveRoom=0;
  moveSelection.clear();
}
const queue=[], petSteps=new Map();
let noticeTimer,holding=null,swipe=null;
let nextVisit=Date.now()+cafeVisitMs(s),visitorTimer;
function emptyFilters() {
  return {query:"",room:0,sex:"",age:"",genes:variants.map(()=>[])};
}
function orderPair(ids) {
  return ["male","female"].map(sex=>ids.find(id=>byId(s,id)?.sex===sex));
}
function ensurePair() {
  pair=orderPair(pair);
  if(!pairError(s,...[0,1].map(i=>byId(s,pair[i])),Date.now(),false)) return;
  const grown=adults(s,Date.now());
  pair=["male","female"].map(sex=>grown.find(c=>c.sex===sex)?.id);
}
ensurePair();
function placeNotice() {
  const box=$("notice");
  const host=[confirmBox,detail,panel,$("greenhouse")].find(d=>d.open)||document.body;
  if(box.parentElement!==host) host.append(box);
}
let achievementAudio;
function achievementChime() {
  try {
    const Audio=window.AudioContext||window.webkitAudioContext;
    if(!Audio) return;
    achievementAudio ||= new Audio();
    const ctx=achievementAudio;
    const play=()=>{
      const start=ctx.currentTime;
      [523.25,659.25,783.99].forEach((frequency,i)=>{
        const tone=ctx.createOscillator(),gain=ctx.createGain(),t=start+i*.11;
        tone.type="sine";tone.frequency.value=frequency;
        gain.gain.setValueAtTime(.0001,t);
        gain.gain.exponentialRampToValueAtTime(.035,t+.025);
        gain.gain.exponentialRampToValueAtTime(.0001,t+.32);
        tone.connect(gain);gain.connect(ctx.destination);
        tone.start(t);tone.stop(t+.33);
      });
    };
    if(ctx.state==="suspended") ctx.resume().then(play).catch(()=>{});
    else if(ctx.state==="running") play();
  } catch {}
}
function notify(message,achievement=false) {
  queue.push({message,achievement});
  if(!noticeTimer) nextNotice();
}
function nextNotice() {
  placeNotice();
  const box=$("notice"),entry=queue.shift();
  box.classList.toggle("achievement-notice",!!entry?.achievement);
  box.replaceChildren();
  if(entry?.achievement) {
    const title=document.createElement("strong"),name=document.createElement("span");
    title.textContent="★ Achievement Unlocked";
    name.textContent=entry.message;
    box.append(title,name);
  } else if(entry){
    const symbol=document.createElement("span"),text=document.createElement("span");
    symbol.innerHTML=entry.message.includes("coins")?icon("coin"):entry.message.includes("coat")?icon("album"):paw("#ffdda1");
    symbol.setAttribute("aria-hidden","true");text.textContent=entry.message;box.append(symbol,text);
  }
  noticeTimer=entry?setTimeout(nextNotice,entry.achievement?4500:2200):null;
}
function save() {
  if(damaged===undefined) blocked=!saveGame(storage,s);
}
function renderHeader() {
  const complete=allAchievementsEarned(s);
  const count=total(s);
  $("top").innerHTML=`<button popovertarget="drawer" id="openMenu" aria-label="Open café menu">
      <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M3 5h18M3 12h18M3 19h18"/></svg>
      <span>${rooms[s.currentRoom-1].name}</span></button>
    <button data-action="shop" class="balance" aria-label="Shop · ${s.coins} coins" title="Shop">${price(s.coins)}</button>`;
  const chapter=s.bay?.chapter||0,waiting=Bay.ready(s);
  $("bayDoor").innerHTML=`<span><b>Lantern Bay</b><small>${waiting?"Letter ready to seal":chapter===7?"Keeper of the bay":"Fishing · Coffee bar · Letter "+(chapter+1)+"/7"}</small></span><i>›</i>`;
  $("setSail").classList.toggle("letterReady",waiting||!s.bay);
  $("openMenu").classList.toggle("letterReady",waiting||!s.bay);
  $("playDoors").firstElementChild.hidden=!s.ballOut;
  $("playDoors").lastElementChild.hidden=!regularCount(s);
  $("gardenDoor").hidden=!s.garden;
  if(s.garden)$("gardenDoor").textContent="Rose Garden · "+s.garden.members.length+"/"+Garden.capacity(s)+(s.garden.nursery.length?" · Nursery "+s.garden.nursery.length:"");
  const menu=[["cats","My Cats","cats",s.cats.length+" / "+capacity(s)],["breed","Breeding","love"],
    ["album","Album","album",count+" / "+fields.length],["guests","Guests","guests"],
    ["shop","Shop","shop"],["cosmetics","Cosmetics","cosmetics"],
    ["awards","Awards",complete?"medal":"award",Object.keys(s.awards).length+" / "+achievements.length],
    ["settings","Settings","settings"]];
  $("menu").innerHTML=menu.map(([action,name,img,stat])=>btn(action,icon(img)+`<span>${name}${stat?"<small>"+stat+"</small>":""}</span>`)).join("")+
    (s.wonAt?btn("win",paw("#ce8925")+" Winner","gold"):"");
  $("warning").hidden=!blocked && damaged===undefined;
  $("warning").innerHTML=damaged!==undefined?
    "This save is damaged. Your café is running in memory. "+btn("backup","Download original")+btn("settings","Settings"):
    "Storage is blocked. Your café is running in memory. "+btn("export","Export Save");
}
function roomOptions(move=false) {
  return Array.from({length:s.roomCount},(_,i)=>i+1).filter(r=>!move || r!==s.currentRoom && vacant(s,r).length)
    .map(r=>`<option value="${r}" ${!move && s.currentRoom===r?"selected":""}>${roomName(r)} · ${roomCats(s,r).length}/${roomSize}</option>`).join("");
}
function renderRoomNav() {
  const rooms=s.roomCount>1?`${btn("room "+(s.currentRoom-1),"←","",s.currentRoom===1,'aria-label="Previous room"')}
    <select id="room" aria-label="Select room">${roomOptions()}</select>
    ${btn("room "+(s.currentRoom+1),"→","",s.currentRoom===s.roomCount,'aria-label="Next room"')}`:"";
  $("roomNav").innerHTML=(rooms||'<strong>Harbor Café</strong>')+
    btn("music","♫",jukebox.active()?"ready":"",false,'aria-label="Café music" title="Café music" aria-pressed="'+jukebox.active()+'"');
}
function geneRow(c,highlight=false) {
  return `<div class="genes">${c.g.map((p,i)=>{
    const mixed=p===variants[i][1];
    const cls=highlight && filters.genes[i].includes(p)?"marked":mixed?"mixed":"";
    return `<span class="${cls}" title="${geneNames[i]}${mixed?" · Mixed pair":""}">${p}</span>`;
  }).join("")}</div>`;
}
function showGenes(key) {
  const c=key?{name:key,g:shopGenes(s,key),sex:selectedSex[key]||suggestedSex(s)}:byId(s,selected);
  const g=genesForSex(c.g,c.sex);
  showDialog(detail,heading(catLabel(c)+" · "+sex(c),`<p>${coatDescription(field(g),true)}</p>
    <div class="geneKey"><b>A</b> Uppercase allele <b>a</b> Lowercase allele <span>Mixed pairs can pass either allele.</span></div>
    <table class="geneDetails"><thead><tr><th>Gene</th><th>Pair</th><th>What it means</th></tr></thead>
    <tbody>${geneDetails(g).map((text,i)=>`<tr><th scope="row">${geneNames[i]}</th><td><code class="alleles">${[...g[i]].map(v=>`<b class="${v==="-"?"absent":v===v.toLowerCase()?"lower":"upper"}">${v==="-"?"–":v}</b>`).join("")}</code></td><td>${text}</td></tr>`).join("")}</tbody></table>`,"detailTitle"));
}
function petContents(c) {
  const steps=c.love?3:petSteps.get(c.id)||0;
  return `<span class="heartSteps">${[1,2,3].map(i=>svg("0 0 48 48",heart(i<=steps?"#ee786b":cream))).join("")}</span>
    ${c.love?"Petted ✓":s.owned.includes("brush")?"Pet":"Hold to pet"}`;
}
function petButton(c) {
  return `<button id="petButton" class="${c.love?"ready":"primary"}" data-action="pet" aria-label="${c.love?"Petted":"Pet"}">
    ${petContents(c)}</button>`;
}
function stepCat(direction) {
  const cats=roomCats(s);
  if(!cats.length)return;
  const i=cats.findIndex(c=>c.id===selected);
  selectCat(cats[(i+direction+cats.length)%cats.length].id);
}
function profile() {
  const c=byId(s,selected);
  if(!c || roomOf(c)!==s.currentRoom) {
    $("profile").innerHTML=btn("cats","Move a cat here")+btn("shop","Shop","primary");
    return;
  }
  const boost=canBoost(c,Date.now());
  const cats=roomCats(s);
  const step=(d,label)=>btn("step "+d,d<0?"‹":"›","step",cats.length<2,'aria-label="'+label+' cat" title="'+label+' cat"');
  $("profile").innerHTML=`${step(-1,"Previous")}
    ${btn("passport",`<span class="portrait">${portrait(c,true)}</span><span class="who"><b>${catLabel(c)}</b>
      <small id="catActivity" class="cat-activity" role="status"></small></span>`,"identity",false,'aria-label="View '+label(c)+' details" title="Cat profile, genes & accessories"')}
    ${step(1,"Next")}
    <div class="care">
      ${btn("care food",svg("0 0 48 48",bowl(c.food))+'<span>'+(boost?"−30s":c.food?"Fed":"Feed")+'</span>',c.food&&!boost?"ready":"primary",false,'aria-label="Feed"')}
      ${petButton(c)}
    </div>
    ${btn("breed",icon("love"),"match",false,'aria-label="Breeding" title="Breeding"')}`;
  syncCareControls(Date.now());
}
function characterCard(c){
  const [name,about]=temperaments[natureOf(s,c)];
  const friends=(s.friendships||[]).filter(([a,b])=>a===c.id||b===c.id)
    .map(([a,b,n])=>[byId(s,a===c.id?b:a),n]).filter(([other])=>other).sort((a,b)=>b[1]-a[1]);
  return `<section class="character"><strong>${name}</strong>
    ${c.special?`<span>✦ ${signatures[c.special][0]}</span>`:""}
    <p>${about}</p>
    ${friends.length?`<details><summary>${friends.length===1?"Friend":"Friends · "+friends.length} · ${label(friends[0][0])}</summary>${friends.map(([other,n])=>`<div><b>${label(other)}</b><span>${["","Acquaintances","Friends","Best friends"][n]} ${"♥".repeat(n)}</span></div>`).join("")}</details>`:""}
    ${roomOf(c)===s.currentRoom&&roomCats(s).length>1?btn("hello","Say hello"):""}
    ${!s.reduced&&c.special?btn("signature","Show "+signatures[c.special][0]):""}
  </section>`;
}
function passport(){
  const c=byId(s,selected);
  if(!c)return heading("Empty room",btn("cats","My Cats"));
  const coat=field(c.g,c.sex),error=adoptionError(s,c,Date.now());
  const wardrobe=accessories.filter(k=>s.owned.includes(k)),options=roomOptions(true);
  return heading(catLabel(c),`<div class="passport">
    <div class="portrait">${portrait(c,true)}<span class="coatNumber">№ ${String(coat+1).padStart(3,"0")}</span></div>
    <p>${sex(c)} · ${ageTag(c)} · ${roomName(roomOf(c))}</p>
    <strong>${description(coat)}</strong>
    ${characterCard(c)}
    ${btn("explainGenes",'<span>Coat genes</span>'+geneRow(c)+"<b>›</b>","geneButton",false,'aria-label="Explain genes"')}
    ${status(c)}
    ${btn("bay","Visit Lantern Bay · "+(s.bay?.bonds[c.id]||0)+" catches","bayLink")}
    ${adult(c,Date.now())?"":`<p class="habit">${canBoost(c,Date.now())?"A snack cuts growth time by 30 seconds.":"Growing up 30 seconds sooner."}</p>`}
    ${wardrobe.length?`<label>Accessory <select id="wear"><option value="">None</option>${wardrobe.map(k=>`<option value="${k}" ${k===c.wear?"selected":""}>${items[k][0]}</option>`).join("")}</select></label>`:""}
    ${options?`<select id="move" aria-label="Move to Room"><option value="">Move to Room</option>${options}</select>`:""}
    ${btn("renameCat "+c.id,"Rename")}
    ${btn("lockCat "+c.id,c.locked?"Unlock Cat":"Protect Cat",c.locked?"ready":"")}
    ${btn("adopt "+c.id,"Find a Home "+price(standardPay),"home",!!error)}
    <small>${error}</small></div>`);
}
function pairActivityError(now) {
  const cat=pair.map(id=>byId(s,id)).find(c=>c && activity.busy(c.id,now));
  return cat?cat.name+" is busy. Wait until the activity is finished.":"";
}
function syncCareControls(now) {
  const busy=activity.busy(selected,now);
  const feed=$("profile").querySelector('[data-action="care food"]');
  const pet=$("petButton"),status=$("catActivity");
  const current=byId(s,selected);
  if(feed) feed.disabled=!!busy || !!(current?.food && !canBoost(current,now));
  // Do not disable the captured button mid-gesture: it must receive release.
  if(pet) {
    pet.disabled=!!busy && holding?.id!==selected;
    if(pet.getAttribute("aria-disabled")!==String(!!busy)) pet.setAttribute("aria-disabled",String(!!busy));
  }
  if(status && current){
    const ready=!missingCare(current)&&!busy;
    const action=activity.actions.get(current.id);
    const buddy=action?.partner&&byId(s,action.partner);
    const social=buddy?({nap:"Resting with ",groom:"Grooming with ",tag:"Playing with ",rub:"Greeting "}[action.kind]+buddy.name):"";
    const msg=activityLabel[busy] || social || rest(current) || (!adult(current,now)?age(current):ready?"Cared for ✓":current.food?"Needs pets":current.love?"Needs food":"View profile ›");
    if(status.textContent!==msg)status.textContent=msg;
    if(status.classList.contains("complete")!==ready)status.classList.toggle("complete",ready);
    const match=$("profile").querySelector(".match");
    if(match){
      const parents=pair.map(id=>byId(s,id));
      const available=!!(parents[0]&&parents[1]&&!pairError(s,...parents,now)&&!pairActivityError(now));
      if(match.classList.contains("available")!==available){
        match.classList.toggle("available",available);
        match.title=available?"Breeding · Pair ready":"Breeding";
        match.setAttribute("aria-label",match.title);
      }
    }
  }
  if(panel.open && screen==="breed") {
    const [a,b]=pair.map(id=>byId(s,id));
    const error=pairActivityError(now)||pairError(s,a,b,now);
    const reason=$("pairReason"),breedButton=panel.querySelector('[data-action="breedNow"]');
    if(reason && reason.textContent!==error) reason.textContent=error;
    if(breedButton) breedButton.disabled=!!error;
    const tray=panel.querySelector('[data-action="pairCare"]');
    if(tray) tray.disabled=!!pairActivityError(now)||!!pairError(s,a,b,now,false)||!missingCare(a)&&!missingCare(b);
  }
  const careKit=$("careKitButton"),ready=activity.kitReady(s,now);
  careKit.hidden=!s.owned.includes("kit");
  careKit.disabled=!ready;
  if(panel.open && (screen==="shop"||screen==="roses")) {
    const kit=panel.querySelector('[data-action="kit"]');
    if(kit) kit.disabled=!ready;
  }
}
let guiding=false;
function advice() {
  const parents=pair.map(id=>byId(s,id)).filter(Boolean);
  const display=$("advice");
  const now=Date.now();
  const valid=parents.length===2&&!pairError(s,...parents,now,false);
  const current=byId(s,selected);
  const todo=parents.filter(missingCare);
  const tip=adviceTip(s,now,pair);
  const guide=valid && (guiding || (!s.born && s.hints && s.target===null));
  let action="",title="",copy="",progress="";
  if(!free(s)){
    title="Café full";
    copy="Find a home or add a room.";
    action=btn("cats","My Cats");
  } else if(guide){
    const next=todo.find(c=>c===current)||todo[0];
    const done=4-parents.reduce((n,c)=>n+missingCare(c),0);
    title=s.born?"Selected pair":"First litter";
    progress=`<progress value="${done}" max="4" aria-label="Care steps"></progress>`;
    copy=next?label(next)+" needs "+[!next.food&&"food",!next.love&&"pets"].filter(Boolean).join(" and "):"Both parents cared for";
    if(next && next!==current)action=btn("cat "+next.id,"Go to "+label(next)+" ›","primary");
    else if(!next)action=btn("breed","Breeding ›","primary");
    else action=`<strong>${done} / 4</strong>`;
  } else if(s.target!==null){
    title="Goal #"+(s.target+1);
    copy=description(s.target);
    action=btn("breed","View pair ›");
  } else if(tip.type==="brush" || tip.type==="won" || tip.type==="first-litter"){
      title=tip.type==="brush"?"Upgrade available":tip.type==="won"?"Album complete":"First litter";
      copy=escapeText(tip.text);
      action=tip.type==="brush"?btn("shop","View in Shop"):btn(tip.type==="won"?"album":"breed",tip.type==="won"?"Album":"Breeding ›");
  } else {
    const queue=s.cats.filter(missingCare);
    const next=queue.find(c=>c!==current && !activity.busy(c.id,now)) || queue.find(c=>c!==current);
    if(queue.length){
      title="Café care";
      copy=queue.length+" "+(queue.length===1?"cat needs":"cats need")+" care";
      progress=`<progress aria-label="Cats cared for" value="${s.cats.length-queue.length}" max="${s.cats.length}"></progress>`;
      if(next)action=btn("cat "+next.id,"Next cat ›");
    }else{
      title="All cats cared for";
      copy="Time to choose a pair";
      action=btn("breed","Breeding ›","primary");
    }
  }
  display.innerHTML=paw("#b46738")+`<div class="task"><b>${title}</b><span>${copy}</span>${progress}</div>`+action;
}
function render() {
  document.body.classList.toggle("reduced",s.reduced);
  renderHeader();
  renderRoomNav();
  renderScene();
  if(!holding) profile();
  advice();
  if(panel.open) renderPanel();
  if($("greenhouse").open)GardenUI.hud();
  const now=Date.now();
  nextDeadline=Math.min(...s.cats.flatMap(c=>[c.adultAt,c.restUntil]).filter(t=>t>now));
}
$("drawer").addEventListener("toggle",()=>{
  if($("drawer").matches(":popover-open"))advice();
});
function showDialog(dialog,html) {
  const scroll=dialog.scrollTop;
  const focus=dialog.contains(document.activeElement)?document.activeElement:null;
  if(dialog.contains($("notice"))) document.body.append($("notice"));
  const compareOpen=dialog.open&&dialog.querySelector(".compareGenes[open]");
  dialog.querySelectorAll("[data-study]").forEach(el=>studyObserver.unobserve(el));
  dialog.innerHTML=html;
  if(compareOpen)dialog.querySelector(".compareGenes")?.setAttribute("open","");
  dialog.querySelectorAll("[data-study]").forEach(el=>studyObserver.observe(el));
  if(!dialog.open) {
    cancelPet();
    stopScene();
    dialog.showModal();
  } else {
    dialog.scrollTop=scroll;
    if(focus) {
      const current=Array.from(dialog.querySelectorAll("button,select,input")).find(el=>focus.id?el.id===focus.id:
        focus.dataset.parent!==undefined?el.dataset.parent===focus.dataset.parent:
        focus.dataset.sex?el.dataset.sex===focus.dataset.sex:el.dataset.action===focus.dataset.action);
      current?.focus({preventScroll:true});
      if(current?.id==="search") current.setSelectionRange(focus.selectionStart,focus.selectionEnd);
    }
  }
  placeNotice();
}
function openPanel(key) {
  screen=key;
  if(key==="breed" && pair.some(id=>!byId(s,id))) ensurePair();
  if(key==="album"){
    albumPage=-1;
    if(s.target===null&&!showSpecial&&!onlyMissing){
      const ids=Object.keys(s.album).map(Number);
      if(!ids.some(id=>parts(id)[0]===color&&!!parts(id)[5]===showColorpoint)){
        const first=parts(ids[0]);color=first[0];showColorpoint=!!first[5];
      }
    }
  }
  if(key==="album" && s.target!==null) {
    const target=parts(s.target);
    color=target[0];
    showSpecial=false;
    showColorpoint=!!target[5];
    if(s.targetSticky) onlyMissing=false;
  }
  if(key==="shop") shopTab="shop";
  renderPanel();
  panel.scrollTop=0;
}
function renderPanel() {
  const pages={roses:()=>GardenUI.page(),bay:()=>BayUI.page(),passport,cats:catList,breed:breeding,guests:guestPage,shop,album,awards:awardPage,settings,cosmetics,win};
  panel.dataset.screen=screen;
  showDialog(panel,pages[screen]());
  syncCareControls(Date.now());
}
function pages(type,index,count,size=12) {
  const max=Math.ceil(count/size);
  return max<2?"":`<div class="actions pager">${btn(type+" "+(index-1),"Previous","",!index)} Page ${index+1} of ${max}
    ${btn(type+" "+(index+1),"Next","",index+1>=max)}</div>`;
}
function selectFilter(key,options) {
  return `<select id="${key}" aria-label="${key}">${options.map(([value,name])=>`<option value="${value}" ${filters[key]==value?"selected":""}>${name}</option>`).join("")}</select>`;
}
function catList() {
  const list=[...filterCats(s,filters,Date.now())];
  const order={name:(a,b)=>a.name.localeCompare(b.name),new:(a,b)=>b.id-a.id,
    care:(a,b)=>Number(missingCare(b))-Number(missingCare(a)),
    special:(a,b)=>Number(!!b.special)-Number(!!a.special),seat:(a,b)=>a.seat-b.seat};
  list.sort(order[sortCats]);
  catPage=Math.min(catPage,Math.max(0,Math.ceil(list.length/12)-1));
  const filtersText=filters.genes.flat().join(" · ");
  for(const id of moveSelection) if(!byId(s,id)) moveSelection.delete(id);
  const selectedCount=moveSelection.size;
  const matchingSelected=list.filter(c=>moveSelection.has(c.id)).length;
  const plan=roomMovePlan(s,[...moveSelection],moveRoom);
  const moveControls=s.roomCount>1?`<div class="bulk-move">
    <div class="actions">${btn("toggleMove",movingCats?"Cancel move":"Move cats",movingCats?"":"primary",false,'aria-pressed="'+movingCats+'"')}
      ${movingCats?`<strong role="status">${selectedCount} selected${selectedCount>matchingSelected?` · ${selectedCount-matchingSelected} outside filter`:""}</strong>
      ${btn("selectMatches","Select all matching ("+list.length+")","",matchingSelected===list.length)}
      ${btn("clearSelection","Clear selection","",!selectedCount)}`:""}</div>
    ${movingCats?`<div class="actions"><select id="bulkRoom" aria-label="Destination room">
      <option value="0">Choose destination room</option>
      ${Array.from({length:s.roomCount},(_,i)=>i+1).map(r=>`<option value="${r}" ${moveRoom===r?"selected":""}>${roomName(r)} · ${vacant(s,r).length} free</option>`).join("")}</select>
      ${btn("moveCats",plan.moving?"Move "+plan.moving.length+" cat"+(plan.moving.length===1?"":"s"):"Move selected","primary",!!plan.reason)}
      </div><small role="status">${plan.reason||`${plan.moving.length} cat${plan.moving.length===1?"":"s"} will move to ${roomName(moveRoom)}.`}</small>`:""}
    </div>`:"";
  const geneControls=variants.map((row,i)=>`<div class="filterRow${i===5?" orangeFilters":""}"><strong>${geneNames[i]}</strong>${row.map(p=>{
    const checked=filters.genes[i].includes(p);
    return btn("gene "+i+" "+p,p+(checked?" ✓":""),checked?"primary":"",false,'aria-pressed="'+checked+'"');
  }).join("")}</div>`).join("");
  return heading("My Cats",`<div class="actions filters"><input type="search" id="search" placeholder="Search by name" aria-label="Search by name" value="${escapeText(filters.query)}">
    ${selectFilter("room",[[0,"All rooms"],...rooms.slice(0,s.roomCount).map((r,i)=>[i+1,roomName(i+1)])]).replace('id="room"','id="filterRoom"')}
    ${selectFilter("age",[["","All ages"],["adult","Adult"],["kitten","Kitten"]])}
    ${selectFilter("sex",[["","All sexes"],["male","Male"],["female","Female"]])}
    <select id="sortCats" aria-label="Sort cats">${[["seat","By room"],["name","Name A–Z"],["new","Newest first"],["care","Needs care first"],["special","Special first"]].map(([value,label])=>`<option value="${value}" ${value===sortCats?"selected":""}>${label}</option>`).join("")}</select>
    ${btn("genes","Gene Filters","",false,'aria-expanded="'+expanded+'"')}${filtersText?btn("clearGenes","Clear genes"):""}${btn("clearAll","Reset")}</div>
    ${expanded?geneControls:""}<div class="listMeta"><strong>${list.length} of ${s.cats.length} cats${filtersText?" · "+filtersText:""}</strong>${btn("catGenes",showAllGenes?"Simple cards":"Show genes")}</div>
    ${moveControls}
    ${pages("catPage",catPage,list.length)}
    <div class="grid cats">${list.slice(catPage*12,catPage*12+12).map(c=>{
      const checked=moveSelection.has(c.id);
      return btn((movingCats?"selectMove ":"cat ")+c.id,
        (movingCats?`<span class="move-check" aria-hidden="true">${checked?"✓":" "}</span>`:"")+`<span class="catStamp">${portrait(c,true)}</span>
        <strong>${c.locked?"🔒 ":""}${label(c)}</strong>${specialTag(c)}
        <small>${sex(c)} · ${ageTag(c)}</small><small>${roomName(roomOf(c))}</small>
        <span class="coatCaption">${description(field(c.g,c.sex))}</span>`+
        (showAllGenes||filtersText?geneRow(c,true):"")+status(c),
        "tile"+(movingCats?" move-tile"+(checked?" marked":""):""),false,movingCats?'aria-pressed="'+checked+'"':"");
    }).join("")}</div>
    ${list.length?"":"No cats match these filters."}`);
}
function album() {
  const inShop=Object.keys(bases).map(key=>field(shopGenes(s,key)));
  const counts=[0,0],colors=traits[0].map(()=>0);
  for(const key of Object.keys(s.album)) {
    const [col,,,,,point]=parts(Number(key));
    counts[point]++;
    if(point===Number(showColorpoint)) colors[col]++;
  }
  const tabs=`<div class="coatTabs" role="group" aria-label="Album collection">
    ${["Standard","Colorpoint","Special"].map((name,i)=>{
      const active=i===2?showSpecial:i===1?showColorpoint:!showColorpoint&&!showSpecial;
      const count=i===2?Object.keys(s.specialCats).length+"/"+specialVariants.length:counts[i]+" / "+baseFieldCount;
      return btn("coatType "+i,cat(i===1?baseFieldCount:0,"",false)+"<span>"+name+"<small>"+count+"</small></span>",active?"primary":"",false,'aria-pressed="'+active+'"');
    }).join("")}</div>`;
  if(showSpecial) {
    const slots=specialVariants.map(v=>{
      const c=s.specialCats[v.id];
      if(!c) return '<div class="tile locked secret-slot"><div class="secret-blank" aria-hidden="true">?</div><strong>Undiscovered</strong><span>Secret coat</span></div>';
      return btn("specialPhoto "+v.id,`<small>Discovered</small><div>${portrait(c)}</div><strong>${v.name}</strong><span>${description(field(c.g,c.sex))}</span>`,"tile");
    }).join("");
    return heading("Album · "+total(s)+"/"+fields.length,tabs+`<p>Special cats · ${Object.keys(s.specialCats).length}/${specialVariants.length} discovered. Each kitten has a ${specialChanceTotal/100}% chance of a special coat, including repeats.</p><div class="grid photos albumBook secrets">${slots}</div>`);
  }
  const offset=showColorpoint?baseFieldCount:0;
  const start=offset+color*pageSize;
  const list=fields.slice(start,start+pageSize).filter(id=>!onlyMissing || !s.album[id]);
  const size=8,last=Math.max(0,Math.ceil(list.length/size)-1);
  if(albumPage<0){
    const focus=list.includes(s.target)?s.target:list.find(id=>s.album[id]);
    albumPage=Math.max(0,Math.floor(list.indexOf(focus)/size));
  }
  albumPage=Math.min(last,albumPage);
  const spread=list.slice(albumPage*size,(albumPage+1)*size);
  const swatches=["#493d48","#915841","#81899f","#b8a2ba","#d87743","#f3d09e"];
  return heading("Album · "+total(s)+"/"+fields.length,tabs+`
    <div class="tabs swatches"><select id="albumColor" aria-label="Album color">${traits[0].map((name,i)=>`<option value="${i}" ${i===color?"selected":""}>${name} · ${colors[i]}/${pageSize}</option>`).join("")}</select>${traits[0].map((name,i)=>{
      const count=colors[i];
      const paint=i<6?swatches[i]:"linear-gradient(125deg,"+swatches[i-6]+" 50%,"+swatches[i<8?4:5]+" 50%)";
      return btn("color "+i,`<i style="background:${paint}"></i>${name} <small>${count}/${pageSize}</small>`,i===color?"primary":"",false,'aria-pressed="'+(i===color)+'"');
    }).join("")}${btn("missing","Missing only"+(onlyMissing?" ✓":""),onlyMissing?"primary":"",false,'aria-pressed="'+onlyMissing+'"')}</div>
    ${s.target!==null?`<div class="actions"><strong>Breeding Goal #${s.target+1}</strong>${btn("clearTarget","Clear Breeding Goal")}</div>`:""}
    <div class="pageTurn">${btn("albumPage "+(albumPage-1),"‹","",!albumPage,'aria-label="Previous album page"')}
      <strong>${traits[0][color]} · ${albumPage+1} / ${last+1}</strong>
      ${btn("albumPage "+(albumPage+1),"›","",albumPage>=last,'aria-label="Next album page"')}</div>
    ${spread.some(id=>!s.album[id])?'<p class="albumGuide">Choose a silhouette to set your breeding goal.</p>':""}
    <div class="grid photos albumBook">${spread.map(id=>{
      const c=s.album[id];
      return btn((c?"photo ":"target ")+id,`<small>#${id+1} · ${c?"Collected":inShop.includes(id)?"In Shop":"Undiscovered"}</small>
        <div class="${c?"":"silhouette"}">${cat(id)}</div><strong>${c?label(c):s.target===id?"Clear goal":traits[2][parts(id)[2]]||"Solid"}</strong>
        <span>${c?(traits[2][parts(id)[2]]||"Solid")+" · ":""}${traits[3][parts(id)[3]]} · ${traits[4][parts(id)[4]]}</span>`, "tile "+(s.target===id?"marked":""),false,
        'aria-label="'+(c?"View photo of "+label(c):s.target===id?"Clear breeding goal":"Set breeding goal")+' · '+description(id)+'"');
    }).join("")||"<p>All photos on this page are collected.</p>"}</div>`);
}

function showSpecialPhoto(id) {
  const variant=specialVariants.find(v=>v.id===id),c=s.specialCats[id];
  if(!variant || !c) return;
  showDialog(detail,heading(variant.name,`<div class="center">${portrait(c)}<p>${variant.weight/100}% per kitten · ${description(field(c.g,c.sex))}</p><p>Genetics remain ordinary and this visual effect cannot be inherited.</p><p>First discovered · ${new Date(c.at).toLocaleString("en-US")}</p></div>`,"detailTitle"));
}
function showPhoto(id) {
  const c=s.album[id];
  const {cost,depth,reason}=albumOffer(s,id);
  const femaleOnly=c.g[5]==="Oo";
  showDialog(detail,heading(label(c),`<div class="center">${portrait(c)}<p>#${id+1} · ${description(id)}</p>${geneRow(c)}
    <p>First photo · ${new Date(c.at).toLocaleString("en-US")}</p>
    ${btn("target "+id,s.target===id?"Clear Breeding Goal":"Set Breeding Goal",s.target===id?"":"primary")}
    <p>Breed this coat again. Your goal stays selected until you clear it or choose another.</p>
    <p>Breeding depth · ${depth} · ${price(s.coins)} available</p><p>${femaleOnly?"Only females can have this mixed coat.":"The coat stays the same. Males have one orange allele and females have two."}</p>${femaleOnly?"":btn("buyAlbum "+id+" male","Buy Male · "+price(cost),"primary",!!reason)} ${btn("buyAlbum "+id+" female","Buy Female · "+price(cost),"primary",!!reason)}<p>${reason}</p></div>`,"detailTitle"));
}

function recommendation() {
  if(!s.hints || s.target===null) return null;
  if(!bestCache) bestCache=bestPair(s.cats,s.target);
  return bestCache;
}
function orangeHint(id) {
  const pair=targets[id][5][0];
  if(pair==="Oo") return "Only daughters can have this coat. Pair a red or cream father with an oo or Oo mother, or an o- father with an OO or Oo mother.";
  if(pair==="OO") return "Use an OO or Oo mother. Sons can inherit her O with any father. Red or cream daughters also need an O- father.";
  return "Use an oo or Oo mother. Sons can inherit her o with any father. Daughters with this coat also need an o- father.";
}
function guide() {
  const best=recommendation();
  if(!best) return "";
  const {a,b,count,checks,score}=best;
  let hint="";
  if(!count) {
    const i=checks.indexOf(false), allowed=targets[s.target][i];
    if(i===5) hint=`<p><strong>Orange inheritance</strong> · ${orangeHint(s.target)}</p>`;
    else {
      const alleles=allowed.length===1?[...new Set(allowed[0])].join(" and "):allowed[0][0];
      const carriers=s.cats.filter(c=>[...allowed[0]].some(allele=>c.g[i].includes(allele)));
      const sources=Object.keys(bases).filter(k=>[...allowed[0]].some(allele=>shopGenes(s,k)[i].includes(allele)));
      hint=`<p>First barrier · ${geneNames[i]}. Look for ${alleles}. The kitten needs ${allowed.join(" or ")}.
        ${sources.length?"Try "+sources.join(" or ")+".":""}</p>
        ${btn("carriers",showCarriers?"Hide Carriers":"Show Carriers")}
        ${showCarriers?`<p>${carriers.map(c=>catLabel(c)+" · "+c.g[i]).join(" / ")||"No carriers in the café."}</p>
        ${Object.keys(bases).map(name=>`<p>${name} · ${shopGenes(s,name).join(" ")}</p>`).join("")}`:""}`;
    }
  }
  return `<section class="guide"><strong>${count?"Best pair":"Most requirements met ("+score+"/"+checks.filter(v=>v!==null).length+")"}</strong>
    <p>${catLabel(a)} & ${catLabel(b)} · ${percent(count)} per kitten <span data-rest="${mother(a,b).id}">${rest(mother(a,b))}</span></p>
    ${btn("best","Choose Pair","primary")}${hint}</section>`;
}
function journal() {
  if(!s.owned.includes("journal")) return "";
  return `<h3>Pair Journal</h3>${btn("journal","Save Pair","",s.journal.length>=3)}
    ${s.journal.map(([a,b],i)=>{
      const cats=[byId(s,a),byId(s,b)];
      const unavailable=!!pairError(s,...cats,Date.now(),false);
      return `<div class="product">${btn("recall "+i,cats.map(c=>c?catLabel(c):"Moved out").join(" & ")+(unavailable?" · Unavailable":""),"",unavailable)}
        ${btn("forget "+i,"Remove")}</div>`;
    }).join("")}`;
}
function orangeForecast(a,b) {
  const outcomes=orangeRolls(a.g,b.g);
  const labels={"O-":"Red or cream","o-":"Base color",OO:"Red or cream",oo:"Base color",Oo:"Tortoiseshell"};
  const row=(name,index)=>{
    const pairs=[outcomes[index],outcomes[index+2]];
    const choices=[...new Set(pairs)];
    return `<div><strong>${name}</strong>${choices.map(pair=>
      `<span><b>${pair}</b> ${labels[pair]} · ${100/choices.length}%</span>`).join("")}</div>`;
  };
  return `<section class="orangeForecast" aria-label="Orange inheritance">
    ${row("Sons",0)}${row("Daughters",1)}
    <small>Sons get their orange allele from their mother. Daughters get one from each parent.</small>
  </section>`;
}
function compareGenes(a,b){
  return `<details class="compareGenes"><summary>Compare parent genes</summary>
    <div class="inheritance"><strong>${label(a)}</strong><span>Trait</span><strong>${label(b)}</strong>
    ${geneNames.map((name,i)=>{
      const outcomes=rolls(a.g,b.g,i);
      const chances=[...new Set(outcomes)].map(g=>[g,100*outcomes.filter(x=>x===g).length/outcomes.length]);
      return `<b>${a.g[i]}</b><span>${name}</span><b>${b.g[i]}</b>
        ${s.hints?`<div class="geneOdds" aria-label="Kitten gene chances">${chances.map(([g,p])=>`<span style="flex:${p}">${g} · ${p}%</span>`).join("")}</div>`:""}`;
    }).join("")}</div>
    ${s.hints?"<small>Each bar shows the possible gene pairs for one kitten. A dash marks the missing second orange allele in males.</small>":""}
  </details>`;
}
function breeding() {
  const now=Date.now(),grown=breedingCandidates(s,now);
  const [a,b]=pair.map(id=>byId(s,id));
  const error=pairActivityError(now)||pairError(s,a,b,now),valid=!pairError(s,a,b,now,false);
  const n=litterSize(s,wanted);
  const goal=s.target!==null;
  const parents=pair.map((id,i)=>{
    const c=byId(s,id);
    return `<div class="parent"><select data-parent="${i}" aria-label="${i===0?"Male parent":"Female parent"}"><option value="">Choose a ${i===0?"male":"female"} cat</option>
      ${grown.filter(p=>p.sex===(i===0?"male":"female")).map(p=>`<option value="${p.id}" ${p.id===id?"selected":""}>${catLabel(p)} · ${sex(p)} · Room ${roomOf(p)}</option>`).join("")}</select>
      ${c?study("cat-"+c.id,i?-.38:.38)+specialTag(c)+`<span class="lineage">${description(field(c.g,c.sex))}</span>`+status(c)+(missingCare(c)?btn("prepare "+c.id,"Care for "+label(c)+" ›","prepare"):'<strong class="prepared">✓ Cared for</strong>'):""}</div>`;
  }).join("");
  let forecast="";
  if(s.hints && valid) {
    const counts=odds(a.g,b.g);
    const key=[a.id,b.id,s.target].join("/");
    if(forecastKey!==key) {forecastKey=key;forecastPage=0;}
    const result=fields.filter(id=>counts[id]).sort((a,b)=>Number(b===s.target)-Number(a===s.target) || counts[b]-counts[a]);
    const pointChance=counts.slice(baseFieldCount).reduce((sum,n)=>sum+n,0);
    const page=result.slice(forecastPage*12,forecastPage*12+12);
    const fresh=result.reduce((sum,id)=>sum+(s.album[id]?0:counts[id]),0);
    const blocker=goal?targetCount(a.g,b.g,s.target).checks.indexOf(false):-1;
    forecast=`<div class="forecastStats"><div><strong>${percent(fresh)}</strong>New coat</div><div><strong>${percent(pointChance)}</strong>Colorpoint</div><div><strong>${specialChanceTotal/100}%</strong>Special</div></div>
      <small>Chance per kitten · ${result.length} possible coats</small>
      ${goal?`<p>Goal per kitten · ${percent(counts[s.target])} · At least one match in this litter · ${percent(counts[s.target],n)}</p>`:""}
      ${blocker>=0?"<p>First barrier for this pair · "+geneNames[blocker]+"</p>":""}
      ${orangeForecast(a,b)}

      ${pages("forecastPage",forecastPage,result.length)}
      <div class="grid outcomes">${page.map(id=>`<div class="tile ${s.target===id?"marked":""}"><div class="${s.album[id]?"":"silhouette"}">${cat(id)}</div>
        <strong>${percent(counts[id])} ${s.album[id]?"":"· Missing"}</strong><span>#${id+1} · ${description(id)}</span></div>`).join("")}</div>`;
  }
  return heading("Breeding",`${goal?`<h3>Breeding Goal #${s.target+1} · ${description(s.target)}</h3>${s.targetSticky?"<p>Repeat goal · stays selected until you clear it or choose another.</p>":""}
    <div class="actions">${btn("clearTarget","Clear Breeding Goal")}</div>${guide()}`:""}
    ${s.hints&&!goal?btn("discover","Find best pair for new coats","findPair"):""}
    <div class="parents pairing">${parents}<span class="pairHeart" aria-hidden="true">${icon("love")}</span></div>
    ${valid?compareGenes(a,b):""}
    <div class="actions litterActions">
      ${s.owned.includes("tray")?btn("pairCare","Care for Pair","",!!pairActivityError(now)||!valid||!missingCare(a)&&!missingCare(b)):""}
      ${s.owned.includes("basket")?`<select id="litter" aria-label="Litter size"><option value="1">One kitten</option>
        <option value="3" ${wanted===3?"selected":""}>Up to three</option></select>`:""}
      ${btn("breedNow",n===1?"Have a Kitten":"Have "+n+" Kittens","primary",!!error)}
      <span>${n} kitten${n===1?"":"s"} · ${free(s)} free space${free(s)===1?"":"s"}</span></div>
    <p class="reason" id="pairReason">${escapeText(error)}</p>
    ${journal()}${forecast}${btn("help","Genetics Help")}`);
}
function help() {
  showDialog(detail,heading("Genetics Help",`<p>For seven genes, each parent passes on one allele. Orange is carried on the X chromosome. Tabby cats (AA or Aa) show their P pattern. Solid cats (aa) still pass it on, but all three P pairs share one album photo for the same color, length and white markings.</p>
    <h3>Gene Reference</h3>
    <table aria-label="Gene reference">
      <thead><tr><th scope="col">Gene</th><th scope="col">Genotype</th><th scope="col">Visible trait</th></tr></thead>
      <tbody>
        <tr><th scope="rowgroup" rowspan="2">B · Coat Color</th><td>BB / Bb</td><td>Black base</td></tr>
        <tr><td>bb</td><td>Chocolate base</td></tr>
        <tr><th scope="rowgroup" rowspan="2">D · Dilution</th><td>DD / Dd</td><td>Full color</td></tr>
        <tr><td>dd</td><td>Black → blue, chocolate → lilac, red → cream</td></tr>
        <tr><th scope="rowgroup" rowspan="2">A · Agouti</th><td>AA / Aa</td><td>Tabby (agouti)</td></tr>
        <tr><td>aa</td><td>Solid (non-agouti)</td></tr>
        <tr><th scope="rowgroup" rowspan="2">L · Coat Length</th><td>LL / Ll</td><td>Short hair</td></tr>
        <tr><td>ll</td><td>Long hair</td></tr>
        <tr><th scope="rowgroup" rowspan="3">S · White Markings</th><td>SS</td><td>White blaze, chest and paws</td></tr>
        <tr><td>Ss</td><td>No white markings</td></tr>
        <tr><td>ss</td><td>White socks</td></tr>
        <tr><th scope="rowgroup" rowspan="5">O · Orange (X-linked)</th><td>Female OO</td><td>Red or cream; hides the base color</td></tr>
        <tr><td>Female Oo</td><td>Base color and red or cream patches</td></tr>
        <tr><td>Female oo</td><td>Base color only</td></tr>
        <tr><td>Male O-</td><td>Red or cream; one O allele and one blank</td></tr>
        <tr><td>Male o-</td><td>Base color only; one o allele and one blank</td></tr>
        <tr><th scope="rowgroup" rowspan="3">P · Tabby pattern</th><td>PP</td><td>Marbled</td></tr>
        <tr><td>Pp</td><td>Striped</td></tr>
        <tr><td>pp</td><td>Spotted</td></tr>
        <tr><th scope="rowgroup" rowspan="3">C · Colorpoint</th><td>CC</td><td>Not colorpoint</td></tr>
        <tr><td>Cc</td><td>Not colorpoint; carrier</td></tr>
        <tr><td>cc</td><td>Colorpoint · blue eyes, pale body and colored face, ears, paws and tail</td></tr>
      </tbody>
    </table>
    <p>Mixed pairs such as Bb can carry a recessive allele without showing its trait. Ss has no white markings, ss gives white socks, female Oo gives tortoiseshell patches, Pp gives stripes on tabbies and cc gives colorpoint. Male cats carry one O or o allele plus a blank. This is the game's simplified genetics model.</p>
    ${s.hints?`<h3>Examples</h3><p>Ll × Ll gives 25% LL, 50% Ll, and 25% ll. Ss × Ss gives 25% blaze (SS), 50% no white markings (Ss), and 25% white socks (ss).</p>
      <p>Orange inheritance is X-linked: sons inherit O/o only from their mother; daughters inherit one allele from each parent. An O- father passes O to every daughter and to no sons. Only female Oo cats are tortoiseshell.</p>
      <p>Pp × Pp gives 25% PP marbled, 50% Pp striped and 25% pp spotted. Only tabbies show these patterns.</p>
      <p>Shop cats have CC or Cc. Cc × Cc gives 25% colorpoint kittens. With cc × Cc the chance is 50%, and cc × cc always gives colorpoint. Tabby markings still show on the mask and tail.</p>
      <p>An Oo mother and an O- or o- father who both carry Bb Dd Aa Ll Ss Pp Cc can produce all ${fields.length} coats. Keep cats with the recessive traits you want.</p>`:""}`,"detailTitle"));
}
function product(key) {
  const [name,,baseDesc]=items[key];
  const desc=key==="regulars"?"Seat one guest. Current care interval: "+cafeVisitMs(s)/1000+" seconds.":baseDesc;
  const {cost,photos,reason}=purchase(s,key);
  const owned=s.owned.includes(key);
  let action=btn("buy "+key,"Buy "+price(cost),"primary",!!reason);
  if(owned) {
    action="<strong>Owned ✓</strong>";
    if(decorations.includes(key)) action=btn("decorate "+key,s.active.includes(key)?"Hide":"Show");
    if(key==="garden") action=btn("roses","Visit garden","primary");
    if(key==="cozy") action+=btn("decorate blanket",s.active.includes("blanket")?"Remove Blanket":"Add Blanket");
    if(key==="ball") action=btn("ball",s.ballOut?"Put away":"Bring out");
    if(key==="kit") action=btn("kit","Care for All","primary",!activity.kitReady(s,Date.now()));
    if(key==="rail") action=btn("archive","Postcards");
    if(key==="journal") action=btn("breed","Breeding");
    if(key==="night" || key==="golden") action=btn("sky "+key,s.sky===key?"Selected ✓":"Select",s.sky===key?"primary":"");
  }
  const guestSlot=regularUpgrades.indexOf(key);
  const art=["ball","brush","tray","coffee1","coffee2","bench","basket","bow","scarf","rug","plant","cozy","kit"].includes(key)?study(key,.27):
    projects.includes(key)?projectArt(key):guestSlot>=0?visitorPortrait(activeGuests(s)[guestSlot]):"";
  return `<div class="product">${art}<div><strong>${name}</strong>
    <small>${desc}</small><small>${photos?photos+" photos · ":""}${number(cost)} coins ${!owned && reason?"· "+reason:""}</small></div>${action}</div>`;
}
function yarnColors() {
  return ballColors.map((name,i)=>btn("ballColor "+i,name+(s.ballColor===i?" ✓":""),s.ballColor===i?"primary":"",
    !s.owned.includes("ball") || i>=availableColors(s),'aria-pressed="'+(s.ballColor===i)+'"')).join("");
}
function cosmetics() {
  const options=cosmeticOptions(s);
  const toggle=(action,name,on)=>btn(action,on?"Hide":"Show",on?"ready":"",false,'aria-label="'+name+'" aria-pressed="'+on+'"');
  const decor=options.decorations.map(key=>{
    const name=key==="blanket"?"Blanket":items[key][0];
    return `<div class="product"><strong>${name}</strong>${toggle("decorate "+key,name,s.active.includes(key))}</div>`;
  }).join("");
  const skies=options.skies.map(key=>{
    const name=key==="day"?"Daylight":items[key][0];
    return btn("sky "+key,name+(s.sky===key?" ✓":""),s.sky===key?"primary":"",false,'aria-pressed="'+(s.sky===key)+'"');
  }).join("");
  const ball=options.ball?`<h3>Yarn Ball</h3><div class="product"><strong>Yarn Ball</strong>${toggle("ball","Yarn Ball",s.ballOut)}</div>
    <div class="tabs">${yarnColors()}</div><small>Unlock colors after 5, 15, and 30 completed guest stories.</small>`:"";
  const rail=options.rail?`<div class="product"><strong>Postcard Rail</strong>${btn("archive","Manage Postcards")}</div>`:"";
  const content=(decor?"<h3>Decorations</h3>"+decor:"")+
    (options.skies.length>1?`<h3>Harbor view</h3><div class="tabs">${skies}</div>`:"")+ball+rail;
  return heading("Cosmetics",content||`<p>Buy decorations or cosmetic projects in the Shop to customize your café.</p>${btn("shop","Visit Shop","primary")}`);
}
function shop() {
  const tabs=`<div class="counterBar"><span>${price(s.coins)} coins</span><span>${total(s)} photos</span><span>${free(s)} free spaces</span></div>
    <div class="tabs shopNav">${[["shop","Cats"],["care","Care & Play"],["decor","Décor"],["projects","Harbor Projects"],["garden","Rose Garden"]].map(([key,title])=>
      btn("shopTab "+key,title,shopTab===key?"primary":"",false,'aria-pressed="'+(shopTab===key)+'"')).join("")}</div>`;
  if(shopTab==="decor")return heading("Shop",tabs+'<div class="stock">'+["bow","scarf","rug","plant"].map(product).join("")+'</div>');
  if(shopTab==="garden")return heading("Rose Garden",tabs+GardenUI.shop());
  if(shopTab==="projects") {
    const next=projects.find(k=>!s.owned.includes(k));
    return heading("Harbor Projects",tabs+(next?"<p>Next project · "+items[next][0]+"</p>":"")+
      projects.map(product).join("")+(s.sky!=="day"?btn("sky day","Daylight"):""));
  }
  const cats=Object.keys(bases).map(key=>{
    const {cost,reason}=purchase(s,key);
    const pick=selectedSex[key]||suggestedSex(s);
    const g=genesForSex(shopGenes(s,key),pick);
    return `<div class="tile">${study(key,.27)}<strong>${key}</strong><span>${coatDescription(field(g),true)}</span>
      ${btn("explainGenes "+key,geneRow({g}),"shopGenePairs geneButton",false,'aria-label="Explain '+key+' genes"')}
      <select data-sex="${key}" aria-label="${key} sex">${Object.keys(sexNames).map(v=>`<option value="${v}" ${pick===v?"selected":""}>${sex({sex:v})}</option>`).join("")}</select>
      ${btn("buy "+key,"Buy "+price(cost),"primary",!!reason)}</div>`;
  }).join("");
  const offer=roomOffer(s);
  let expansion="";
  if(s.owned.includes("bench")) {
    if(!offer) expansion="<h3>All 10 rooms open</h3>";
    else {
      const {room,cost,photos}=offer;
      const {reason}=purchase(s,"room",room);
      expansion=`<div class="product">${roomArt(room)}<div><strong>${roomName(room)}</strong>
        <small>${capacity(s)} → ${room*roomSize} spaces · ${cost} coins · ${photos} photos</small><small>${reason}</small></div>
        ${btn("buy room "+room,"Add a Room","primary",!!reason)}</div>`;
    }
  }
  if(shopTab==="care")return heading("Shop",tabs+`<div class="stock">${product("brush")}${product("ball")}
    ${product("tray")}${product("basket")}</div>
    <details class="shopNotes"><summary>Yarn colors · ${ballColors[s.ballColor]}</summary><div class="tabs">${yarnColors()}</div><small>Unlock colors after 5, 15, and 30 completed guest stories.</small></details>
    <h3>Café upgrades</h3>${regularUpgrades.map(product).join("")}${product("coffee1")}${product("coffee2")}${product("bench")}${expansion}`);
  return heading("Shop",tabs+`<p class="shopIntro">${free(s)?"Each purchase rotates the offers. Tap a gene pair for details.":fullMessage}</p>
    <div class="grid bases">${cats}</div>
    <details class="shopNotes"><summary>Coat guide</summary>Green tiles show mixed pairs. Breed for long hair (ll), dilution (dd), spotted tabby (pp), colorpoint (cc) or a white blaze (SS).</details>`);
}
function postcard(card) {
  return `<article class="postcard">${portrait(card)}<div><strong>${label(card)}</strong><p>${escapeText(card.text)}</p>
    ${s.owned.includes("rail")?btn("rail "+card.id,s.rail.includes(card.id)?"Take Down":"Display","",!s.rail.includes(card.id) && s.rail.length>=3):""}</div></article>`;
}
function guestPage() {
  const active=activeGuests(s);
  const tabs=`<div class="tabs">${active.map((id,i)=>btn("guest "+i,visitorPortrait(id)+label(s.guests[id])+" · "+steps(s,id)+"/3",guestTab===i?"primary":"")).join("")}
    ${btn("archive","Postcards",guestTab===3?"primary":"")}</div>`;
  if(guestTab===3) {
    const groups=Object.values(s.guests).filter(g=>steps(s,g.id)).sort((a,b)=>s.cards.findLastIndex(c=>c.guest===b.id)-s.cards.findLastIndex(c=>c.guest===a.id));
    return heading("Postcards",tabs+pages("archivePage",archivePage,groups.length,10)+
      (groups.slice(archivePage*10,archivePage*10+10).map(g=>`<h3>${label(g)} · ${g.job}</h3>`+
      s.cards.filter(c=>c.guest===g.id).map(postcard).join("")).join("")||"No postcards yet."));
  }
  const guest=active[guestTab],g=s.guests[guest],step=steps(s,guest),wish=g.requests[step];
  const values=new Map(s.cats.map(c=>[c.id,matches(c,wish)?guestPay(c,step):0]));
  const cats=[...s.cats].sort((a,b)=>values.get(b.id)-values.get(a.id));
  guestPageIndex=Math.min(guestPageIndex,Math.ceil(cats.length/12)-1);
  return heading("Guests",tabs+`<h3>${label(g)} · ${g.job}</h3><p>${wish} · ${rewards[step]} coins + rarity bonus · Born in the café</p>
    <p>The rarer the coat for that pair of parents, the higher the bonus. Offers include the bonus.</p>
    ${pages("guestPage",guestPageIndex,cats.length)}
    <div class="matches">${cats.slice(guestPageIndex*12,guestPageIndex*12+12).map(c=>{
      const error=adoptionError(s,c,Date.now());
      return `<div class="product">${portrait(c,true)}<strong>${label(c)} · Room ${roomOf(c)}</strong>${specialTag(c)}
        ${!matches(c,wish)?c.origin!=="born"?"Must be born in the café":"Needs "+wish:error||btn("adopt "+c.id+" "+guest,"Adopt "+price(values.get(c.id)),"primary")}</div>`;
    }).join("")}</div>
    ${s.cards.filter(c=>c.guest===guest).map(postcard).join("")}`);
}
const achievementGroups=[
  ["Getting Started",[0,1,8,9]],
  ["Breeding & Genetics",[3,4,5,6,38,39,40,41,42,43,44,45,46,47,48,49]],
  ["Coat Collection",[2,7,12,13,14,15,16]],
  ["Care & Growth",[17,18,19,20,21,36,37]],
  ["Café & Community",[22,23,24,25,30]],
  ["Expansion & Style",[10,11,26,27,28,29,31,32,33,34,35]],
  ["Special Discoveries",Array.from({length:10},(_,i)=>50+i)]
];
function awardPage() {
  const values=progress(s);
  const cards=indices=>indices.map(i=>{
    const [name,desc]=achievements[i],at=s.awards[awardId(i)],earned=earnedAward(s,i),amount=values[i];
    const secret=i>=50 && !earned;
    return `<div class="tile ${earned?"":"locked"}"><div class="badge" style="--medal:${["#f1a674","#73bba7","#c4a4ca","#f5c765"][i%4]}">
      ${icon(["paw","love","cats","album","award","guests","shop","mad"][i%8])}<span>${awardId(i)}</span></div>
      <strong>${secret?"???":name}</strong><span>${secret?"Discover a hidden special cat.":i===16 && s.v3WonAt!==undefined && s.wonAt===null?"Completed the original 240-photo album.":desc}</span>
      ${amount&&!earned&&!secret?`<progress value="${Math.min(...amount)}" max="${amount[1]}" aria-label="${name}"></progress>`:""}
      <small>${secret?"Secret":earned?"Earned · "+new Date(at).toLocaleDateString("en-US"):amount?Math.min(...amount)+"/"+amount[1]:"Locked"}</small></div>`;
  }).join("");
  return heading("Achievements · "+awardCount(s)+"/"+achievements.length,`
    ${allAchievementsEarned(s)?'<div class="achievement-complete-summary">'+icon("medal")+'<strong>All achievements earned!</strong></div>':""}
    <div class="trophyBar">${icon("medal")}<div><strong>Trophy cabinet</strong><progress value="${awardCount(s)}" max="${achievements.length}" aria-label="Achievements earned"></progress></div></div>
    <div class="tabs awardNav">${achievementGroups.map(([title,indices],i)=>btn("awardsTab "+i,title+" <small>"+indices.filter(j=>earnedAward(s,j)).length+"/"+indices.length+"</small>",i===awardGroup?"primary":"",false,'aria-pressed="'+(i===awardGroup)+'"')).join("")}</div>
    <div class="grid awards cabinet">${cards(achievementGroups[awardGroup][1])}</div>`);
}
function win() {
  return heading("You completed the album!",`<div class="center win">${paw("#d9a033")}
    <p>${s.born} kitten${s.born===1?"":"s"} born · ${s.adopted} adoption${s.adopted===1?"":"s"} · ${awardCount(s)}/${achievements.length} achievements</p>
    <div class="family">${fields.map(id=>cat(id)).join("")}</div>
    ${btn("album","View Album","primary")}${btn("close","Keep Playing")}</div>`);
}
function settings() {
  return heading("Settings",`<details class="instructions"><summary>How to play</summary>
    <p>Feed both parents and hold to pet each one. The heart opens Breeding. Choose Have a Kitten when both parents are ready.</p>
    <p>Select a cat, then open its profile from the bottom bar to view genes, move rooms or find a home.</p>
    ${window.harbor3D?"<p>Tap the floor to call your cat. Hold any cat to pet it. Tap your coins to open the shop. Drag on a narrow screen for a closer view. Tap Fit to see the whole café again. Drag in Portrait to rotate. The corner button hides the controls. Tap it again or press Escape to return.</p>":""}</details>
    <div class="product"><strong>Cat sounds</strong>${btn("voices",jukebox.voices()?"On ✓":"Off")}</div>
    <div class="product"><strong>Reduced Motion</strong>${btn("motion",s.reduced?"On ✓":"Off")}</div>
    <div class="product"><strong>Breeding Hints</strong>${btn("hints",s.hints?"On ✓":"Off")}</div>
    <h3>Save your café</h3><div class="actions">${btn("export","Export Save")}${btn("import","Import Save")}
    ${damaged!==undefined?btn("backup","Download original"):""}</div><h3>Start over</h3>${btn("reset","New Game","danger")}`);
}

function showBirth() {
  const {cat:c,fresh,tip,repeatGoalMatch}=birth[birthIndex];
  const options=offers(s,c);
  showDialog(detail,heading(catLabel(c),`<div class="center">${c.special?`<div class="special-discovery" role="status"><strong>Special cat found!</strong><span>${escapeText(specialName(c))}</span></div>`:""}<div class="snapshot">${portrait(c)}
    ${fresh||repeatGoalMatch?`<div class="stamp">${paw("#20695d")}${fresh?"New in Album":"Breeding Goal Met"}</div>`:""}</div>
    <p>${sex(c)} · ${roomName(roomOf(c))}</p><p>${description(field(c.g,c.sex))}</p>${geneRow(c)}
    ${s.hints && tip?`<p class="guide">Once ${catLabel(c)} grows up, pairing with ${escapeText(tip.partner)} improves your best chance from ${percent(tip.from)} to ${percent(tip.to)} per kitten.</p>`:""}
    <div class="actions">${btn("keep","Keep Kitten","primary")}
    ${options.map(({guest,step})=>btn("adopt "+c.id+" "+guest,"Adopt · "+label(s.guests[guest])+" · "+guestPay(c,step)+" coins")).join("")}
    ${btn("adopt "+c.id,"Find a Home · "+standardPay+" coins")}</div>
    ${birth.length>1?`<p>${birthIndex+1} of ${birth.length} kittens</p>`:""}</div>`,"detailTitle"));
}
function closeBirth() {
  const kept=birth.map(b=>byId(s,b.cat.id)).filter(Boolean);
  birth=[];
  if(kept.length) {
    selectCat(kept[0].id);
    scheduleLitter(kept);
  }
}
function nextBirth() {
  if(++birthIndex<birth.length) showBirth();
  else {
    detail.close();
    closeBirth();
  }
}
function confirmMove(c,guest) {
  const step=guest===null?null:steps(s,guest);
  const error=adoptionError(s,c,Date.now(),guest,step);
  if(error) return notify(error);
  const pay=guest===null?standardPay:guestPay(c,step);
  const unique=s.cats.filter(p=>sameGenes(p.g,c.g)).length===1;
  confirmAction=()=>dispatch({type:"adopt",id:c.id,guest,step});
  showDialog(confirmBox,heading("Find a Home",`<p>Move ${catLabel(c)}${guest===null?"":" to "+label(s.guests[guest])} for ${pay} coins?</p>
    ${guest===null?offers(s,c).map(o=>btn("offer "+c.id+" "+o.guest,label(s.guests[o.guest])+" offers "+guestPay(c,o.step)+" coins")).join(""):
      `<p>${rewards[step]} coins + ${rarityBonus(c)} rarity bonus</p>`}
    ${unique?"<p>This is the only cat with these genes in your café.</p>":""}
    ${btn("confirm","Confirm Adoption","primary")}${btn("close","Cancel")}`,"confirmTitle"));
}
function selectCat(id) {
  const c=byId(s,id);
  if(!c) return;
  cancelPet();
  if(roomOf(c)!==s.currentRoom) dispatch({type:"room",room:roomOf(c)});
  selected=id;
  window.harbor3D?.follow();
  profile();
  renderScene();
  advice();
}
function showVisits(visits) {
  const box=$("visitor");
  box.replaceChildren();
  for(const {cat,guest,fed,petted} of visits) {
    const visitor=s.guests[guest];
    const verb=fed && petted?"is petting and feeding":fed?"is feeding":"is petting";
    const here=roomOf(cat)===s.currentRoom;
    if(panel.open) notify(visitor.name+" "+verb+" "+cat.name);
    else {
      const name=visits.length===1?`<strong>${label(visitor)}</strong> ${verb} `:"";
      box.insertAdjacentHTML("beforeend",`<div aria-label="${label(visitor)} ${verb} ${label(cat)}">${visitorPortrait(guest)}<span>${name}${label(cat)}${here?"":" · Room "+roomOf(cat)}</span></div>`);
      if(here && cat.id===selected) careFeedback(petted?"love":"food",petted?"Purr…":"Yum!");
    }
  }
  clearTimeout(visitorTimer);
  visitorTimer=setTimeout(()=>box.replaceChildren(),3400);
}
function careFeedback(key,text) {
  const portrait=$("profile").querySelector(".portrait");
  if(!portrait) return;
  portrait.querySelector(".carePop")?.remove();
  portrait.insertAdjacentHTML("beforeend",`<span class="carePop ${key}" role="status">${icon(key==="food"?"mad":"love")}${text}</span>`);
  const pop=portrait.lastElementChild;
  setTimeout(()=>pop.remove(),1250);
}
function dispatch(action,petHold=false) {
  const result=activity.perform(s,action,Date.now(),petHold);
  if(!result) return false;
  const {type,id,key,guest,step}=action;
  if(type==="care"||type==="breed") jukebox.cue(key||type);
  if(!["room","move","moveCats","hints","motion","ball","ballColor","sky","decorate","journal","forget","rail"].includes(type)) bestCache=null;
  if(["room","move","moveCats","adopt","motion","ball"].includes(type)) {
    cancelPet();
    stopScene();
  }
  if(type==="room" || type==="move") selected=type==="move"?id:roomCats(s)[0]?.id;
  if(type==="moveCats") selected=action.ids[0];
  if(type==="adopt") {
    if(panel.open && screen==="passport")panel.close();
    petSteps.delete(id);
    ensurePair();
    if(selected===id) selected=roomCats(s)[0]?.id;
    if(step===2) {
      const guestInfo=s.guests[guest+3];
      notify("Welcome, "+guestInfo.name+"! First request · "+guestInfo.requests[0]);
    }
  }
  if(type==="breed") {
    guiding=false;
    birth=result.babies;
    birthIndex=0;
    for(const id of pair) petSteps.delete(id);
    panel.close();
  }
  if(type==="buyAlbum" || type==="buy" && Object.hasOwn(bases,key)) {
    const c=s.cats.at(-1);
    selected=c.id;
    s.currentRoom=roomOf(c);
  }
  if(type==="buy" && ["regulars","coffee1","coffee2"].includes(key)) nextVisit=Date.now()+cafeVisitMs(s);
  for(const visit of result.visits||[]) if(visit.petted) petSteps.delete(visit.cat.id);
  if(type==="kit" || type==="pairCare") for(const c of s.cats) if(c.love) petSteps.delete(c.id);
  if(type==="kit") notify("All cats have been fed and petted.");
  if(type==="buy" && key==="room") notify(roomName(s.roomCount)+" is open!");
  save();
  render();
  if(type==="buy"&&key==="garden") GardenUI.unlock();
  if(result.visits) showVisits(result.visits);
  if(type==="gardenBirth"){
    const {cat,fresh}=result.babies[0];
    notify("Rose Garden · "+(cat.special?"★ "+specialName(cat)+" · ":"")+cat.name+" joined the nursery"+(fresh?" · New coat!":""));
    jukebox.cue("breed");
  }
  if(result.matched) notify(s.targetSticky?"A kitten matches your breeding goal!":"You reached your breeding goal!");
  if(result.awards.length) achievementChime();
  for(const i of result.awards) notify(achievements[i][0],true);
  if(result.awards.length && allAchievementsEarned(s)) notify("All achievements earned!",true);
  if(type==="adopt" && birth.length) nextBirth();
  if(result.won) {
    detail.close();
    closeBirth();
    onlyMissing=false;
    openPanel("win");
  } else if(type==="breed") showBirth();
  return true;
}
function replaceGame(data) {
  if(!validGame(data)) return notify("Invalid save.");
  cancelPet();
  stopScene();
  activity.care.clear();
  s=data;
  GardenUI.reset();
  backfillAchievements(s,Date.now());
  nextVisit=Date.now()+cafeVisitMs(data);
  $("visitor").replaceChildren();
  lastBuy=bestCache=null;
  queue.length=0;
  clearTimeout(noticeTimer);
  nextNotice();
  damaged=undefined;
  selected=roomCats(s)[0]?.id;
  pair=[];
  ensurePair();
  wanted=1;
  sortCats="seat";showAllGenes=false;
  albumPage=awardGroup=color=guestTab=catPage=archivePage=guestPageIndex=0;
  forecastKey="";
  onlyMissing=showColorpoint=showSpecial=showCarriers=expanded=false;
  filters=emptyFilters();
  resetMoveSelection();
  selectedSex={};
  birth=[];
  guiding=false;
  petSteps.clear();
  $("animals").replaceChildren();
  panel.close();
  save();
  render();
}
function confirmReplace(data) {
  confirmAction=()=>replaceGame(data||newGame());
  showDialog(confirmBox,heading(data?"Import Save":"New Game",
    `<p>${data?"Replace your café with this save?":"Reset your café, album, and achievements?"}</p>
    ${btn("confirm",data?"Replace Game":"Start Over","danger")}${btn("close","Cancel")}`,"confirmTitle"));
}
function download(raw,file) {
  const url=URL.createObjectURL(new Blob([raw],{type:"application/json"}));
  const link=document.createElement("a");
  link.href=url;
  link.download=file;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$("importFile").addEventListener("change",async event=>{
  const file=event.target.files[0];
  event.target.value="";
  if(!file) return;
  try {
    const raw=await file.text();
    const version=JSON.parse(raw)?.version;
    if(version!==undefined && ![3,4,5,6].includes(version)) return notify(versionMessage);
    const data=decode(raw);
    if(data) return confirmReplace(data);
  } catch {}
  notify("Invalid save. Your current café is unchanged.");
});
function petProgress(id,steps) {
  if(id!==selected || !byId(s,id)) return;
  const c=byId(s,id);
  if(!c.love && steps>(petSteps.get(id)||0)) careFeedback("love",steps>=3?"Purr…":steps+" / 3");
  petSteps.set(id,Math.min(steps,3));
  if(steps>=3 && !c.love) dispatch({type:"care",id,key:"love"},true);
  const button=$("petButton");
  if(button) {
    button.innerHTML=petContents(c);
    button.classList.toggle("ready",c.love);
    button.classList.toggle("primary",!c.love);
    if(c.love)button.classList.remove("petting");
    button.setAttribute("aria-label",c.love?"Petted":"Pet");
  }
}
let sceneHold;
function cancelPet() {
  clearTimeout(sceneHold);
  if(!holding) return;
  clearTimeout(holding.timer);
  const id=holding.id;
  holding=null;
  $("petButton")?.classList.remove("petting");
  activity.finishPet(id,Date.now());
  paintScene();
  const c=byId(s,selected);
  if(c && !document.hidden) {
    const tag=$("profile").querySelector("[data-age]");
    if(tag) tag.textContent=age(c);
  }
}
function advancePet(now) {
  const h=holding;
  if(!h || h.id!==selected) return;
  const steps=Math.floor((now-h.start)/600);
  if(steps>h.steps) {
    h.steps=steps;
    petProgress(h.id,h.initial+steps);
  }
  if(h.initial+steps>=3) clearTimeout(h.timer);
}
function startPet(input) {
  if(holding || !byId(s,selected) || !activity.beginCare(selected,["love"],Date.now(),true)) return;
  window.harbor3D?.follow();
  jukebox.voice(byId(s,selected),true);
  const h=holding={id:selected,input,start:performance.now(),initial:petSteps.get(selected)||0,steps:0};
  $("petButton")?.style.setProperty("--elapsed",(-.6*h.initial)+"s");
  $("petButton")?.classList.toggle("petting",!s.owned.includes("brush")&&!byId(s,selected).love);
  paintScene();
  if(s.owned.includes("brush") || byId(s,selected).love) petProgress(selected,3);
  else {
    const tickPet=()=>{
      if(holding!==h) return;
      advancePet(performance.now());
      if(h.initial+h.steps<3) h.timer=setTimeout(tickPet,Math.max(1,h.start+(h.steps+1)*600-performance.now()));
    };
    h.timer=setTimeout(tickPet,600);
  }
}
function releasePet(input) {
  if(!holding || holding.input!==input) return;
  advancePet(performance.now());
  if(!holding.steps && !s.owned.includes("brush")) petProgress(holding.id,holding.initial+1);
  cancelPet();
}
document.addEventListener("pointerdown",e=>{
  if(e.target.closest("#petButton:not(:disabled)") && e.button===0) {
    e.target.closest("button").setPointerCapture(e.pointerId);
    startPet(e.pointerId);
  }
  if(e.button===0 && e.target.closest(".hit, #scene.closeup canvas") && !holding && !document.body.classList.contains("quiet")){
    e.target.closest("button,canvas").setPointerCapture(e.pointerId);
    const catButton=e.target.closest(".hit");
    const id=catButton?Number(catButton.id.slice(3)):selected;
    const start=()=>{
      if(!byId(s,id) || !e.target.isConnected)return;
      if(id!==selected)selectCat(id);
      startPet(e.pointerId);
    };
    clearTimeout(sceneHold);
    sceneHold=setTimeout(start,180);
  }
  if(!window.harbor3D && e.target.closest("#scene:not(.closeup)") && !e.target.closest("button")) swipe={x:e.clientX,y:e.clientY,id:e.pointerId};
});
document.addEventListener("pointerup",e=>{
  clearTimeout(sceneHold);
  releasePet(e.pointerId);
  if(swipe?.id===e.pointerId) {
    const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
    swipe=null;
    if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.5){
      if(s.roomCount>1)dispatch({type:"room",room:s.currentRoom-Math.sign(dx)});
      else stepCat(-Math.sign(dx));
    }
  }
});
document.addEventListener("pointercancel",()=>{swipe=null;cancelPet()});
document.addEventListener("focusout",e=>{if(e.target.id==="petButton") cancelPet()});
window.addEventListener("blur",cancelPet);
document.addEventListener("keydown",e=>{
  if($("playTable").open||$("greenhouse").open||window.BayUI?.active()||$("drawer").matches(":popover-open"))return;
  if(document.body.classList.contains("quiet")){
    if(e.key==="Escape")$("hideUI").click();
    return;
  }
  if(e.target.id==="petButton" && [" ","Enter"].includes(e.key)) {
    e.preventDefault();
    if(!e.repeat) startPet(e.key);
  }
  if(!panel.open && !detail.open && !confirmBox.open && !e.target.matches("input,select") && ["ArrowRight","ArrowLeft"].includes(e.key)) {
    e.preventDefault();
    const d=e.key==="ArrowRight"?1:-1;
    if(e.shiftKey || s.roomCount>1 && !$("profile").contains(e.target))dispatch({type:"room",room:s.currentRoom+d});
    else stepCat(d);
  }
});
document.addEventListener("keyup",e=>{
  if(holding?.input===e.key) {
    e.preventDefault();
    releasePet(e.key);
  }
});
document.addEventListener("input",e=>{
  if(e.target.id==="search") {
    filters.query=e.target.value;
    catPage=0;
    renderPanel();
  }
});
document.addEventListener("change",e=>{
  const input=e.target;
  if(input.id==="albumColor"){color=Number(input.value);albumPage=-1;renderPanel();}
  if(input.id==="sortCats"){sortCats=input.value;catPage=0;renderPanel();}
  if(input.id==="bulkRoom") {moveRoom=Number(input.value);renderPanel();}
  if(input.id==="wear") dispatch({type:"wear",id:selected,key:input.value});
  if(input.id==="room" || input.id==="move"){
    if(dispatch({type:input.id,id:selected,room:Number(input.value)})){
      if(input.id==="move")panel.close();
      else $("drawer").hidePopover();
    }
  }
  if(input.dataset.sex) {
    selectedSex[input.dataset.sex]=input.value;
    renderPanel();
  }
  if(input.id==="litter") wanted=Number(input.value);
  if(input.dataset.parent!==undefined){
    pair[input.dataset.parent]=Number(input.value)||null;
    advice();
  }
  if(["age","sex","filterRoom"].includes(input.id)) {
    if(input.id==="filterRoom") filters.room=Number(input.value);
    else filters[input.id]=input.value;
    catPage=0;
    renderPanel();
  }
  if(input.id==="litter" || input.dataset.parent!==undefined) renderPanel();
});
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-action]");
  if(!button || button.disabled) return;
  const [type,key,extra]=button.dataset.action.split(" ");
  const id=Number(key);
  if(button.closest("#drawer") && !["music","room"].includes(type))$("drawer").hidePopover();
  if(event.detail>1 && ["adopt","confirm","buy","buyAlbum","keep"].includes(type)) return;
  switch(type) {
    case "quiet": {
      const quiet=document.body.classList.toggle("quiet");
      $("hideUI").setAttribute("aria-pressed",String(quiet));
      $("hideUI").title=quiet?"Show controls":"Hide controls";
      $("hideUI").setAttribute("aria-label",$("hideUI").title);
      break;
    }
    case "roses": GardenUI.open();break;
    case "rose": GardenUI.handle(key,extra);break;
    case "bay": BayUI.open();break;
    case "bayCoffee": BayUI.open("coffee");break;
    case "bayAction": BayUI.handle(key,extra);break;
    case "cast":case "pull":case "again":case "ashore":BayUI.seaAction(type,id);break;
    case "voices":
      jukebox.toggleCats();jukebox.voice(byId(s,selected));renderPanel();break;
    case "hello":case "signature":{
      const c=byId(s,selected),now=Date.now();
      if(!c||s.reduced&&type==="signature")break;
      if(type==="hello"){
        if(!activity.meet(s,now,c)){
          notify("Two nearby cats need to be awake, free and on the floor.");break;
        }
      }else{
        if(!c.special||activity.busy(c.id,now)||activity.actions.has(c.id)&&activity.actions.get(c.id).type!=="moment"){
          notify("Try again when your cat is free.");break;
        }
        activity.actions.set(c.id,{type:"moment",kind:signatures[c.special][1],start:activity.time,until:activity.time+4400});
      }
      panel.close();window.harbor3D?.closeup(false);if(type==="hello")jukebox.voice(c);break;
    }
    case "passport": openPanel("passport");break;
    case "music": jukebox.toggle();renderRoomNav();break;
    case "zoom": harbor3D.closeup(!$("scene").classList.contains("closeup")); break;
    case "turn": harbor3D.turn(id*.22);break;
    case "capture": harbor3D.snapshot();break;
    case "close": button.closest("dialog").close(); break;
    case "cats": case "breed": case "shop": case "guests": case "album":
    case "awards": case "settings": case "cosmetics": case "win": openPanel(type); break;
    case "step":
      stepCat(id);
      $("profile").querySelector('[data-action="step '+id+'"]')?.focus({preventScroll:true});
      break;
    case "prepare": case "cat":
      if(type==="prepare") guiding=true;
      panel.close();
      selectCat(id);

      break;
    case "room": dispatch({type,room:id}); break;
    case "pet": break;
    case "care": {
      window.harbor3D?.follow();
      const c=byId(s,selected),before=c.adultAt;
      if(dispatch({type,id:selected,key})) {
        careFeedback(key,before===c.adultAt?"Yum!":adult(c,Date.now())?"Grown up!":"−30s");
      }
      break;
    }
    case "breedNow": case "pairCare": case "journal":
      dispatch({type:type==="breedNow"?"breed":type,a:pair[0],b:pair[1],n:wanted});
      break;
    case "recall": pair=orderPair(s.journal[id]);renderPanel();break;
    case "color": albumPage=-1;color=id;renderPanel();break;
    case "missing": albumPage=0;onlyMissing=!onlyMissing;renderPanel();break;
    case "coatType": albumPage=-1;showColorpoint=id===1;showSpecial=id===2;color=0;onlyMissing=false;renderPanel();break;
    case "photo": showPhoto(id);break;
    case "specialPhoto": showSpecialPhoto(key);break;
    case "buyAlbum":
      if(dispatch({type,id,sex:extra})) {detail.close();panel.close();}
      break;
    case "target": {
      const clearing=s.target===id;
      showCarriers=false;
      if(dispatch({type,id})) {
        detail.close();
        if(!clearing) openPanel("breed");
      }
      break;
    }
    case "clearTarget": showCarriers=false;dispatch({type});break;
    case "discover": {
      const match=discoveryPair(s,Date.now());
      if(!match){notify("No available adult pair. Let resting cats recover first.");break;}
      pair=[match.a.id,match.b.id];
      renderPanel();
      notify(match.a.name+" + "+match.b.name+" · "+percent(match.count)+" new coat chance");
      break;
    }
    case "best": {
      const best=recommendation();
      if(best) {pair=orderPair([best.a.id,best.b.id]);renderPanel();}
      break;
    }
    case "carriers": showCarriers=!showCarriers;renderPanel();break;
    case "explainGenes": showGenes(key);break;
    case "help": help();break;
    case "guest": guestTab=id;guestPageIndex=0;renderPanel();break;
    case "archive": guestTab=3;archivePage=0;openPanel("guests");break;
    case "guestPage": guestPageIndex=id;renderPanel();break;
    case "archivePage": archivePage=id;renderPanel();break;
    case "forecastPage": forecastPage=id;renderPanel();break;
    case "catPage": catPage=id;renderPanel();break;
    case "toggleMove":
      if(movingCats) resetMoveSelection();
      else movingCats=true;
      renderPanel();
      break;
    case "selectMove":
      if(moveSelection.has(id)) moveSelection.delete(id);
      else moveSelection.add(id);
      renderPanel();
      break;
    case "selectMatches":
      for(const c of filterCats(s,filters,Date.now())) moveSelection.add(c.id);
      renderPanel();
      break;
    case "clearSelection": moveSelection.clear();renderPanel();break;
    case "moveCats": {
      const ids=[...moveSelection],room=moveRoom,plan=roomMovePlan(s,ids,room);
      if(plan.reason) break;
      if(dispatch({type:"moveCats",ids,room})) {
        resetMoveSelection();
        renderPanel();
        notify(`Moved ${plan.moving.length} cat${plan.moving.length===1?"":"s"} to ${roomName(room)}.`);
      }
      break;
    }
    case "genes": expanded=!expanded;renderPanel();break;
    case "catGenes": showAllGenes=!showAllGenes;renderPanel();break;
    case "clearAll": sortCats="seat";filters=emptyFilters();catPage=0;renderPanel();break;
    case "clearGenes": filters.genes=variants.map(()=>[]);catPage=0;renderPanel();break;
    case "gene": {
      const row=filters.genes[id];
      filters.genes[id]=row.includes(extra)?row.filter(p=>p!==extra):[...row,extra];
      catPage=0;renderPanel();break;
    }
    case "shopTab": shopTab=key;renderPanel();panel.scrollTop=0;break;
    case "study": inspectStudy(key);break;
    case "spin": {
      const canvas=detail.querySelector("[data-study]");
      if(canvas){canvas.dataset.angle=id?(Number(canvas.dataset.angle)+id*Math.PI/6)%(Math.PI*2):0;drawStudy(canvas);}
      break;
    }
    case "awardsTab": awardGroup=id;renderPanel();panel.scrollTop=0;break;
    case "albumPage": albumPage=id;renderPanel();panel.scrollTop=0;break;
    case "buy":
      if(lastBuy?.key===key && performance.now()-lastBuy.time<350) break;
      lastBuy={key,time:performance.now()};
      dispatch({type,key,sex:selectedSex[key]||suggestedSex(s),room:Number(extra)});
      break;
    case "roll": playTableUI.open("ball");break;
    case "spoon": playTableUI.open("spoon");break;
    case "renameCat": {
      const c=byId(s,id);
      if(!c) break;
      askName(c);
      break;
    }
    case "motion": case "hints": case "decorate": case "ball": case "ballColor": case "kit": case "sky":
    case "lockCat": case "forget": case "rail": dispatch({type,key,id});break;
    case "offer": confirmMove(byId(s,id),Number(extra));break;
    case "adopt": confirmMove(byId(s,id),extra===undefined?null:Number(extra));break;
    case "keep": nextBirth();break;
    case "confirm": confirmBox.close();confirmAction();break;
    case "export": download(JSON.stringify(s,null,2),"kitties-v6.json");break;
    case "backup": download(damaged,"kitties-original.json");break;
    case "reset": confirmReplace(null);break;
    case "import": $("importFile").click();break;
  }
});
panel.addEventListener("close",()=>{
  if(!panel.open){resetMoveSelection();advice();}
});
detail.addEventListener("close",()=>{if(!detail.open && birth.length) closeBirth()});
for(const dialog of [panel,detail,confirmBox]) {
  dialog.addEventListener("close",placeNotice);
  dialog.addEventListener("click",event=>{
    if(event.target!==dialog) return;
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) dialog.close();
  });
}
function tick() {
  if($("playTable").open)return;
  window.GardenUI?.tick();
  if(window.BayUI?.active()||window.GardenUI?.preview())return;
  const now=Date.now();
  if(!document.hidden && !detail.open && !confirmBox.open && (!panel.open || screen==="breed") &&
    s.owned.includes("regulars") && now>=nextVisit && s.cats.some(missingCare)) {
    nextVisit=now+(dispatch({type:"visit"})?cafeVisitMs(s):500);
  }
  if(now>=nextDeadline) {
    bestCache=null;
    render();
  }
  for(const el of document.querySelectorAll("[data-age],[data-rest]")) {
    const c=byId(s,Number(el.dataset.age||el.dataset.rest));
    if(c) el.textContent=el.dataset.age?age(c):rest(c);
  }
  syncCareControls(now);
}
setInterval(tick,500);
document.addEventListener("visibilitychange",()=>{
  cancelPet();
  stopScene();
  if(!document.hidden) tick();
  else window.GardenUI?.tick();
});
// A small illustration remains available while the 3D study loads and in
// browsers without WebGL. Shop previews never mutate the selected cat.
function studyCat(key){
  if(key.startsWith("cat-"))return byId(s,Number(key.slice(4)));
  if(Object.hasOwn(bases,key)){
    const sex=selectedSex[key]||suggestedSex(s);
    return {name:key,sex,g:genesForSex(shopGenes(s,key),sex),id:1};
  }
  if(key==="bow"||key==="scarf"){
    const model=byId(s,selected)||s.cats[0];
    if(model)return {...model,wear:key};
  }
}
function study(key,angle=0,large=false){
  const c=studyCat(key),title=key.startsWith("cat-")?c.name:items[key]?.[0]||key;
  const image=c?portrait(c,true):key==="ball"?yarn(0):icon(["tray","kit"].includes(key)?"mad":"shop");
  const art=`<span class="studyArt">${image}${window.harbor3D?`<canvas aria-hidden="true" data-study="${key}" data-angle="${angle}"></canvas>`:""}</span>`;
  if(large||!window.harbor3D)return art;
  return btn("study "+key,art+'<span class="enlarge" aria-hidden="true">⤢</span>',"study",false,'aria-label="Preview '+escapeText(title)+' in 3D"');
}
const studyObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    const canvas=entry.target;
    if(!entry.isIntersecting||!canvas.isConnected)continue;
    studyObserver.unobserve(canvas);
    drawStudy(canvas);
  }
},{rootMargin:"50px"});
function drawStudy(canvas){
  const key=canvas.dataset.study;
  try{
    harbor3D.preview(canvas,studyCat(key),key,Number(canvas.dataset.angle));
    canvas.parentElement.classList.add("loaded");
  }catch(e){console.warn("Using illustrated preview",e);}
}
function inspectStudy(key){
  const c=studyCat(key),product=items[key];
  const title=product?product[0]:c.name;
  showDialog(detail,heading(escapeText(title),`<div class="turntable">
    ${study(key,0,true)}
    <div class="actions">${btn("spin -1","↶","",false,'aria-label="Turn left"')}${btn("spin 0","Front")}${btn("spin 1","↷","",false,'aria-label="Turn right"')}</div>
    <p>${product?product[2]:description(field(c.g,c.sex))}</p>
    ${product?price(product[1]):geneRow(c)}</div>`,"detailTitle"));
}
function askName(c){
  showDialog(detail,heading("Rename cat",`<form id="nameTagForm" data-cat="${c.id}">
    ${portrait(c,true)}<label for="newName">Name tag</label>
    <input id="newName" required maxlength="40" autocomplete="off" value="${escapeText(c.name.split(" · ")[0])}" aria-describedby="nameHint">
    <small id="nameHint" role="status">Choose a unique name, up to 40 characters.</small>
    <div class="actions">${btn("close","Cancel")}<button class="primary" type="submit">Save name</button></div>
  </form>`,"detailTitle"));
  $("newName").select();
}
detail.addEventListener("submit",e=>{
  if(e.target.id!=="nameTagForm")return;
  e.preventDefault();
  const id=Number(e.target.dataset.cat),name=$("newName").value.trim();
  if(!name||name.includes(" · ")||!dispatch({type:"renameCat",id,name})){
    $("nameHint").textContent="Use a different name without the · separator.";
    $("newName").setAttribute("aria-invalid","true");$("newName").focus();return;
  }
  detail.close();notify("Name tag updated · "+name);
});
for(const dialog of [panel,detail]){
  dialog.addEventListener("close",()=>dialog.querySelectorAll("[data-study]").forEach(el=>studyObserver.unobserve(el)));
}

render();
startScene();

const playTableUI=(()=>{
  const dialog=$("playTable"),board=$("playBoard"),world=$("playWorld"),start=$("playStart");
  const cups=$("playCups"),hint=$("playHint"),keys=new Set();
  let round,cat,stage,earned,lastText,paused=false;
  const names=["Coral","Honey","Mint"];
  function audioLabel(){
    $("playSound").textContent=jukebox.active()?"♫ On":"♫ Off";
    $("playSound").setAttribute("aria-pressed",String(jukebox.active()));
  }
  $("playSound").onclick=()=>{jukebox.toggle();audioLabel();renderRoomNav();};
  function open(kind){
    if(dialog.open||(kind==="ball"?!s.ballOut:!regularCount(s)))return;
    const now=Date.now();
    const available=roomCats(s).filter(c=>!activity.carePhase(c.id,now)&&activity.actions.get(c.id)?.type!=="sleep");
    cat=available.find(c=>c.id===selected)||available[0];
    if(!cat)return notify("Choose a room with an awake cat free to play.");
    cancelPet();
    round=new PlayRound(kind,s.reduced||matchMedia("(prefers-reduced-motion: reduce)").matches);
    earned=0;lastText="";paused=false;
    const ball=kind==="ball";
    $("playTitle").textContent=ball?"Yarn Rally":"Teaspoon Tunes";
    board.dataset.kind=kind;audioLabel();
    cups.innerHTML=ball?"":names.map((name,i)=>`<button aria-label="${name} cup, ${i+1}"><b>${i+1}</b></button>`).join("");
    dialog.showModal();
    stage=window.harbor3D?.playStage(world,cat,kind,s.ballColor);
    if(!stage)world.innerHTML='<div id="playFriend">'+portrait(cat,true)+'</div>'+(ball?'<div id="playYarn">'+yarn(s.ballColor)+'</div><div id="playPaw"></div>':"");
    frame(0);start.focus();
  }
  dialog.addEventListener("close",()=>{
    keys.clear();stage?.close();stage=null;world.replaceChildren();round=null;
    lastFrame=null;render();
  });
  $("leavePlay").onclick=()=>dialog.close();
  start.onclick=()=>{
    if(paused){paused=false;return;}
    if(round.phase==="done"){
      round=new PlayRound(round.kind,round.slow);
      earned=0;
    }
    round.start();frame(0);
  };
  function point(e){
    const bounds=board.getBoundingClientRect();
    round.move(10*((e.clientX-bounds.left)/bounds.width-.5));
  }
  board.onpointerdown=e=>{
    if(round.kind==="ball"){board.setPointerCapture(e.pointerId);point(e);}
  };
  board.onpointermove=e=>{if(round.kind==="ball")point(e);};
  cups.onclick=e=>{
    const i=[...cups.children].indexOf(e.target.closest("button"));
    if(i>=0){round.tap(i);frame(0);}
  };
  document.addEventListener("keydown",e=>{
    if(!dialog.open)return;
    if(e.repeat&&e.key==="Enter")return e.preventDefault();
    if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
      if(!e.repeat&&round.kind==="ball")round.move(round.paddle+(e.key==="ArrowLeft"?-.55:.55));
      e.preventDefault();keys.add(e.key);
    }
    if(round.kind==="spoon"&&/^[123]$/.test(e.key)&&!e.repeat){
      round.tap(Number(e.key)-1);frame(0);
    }
  });
  window.addEventListener("keyup",e=>keys.delete(e.key));
  window.addEventListener("blur",()=>keys.clear());
  document.addEventListener("visibilitychange",()=>{
    if(!dialog.open||!document.hidden)return;
    if(round.phase==="flight")paused=true;
    if(round.phase==="listen")round.listen();
  });
  function frame(dt){
    const r=round,ball=r.kind==="ball";
    if(!paused){
      if(ball)r.move(r.paddle+dt*9*(Number(keys.has("ArrowRight"))-Number(keys.has("ArrowLeft"))));
      r.step(dt);
    }
    const gain=r.bank(s);
    if(gain){earned+=gain;save();}
    for(const cue of r.sounds.splice(0)){
      jukebox.cue(typeof cue==="number"?"cup"+cue:cue==="catch"?"catchBall":cue==="miss"?"missPlay":cue);
    }
    const done=r.phase==="done",won=r.score===r.goal;
    const phase=paused?"pause":r.phase;
    const info={
      ready:ball?"Catch 10! Slide with a finger, mouse or ← →.":"Repeat 4 tunes. Tap cups or press 1, 2, 3.",
      pause:"Ready to keep playing?",flight:"Slide your paw under the yarn",
      listen:cat.name+" plays · "+r.notes.length+" notes",
      echo:"Your turn  "+("● ".repeat(r.index)+"○ ".repeat(r.notes.length-r.index)),
      bravo:"Perfect melody!",retry:ball?"Almost! Next serve…":"Listen again…",
      done:won?"★  "+cat.name+" loves it!  ★":r.score?"Nice try!":"Give it another go!"
    }[phase];
    if(lastText!==info){
      lastText=info;hint.textContent=info;
      start.hidden=!(done||phase==="pause"||phase==="ready");
      start.textContent=done?"Play again":paused?"Resume":ball?"Serve":"Listen";
      if(done||paused)start.focus({preventScroll:true});
      if(won)jukebox.cue("garden");
      for(const b of cups.children)b.disabled=phase!=="echo";
    }
    const score=(ball?"Returns ":"Tunes ")+r.score+"/"+r.goal+"  ·  Best "+(s.playBest?.[r.kind]||0)+(earned?"  ·  +"+earned+" coins":"");
    if($("playScore").textContent!==score)$("playScore").textContent=score;
    const lives="♥".repeat(r.lives)+"♡".repeat(3-r.lives);
    if($("playLives").textContent!==lives)$("playLives").textContent=lives;
    const age=r.time-r.strike,light=age<.43?r.flash:-1;
    [...cups.children].forEach((b,i)=>b.classList.toggle("lit",i===light));
    const sparkle=done?won?"★ ★ ★":"":age<.44&&r.effect==="catch"?"✦  +1  ✦":"";
    if($("playSpark").textContent!==sparkle)$("playSpark").textContent=sparkle;
    if(stage)stage.draw(r);
    else{
      $("playFriend").style.left=50+r.catX*10+"%";
      if(ball){
        $("playYarn").style.cssText="left:"+(50+r.x*10)+"%;top:"+(46+r.z*10)+"%";
        $("playPaw").style.left=50+r.paddle*10+"%";
      }
    }
  }
  return {open,frame};
})();
