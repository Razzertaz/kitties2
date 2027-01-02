"use strict";

const $=id=>document.getElementById(id);
const escapeText=value=>String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const label=c=>escapeText(c.name);
const btn=(action,body,cls="",disabled=false,extra="")=>
  `<button type="button" class="${cls}" data-action="${action}" ${disabled?"disabled":""} ${extra}>${body}</button>`;
const price=n=>`<span class="price">${icon("coin")}${number(n)}</span>`;
const portrait=(c,wear=false)=>coatPortrait(field(c.g,c.sex),wear?c.wear:"",c.special,c.id);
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
const graphicsKey=cafeSaveKey+".graphics";
const idleFpsKey=cafeSaveKey+".limitIdleFps";
try {
  const saved=storage?.getItem(graphicsKey);
  if(Object.hasOwn(graphicsProfiles,saved))graphics=saved;
  limitIdleFps=storage?.getItem(idleFpsKey)!=="false";
} catch { /* Use the default when storage is unavailable. */ }
window.harbor3D?.setGraphics(graphicsProfiles[graphics]);
wakeScene();
for(const event of ["pointerdown","pointermove","keydown","wheel","visibilitychange"]){
  document.addEventListener(event,wakeScene,{capture:true,passive:true});
}
let {state:s,blocked,damaged}=loadGame(storage);
let selected=roomCats(s)[0]?.id, pair=[], wanted=1;
let screen="",color=0,onlyMissing=false,showColorpoint=false,showSpecial=false,showCarriers=false,guestTab=0,birth=[],birthIndex=0;
let confirmAction,lastBuy=null,nextDeadline=Infinity,shopTab="shop",archivePage=0,guestPageIndex=0;
let sortCats="name",albumPage=0,awardGroup=0,showAllGenes=false;
let forecastKey="",forecastPage=0;
let catPages={},filters=emptyFilters(),expanded=false,selectedSex={},bestCache=null;
let movingCats=false,moveRoom=0;
const moveSelection=new Set();
function resetMoveSelection() {
  movingCats=false;
  moveRoom=0;
  moveSelection.clear();
}
const queue=[], petSteps=new Map();
let noticeTimer,holding=null,swipe=null;
let runGuestTimers=guestTimers(s,Date.now()),visitorTimer;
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
  const banner=$("awardBanner");
  if(banner.parentElement!==host)host.append(banner);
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
function notify(message) {
  queue.push({message});
  if(!noticeTimer) nextNotice();
}
function nextNotice() {
  placeNotice();
  const box=$("notice"),entry=queue.shift();
  box.replaceChildren();
  if(entry){
    const symbol=document.createElement("span"),text=document.createElement("span");
    symbol.innerHTML=entry.message.includes("coins")?icon("coin"):entry.message.includes("coat")?icon("album"):paw("#ffdda1");
    symbol.setAttribute("aria-hidden","true");text.textContent=entry.message;box.append(symbol,text);
  }
  noticeTimer=entry?setTimeout(nextNotice,2200):null;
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
    <button data-action="shop" class="balance" aria-label="Shop · ${s.coins} coins" title="Shop">${price(s.coins)}</button>
    <button id="careKitButton" data-action="kit" aria-label="Care for all cats" title="Café Care Kit · Care for all cats" hidden disabled>${paw("#ffdd85")}<span>Care for All</span></button>`;
  const guestStatus=renderGuestTips();
  $("gardenDoor").hidden=!s.garden;
  if(s.garden)$("gardenDoor").textContent="Rose Garden · "+s.garden.members.length+"/"+Garden.capacity(s)+" · Nursery "+s.garden.nursery.length+"/"+Garden.nurseryCapacity(s);
  const menu=[["cats","My Cats","cats",cafeCount(s)+" / "+capacity(s)],["breed","Breeding","love"],
    ["album","Album","album",count+" / "+albumSize],["guests","Guests","guests",guestStatus],
    ["shop","Shop","shop"],["cosmetics","Cosmetics","cosmetics"],
    ["awards","Awards",complete?"medal":"award",Object.keys(s.awards).length+" / "+achievements.length],
    ["settings","Settings","settings"]];
  const featured=byId(s,selected)||s.cats[0];
  const icons3D=window.harbor3D?{
    cats:featured&&portrait(featured,true),guests:guestPortrait(Math.max(0,guestTab%3)),
    awards:study(complete?"trophy-"+goldenNeko:"trophy-0"),album:study("journal",.32),
    cosmetics:study("plant",.23),shop:study("basket",.2)
  }:{};
  forgetStudies($("menu"));
  $("menu").innerHTML=menu.map(([action,name,img,stat])=>btn(action,(icons3D[action]||icon(img))+`<span>${name}${stat?"<small>"+stat+"</small>":""}</span>`)).join("")+
    (s.wonAt?btn("win",paw("#ce8925")+" Winner","gold"):"");
  observeStudies($("menu"));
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
function geneToken(pair) {
  return `<code class="geneToken">${[...pair].map(v=>
    `<i class="${v==="-"?"absent":v===v.toLowerCase()?"lower":"upper"}">${v}</i>`).join("")}</code>`;
}
// Only format built-in genetics copy, never player names.
const geneWords=new RegExp("\\b(?:"+variants.flat().join("|")+"|[OoP])(?!\\w)","g");
function geneCopy(text) {
  return text.replace(geneWords,geneToken);
}
function transmissionView(pair) {
  return geneTransmission(pair,(letter,odds)=>`<span>${geneToken(letter)} ${odds}%</span>`);
}
function geneRow(c,highlight=false) {
  return `<div class="genes">${c.g.map((p,i)=>{
    const mixed=p===variants[i][1];
    const cls=highlight && filters.genes[i].includes(p)?"marked":"";
    return `<span class="${cls}" title="${geneNames[i]}${mixed?" · Mixed pair":""}">${geneToken(p)}</span>`;
  }).join("")}</div>`;
}
function showGenes(key) {
  const c=key?{name:key,g:shopGenes(s,key),sex:selectedSex[key]||suggestedSex(s)}:byId(s,selected);
  const g=genesForSex(c.g,c.sex);
  showDialog(detail,heading(catLabel(c)+" · "+sex(c),`<p>${coatDescription(field(g),true)}</p>
    <div class="geneKey"><span>${geneToken("A")} Uppercase</span><span>${geneToken("a")} Lowercase</span><span>${geneToken("-")} No allele</span></div>
    <p class="geneNote">Odds are per kitten. Inheriting a letter doesn’t guarantee the trait will show.</p>
    <table class="geneDetails"><thead><tr><th scope="col">Gene</th><th scope="col">Pair</th><th scope="col">This cat</th><th scope="col">Passes on</th></tr></thead>
    <tbody>${geneDetails(g).map((text,i)=>`<tr><th scope="row">${geneNames[i]}</th>
      <td class="alleles">${geneToken(g[i])}</td>
      <td>${geneCopy(text)}</td><td class="transmission">${transmissionView(g[i])}</td></tr>`).join("")}</tbody></table>`,"detailTitle"));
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
  forgetStudies($("profile"));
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
  observeStudies($("profile"));
  syncCareControls(Date.now());
}
function characterCard(c){
  const [name,about]=temperaments[natureOf(s,c)];
  return `<section class="character"><strong>${name}</strong>
    ${c.special?`<span>✦ ${signatures[c.special][0]}</span>`:""}
    <p>${about}</p>
    ${!s.reduced&&c.special?btn("signature","Show "+signatures[c.special][0]):""}
  </section>`;
}
function passport(){
  const c=byId(s,selected);
  if(!c)return heading("Empty room",btn("cats","My Cats"));
  const coat=field(c.g,c.sex),error=adoptionError(s,c,Date.now());
  const photoNumber=c.special?specialVariants.find(v=>v.id===c.special).number:coat+1;
  const wardrobe=accessories.filter(k=>s.owned.includes(k)),options=roomOptions(true);
  return heading(catLabel(c),`<div class="passport">
    <div class="portrait">${portrait(c,true)}<span class="coatNumber">№ ${String(photoNumber).padStart(3,"0")}</span></div>
    <p>${sex(c)} · ${ageTag(c)} · ${roomName(roomOf(c))}</p>
    <strong>${description(coat)}</strong>
    ${characterCard(c)}
    ${btn("explainGenes",'<span>Coat genes</span>'+geneRow(c)+"<b>›</b>","geneButton",false,'aria-label="Explain genes"')}
    ${status(c)}
    ${adult(c,Date.now())?"":`<p class="habit">${canBoost(c,Date.now())?"A snack cuts growth time by 30 seconds.":"Growing up 30 seconds sooner."}</p>`}
    ${wardrobe.length?`<label>Accessory <select id="wear"><option value="">None</option>${wardrobe.map(k=>`<option value="${k}" ${k===c.wear?"selected":""}>${items[k][0]}</option>`).join("")}</select></label>`:""}
    ${options?`<select id="move" aria-label="Move to Room"><option value="">Move to Room</option>${options}</select>`:""}
    ${btn("renameCat "+c.id,"Rename")}
    ${btn("lockCat "+c.id,c.locked?"Unlock Cat":"Protect Cat",c.locked?"ready":"")}
    ${btn("adopt "+c.id,"Find a Home "+price(homePay(c)),"home",!!error)}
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
    const queue=cafeCats(s).filter(missingCare);
    const next=queue.find(c=>c!==current && !activity.busy(c.id,now)) || queue.find(c=>c!==current);
    if(queue.length){
      title="Café care";
      copy=queue.length+" "+(queue.length===1?"cat needs":"cats need")+" care";
      progress=`<progress aria-label="Cats cared for" value="${cafeCount(s)-queue.length}" max="${cafeCount(s)}"></progress>`;
      if(next)action=btn("cat "+next.id,"Next cat ›");
    }else{
      title="All cats cared for";
      copy="Time to choose a pair";
      action=btn("breed","Breeding ›","primary");
    }
  }
  display.innerHTML=paw("#b46738")+`<div class="task"><b>${title}</b><span>${copy}</span>${progress}</div>`+action;
  const offer=missingGeneOffer(s);
  if(offer){
    const {key,i,allele,cost}=offer;
    const why=s.target===null?"Missing in your café":"Needed for goal #"+(s.target+1);
    display.insertAdjacentHTML("beforeend",`<div class="geneOffer">
      <div class="task"><b>${why}</b><span>${key} can pass on ${geneToken(allele)} for ${geneNames[i]}. ${s.coins<cost?"Save "+(cost-s.coins)+" more coins.":""}</span></div>
      ${btn("shopGene","Shop · "+price(cost))}</div>`);
  }
}
function render() {
  $("serveCoffee").hidden=$("bayDoor").hidden=!coffeeLevel(s);
  document.body.classList.toggle("reduced",s.reduced);
  renderPrize();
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
  for(const id of ["notice","awardBanner"])if(dialog.contains($(id)))document.body.append($(id));
  const ownedOpen=dialog.open && dialog.dataset.screen==="shop" && dialog.querySelector(".ownedStock[open]") && dialog.querySelector('[aria-pressed="true"][data-action="shopTab '+shopTab+'"]');
  const compareOpen=dialog.open&&dialog.querySelector(".compareGenes[open]");
  forgetStudies(dialog);
  dialog.innerHTML=html;
  if(ownedOpen)dialog.querySelector(".ownedStock")?.setAttribute("open","");
  if(compareOpen)dialog.querySelector(".compareGenes")?.setAttribute("open","");
  observeStudies(dialog);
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
function openPanel(key,tab="shop") {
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
  if(key==="shop") shopTab=tab;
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
  return `<select id="${key==="room"?"filterRoom":key}" aria-label="${key}" class="${filters[key]?"activeChoice":""}">${options.map(([value,name])=>`<option value="${value}" ${filters[key]==value?"selected":""}>${name}</option>`).join("")}</select>`;
}
function saleCard(c,card,sale) {
  const hint=c.locked?"Protected":"Last adult "+c.sex;
  const action=sale.error
    ?`<small class="saleBlocked" title="${escapeText(sale.error)}">${hint}</small>`
    :btn("sell "+c.id+" "+(sale.guest??"home"),"Sell "+price(sale.pay),sale.guest===null?"home":"ready",false,
      `aria-label="Sell ${label(c)} for ${sale.pay} coins" title="${sale.guest===null?"Find a home":"Offer from "+label(s.guests[sale.guest])}"`);
  const lockLabel=c.locked?"Unlock "+label(c):"Protect "+label(c)+" from adoption";
  const lockIcon=svg("0 0 24 24",`<g stroke="currentColor" stroke-width="2" fill="none">
    <path d="M7 10V7a5 5 0 0 1 10 0${c.locked?"v3":""}"/>
    <rect x="4" y="10" width="16" height="12" rx="3"/><path d="M12 15v2"/></g>`);
  const lock=btn("lockCat "+c.id,lockIcon,"catLock"+(c.locked?" gold":""),false,
    `aria-label="${lockLabel}" title="${lockLabel}" aria-pressed="${!!c.locked}"`);
  return `<div class="saleCard">${card}<div class="saleActions">${action}${lock}</div></div>`;
}
function catList() {
  const now=Date.now();
  const list=[...filterCats(s,filters,now)];
  const sales=new Map();
  function sale(c) {
    if(!sales.has(c)) {
      const error=adoptionError(s,c,now);
      const offer=error?null:offers(s,c)[0];
      sales.set(c,{error,guest:offer?.guest??null,pay:error?0:offer?guestPay(c,offer.step):homePay(c)});
    }
    return sales.get(c);
  }
  const order={price:(a,b)=>sale(b).pay-sale(a).pay,name:(a,b)=>a.name.localeCompare(b.name),new:(a,b)=>b.id-a.id,
    care:(a,b)=>Number(missingCare(b))-Number(missingCare(a)),
    special:(a,b)=>Number(!!b.special)-Number(!!a.special),seat:(a,b)=>a.seat-b.seat};
  list.sort((a,b)=>order[sortCats](a,b)||order.name(a,b));
  const filtersText=filters.genes.flat().map(geneToken).join(" ");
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
    return btn("gene "+i+" "+p,geneToken(p)+(checked?" ✓":""),checked?"primary":"",false,'aria-pressed="'+checked+'"');
  }).join("")}</div>`).join("");
  function listCard(c) {
    const checked=moveSelection.has(c.id);
    const card=btn((movingCats?"selectMove ":"cat ")+c.id,
      (movingCats?`<span class="move-check" aria-hidden="true">${checked?"✓":" "}</span>`:"")+`<span class="catStamp">${portrait(c,true)}</span>
      <strong>${c.locked?"🔒 ":""}${label(c)}</strong>${specialTag(c)}
      <small>${sex(c)} · ${ageTag(c)}</small><small>${roomName(roomOf(c))}</small>
      <span class="coatCaption">${description(field(c.g,c.sex))}</span>`+
      (showAllGenes||filtersText?geneRow(c,true):"")+`<span class="catCare">${status(c)}</span>`,
      "tile"+(movingCats?" move-tile"+(checked?" marked":""):""),false,movingCats?'aria-pressed="'+checked+'"':"");
    return movingCats?card:saleCard(c,card,sale(c));
  }
  const perSide=6;
  function column(key,title) {
    const group=list.filter(c=>c.sex===key);
    const count=Math.ceil(group.length/perSide);
    const page=catPages[key]=Math.min(catPages[key]||0,Math.max(0,count-1));
    const pageButton=(delta,text,direction)=>btn(`catPage ${key} ${page+delta}`,text,"",
      page+delta<0||page+delta>=count,`aria-label="${direction} page of ${key} cats"`);
    return `<section class="catColumn" aria-labelledby="cats-${key}">
      <div class="catHeading"><h3 id="cats-${key}">${title} <span>${group.length}</span></h3>
        ${count>1?`<div class="catPager">${pageButton(-1,"‹","Previous")}<span aria-live="polite">${page+1}/${count}</span>${pageButton(1,"›","Next")}</div>`:""}
      </div>
      ${group.length?`<div class="grid cats">${group.slice(page*perSide,(page+1)*perSide).map(listCard).join("")}</div>`:
        `<small class="catEmpty">${filters.sex?"Filtered out":"No matches"}</small>`}
    </section>`;
  }
  const narrowed=filters.query||filters.room||filters.age||filters.sex||filtersText;
  const funnel=svg("0 0 24 24",'<path d="M3 4h18l-7 9v6l-4 2v-8z" stroke="currentColor" stroke-width="2" fill="none"/>');
  const arrows=svg("0 0 24 24",'<path d="M7 20V4m-4 4 4-4 4 4m6-4v16m-4-4 4 4 4-4" stroke="currentColor" stroke-width="2" fill="none"/>');
  return heading("My Cats",`<div class="filters" role="group" aria-label="Filter cats">
    <div class="catChoices">
    <label class="catSearch">${funnel}<input type="search" id="search" placeholder="Search by name" aria-label="Search by name" value="${escapeText(filters.query)}"></label>
    ${selectFilter("room",[[0,"All rooms"],...rooms.slice(0,s.roomCount).map((r,i)=>[i+1,roomName(i+1)])])}
    ${selectFilter("age",[["","All ages"],["adult","Adult"],["kitten","Kitten"]])}
    ${selectFilter("sex",[["","All sexes"],["male","Male"],["female","Female"]])}
    ${btn("genes","Match genes "+(expanded?"▴":"▾"),filtersText?"activeChoice":"",false,'aria-expanded="'+expanded+'"')}
    ${btn("clearAll","Clear all","",!narrowed)}</div>
    ${filtersText?`<div class="actions geneMatches">${filtersText}${btn("clearGenes","Clear genes")}</div>`:""}
    ${expanded?`<div class="geneChoices">${geneControls}</div>`:""}</div>
    ${moveControls}
    <div class="listMeta"><strong>${list.length} of ${cafeCount(s)} cats</strong>
      ${btn("catGenes",showAllGenes?"Simple cards":"Show genes")}
      <label class="catOrder">${arrows}<select id="sortCats" aria-label="Sort cats">${[["name","Name A–Z"],["seat","By room"],["new","Newest first"],["price","Best offers first"],["care","Needs care first"],["special","Special first"]].map(([value,label])=>`<option value="${value}" ${value===sortCats?"selected":""}>${label}</option>`).join("")}</select></label>
    </div>
    ${list.length?`<div class="catColumns" style="--per-side:${perSide}">${column("male","♂ Males")}${column("female","♀ Females")}</div>`:"No cats match these filters."}`);
}
function album() {
  const title="Album · "+total(s)+"/"+albumSize;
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
      const sample=i===2?Object.values(s.specialCats)[0]:null;
      const art=sample?portrait(sample):coatPortrait(i===1?baseFieldCount:0);
      return btn("coatType "+i,art+"<span>"+name+"<small>"+count+"</small></span>",active?"primary":"",false,'aria-pressed="'+active+'"');
    }).join("")}</div>`;
  if(showSpecial) {
    const slots=specialVariants.map(v=>{
      const c=s.specialCats[v.id];
      if(!c) return `<div class="tile locked secret-slot"><small>#${v.number} · Undiscovered</small><div class="secret-blank" aria-hidden="true">?</div><strong>Secret coat</strong></div>`;
      return btn("specialPhoto "+v.id,`<small>#${v.number} · Collected</small><div>${portrait(c)}</div><strong>${v.name}</strong>
        <span>${signatures[v.id][2]}</span>`,"tile");
    }).join("");
    const garden=s.garden?` · Rose Garden ${specialOdds(s,true).rate/100}%`:"";
    const bonus=Object.keys(s.specialCats).length===specialVariants.length?"":
      cafeRedirect(s)===1?"<p>All regular coats collected! Every special born in the café will be new until the album is complete.</p>":
      `<p>${cafeRedirect(s)?"Café bonus active":"At "+cafeBonusAt+" regular photos"} · A repeat special in the café has a 50% chance to become a missing variant. At ${fields.length}, every café special will be new until the album is complete.</p>`;
    return heading(title,tabs+`<p>Special cats · ${Object.keys(s.specialCats).length}/${specialVariants.length} discovered.</p>
      <p>Special coat chance per kitten, including repeats · Café ${specialChanceTotal/100}%${garden}</p>${bonus}<div class="grid photos albumBook secrets">${slots}</div>`);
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
  return heading(title,tabs+`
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
        <div class="${c?"":"silhouette"}">${coatPortrait(id)}</div><strong>${c?label(c):s.target===id?"Clear goal":traits[2][parts(id)[2]]||"Solid"}</strong>
        <span>${c?(traits[2][parts(id)[2]]||"Solid")+" · ":""}${traits[3][parts(id)[3]]} · ${traits[4][parts(id)[4]]}</span>`, "tile "+(s.target===id?"marked":""),false,
        'aria-label="'+(c?"View photo of "+label(c):s.target===id?"Clear breeding goal":"Set breeding goal")+' · '+description(id)+'"');
    }).join("")||"<p>All photos on this page are collected.</p>"}</div>`);
}

function showSpecialPhoto(id) {
  const variant=specialVariants.find(v=>v.id===id),c=s.specialCats[id];
  if(!variant || !c) return;
  const rate=garden=>{
    const {multiplier,redirect}=specialOdds(s,garden);
    return variant.weight*multiplier*(1-redirect)/100+"%";
  };
  const rates=s.garden?`Café ${rate(false)} · Rose Garden ${rate(true)}`:rate(false);
  showDialog(detail,heading(variant.name,`<div class="center">${portrait(c)}<p>#${variant.number} · ${rates} per kitten</p><p>Genetics remain ordinary and this visual effect cannot be inherited.</p><p>First discovered · ${new Date(c.at).toLocaleString("en-US")}</p></div>`,"detailTitle"));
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
  if(!bestCache) bestCache=bestPair(cafeCats(s),s.target);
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
    if(i===5) hint=`<p><strong>Orange inheritance</strong> · ${geneCopy(orangeHint(s.target))}</p>`;
    else {
      const alleles=allowed.length===1?[...new Set(allowed[0])].map(geneToken).join(" and "):geneToken(allowed[0][0]);
      const carriers=cafeCats(s).filter(c=>[...allowed[0]].some(allele=>c.g[i].includes(allele)));
      const sources=Object.keys(bases).filter(k=>[...allowed[0]].some(allele=>shopGenes(s,k)[i].includes(allele)));
      hint=`<p>First barrier · ${geneNames[i]}. Look for ${alleles}. The kitten needs ${allowed.map(geneToken).join(" or ")}.
        ${sources.length?"Try "+sources.join(" or ")+".":""}</p>
        ${btn("carriers",showCarriers?"Hide Carriers":"Show Carriers")}
        ${showCarriers?`<p>${carriers.map(c=>catLabel(c)+" · "+geneToken(c.g[i])).join(" / ")||"No carriers in the café."}</p>
        ${Object.keys(bases).map(name=>`<p>${name} · ${shopGenes(s,name).map(geneToken).join(" ")}</p>`).join("")}`:""}`;
    }
  }
  return `<section class="guide"><strong>${count?"Best pair":"Most requirements met ("+score+"/"+checks.filter(v=>v!==null).length+")"}</strong>
    <p>${catLabel(a)} & ${catLabel(b)} · ${ordinaryPercent(count)} per kitten <span data-rest="${mother(a,b).id}">${rest(mother(a,b))}</span></p>
    ${btn("best","Choose Pair","primary")}${hint}</section>`;
}
function journal() {
  if(!s.owned.includes("journal")) return "";
  return `<h3>Pair Journal</h3>${btn("journal","Save Pair","",s.journal.length>=3)}
    ${s.journal.map(([a,b],i)=>{
      const cats=[byId(s,a),byId(s,b)].map(c=>c&&inCafe(c)?c:null);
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
      `<span>${geneToken(pair)} ${labels[pair]} · ${100/choices.length}%</span>`).join("")}</div>`;
  };
  return `<section class="orangeForecast" aria-label="Orange inheritance">
    ${row("Sons",0)}${row("Daughters",1)}
    <small>Sons get their orange allele from their mother. Daughters get one from each parent.</small>
  </section>`;
}
function compareGenes(a,b){
  return `<details class="compareGenes"><summary>Compare parent genes</summary>
    <div class="inheritance"><strong>${label(a)}</strong><span>Trait</span><strong>${label(b)}</strong>
    ${s.hints?'<strong class="oddsHeading">Kitten chances</strong>':""}
    ${geneNames.map((name,i)=>{
      const outcomes=rolls(a.g,b.g,i);
      const chances=[...new Set(outcomes)].map(g=>[g,100*outcomes.filter(x=>x===g).length/outcomes.length]);
      return `${geneToken(a.g[i])}<span>${name}</span>${geneToken(b.g[i])}
        ${s.hints?`<div class="geneOdds" aria-label="${name} chances per kitten">${chances.map(([g,p])=>
          `<span style="--units:${p/25}"><span class="oddsSegment">${geneToken(g)} <strong>${p}%</strong></span>
            <span class="outcomeMeaning">${geneOutcomes[g]}</span></span>`).join("")}</div>`:""}`;
    }).join("")}</div>
    ${s.hints?"<small>Odds per kitten. Orange can mask base color. A dash means a male has only one Orange allele.</small>":""}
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
    const kind=i===0?"male":"female";
    const choices=grown.filter(p=>p.sex===kind);
    const arrow=direction=>btn("parentStep "+i+" "+direction,direction<0?"‹":"›","",
      !choices.length || choices.length===1 && choices[0].id===id,
      `aria-label="${direction<0?"Previous":"Next"} ${kind} parent"`);
    return `<div class="parent"><div class="parentPicker">
      ${arrow(-1)}
      <select data-parent="${i}" aria-label="${i===0?"Male parent":"Female parent"}"><option value="">Choose a ${kind} cat</option>
      ${choices.map(p=>`<option value="${p.id}" ${p.id===id?"selected":""}>${catLabel(p)} · ${sex(p)} · Room ${roomOf(p)}</option>`).join("")}</select>
      ${arrow(1)}</div>
      ${c?study("cat-"+c.id,i?-.38:.38)+specialTag(c)+geneRow(c)+`<span class="lineage">${description(field(c.g,c.sex))}</span>`+status(c)+(missingCare(c)?btn("prepare "+c.id,"Care for "+label(c)+" ›","prepare"):'<strong class="prepared">✓ Cared for</strong>'):""}</div>`;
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
    forecast=`<div class="forecastStats"><div><strong>${ordinaryPercent(fresh)}</strong>New regular coat</div><div><strong>${ordinaryPercent(pointChance)}</strong>Colorpoint</div><div><strong>${specialChanceTotal/100}%</strong>Special</div></div>
      <small>Chance per kitten · ${result.length} possible regular coats</small>
      ${goal?`<p>Goal per kitten · ${ordinaryPercent(counts[s.target])} · At least one match in this litter · ${ordinaryPercent(counts[s.target],n)}</p>`:""}
      ${blocker>=0?"<p>First barrier for this pair · "+geneNames[blocker]+"</p>":""}
      ${orangeForecast(a,b)}

      ${pages("forecastPage",forecastPage,result.length)}
      <div class="grid outcomes">${page.map(id=>`<div class="tile ${s.target===id?"marked":""}"><div class="${s.album[id]?"":"silhouette"}">${coatPortrait(id)}</div>
        <strong>${ordinaryPercent(counts[id])} ${s.album[id]?"":"· Missing"}</strong><span>#${id+1} · ${description(id)}</span></div>`).join("")}</div>`;
  }
  return heading("Breeding",`${goal?`<h3>Breeding Goal #${s.target+1} · ${description(s.target)}</h3>${s.targetSticky?"<p>Repeat goal · stays selected until you clear it or choose another.</p>":""}
    <div class="actions">${btn("clearTarget","Clear Breeding Goal")}</div>${guide()}`:""}
    ${s.hints&&!goal&&s.owned.includes("finder")?btn("discover","Find best pair for new coats","findPair"):""}
    <div class="parents pairing">${parents}<span class="pairHeart" aria-hidden="true">${icon("love")}</span></div>
    <div class="actions litterActions">
      ${s.owned.includes("tray")?btn("pairCare","Care for Pair","",!!pairActivityError(now)||!valid||!missingCare(a)&&!missingCare(b)):""}
      ${s.owned.includes("basket")?`<select id="litter" aria-label="Litter size"><option value="1">One kitten</option>
        <option value="3" ${wanted===3?"selected":""}>Up to three</option></select>`:""}
      ${btn("breedNow",n===1?"Have a Kitten":"Have "+n+" Kittens","primary",!!error)}
      <span>${n} kitten${n===1?"":"s"} · ${free(s)} free space${free(s)===1?"":"s"}</span></div>
    <p class="reason" id="pairReason">${escapeText(error)}</p>
    ${valid?compareGenes(a,b):""}
    ${journal()}${forecast}${btn("help","Genetics Help")}`);
}
function help() {
  showDialog(detail,heading("Genetics Help",geneCopy(`<p>For seven genes, each parent passes on one allele. Orange is carried on the X chromosome. Tabby cats (AA or Aa) show their P pattern. Solid cats (aa) still pass it on, but all three P pairs share one album photo for the same color, length and white markings.</p>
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
      <p>An Oo mother and an O- or o- father who both carry Bb Dd Aa Ll Ss Pp Cc can produce all ${fields.length} regular coats. Any kitten can have a special coat.</p>`:""}`),"detailTitle"));
}
function requirements({cost,photos}) {
  const hints=[];
  if(photos) hints.push(Math.min(total(s),photos)+"/"+photos+" photos"+(total(s)>=photos?" ✓":""));
  if(cost>s.coins) hints.push(number(cost-s.coins)+" more coins needed");
  return hints.length?`<small class="shopProgress">${hints.join(" · ")}</small>`:"";
}
function shopEffect(key) {
  const interval=cafeVisitMs(s)/1000;
  if(regularUpgrades.includes(key)) return "Each guest visits every "+interval+" seconds";
  if(key==="coffee1") return "Care interval · 60s → 30s";
  if(key==="coffee2") return "Care interval · 30s → 10s";
  if(key==="basket") return free(s)+" free spaces in your café";
  if(key==="ball") return completed(s)+" guest stories completed · Colors at 5, 15 and 30";
  return "";
}
function stock(keys) {
  const owned=keys.filter(k=>s.owned.includes(k));
  const available=keys.filter(k=>!s.owned.includes(k) && upgradeUnlocked(s,k));
  const cards=list=>'<div class="stock">'+list.map(product).join("")+'</div>';
  return (available.length?cards(available):"")+(owned.length?
    `<details class="shopNotes ownedStock" ${available.length?"":"open"}><summary>Owned · ${owned.length}</summary>${cards(owned)}</details>`:"");
}
function product(key) {
  const [name,,desc]=items[key];
  const offer=purchase(s,key);
  const {cost,reason}=offer;
  const owned=s.owned.includes(key);
  const effect=owned?"":shopEffect(key);
  let action=btn("buy "+key,"Buy "+price(cost),"primary",!!reason);
  if(owned) {
    action="<strong>Owned ✓</strong>";
    if([...decorations,...accessories,"ball","golden","night","lantern"].includes(key)) action=btn("cosmetics","Cosmetics");
    if(key==="garden") action=btn("roses","Visit garden","primary");
    if(key==="kit") action=btn("kit","Care for All","primary",!activity.kitReady(s,Date.now()));
    if(key==="rail") action=btn("archive","Postcards");
    if(key==="journal" || key==="finder") action=btn("breed","Breeding");
  }
  const guestSlot=regularUpgrades.indexOf(key);
  const art=study(guestSlot>=0?"guest-"+guestSlot:key,.27);
  return `<div class="product">${art}<div><strong>${name}</strong>
    <small>${desc}</small>${effect?"<small>"+effect+"</small>":""}
    ${owned?"":requirements(offer)}</div>${action}</div>`;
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
    return `<div class="product">${study(key,.27)}<strong>${name}</strong>${toggle("decorate "+key,name,s.active.includes(key))}</div>`;
  }).join("");
  const view=harborView(s);
  const skies=options.skies.map(key=>{
    const name=key==="day"?"Daylight":key==="lantern"?"Lantern Night":items[key][0];
    return btn("sky "+key,study(key)+name+(view===key?" ✓":""),view===key?"primary":"",false,'aria-pressed="'+(view===key)+'"');
  }).join("");
  const ball=options.ball?`<h3>Yarn Ball</h3><div class="product">${study("ball")}<strong>Yarn Ball</strong>${toggle("ball","Yarn Ball",s.ballOut)}</div>
    <div class="tabs">${yarnColors()}</div><small>Unlock colors after 5, 15, and 30 completed guest stories.</small>`:"";
  const rail=options.rail?`<div class="product">${study("rail")}<strong>Postcard Rail</strong>${btn("archive","Manage Postcards")}</div>`:"";
  const wardrobe=options.accessories.length?`<h3>Accessories</h3>
    ${options.accessories.map(key=>{
      const cat=s.cats.find(c=>inCafe(c)&&c.wear===key);
      return '<div class="product">'+study(key,.27)+'<strong>'+items[key][0]+'</strong>'+(cat?label(cat):"Not worn")+'</div>';
    }).join("")}
    ${byId(s,selected)?btn("passport","Dress "+label(byId(s,selected))):""}`:"";
  const content=(decor?"<h3>Decorations</h3>"+decor:"")+
    (options.skies.length>1?`<h3>Harbor view</h3><div class="tabs">${skies}</div>`:"")+wardrobe+ball+rail;
  return heading("Cosmetics",content||`<p>Find decorations and harbor views in the Shop.</p>${btn("shop","Visit Shop","primary")}`);
}
const shopCategories=[
  ["shop","Cats"],["care","Care & Play",["brush","ball","tray","basket"]],
  ["helpers","Café Helpers",["finder",...regularUpgrades,"coffee1","coffee2","kit"]],
  ["accessories","Accessories",accessories],["decor","Décor",["rug","plant","bunting","bell","lantern","guardian"]],
  ["rooms","Rooms",["bench"]],["projects","Harbor Projects",projects.filter(k=>k!=="kit")],
  ["garden","Rose Garden",Garden.upgrades]
];
function shop() {
  const tabs=`<div class="tabs shopNav" role="group" aria-label="Shop categories">${shopCategories.map(([key,title])=>
    btn("shopTab "+key,title,shopTab===key?"primary":"",false,'aria-pressed="'+(shopTab===key)+'"')).join("")}</div>`;
  const header=`<div class="shopHead">${heading("Shop "+price(s.coins),tabs)}</div>`;
  if(shopTab==="garden")return header+GardenUI.shop();
  if(shopTab!=="shop") {
    const [,,keys]=shopCategories.find(([key])=>key===shopTab);
    let intro="Permanent upgrades · Buy once and keep forever.";
    if(shopTab==="helpers") intro=`Regulars · ${regularCount(s)}/3 · Each regular visits every ${cafeVisitMs(s)/1000}s.${regularCount(s)>1?" Turns are about "+Number((cafeVisitMs(s)/1000/regularCount(s)).toFixed(1))+"s apart.":""}`;
    if(shopTab==="projects") {
      intro=`${projects.filter(k=>s.owned.includes(k)).length}/${projects.length} projects complete`;
      if(upgradeUnlocked(s,"kit") && !s.owned.includes("kit")) intro+=" · Find the Café Care Kit in Café Helpers.";
    }
    if(shopTab==="decor"||shopTab==="accessories") intro="Permanent purchases · Manage unlocked items in Cosmetics.";
    if(shopTab==="rooms") intro=`${s.roomCount}/10 rooms · ${free(s)} of ${capacity(s)} spaces free`;
    let extra="";
    if(shopTab==="rooms" && upgradeUnlocked(s,"room")) {
      const offer=roomOffer(s);
      if(!offer) extra="<h3>All 10 rooms open</h3>";
      else {
        const {room,cost}=offer;
        const next=purchase(s,"room",room);
        extra=`<div class="product">${study("room-"+room,.22)}<div><strong>${roomName(room)}</strong>
          <small>${capacity(s)} → ${room*roomSize} spaces</small>${requirements(next)}</div>
          ${btn("buy room "+room,"Add room "+price(cost),"primary",!!next.reason)}</div>`;
      }
    }
    return header+`<p class="shopIntro">${intro}</p>`+extra+stock(keys);
  }
  const offer=missingGeneOffer(s);
  const cats=Object.keys(bases).map(key=>{
    const {cost,reason}=purchase(s,key);
    const pick=selectedSex[key]||suggestedSex(s);
    const g=genesForSex(shopGenes(s,key),pick);
    return `<div class="tile${key===offer?.key?" genePick":""}">${study(key,.27)}<strong>${key}</strong>
      ${key===offer?.key?`<small>Missing allele · ${geneNames[offer.i]} ${geneToken(offer.allele)}</small>`:""}<span>${coatDescription(field(g),true)}</span>
      ${btn("explainGenes "+key,geneRow({g}),"shopGenePairs geneButton",false,'aria-label="Explain '+key+' genes"')}
      <select data-sex="${key}" aria-label="${key} sex">${Object.keys(sexNames).map(v=>`<option value="${v}" ${pick===v?"selected":""}>${sex({sex:v})}</option>`).join("")}</select>
      ${btn("buy "+key,"Buy "+price(cost),"primary",!!reason)}</div>`;
  }).join("");
  return header+`<p class="shopIntro">${free(s)?"Buying a cat refreshes all offers. Tap a gene pair for details.":fullMessage}${free(s)?requirements(purchase(s,Object.keys(bases)[0])):""}</p>
    <div class="grid bases">${cats}</div>
    <details class="shopNotes"><summary>Coat guide</summary>${geneToken("A")} Uppercase · ${geneToken("a")} Lowercase · ${geneToken("-")} No allele. ${geneCopy("Breed for long hair (ll), dilution (dd), spotted tabby (pp), colorpoint (cc) or a white blaze (SS).")}</details>`;
}
function renderGuestTips(){
  const seats=guestSeats[regularCount(s)],guests=regulars(s);
  const tips=guests.map((_,slot)=>guestTip(s,slot));
  $("guestTips").innerHTML=tips.map((tip,slot)=>{
    if(!tip)return "";
    const name=label(s.guests[guests[slot]]);
    const title=name+" · Mission · "+(tip.ready?"Claim "+tip.pay+" coins":tip.title);
    return btn("tip "+slot,tip.ready?"✓":"…","tipBubble"+(tip.ready?" ready":""),false,
      `id="tip${slot}" style="left:${seats[slot]/9.6}%" title="${title}" aria-label="${title}"`);
  }).join("");
  const ready=tips.filter(t=>t?.ready).length;
  $("openMenu").classList.toggle("tipsReady",!!ready);
  return ready?ready+" ready to claim":guests.length?"Wishes & missions":"Adoption wishes";
}
function guestRequest(guest,now) {
  const g=s.guests[guest],step=steps(s,guest),wish=g.requests[step];
  const cats=cafeCats(s).filter(c=>matches(c,wish)).map(c=>({
    c,pay:guestPay(c,step),error:adoptionError(s,c,now)
  })).sort((a,b)=>Number(!!a.error)-Number(!!b.error)||b.pay-a.pay);
  return {guest,g,step,wish,cats,available:cats.filter(o=>!o.error)};
}
function guestSaleButton({c,pay},guest) {
  return btn("sell "+c.id+" "+guest,"Sell "+price(pay),"ready",false,
    'aria-label="Sell '+label(c)+' to '+label(s.guests[guest])+' for '+pay+' coins"');
}
function missionWish({guest,g,step,wish,cats,available}) {
  const size=8;
  guestPageIndex=Math.min(guestPageIndex,Math.max(0,Math.ceil(available.length/size)-1));
  const offers=available.slice(guestPageIndex*size,(guestPageIndex+1)*size).map(({c,pay})=>
    `<div class="wishCat">${portrait(c,true)}
      <div><strong>${catLabel(c)}</strong><small>Room ${roomOf(c)} · ${description(field(c.g,c.sex))}</small>
        ${c.special?`<small class="wishBonus">★ Includes ${guestSpecialBonus} extra coins</small>`:""}</div>
      ${guestSaleButton({c,pay},guest)}</div>`).join("");
  const empty=cats.length
    ?cats.length===1?catLabel(cats[0].c)+" · "+cats[0].error:"Matching cats are protected or needed as parents."
    :"No café-born cats match yet.";
  return `<section class="missionWish" aria-label="Adoption wish">
    <small>${label(g)} · ${escapeText(g.job)}</small>
    <strong>Adoption wish ${step+1} of 3</strong>
    <h3>${wish}</h3>
    <small>Café-born cats · ${rewards[step]} coins + rarity bonus</small>
    ${pages("guestPage",guestPageIndex,available.length,size)}
    ${offers||`<p>${empty}</p>`}
  </section>`;
}
function guestMission(tip){
  if(guestTab>=regularCount(s))return "";
  if(!tip)return '<p class="tipNote">All my missions are complete. Thanks for making the café a home!</p>';
  const {step,slot,title,text,goal,value,link,pay,ready}=tip;
  const shop=shopCategories.find(([key])=>key===link);
  const go=shop?btn("hintShop "+link,"Shop · "+shop[1]):link==="guests"?"":btn(link,({breed:"Breeding",album:"Album",cats:"My Cats",bayCoffee:"Coffee bar",roses:"Rose Garden"})[link]);
  return `<article class="tipNote">
    <strong>Mission ${step+1} of ${tipTrails[slot].length}</strong>
    <h3>${title}</h3><p>“${geneCopy(text)}”</p>
    <div class="taskline"><strong>${value} / ${goal}</strong>${price(pay)}
      <progress value="${value}" max="${goal}" aria-label="${title}"></progress></div>
    ${ready?btn("claimTip "+slot+" "+step,"Claim "+pay+" coins","primary"):go}</article>`;
}
const postcard=card=>postcardView(card,false);
function postcardView(card,expanded) {
  const guest=s.guests[card.guest],pinned=s.rail.includes(card.id);
  const photo=`<span class="mailPhoto">${portrait(card)}<strong>${label(card)}</strong>
    ${card.special?`<small>✦ ${escapeText(specialName(card))} ✦</small>`:""}</span>`;
  const stamp=`<span class="mailStamp" aria-hidden="true">${paw(card.special?"#ffe09a":"#fff7dd")}</span>`;
  const sender=guest?label(guest)+" · "+escapeText(guest.job):"Your friends by the harbor";
  const full=!pinned && s.rail.length>=3;
  return `<article class="postcard${card.special?" foil":""}">
    ${expanded?photo:btn("postcard "+card.id,photo,"mailPreview",false,'aria-label="Open postcard from '+label(card)+'"')}
    <section class="mailNote">
      <header><span>${card.special?"✦ Shiny edition":"Harbor post"}<small>№ ${String(card.id).padStart(4,"0")}</small></span>${stamp}</header>
      <p>${escapeText(card.text)}</p><cite>— ${sender}</cite>
      ${s.owned.includes("rail")?btn("rail "+card.id,pinned?"Take Down":full?"Rail full":"Display",pinned?"primary":"",full):""}
    </section></article>`;
}
function archivePostcards() {
  const pageSize=9,first=archivePage*pageSize,count=s.cards.length;
  if(!count)return "<p>Find a cat for a guest or give a special cat a home to receive your first postcard.</p>";
  const rail=s.owned.includes("rail")?`<p>Postcard Rail · ${s.rail.length} / 3 on display</p>`:"";
  return rail+pages("archivePage",archivePage,count,pageSize)+
    s.cards.slice(Math.max(0,count-first-pageSize),count-first).reverse().map(postcard).join("");
}
function readPostcard(id) {
  const card=s.cards.find(c=>c.id===id);
  if(!card)return;
  showDialog(detail,heading("Greetings from "+label(card),postcardView(card,true),"detailTitle"));
  detail.scrollTop=0;
}
function guestPage() {
  // All three guests have wishes from day one. Each regular adds a mission to that seat.
  const now=Date.now(),requests=activeGuests(s).map(id=>guestRequest(id,now));
  const tips=requests.map((_,slot)=>guestTip(s,slot));
  const tabs=requests.map(({guest,g,available},i)=>{
    const n=available.length;
    return btn("tip "+i,guestPortrait(guest)+`<span>${label(g)}${tips[i]?.ready?' <b title="Claim reward">✓</b>':""}
      <small>${n} ${n===1?"match":"matches"}</small></span>`,i===guestTab?"primary":"",false,'aria-pressed="'+(i===guestTab)+'"');
  }).join("");
  const archive=btn("archive",icon("guests")+"<span>Postcards<small>"+s.cards.length+"</small></span>",
    guestTab===3?"primary":"",false,'aria-pressed="'+(guestTab===3)+'"');
  const header='<div class="tabs tipTabs">'+tabs+archive+'</div>';
  if(guestTab===3)return heading("Postcards",header+archivePostcards());
  const request=requests[guestTab];
  return heading(regularCount(s)?"Guest missions & wishes":"Adoption wishes",header+
    `<div class="guestStory">${guestMission(tips[guestTab])}${missionWish(request)}</div>`+
    s.cards.filter(c=>c.guest===request.guest).map(postcard).join(""));
}
function inspectAward(index){
  if(!earnedAward(s,index)||trophySlots[index]?.row!==-1)return;
  const [name,desc]=achievements[index],at=s.awards[awardId(index)];
  const earned=crownAwards.filter(i=>earnedAward(s,i)),position=earned.indexOf(index);
  const step=(delta,label)=>{
    if(earned.length<2)return "";
    const next=earned[(position+delta+earned.length)%earned.length];
    return btn("inspectAward "+next,delta<0?"‹":"›","",false,
      'aria-label="'+label+' trophy" title="'+escapeText(achievements[next][0])+'"');
  };
  const viewer=window.harbor3D?`<canvas width="576" height="576" tabindex="0" role="img" aria-label="${name}. Drag or use arrow keys to turn, Home to reset."></canvas>
    <div class="turnAward"><button data-turn="-1" aria-label="Rotate left">↶</button>
    <button data-turn="0">Reset view</button><button data-turn="1" aria-label="Rotate right">↷</button></div>
    <small>Drag to turn and tilt</small>`:trophyArt(index);
  showDialog(detail,heading(name,`<section class="prizeStudy ${index===goldenNeko?"gilded":""}">
    <div class="prizeNav">${step(-1,"Previous")}<strong>✦ Crown trophy № ${awardId(index)} ✦</strong>${step(1,"Next")}</div>${viewer}
    <p>${desc}</p><small>Earned ${new Date(at).toLocaleDateString("en-US",{dateStyle:"long"})}</small>
    <button class="prizeMotion" type="button">Pause animation</button>
    </section>`,"detailTitle"));
  detail.scrollTop=0;
  const stage=detail.querySelector(".prizeStudy"),motion=stage.querySelector(".prizeMotion");
  motion.addEventListener("click",()=>{
    motion.textContent=stage.classList.toggle("paused")?"Play animation":"Pause animation";
  });
  window.harbor3D?.inspectTrophy(stage,index,s.reduced||matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function awardPage() {
  const values=progress(s),earnedTotal=awardCount(s);
  const display=placedTrophies(s).sort((a,b)=>a.row-b.row||a.col-b.col).map(t=>t.index);
  const tabs=[...achievementGroups,["On display",display]];
  const shelf=awardGroup===achievementGroups.length;
  const [title,indices]=tabs[awardGroup];
  const cards=indices.map(i=>{
    const [name,desc]=achievements[i],at=s.awards[awardId(i)],earned=earnedAward(s,i),amount=values[i];
    const secret=specialAward(i) && !earned;
    const legacy=i===16 && s.wonAt===null &&
      (s.previousAlbumWonAt!==undefined?previousAlbumSize:s.regularWonAt!==undefined?fields.length:s.v3WonAt!==undefined?baseFieldCount:0);
    const theme=awardTheme(i),inspect=earned&&trophySlots[i].row<0;
    const neko=i===whiteNeko||i===goldenNeko;
    const image=window.harbor3D?study("trophy-"+i)+(neko?"":awardArt(i,earned,legacy)):awardArt(i,earned,legacy);
    const status=secret?"Secret":earned?"✓ "+new Date(at).toLocaleDateString("en-US"):amount?Math.min(...amount)+"/"+amount[1]:"Locked";
    return `<div class="tile ${earned?"":"locked"}" data-award="${awardId(i)}" style="--medal:${theme.color}">
      ${inspect?btn("inspectAward "+i,image+"<span>Inspect ↻</span>","badge",false,'aria-label="Inspect '+name+'"'):
        `<div class="badge" aria-hidden="true">${image}</div>`}
      <strong>${secret?"???":name}</strong>
      <span>${secret?"Discover a hidden special cat.":legacy?"Completed the "+legacy+"-photo album.":geneCopy(desc)}</span>
      ${amount&&!earned&&!secret?`<progress value="${Math.min(...amount)}" max="${amount[1]}" aria-label="${name}"></progress>`:""}
      <small>№ ${awardId(i)} · ${status}</small></div>`;
  }).join("");
  const nav=tabs.map(([name,ids,shape,color],i)=>{
    const emblem=shape?svg("-13 -13 26 26",`<polygon points="${trophyShapes[shape].join(" ")}" fill="${color}" stroke="#42263a" stroke-width="1.5"/>`):icon("medal");
    const count=i===achievementGroups.length?ids.length:ids.filter(j=>earnedAward(s,j)).length+"/"+ids.length;
    return btn("awardsTab "+i,emblem+name+" <small>"+count+"</small>",i===awardGroup?"primary":"",false,'aria-pressed="'+(i===awardGroup)+'"');
  }).join("");
  return heading("Achievements · "+earnedTotal+"/"+achievements.length,`
    ${allAchievementsEarned(s)?'<div class="achievement-complete-summary">'+icon("medal")+'<strong>All achievements earned!</strong></div>':""}
    <div class="trophyBar">${icon("medal")}<div><strong>Trophy cabinet</strong><progress value="${earnedTotal}" max="${achievements.length}" aria-label="Achievements earned"></progress></div></div>
    <div class="tabs awardNav">${nav}</div>
    <h3 class="shelfTitle">${title}${shelf&&indices.length?" · Shelf order":""}</h3>
    ${cards?`<div class="grid awards cabinet">${cards}</div>`:earnedTotal?"<p>Tap the trophy in the banner to place it here.</p>":"<p>Your first trophy will appear here when you earn an achievement.</p>"}`);
}
function win() {
  return heading("You completed the album!",`<div class="center win">${paw("#d9a033")}
    <p>${s.born} kitten${s.born===1?"":"s"} born · ${s.adopted} adoption${s.adopted===1?"":"s"} · ${awardCount(s)}/${achievements.length} achievements</p>
    <div class="family">${fields.map(id=>coatPortrait(id)).join("")}${specialVariants.map(v=>portrait(s.specialCats[v.id])).join("")}</div>
    ${btn("album","View Album","primary")}${btn("close","Keep Playing")}</div>`);
}
function settings() {
  return heading("Settings",`<details class="instructions"><summary>How to play</summary>
    <p>Feed both parents and hold to pet each one. The heart opens Breeding. Choose Have a Kitten when both parents are ready.</p>
    <p>Select a cat, then open its profile from the bottom bar to view genes, move rooms or find a home.</p>
    ${window.harbor3D?"<p>Tap the floor to call your cat. Hold any cat to pet it. Tap your coins to open the shop. Drag on a narrow screen for a closer view. Tap Fit to see the whole café again. Drag in Portrait to rotate. The corner button hides the controls. Tap it again or press Escape to return.</p>":""}</details>
    <div class="product"><strong>Cat sounds</strong>${btn("voices",jukebox.voices()?"On ✓":"Off")}</div>
    ${window.harbor3D?`<div class="product"><label for="graphics"><strong>Graphics</strong></label>
      <select id="graphics">${Object.entries(graphicsProfiles).map(([name,{fps}])=>`<option value="${name}" ${name===graphics?"selected":""}>${name} · ${Number.isFinite(fps)?fps+" FPS":"Display rate"}</option>`).join("")}</select></div>`:""}
    <div class="product"><div><strong id="idleFpsLabel">Limit FPS when idle</strong>
      <small id="idleFpsHelp">Cap the café and garden at 30 FPS after ${idleDelayMs/1000} seconds without input.</small></div>
      ${btn("idleFps",limitIdleFps?"On ✓":"Off","",false,`role="switch" aria-checked="${limitIdleFps}" aria-labelledby="idleFpsLabel" aria-describedby="idleFpsHelp"`)}</div>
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
    ${s.hints && tip?`<p class="guide">Once ${catLabel(c)} grows up, pairing with ${escapeText(tip.partner)} improves your best chance from ${ordinaryPercent(tip.from)} to ${ordinaryPercent(tip.to)} per kitten.</p>`:""}
    <div class="actions">${btn("keep","Keep Kitten","primary")}
    ${options.map(({guest,step})=>btn("adopt "+c.id+" "+guest,"Adopt · "+label(s.guests[guest])+" · "+guestPay(c,step)+" coins")).join("")}
    ${btn("adopt "+c.id,"Find a Home · "+homePay(c)+" coins")}</div>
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
function confirmMove(c,guest,selling=false) {
  const step=guest===null?null:steps(s,guest);
  const error=adoptionError(s,c,Date.now(),guest,step);
  if(error) return notify(error);
  const pay=guest===null?homePay(c):guestPay(c,step);
  const breakdown=guest===null?"":`<p>${rewards[step]} coins + ${rarityBonus(c)} rarity bonus${c.special?" + "+guestSpecialBonus+" special bonus":""}</p>`;
  const receipt=breakdown+(c.special?"<p>✦ Includes a shiny postcard for your collection.</p>":"");
  const unique=inCafe(c)&&cafeCats(s).filter(p=>sameGenes(p.g,c.g)).length===1;
  confirmAction=()=>{
    if(!dispatch({type:"adopt",id:c.id,guest,step})) return notify("This offer is no longer available.");
    if((selling || c.special) && step!==2) notify(c.name+" found a home · +"+pay+" coins"+(c.special?" · ✦ Shiny postcard received":""));
  };
  if(selling) {
    const choices=offers(s,c).map(o=>({guest:o.guest,pay:guestPay(c,o.step)}));
    choices.push({guest:null,pay:homePay(c)});
    const options=choices.map(o=>btn("sell "+c.id+" "+(o.guest??"home"),
      (o.guest===null?"Find a home":label(s.guests[o.guest]))+" · "+o.pay+" coins",
      o.guest===guest?"ready":"",false,'aria-pressed="'+(o.guest===guest)+'"')).join("");
    showDialog(confirmBox,heading("Sell "+catLabel(c)+"?",
      (choices.length>1?'<div class="actions">'+options+'</div>':"")+
      receipt+
      (unique?"<p>This is the only cat with these genes in your café.</p>":"")+
      btn("confirm","Sell for "+pay+" coins","primary")+btn("close","Cancel"),"confirmTitle"));
    return;
  }
  showDialog(confirmBox,heading("Find a Home",`<p>Move ${catLabel(c)}${guest===null?"":" to "+label(s.guests[guest])} for ${pay} coins?</p>
    ${receipt}
    ${guest===null?offers(s,c).map(o=>btn("offer "+c.id+" "+o.guest,label(s.guests[o.guest])+" offers "+guestPay(c,o.step)+" coins")).join(""):""}
    ${unique?"<p>This is the only cat with these genes in your café.</p>":""}
    ${btn("confirm","Confirm Adoption","primary")}${btn("close","Cancel")}`,"confirmTitle"));
}
function selectCat(id) {
  const c=byId(s,id);
  if(!c||!inCafe(c)) return;
  cancelPet();
  if(roomOf(c)!==s.currentRoom) dispatch({type:"room",room:roomOf(c)});
  selected=id;
  window.harbor3D?.follow();
  profile();
  renderScene();
  advice();
}
function showVisit({cat,guest,fed,petted}) {
  const box=$("visitor"),visitor=s.guests[guest];
  const verb=fed && petted?"is petting and feeding":fed?"is feeding":"is petting";
  const here=roomOf(cat)===s.currentRoom;
  box.replaceChildren();
  if(panel.open) notify(visitor.name+" "+verb+" "+cat.name);
  else {
    box.innerHTML=`<div>${guestPortrait(guest)}<span><strong>${label(visitor)}</strong> ${verb} ${label(cat)}${here?"":" · Room "+roomOf(cat)}</span></div>`;
    observeStudies(box);
    if(here && cat.id===selected) careFeedback(petted?"love":"food",petted?"Purr…":"Yum!");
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
function announceAwards(awards) {
  if(!awards.length)return;
  s.pendingTrophies??=[];
  s.pendingTrophies.push(...awards.map(awardId));
  achievementChime();
  if(allAchievementsEarned(s))notify("All achievements earned!");
}
function renderPrize(){
  const banner=$("awardBanner"),id=s.pendingTrophies?.[0];
  const key=s.pendingTrophies?.join()||"";
  if(banner.dataset.queue===key)return;
  banner.dataset.queue=key;
  banner.replaceChildren();
  if(!id)return;
  const index=Number(id)-1,grand=trophySlots[index].row<0;
  const count=s.pendingTrophies.length;
  banner.innerHTML=`<button type="button" data-action="placePrize" aria-label="Place ${achievements[index][0]} in the cabinet">${trophyArt(index)}</button>
    <div><small>${grand?"Crown trophy":"Achievement unlocked"}${count>1?" · "+count+" waiting":""}</small>
    <strong>${achievements[index][0]}</strong><span>Tap the trophy to place it ${grand?"on top":"in the cabinet"}</span></div>`;
  if(window.harbor3D){
    const cup=document.createElement("canvas");
    cup.className="prizeCup";
    try{
      harbor3D.preview(cup,null,"trophy-"+index,0);
      banner.querySelector("button").replaceChildren(cup);
    }catch(error){console.warn("Using illustrated preview",error);}
  }
  placeNotice();
}
let prizeFlight=null;
function landingPoint(index,layer){
  const button=$("trophies"),r=button.getBoundingClientRect();
  const [x,y]=shelfPoint(index);
  const target=window.harbor3D?harbor3D.trophyPoint(index):[r.left+r.width*x/163,r.top+r.height*y/190];
  // Mirror the same cabinet when a dialog, garden or camera angle hides the wall.
  if(r.width && target[0]>8 && target[0]<innerWidth-8 && target[1]>8 && target[1]<innerHeight-8 &&
    !document.querySelector("dialog[open]") && !($("drawer").showPopover && $("drawer").matches(":popover-open")) &&
    document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.closest("#trophies"))return target;
  const preview=document.createElement("div");
  preview.className="prizeCabinet";
  preview.innerHTML=cabinetArt(placedTrophies(s),true);
  layer.append(preview);
  const rect=preview.firstChild.getBoundingClientRect();
  return [rect.left+rect.width*x/163,rect.top+rect.height*(y+26)/216];
}
// Advance only on painted frames. A slow WebGL frame must not consume the whole flight.
async function flyPrize(flight,cup,x,y,tx,ty,grand,reduced){
  let elapsed=0,previous;
  const duration=reduced?1100:1500;
  const draw=t=>{
    const u=t*t*(3-2*t);
    const arc=reduced?0:Math.sin(Math.PI*u);
    const cx=x+(tx-x)*u;
    const cy=y+(ty-y)*u-Math.min(120,innerHeight*.19,Math.max(0,Math.min(y,ty)-44))*arc;
    const shrink=Math.max(0,(u-.55)/.45);
    const scale=1+.28*arc-(grand?.56:.78)*shrink;
    cup.style.transform=`translate3d(${cx-32}px,${cy-32}px,0) rotate(${reduced?0:-14*Math.sin(2*Math.PI*u)}deg) scale(${scale})`;
  };
  draw(0);
  while(elapsed<duration){
    const now=await new Promise(requestAnimationFrame);
    if(flight.cancelled)return;
    if(previous!==undefined)elapsed+=Math.min(60,now-previous);
    previous=now;
    draw(Math.min(1,elapsed/duration));
  }
  await new Promise(requestAnimationFrame);
}
async function placePrize(button){
  const id=s.pendingTrophies?.[0];
  if(!id||prizeFlight)return;
  const state=s,index=Number(id)-1;
  const layer=$("prizeFlight"),banner=$("awardBanner");
  const rect=button.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2;
  const reduced=s.reduced||matchMedia("(prefers-reduced-motion: reduce)").matches;
  button.disabled=true;
  const flight=prizeFlight={};
  let landed=false,popover=false;
  try{
    // A top-layer popover keeps the cup above dialogs, but is optional.
    if(layer.showPopover){
      try{layer.showPopover();popover=layer.matches(":popover-open")}catch{}
    }
    if(!popover){
      layer.removeAttribute("popover");
      (button.closest("dialog[open]")||document.body).append(layer);
    }
    const [tx,ty]=landingPoint(index,layer);
    const cup=document.createElement("div");
    cup.className="flyingCup";
    const original=button.firstElementChild,copy=original.cloneNode(true);
    if(original instanceof HTMLCanvasElement)copy.getContext("2d").drawImage(original,0,0);
    cup.append(copy);
    layer.append(cup);
    banner.classList.add("placing");
    await flyPrize(flight,cup,x,y,tx,ty,trophySlots[index].row<0,reduced);
    if(flight.cancelled||!cup.isConnected)return;
    landed=true;
    const preview=layer.querySelector(".prizeCabinet");
    if(preview){
      cup.remove();
      preview.innerHTML=cabinetArt([...placedTrophies(s),{index,...trophySlots[index],...awardTheme(index)}],true);
    }
    if(!reduced && layer.animate){
      const flash=document.createElement("i");
      flash.style.left=tx+"px";flash.style.top=ty+"px";
      layer.append(flash);
      flight.animation=flash.animate([{opacity:1,transform:"scale(.5)"},{opacity:0,transform:"scale(1.7)"}],preview?350:200);
      await flight.animation.finished;
    }else if(preview){
      await new Promise(resolve=>setTimeout(resolve,350));
    }
  }catch(error){
    if(error.name!=="AbortError")console.warn("Trophy animation unavailable",error);
  }finally{
    if(flight===prizeFlight){
      prizeFlight=null;
      if(popover)layer.hidePopover();
      else{
        layer.setAttribute("popover","manual");
        document.body.append(layer);
      }
      button.disabled=false;
      layer.replaceChildren();
      banner.classList.remove("placing");
      if(landed && !flight.cancelled && s===state && s.pendingTrophies?.[0]===id){
        s.pendingTrophies.shift();
        save();
        renderCabinet();
        if(!$("greenhouse").open)paintScene();
        renderPrize();
        if(panel.open && screen==="awards")renderPanel();
      }
    }
  }
}
function dispatch(action,petHold=false) {
  const result=activity.perform(s,action,Date.now(),petHold);
  if(!result) return false;
  const {type,id,key,guest,step}=action;
  if(type==="care"||type==="breed") jukebox.cue(key||type);
  if(!["room","move","moveCats","hints","ball","ballColor","sky","decorate","journal","forget","rail"].includes(type)) bestCache=null;
  if(["room","move","moveCats","adopt","ball"].includes(type)) {
    cancelPet();
    stopScene();
  }
  if(type==="room" || type==="move") selected=type==="move"?id:roomCats(s)[0]?.id;
  if(type==="garden" && key==="release"){
    selected=id;
    s.currentRoom=roomOf(byId(s,id));
  }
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
  if(type==="buy" && [...regularUpgrades,"coffee1","coffee2"].includes(key)) runGuestTimers=guestTimers(s,Date.now());
  if(result.visit?.petted) petSteps.delete(result.visit.cat.id);
  if(type==="kit" || type==="pairCare") for(const c of s.cats) if(c.love) petSteps.delete(c.id);
  if(type==="kit") notify("All cats have been fed and petted.");
  if(type==="buy" && key==="room") notify(roomName(s.roomCount)+" is open!");
  announceAwards(result.awards);
  save();
  render();
  if(type==="buy"&&key==="garden") GardenUI.unlock();
  if(type==="buy" && key==="finder") {
    notify("Coat Finder unlocked");
    if(s.hints && s.target===null) openPanel("breed");
  }
  if(result.visit) showVisit(result.visit);
  if(type==="gardenBirth"){
    const {cat,fresh}=result.babies[0];
    notify("Rose Garden · "+(cat.special?"★ "+specialName(cat)+" · ":"")+cat.name+" joined the nursery"+(fresh?" · New coat!":""));
    jukebox.cue("breed");
  }
  if(result.matched) notify(s.targetSticky?"A kitten matches your breeding goal!":"You reached your breeding goal!");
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
  if(prizeFlight){
    prizeFlight.cancelled=true;
    prizeFlight.animation?.cancel();
  }
  s=data;
  GardenUI.reset();
  backfillAchievements(s,Date.now());
  runGuestTimers=guestTimers(s,Date.now());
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
  sortCats="name";showAllGenes=false;catPages={};
  albumPage=awardGroup=color=guestTab=archivePage=guestPageIndex=0;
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
    const {version,previewOnly}=JSON.parse(raw)??{};
    if(previewOnly && !previewId) return notify("This test save requires a local or PR preview.");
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
  if($("greenhouse").open||$("drawer").matches(":popover-open"))return;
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
    catPages={};
    renderPanel();
  }
});
document.addEventListener("change",e=>{
  const input=e.target;
  if(input.id==="graphics"&&Object.hasOwn(graphicsProfiles,input.value)){
    graphics=input.value;
    harbor3D.setGraphics(graphicsProfiles[graphics]);
    paintScene();
    try { storage?.setItem(graphicsKey,graphics); } catch { /* Session only. */ }
    return;
  }
  if(input.id==="albumColor"){color=Number(input.value);albumPage=-1;renderPanel();}
  if(input.id==="sortCats"){sortCats=input.value;catPages={};renderPanel();}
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
    catPages={};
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
  if(event.detail>1 && ["claimTip","sell","lockCat","adopt","confirm","buy","buyAlbum","keep"].includes(type)) return;
  switch(type) {
    case "toy": {
      const reason=activity.tapToy(s,Date.now(),key);
      if(reason)notify(reason);
      paintScene();
      break;
    }
    case "quiet": {
      const quiet=document.body.classList.toggle("quiet");
      $("hideUI").setAttribute("aria-pressed",String(quiet));
      $("hideUI").title=quiet?"Show controls":"Hide controls";
      $("hideUI").setAttribute("aria-label",$("hideUI").title);
      break;
    }
    case "roses": GardenUI.open();break;
    case "rose": GardenUI.handle(key,extra);break;
    case "guests": {
      const tips=regulars(s).map((_,i)=>guestTip(s,i));
      guestTab=tips.find(t=>t?.ready)?.slot??(guestTab===3?0:guestTab);
      guestPageIndex=0;
      openPanel("guests");break;
    }
    case "tip":
      if(!Number.isInteger(id)||id<0||id>=3)break;
      guestTab=id;guestPageIndex=0;openPanel("guests");break;
    case "shopGene": {
      const offer=missingGeneOffer(s);
      if(offer)selectedSex[offer.key]=offer.sex;
      openPanel("shop");
      panel.querySelector(".genePick")?.scrollIntoView({block:"center"});
      break;
    }
    case "hintShop":openPanel("shop",key);break;
    case "claimTip": {
      const tip=guestTip(s,id);
      if(tip && dispatch({type,slot:id,step:Number(extra)})){
        achievementChime();notify("+"+tip.pay+" coins");
      }
      break;
    }
    case "bayCoffee": BayUI.open();break;
    case "bayAction": BayUI.handle(key,extra);break;
    case "voices":
      jukebox.toggleCats();jukebox.voice(byId(s,selected));renderPanel();break;
    case "idleFps":
      limitIdleFps=!limitIdleFps;
      try { storage?.setItem(idleFpsKey,String(limitIdleFps)); } catch { /* Session only. */ }
      wakeScene();
      nextSceneTime=0;
      renderPanel();
      break;
    case "signature":{
      const c=byId(s,selected),now=Date.now();
      if(!c||s.reduced)break;
      if(!c.special||activity.busy(c.id,now)||activity.actions.has(c.id)&&activity.actions.get(c.id).type!=="moment"){
        notify("Try again when your cat is free.");break;
      }
      activity.actions.set(c.id,{type:"moment",kind:signatures[c.special][1],start:activity.time,until:activity.time+4400});
      panel.close();window.harbor3D?.closeup(false);break;
    }
    case "passport": openPanel("passport");break;
    case "music": jukebox.toggle();renderRoomNav();break;
    case "zoom": harbor3D.closeup(!$("scene").classList.contains("closeup")); break;
    case "turn": harbor3D.turn(id*.22);break;
    case "capture": harbor3D.snapshot();break;
    case "close": button.closest("dialog").close(); break;
    case "cats": case "breed": case "shop": case "album":
    case "settings": case "cosmetics": case "win": openPanel(type); break;
    case "parentStep": {
      const picker=button.closest(".parentPicker").querySelector("select");
      const count=picker.options.length-1;
      if(!count)break;
      const direction=Number(extra);
      // Skip the empty option. Reuse the dropdown's normal change handler.
      picker.selectedIndex=picker.selectedIndex===0?(direction<0?count:1):
        1+(picker.selectedIndex-1+direction+count)%count;
      picker.dispatchEvent(new Event("change",{bubbles:true}));
      break;
    }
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
      if(!s.owned.includes("finder") || !s.hints || s.target!==null) break;
      const match=discoveryPair(s,Date.now());
      if(!match){notify("No available adult pair. Let resting cats recover first.");break;}
      pair=[match.a.id,match.b.id];
      renderPanel();
      notify(match.a.name+" + "+match.b.name+" · "+ordinaryPercent(match.count)+" new regular coat chance");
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
    case "archive": guestTab=3;archivePage=0;openPanel("guests");break;
    case "guestPage": guestPageIndex=id;renderPanel();break;
    case "archivePage": archivePage=id;renderPanel();break;
    case "forecastPage": forecastPage=id;renderPanel();break;
    case "catPage": catPages[key]=Number(extra);renderPanel();break;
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
    case "clearAll": filters=emptyFilters();catPages={};renderPanel();break;
    case "clearGenes": filters.genes=variants.map(()=>[]);catPages={};renderPanel();break;
    case "gene": {
      const row=filters.genes[id];
      filters.genes[id]=row.includes(extra)?row.filter(p=>p!==extra):[...row,extra];
      catPages={};renderPanel();break;
    }
    case "shopTab": shopTab=key;renderPanel();panel.scrollTop=0;break;
    case "placePrize": if(event.detail<2)placePrize(button);break;
    case "inspectAward": inspectAward(id);break;
    case "awards":
      awardGroup=button.id==="trophies"&&placedTrophies(s).length?achievementGroups.length:0;
      openPanel("awards");break;
    case "awardsTab": awardGroup=id;renderPanel();panel.scrollTop=0;break;
    case "albumPage": albumPage=id;renderPanel();panel.scrollTop=0;break;
    case "buy":
      if(lastBuy?.key===key && performance.now()-lastBuy.time<350) break;
      lastBuy={key,time:performance.now()};
      dispatch({type,key,sex:selectedSex[key]||suggestedSex(s),room:Number(extra)});
      break;
    case "renameCat": {
      const c=byId(s,id);
      if(!c) break;
      askName(c);
      break;
    }
    case "postcard": readPostcard(id);break;
    case "rail":
      if(dispatch({type,id}) && detail.open)readPostcard(id);
      break;
    case "hints": case "decorate": case "ball": case "ballColor": case "kit": case "sky":
    case "lockCat": case "forget": dispatch({type,key,id});break;
    case "sell": {
      const c=byId(s,id);
      if(c) confirmMove(c,extra==="home"?null:Number(extra),true);
      break;
    }
    case "offer": confirmMove(byId(s,id),Number(extra));break;
    case "adopt": confirmMove(byId(s,id),extra===undefined?null:Number(extra));break;
    case "keep": nextBirth();break;
    case "confirm": confirmBox.close();confirmAction();break;
    case "export": download(JSON.stringify(s,null,2),s.previewOnly?"kitties-preview.json":"kitties-v6.json");break;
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
  window.GardenUI?.tick();
  if(window.GardenUI?.preview())return;
  const now=Date.now();
  if(!document.hidden && !detail.open && !confirmBox.open && (!panel.open || screen==="breed") &&
    s.owned.includes("regulars")) {
    runGuestTimers(now,slot=>s.cats.some(c=>inCafe(c)&&missingCare(c)) && dispatch({type:"visit",slot}));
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
// Save just the visible coat, accessory and pose. Album silhouettes and old
// postcards can be rendered even when the original cat has left the café.
function coatPortrait(coat,wear="",special="",id=1){
  if(!window.harbor3D)return cat(coat,wear,true,special);
  return `<span class="modelPortrait cat${special?" special-cat-art":""}"><canvas aria-hidden="true" data-study="portrait" data-angle="-.24"
    data-coat="${coat}" data-wear="${escapeText(wear)}" data-special="${escapeText(special)}" data-side="${id%2}"></canvas></span>`;
}
function guestPortrait(id){
  return window.harbor3D?study("guest-"+id%3,-.13,"modelPortrait guestPortrait"):visitorPortrait(id);
}
function studyCat(key){
  if(key.startsWith("cat-"))return byId(s,Number(key.slice(4)));
  if(Object.hasOwn(bases,key)){
    const sex=selectedSex[key]||suggestedSex(s);
    return {name:key,sex,g:genesForSex(shopGenes(s,key),sex),id:1};
  }
  if(key==="bow"||key==="scarf"){
    const model=s.cats.find(c=>c.wear===key)||byId(s,selected)||s.cats[0];
    if(model)return {...model,wear:key};
  }
}
function flatStudy(key){
  const c=studyCat(key);
  if(c)return cat(field(c.g,c.sex),c.wear,true,c.special);
  if(key.startsWith("guest-"))return visitorPortrait(Number(key.slice(6)));
  if(key.startsWith("room-"))return roomArt(Number(key.slice(5)));
  if(key.startsWith("trophy-"))return trophyArt(Number(key.slice(7)));
  if(key==="ball")return yarn(0);
  if(key==="finder")return icon("album");
  if(projects.includes(key))return projectArt(key);
  return icon(key==="tray"?"mad":"shop");
}
function study(key,angle=0,cls="studyArt"){
  const image=window.harbor3D?`<canvas aria-hidden="true" data-study="${key}" data-angle="${angle}"></canvas>`:flatStudy(key);
  return `<span class="${cls}">${image}</span>`;
}
// Limit GPU readbacks per frame, especially when scrolling the full album.
const queuedStudies=new Set();
let studyFrame;
function observeStudies(root){
  root.querySelectorAll("[data-study]").forEach(el=>studyObserver.observe(el));
}
function forgetStudies(root){
  root.querySelectorAll("[data-study]").forEach(el=>{
    studyObserver.unobserve(el);
    queuedStudies.delete(el);
  });
}
function drawVisibleStudies(){
  const start=performance.now();
  for(const canvas of queuedStudies){
    queuedStudies.delete(canvas);
    studyObserver.unobserve(canvas);
    if(canvas.isConnected)drawStudy(canvas);
    if(performance.now()-start>8)break;
  }
  studyFrame=queuedStudies.size?requestAnimationFrame(drawVisibleStudies):null;
}
const studyObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    const canvas=entry.target;
    if(entry.isIntersecting&&canvas.isConnected)queuedStudies.add(canvas);
    else queuedStudies.delete(canvas);
  }
  if(!studyFrame&&queuedStudies.size)studyFrame=requestAnimationFrame(drawVisibleStudies);
},{rootMargin:"50px"});
function drawStudy(canvas){
  const {study:key,angle,coat,wear,special,side}=canvas.dataset;
  const model=key==="portrait"?{coatId:Number(coat),wear,special,id:Number(side)}:studyCat(key);
  try{
    harbor3D.preview(canvas,model,key,Number(angle));
    canvas.parentElement.classList.add("loaded");
  }catch(e){
    canvas.parentElement.innerHTML=key==="portrait"?cat(Number(coat),wear,true,special):flatStudy(key);
    console.warn("Using illustrated preview",e);
  }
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
for(const dialog of [panel,detail,confirmBox]){
  dialog.addEventListener("close",()=>{
    if(!dialog.open)forgetStudies(dialog);
  });
}

render();
startScene();
if(previewId==="local"){
  document.title+=" · Local preview";
  const tools=document.createElement("script");
  tools.src="preview-tools.js?v=album500";
  tools.onerror=()=>notify("Developer tools unavailable. Open dev.html in the project folder.");
  document.head.append(tools);
}
