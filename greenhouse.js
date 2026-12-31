"use strict";

window.GardenUI=(()=>{
  const room=$("greenhouse"),view=$("gardenView"),overlay=$("gardenHUD");
  let demo=null;
  let timer=Garden.timer(),nursery=false,section="members",pageIndex=0,query="",focus=0;
  let time=0,last=0,guests=[],partners=[],nurseryPage=0;
  const button=(key,title,style="",disabled=false)=>btn("rose "+key,title,style,disabled);
  const roster=()=>s.garden.members.map(id=>byId(s,id));
  function livePairs(){
    const now=Date.now();
    return Garden.pairs(s,now,id=>activity.busy(id,now),timer.turn);
  }
  function shop(){
    const preview=!s.garden?button("tour","Tour the finished garden","tour"):"";
    return `<section class="roseBanner"><div class="overline">120 coat photos · Endgame</div>
      <h3>A glasshouse for two</h3><p>Invite adults, fill their bowls and hearts, then let them choose a partner.
      Each ready pair has a 15% chance every 30 seconds. At most one kitten arrives per round.</p>
      <small>Active while you play in the café or garden. No offline births or automatic adoptions.</small>${preview}</section>`+
      Garden.upgrades.filter(k=>k!=="garden"||!room.open).map(product).join("");
  }
  function tour(){
    if(s.garden||room.open)return;
    const grown=adults(s,Date.now());
    const a=grown.find(c=>c.sex==="male"),b=grown.find(c=>c.sex==="female");
    guests=[a,b,...grown.filter(c=>c!==a&&c!==b).slice(0,2)];
    partners=[{a,b}];
    demo={owned:Garden.upgrades,reduced:s.reduced,garden:{paused:false}};
    time=last=0;nursery=false;
    panel.close();cancelPet();stopScene();room.showModal();hud();
  }
  function open(){
    if(!s.garden)return;
    if(panel.open)panel.close();
    cancelPet();stopScene();
    nursery=false;nurseryPage=0;focus=0;last=0;time=0;
    room.showModal();placeNotice();hud();
    if(!s.garden.members.length)manage("members");
  }
  room.addEventListener("close",()=>{
    if(room.open)return;
    window.harbor3D?.leaveGarden();
    view.replaceChildren();overlay.replaceChildren();
    const touring=!!demo;
    demo=null;placeNotice();render();
    if(touring){openPanel("shop");shopTab="garden";renderPanel();}
  });
  function manage(tab,id=0){
    section=tab;query="";pageIndex=0;focus=id;
    openPanel("roses");
  }
  function card(c){
    const g=s.garden,inGarden=g.members.includes(c.id),baby=g.nursery.includes(c.id);
    const parents=c.parents.map(p=>byId(s,p.id)).map(c=>c?label(c):"Moved out").join(" × ");
    let action="";
    if(baby)action=button("release "+c.id,"Take home","primary")+btn("adopt "+c.id,"Find a home","",!!c.locked);
    else if(inGarden){
      if(!c.food)action+=button("food "+c.id,"Feed");
      if(!c.love)action+=button("love "+c.id,"Pet");
      action+=button("leave "+c.id,"Remove");
    }else action=button("join "+c.id,"Invite","primary",g.members.length>=Garden.capacity(s));
    return `<article class="roseGuest">${portrait(c,true)}<div><b>${label(c)}</b> · ${sex(c)}
      <small>${description(field(c.g,c.sex))} · Room ${roomOf(c)}</small>
      ${geneRow(c,true)}${baby?"<small>"+parents+"</small>":status(c)}
      <small>${ageTag(c)}</small></div><div class="roseActions">${action}</div></article>`;
  }
  function page(){
    const g=s.garden,limit=Garden.capacity(s),members=roster();
    const tabs=`<div class="tabs">${[["members","Guests "+members.length+"/"+limit],["nursery","Nursery "+g.nursery.length],["shop","Upgrades"]].map(([key,title])=>button("tab "+key,title,section===key?"primary":"")).join("")}</div>`;
    if(section==="shop")return heading("Garden upgrades",tabs+price(s.coins)+shop());
    if(focus){
      const c=byId(s,focus);
      if(c&&(g.members.includes(focus)||g.nursery.includes(focus)))return heading("Garden guest",card(c)+button("tab "+section,"View all"));
      focus=0;
    }
    const babies=section==="nursery";
    let header,choices;
    if(babies){
      header=`<p>${g.born} born here · ${free(s)} free café spaces</p>
        <p>Every kitten has a reserved café seat. Take home removes them from the nursery. They never enter the garden on their own.</p>`;
      choices=g.nursery.map(id=>byId(s,id));
    }else{
      const pairs=livePairs();
      header=`<p>Guests keep their café seats. Invite at least one adult of each sex. Both need food, affection and time to rest after a birth.</p>
        ${s.owned.includes("kit")?btn("kit","Care for all","",!activity.kitReady(s,Date.now())):""}
        ${members.length?'<div class="roseGrid">'+members.map(card).join("")+'</div>':""}
        ${pairs.length?'<h3>Ready pairs</h3>'+pairs.map(({a,b})=>'<div>'+label(a)+' × '+label(b)+' · '+percent(Garden.missingOdds(s,a,b))+' chance of a new coat</div>').join(""):""}
        <h3>Invite from the café</h3>${members.length===limit?"<p>Garden full. Remove a guest or expand the garden.</p>":""}
        <input id="roseQuery" placeholder="Search by name or coat" aria-label="Search by name or coat" value="${escapeText(query)}">`;
      choices=breedingCandidates(s,Date.now()).filter(c=>!g.members.includes(c.id)&&!g.nursery.includes(c.id)&&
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
      case "join":case "leave":case "release":case "pause":
        dispatch({type:"garden",key,id});return;
    }
  }
  function refreshPairs(){
    partners=livePairs();
    const g=s.garden;
    const reason=g.paused?"Paused":!free(s)?"Café full":!g.members.length?"Invite your first guests":
      !partners.length?"No ready pairs":partners.length+(partners.length===1?" ready pair · ":" ready pairs · ")+Math.round(Garden.chance(s)*100)+"% per pair";
    $("roseStatus").textContent=reason+(partners.length&&!g.paused?" · "+timer.seconds+"s":"");
    $("roseMeter").hidden=!partners.length||g.paused;
    $("roseMeter").value=30-timer.seconds;
  }
  function hud(){
    if(demo){
      overlay.innerHTML=`<div class="gardenTop">${button("home","‹ Shop")}<strong>Rose Garden</strong></div>
        <div id="gardenTags">${window.harbor3D?"":guests.map(c=>'<div class="roseTag">'+portrait(c,true)+'</div>').join("")}</div>
        <div class="gardenDock tourDock"><b>Preview · All upgrades</b><span>${Math.min(120,total(s))}/120 photos · ${price(5000)}</span></div>`;
      return;
    }
    const g=s.garden;
    const pages=Math.max(1,Math.ceil(g.nursery.length/12));
    nurseryPage%=pages;
    guests=nursery?g.nursery.slice(nurseryPage*12,nurseryPage*12+12).map(id=>byId(s,id)):roster();
    const text=nursery?"Nursery":"Rose Garden";
    overlay.innerHTML=`<div class="gardenTop">${button("home","‹ Café")}<strong>${text}</strong>
      ${button("toggle",nursery?"Garden":"Nursery · "+g.nursery.length)}</div>
      <div id="gardenTags">${guests.map(c=>btn("rose inspect "+c.id,(window.harbor3D?"":portrait(c,true))+"<span>"+label(c)+"</span>","roseTag",false,'id="roseCat'+c.id+'"')).join("")}</div>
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
      !window.BayUI?.active()&&!holding&&free(s)>0&&g.members.length>=2;
    const turn=timer.turn;
    if(timer.update(performance.now(),playing)){
      if(!dispatch({type:"gardenBirth",turn})&&room.open&&partners.length)notify("No kitten this round · another chance in 30s");
    }
    if(room.open&&!demo&&!panel.open)refreshPairs();
  }
  function frame(now){
    if(last&&!s.reduced)time+=Math.min(.1,(now-last)/1000);
    last=now;
    window.harbor3D?.drawGarden(view,guests,partners,nursery,demo||s,time);
  }
  return {open,shop,hud,page,handle,tick,frame,preview:()=>!!demo,reset:()=>{timer=Garden.timer();}};
})();
