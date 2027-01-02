"use strict";

window.GardenUI=(()=>{
  const room=$("greenhouse"),view=$("gardenView"),overlay=$("gardenHUD");
  let preview=false,openTimer;
  let timer=Garden.timer(),nursery=false,section="members",pageIndex=0,query="",focus=0;
  let time=0,last=0,guests=[],partners=[],nurseryPage=0;
  const button=(key,title,style="",disabled=false)=>btn("rose "+key,title,style,disabled);
  const roster=()=>s.garden.members.map(id=>byId(s,id));
  const nurseryCount=()=>(s.garden?.nursery.length||0)+"/"+Garden.nurseryCapacity(s);
  function livePairs(){
    const now=Date.now();
    return Garden.pairs(s,now,id=>activity.busy(id,now),timer.turn);
  }
  function coatChances(odds){
    const discovery=odds.missing.length?odds.newRate/100+"% chance of a special coat missing from your album":"All special coats collected";
    const well=odds.redirect?`<br>Wishing Well ${odds.redirect===.5?"II":"I"} · ${odds.redirect*100}% chance to replace a repeat special with a missing one.`:"";
    return `<p><strong>Garden kittens · ${odds.rate/100}% chance of a special coat</strong><br>${discovery}.${well}</p>`;
  }
  function shop(){
    const preview=!s.garden?button("tour","Visit the garden gate","tour"):"";
    return `<section class="roseBanner"><div class="overline">120 coat photos · Endgame</div>
      <h3>Room for ${Garden.capacity(s)} adults</h3><p>Invite adults, fill their bowls and hearts, then let them choose a partner.
      Each ready pair has a ${Garden.chance(s)*100}% chance every 30 seconds. At most one kitten arrives per round.</p>
      ${coatChances(specialOdds(s,true))}
      <p><strong>Nursery · ${nurseryCount()} beds occupied</strong><br>Only Take home uses a café space. Births stop when all beds are occupied.</p>
      <small>Active while you play in the café or garden. No offline births or automatic adoptions.</small>${preview}</section>`+
      stock(Garden.upgrades.filter(k=>k!=="garden"||!room.open));
  }
  // No garden models or guest data are needed on the locked side of the gate.
  function gateArt(){
    const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
    const bars=repeat(8,i=>{
      const x=220+38*i,y=130+Math.round(115*((500-x)/280)**2);
      return `<path d="M${x} 752V${y}" stroke="#263b40" stroke-width="9"/>
        <path d="M${x} ${y-32}l-9 24 9 13 9-13Z" fill="url(#brass)"/>
        <circle cx="${x}" cy="662" r="7" fill="#edb962"/>`;
    });
    const vine=repeat(26,i=>{
      const y=748-i*23,x=150+48*Math.cos(i*.52);
      return `<g transform="translate(${x} ${y}) rotate(${i%2?25:150})">
        <path d="M0 0Q20-46 77 0Q32 37 0 0" fill="${['#2a594b','#487452','#25483f'][i%3]}"/>
        <path d="M0 0L63 -2" stroke="#92ae67" stroke-width="2"/>
        ${i%3===0?'<use href="#gateBloom"/>':''}</g>`;
    });
    return `<svg class="gateArt" aria-hidden="true" viewBox="0 0 1000 800">
      <defs>
        <linearGradient id="brass" x2="0" y2="1"><stop stop-color="#fff5a6"/><stop offset="1" stop-color="#b46532"/></linearGradient>
        <radialGradient id="lampGlow"><stop stop-color="#fff7a4"/><stop offset="1" stop-color="#ffd689" stop-opacity="0"/></radialGradient>
        <g id="gateBloom">
          <circle r="30" fill="#a73154"/>
          ${repeat(5,i=>`<ellipse cy="-15" rx="19" ry="15" transform="rotate(${i*72})" fill="#e9566a" stroke="#ff9a89" stroke-width="3"/>`)}
          <path d="M-16-5Q3-29 17-5T-13 12Q-21-9 5-6L-2 3" fill="#b03050" stroke="#ffac94" stroke-width="5"/>
        </g>
        <g id="gateLeaf">
          ${bars}
          <path d="M200 741H492V129Q356 129 200 262ZM200 299Q354 168 492 168M200 662H492" fill="none" stroke="#20343b" stroke-width="14"/>
          <path d="M200 255Q356 122 492 122M200 734H492" fill="none" stroke="url(#brass)" stroke-width="4"/>
          <path d="M489 402C350 370 303 190 424 215C495 230 441 308 406 270C392 250 420 237 426 253M322 293Q365 387 482 414M220 650C255 490 440 547 370 621C321 674 274 590 328 591M490 648Q423 526 331 537" stroke="#254047" stroke-width="10" fill="none" stroke-linecap="round"/>
          <circle cx="418" cy="256" r="11" fill="url(#brass)"/>
        </g>
        <g id="gatePost">
          <rect x="95" y="215" width="115" height="550" fill="#90585a"/>
          <rect x="95" y="215" width="79" height="550" fill="#da8e70"/>
          <path d="M72 235H230L206 202H96Z" fill="#ffca88"/>
          <rect x="70" y="232" width="162" height="18" rx="7" fill="#81494d"/>
          <circle cx="151" cy="150" r="107" fill="url(#lampGlow)"/>
          <path d="M151 64L100 117H202ZM115 120H187L175 194H127Z" stroke="#354242" stroke-width="9" fill="#ffe999"/>
          <path d="M151 121V195M111 197H191" stroke="#354242" stroke-width="9"/>
          ${vine}
        </g>
      </defs>
      <ellipse cx="500" cy="758" rx="475" ry="33" fill="#172333" opacity=".38"/>
      <g class="gateWings" fill="#ffdd8a" stroke="#632d4d" stroke-width="3">
        <path d="M0 0Q-39-55-29-12Q-28-4-17-2Q-22 22 0 0M0 0Q39-55 29-12Q28-4 17-2Q22 22 0 0"/>
      </g>
      <g class="leftDoor"><use href="#gateLeaf"/></g>
      <g class="rightDoor"><use href="#gateLeaf" transform="translate(1000) scale(-1 1)"/></g>
      <use href="#gatePost"/><use href="#gatePost" transform="translate(1000) scale(-1 1)"/>
    </svg>`;
  }
  function showGate(opening){
    const {photos,cost}=purchase(s,"garden");
    const petals=Array.from({length:14},(_,i)=>`<i style="left:${(i*37)%99}%;top:${i*23%100}%;animation-delay:-${i*1.7}s"></i>`).join("");
    room.insertAdjacentHTML("beforeend",`<div id="roseGate" class="${opening?"opening":s.reduced?"still":""}">
      <div class="gateSky"></div>${gateArt()}${petals}
      <div class="gateSign">
        <span aria-hidden="true" class="gateLock"></span>
        <strong>Rose Garden</strong>
        ${opening?"Welcome in":`<span>${Math.min(photos,total(s))}/${photos} coat photos · ${price(cost)}</span>`}
      </div>
      ${opening?button("skip","Skip"):button("home","‹ Shop")}
    </div>`);
    $("roseGate").querySelector("button").focus();
  }
  function tour(){
    if(s.garden||room.open)return;
    preview=true;
    panel.close();cancelPet();stopScene();room.showModal();showGate(false);
  }
  function finishOpening(){
    clearTimeout(openTimer);
    $("roseGate")?.remove();
    overlay.inert=false;
    view.classList.remove("enterGarden");
    if(room.open)overlay.querySelector(".primary")?.focus();
  }
  function unlock(){
    open(true);
    jukebox.cue("garden");
    if(s.reduced||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    overlay.inert=true;
    showGate(true);
    view.classList.add("enterGarden");
    openTimer=setTimeout(finishOpening,3000);
  }
  function open(firstVisit=false){
    if(!s.garden)return;
    if(panel.open)panel.close();
    cancelPet();stopScene();
    nursery=false;nurseryPage=0;focus=0;last=0;time=0;
    room.showModal();placeNotice();hud();
    if(!firstVisit&&!s.garden.members.length)manage(s.garden.nursery.length?"nursery":"members");
  }
  room.addEventListener("close",()=>{
    if(room.open)return;
    window.harbor3D?.leaveGarden();
    view.replaceChildren();overlay.replaceChildren();
    const touring=preview;
    finishOpening();
    preview=false;placeNotice();render();
    if(touring){openPanel("shop");shopTab="garden";renderPanel();}
  });
  function manage(tab,id=0){
    section=tab;query="";pageIndex=0;focus=id;
    openPanel("roses");
  }
  function card(c){
    const g=s.garden,inGarden=g.members.includes(c.id),baby=g.nursery.includes(c.id);
    const parents=c.parents.map(p=>byId(s,p.id)).map(c=>c?catLabel(c):"Moved out").join(" × ");
    let action="";
    if(baby)action=button("release "+c.id,"Take home","primary",!free(s))+btn("adopt "+c.id,"Find a home","",!!c.locked);
    else if(inGarden){
      if(!c.food)action+=button("food "+c.id,"Feed");
      if(!c.love)action+=button("love "+c.id,"Pet");
      action+=button("leave "+c.id,"Remove");
    }else action=button("join "+c.id,"Invite","primary",g.members.length>=Garden.capacity(s));
    return `<article class="roseGuest">${portrait(c,true)}<div><b>${catLabel(c)}</b> · ${sex(c)}
      <small>${description(field(c.g,c.sex))} · ${baby?"Nursery":"Room "+roomOf(c)}</small>
      ${baby&&!free(s)?"<small>Café full · Free a space or add a room to take home.</small>":""}
      ${geneRow(c,true)}${baby?"<small>"+parents+"</small>":status(c)}
      <small>${ageTag(c)}</small></div><div class="roseActions">${action}</div></article>`;
  }
  function page(){
    const g=s.garden,limit=Garden.capacity(s),members=roster();
    const tabs=`<div class="tabs">${[["members","Guests "+members.length+"/"+limit],["nursery","Nursery "+nurseryCount()],["shop","Upgrades"]].map(([key,title])=>button("tab "+key,title,section===key?"primary":"")).join("")}</div>`;
    if(section==="shop")return heading("Garden upgrades",tabs+price(s.coins)+shop());
    if(focus){
      const c=byId(s,focus);
      if(c&&(g.members.includes(focus)||g.nursery.includes(focus)))return heading(section==="nursery"?"Nursery":"Garden guest",card(c)+button("tab "+section,"View all"));
      focus=0;
    }
    const babies=section==="nursery";
    let header,choices;
    if(babies){
      header=`<p>${g.born} born here · ${free(s)} free café spaces</p>
        <p>Cats stay here even after growing up. Choose Take home to move one into the café.</p>
        ${Garden.hasSpace(s)?"":'<p><strong>Nursery full.</strong> Free a bed to resume garden births.</p>'}
        ${!s.owned.includes("nursery12")?button("tab shop","Expand nursery"):""}`;
      choices=g.nursery.map(id=>byId(s,id));
    }else{
      const pairs=livePairs(),odds=specialOdds(s,true);
      header=`<p>Guests keep their café seats. Invite at least one adult of each sex. Both need food, affection and time to rest after a birth.</p>
        ${s.owned.includes("kit")?btn("kit","Care for all","",!activity.kitReady(s,Date.now())):""}
        ${members.length?'<div class="roseGrid">'+members.map(card).join("")+'</div>':""}
        ${pairs.length?'<h3>Ready pairs</h3>'+pairs.map(({a,b})=>'<div>'+catLabel(a)+' × '+catLabel(b)+' · '+ordinaryPercent(Garden.missingOdds(s,a,b),1,odds.rate)+' chance of a new regular coat</div>').join("")+coatChances(odds):""}
        <h3>Invite from the café</h3>${members.length===limit?"<p>Garden full. Remove a guest or expand the garden.</p>":""}
        <input id="roseQuery" placeholder="Search by name or coat" aria-label="Search by name or coat" value="${escapeText(query)}">`;
      choices=breedingCandidates(s,Date.now()).filter(c=>!g.members.includes(c.id)&&
        (c.name+" "+description(field(c.g,c.sex))).toLowerCase().includes(query.trim().toLowerCase()));
    }
    pageIndex=Math.max(0,Math.min(pageIndex,Math.ceil(choices.length/8)-1));
    const list=choices.slice(pageIndex*8,pageIndex*8+8);
    const paging=choices.length<=8?"":'<div class="tabs">'+button("page "+(pageIndex-1),"Previous","",!pageIndex)+
      (pageIndex+1)+" / "+Math.ceil(choices.length/8)+button("page "+(pageIndex+1),"Next","",(pageIndex+1)*8>=choices.length)+"</div>";
    return heading(babies?"Nursery":"Rose Garden",tabs+header+paging+(list.length?'<div class="roseGrid">'+list.map(card).join("")+'</div>':babies?"The first garden kitten will rest here.":"No matching adults.")+paging);
  }
  panel.addEventListener("input",e=>{
    if(e.target.id!=="roseQuery")return;
    query=e.target.value;pageIndex=0;
    const pos=e.target.selectionStart;
    renderPanel();$("roseQuery").setSelectionRange(pos,pos);
  });
  function handle(key,value){
    const id=Number(value);
    switch(key){
      case "skip":finishOpening();return;
      case "tour":tour();return;
      case "home":room.close();return;
      case "toggle":nursery=!nursery;nurseryPage=0;hud();return;
      case "next":nurseryPage++;hud();return;
      case "tab":manage(value);return;
      case "inspect":manage(nursery?"nursery":"members",id);return;
      case "page":pageIndex=id;renderPanel();return;
      case "food":case "love":
        if(!dispatch({type:"care",key,id}))notify("Finishing care · try again in a moment");
        else if(key==="love")petSteps.delete(id);
        return;
      case "release":
        if(dispatch({type:"garden",key,id})){
          const c=byId(s,id);
          notify(c.name+" moved to "+roomName(roomOf(c)));
        }
        return;
      case "join":case "leave":case "pause":
        dispatch({type:"garden",key,id});return;
    }
  }
  function refreshPairs(){
    partners=livePairs();
    const g=s.garden;
    const reason=g.paused?"Paused":!Garden.hasSpace(s)?"Nursery full · "+nurseryCount():!g.members.length?"Invite your first guests":
      !partners.length?"No ready pairs":partners.length+(partners.length===1?" ready pair · ":" ready pairs · ")+Math.round(Garden.chance(s)*100)+"% per pair";
    $("roseStatus").textContent=reason+(partners.length&&!g.paused?" · "+timer.seconds+"s":"");
    $("roseMeter").hidden=!partners.length||g.paused;
    $("roseMeter").value=30-timer.seconds;
  }
  function hud(){
    if(preview)return;
    const g=s.garden;
    const pages=Math.max(1,Math.ceil(g.nursery.length/12));
    nurseryPage%=pages;
    guests=nursery?g.nursery.slice(nurseryPage*12,nurseryPage*12+12).map(id=>byId(s,id)):roster();
    const text=nursery?"Nursery "+nurseryCount():"Rose Garden";
    overlay.innerHTML=`<div class="gardenTop">${button("home","‹ Café")}<strong>${text}</strong>
      ${button("toggle",nursery?"Garden":"Nursery · "+nurseryCount())}</div>
      <div id="gardenTags">${guests.map(c=>btn("rose inspect "+c.id,(window.harbor3D?"":portrait(c,true))+"<span>"+catLabel(c)+"</span>","roseTag",false,'id="roseCat'+c.id+'"')).join("")}</div>
      ${guests.length?"":'<div class="roseEmpty">'+(nursery?"Your first garden kitten will rest here.":"Invite two adults to the garden.")+"</div>"}
      <div class="gardenDock"><div><div id="roseStatus"></div><progress id="roseMeter" max="30" aria-label="Garden round"></progress></div>
        <div class="tabs">${button("tab "+(nursery?"nursery":"members"),nursery?"Manage nursery":"Guests · "+g.members.length+"/"+Garden.capacity(s),"primary")}
        ${nursery&&pages>1?button("next","Page "+(nurseryPage+1)+"/"+pages):""}
        ${button("pause",g.paused?"Resume":"Pause")}${button("tab shop","Upgrades")}</div></div>`;
    refreshPairs();
  }
  function tick(){
    const g=s.garden;
    const playing=g&&!g.paused&&!document.hidden&&!panel.open&&!detail.open&&!confirmBox.open&&
      !holding&&Garden.hasSpace(s)&&g.members.length>=2;
    const turn=timer.turn;
    if(timer.update(performance.now(),playing)){
      if(!dispatch({type:"gardenBirth",turn})&&room.open&&partners.length)notify("No kitten this round · another chance in 30s");
    }
    if(room.open&&!preview&&!panel.open)refreshPairs();
  }
  function frame(now){
    if(preview)return;
    if(last&&!s.reduced)time+=Math.min(.1,(now-last)/1000);
    last=now;
    window.harbor3D?.drawGarden(view,guests,partners,nursery,s,time);
  }
  return {open,unlock,shop,hud,page,handle,tick,frame,preview:()=>!!preview,reset:()=>{timer=Garden.timer();}};
})();
