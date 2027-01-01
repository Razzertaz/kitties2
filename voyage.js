"use strict";

window.BayUI=(()=>{
  let tab="chart",zone=0,buddy=0,ticket=0,layers="",servedNote="",trip=null,previous=0;
  let chapterCard=null,activeFish=null;
  const $bay=$("expedition");
  const button=(action,body,cls="",disabled=false,extra="")=>btn("bayAction "+action,body,cls,disabled,extra);
  const numberOf=n=>String(n).padStart(2,"0");
  const bondTitle=["New companions","Fishing friends","Deck mates","Kindred spirits"];
  const portArt=(i,chapter=0)=>{
    const [skyColor,sea,rock,light]=[
      ["#a0e3e3","#3c9fa2","#206365","#fef1bc"],
      ["#ffbc88","#c76f72","#763950","#ffe194"],
      ["#403d76","#305776","#192d51","#fff3bb"]
    ][i];
    let art=`<rect width="480" height="180" fill="${skyColor}"/><circle cx="340" cy="68" r="37" fill="${light}"/>`;
    for(let n=0;n<16;n++)art+=`<ellipse cx="${n*83%480}" cy="${20+n*29%79}" rx="${i===2?1:24}" ry="${i===2?1:3}" fill="white" opacity=".58"/>`;
    art+=`<path d="M0 113 Q68 27 144 99 T267 94 Q330 63 427 106 L480 73 V150 H0Z" fill="${rock}" opacity=".57"/>
      <path d="M0 121 Q86 76 189 112 T365 114 L480 85 V150 H0Z" fill="${rock}"/>
      <path d="M90 110 L101 36 H127 L137 110" fill="#ffefc3"/>
      <path d="M99 48 H129 L132 64 H96ZM94 80 H133 L135 95 H92Z" fill="#e25444"/>
      <path d="M96 34V22H132V34" fill="#ffdf83" stroke="${rock}" stroke-width="4"/>
      <path d="M88 21 L114 4 L140 21Z M108 110 V94 Q114 84 120 94 V110" fill="${rock}"/>
      <rect y="120" width="480" height="60" fill="${sea}"/>`;
    if(i===1)art+='<g transform="translate(114 40) rotate(25)" fill="#fff5c2"><path d="M-5-38H4V38H-5ZM-38-4H38V4H-38Z"/><circle r="6" fill="#98432f"/></g>';
    for(let n=0;n<32;n++)art+=`<rect x="${n*71%480}" y="${125+n*31%53}" width="${12+n%4*7}" height="2.5" rx="1" fill="${light}" opacity=".53"/>`;
    art+=`<g transform="translate(272 142)"><path d="M0-51 V0 M-32-3H32L20 9H-19Z" stroke="${rock}" stroke-width="3" fill="#d95242"/><path d="M-4-48 L-33-10 H-4Z" fill="#fff6ca"/><path d="M4-39L23-10H4Z" fill="#ffcf63"/></g>`;
    for(let n=0;n<chapter;n++)art+=`<g transform="translate(${186+n*37} ${24+sinus(n)})"><rect width="13" height="17" rx="6" fill="#ff8250"/><circle cx="6" cy="9" r="4" fill="#ffe59a"/></g>`;
    return '<svg class="portArt" viewBox="0 0 480 180" aria-hidden="true" preserveAspectRatio="xMidYMid slice">'+art+'</svg>';
  };
  const sinus=n=>Math.round(Math.sin(n)*8);
  function fishArt(id){
    const [,base,accent]=Bay.fish[id];
    const h=[18,24,28,21,30,27,17,28,23,36,16,19,23,35,27][id];
    const type=id%5;
    const tail=id===6||id===11?"M112 50Q137 39 166 4L147 43L167 77Q147 60 112 57Z":
      "M109 51Q137 35 150 23L146 50L153 78Q126 64 109 55Z";
    let art=`<g stroke="#203f48" stroke-width="2.8" stroke-linejoin="round"><path d="${tail}" fill="${accent}"/>
      <path d="M58 44 Q63 ${28-h} 96 ${40-h} L105 48 M59 60Q79 94 105 85L96 60" fill="${accent}"/>
      <ellipse cx="76" cy="51" rx="${id===13?36:49}" ry="${h}" fill="${base}"/>`;
    if(id===9)art+='<path d="M39 46Q64 25 110 6L97 48 110 97Q61 80 39 55Z" fill="'+base+'"/>';
    for(let j=0;j<3;j++){
      const x=75+j*15;
      art+=type===0||type===3?`<circle cx="${x}" cy="${44+sinus(j*3)}" r="${6-j}" fill="${accent}" stroke="none"/>`:
        `<path d="M${x} ${54-h+j*3}q-11 13 0 ${h+4}" fill="none" stroke="${accent}" stroke-width="6"/>`;
    }
    art+=`<path d="M50 61Q79 ${52+h} 108 57Q87 ${45+h*1.6} 50 61Z" fill="#fff5df" opacity=".6" stroke="none"/>
      <path d="M65 53Q77 46 91 61Q74 73 65 53Z" fill="${accent}"/>
      <circle cx="48" cy="46" r="6" fill="#203647"/><circle cx="46" cy="44" r="2" fill="white" stroke="none"/>
      <path d="M32 54Q40 59 43 54" fill="none"/></g>`;
    if(id===12)art+='<path d="M62 32Q53 3 30 18" fill="none" stroke="#36717c" stroke-width="2"/><circle cx="30" cy="18" r="6" fill="#ffd47f"/>';
    if(type===4)art+='<path d="M38 26L30 7 47 17 58 3 64 19 78 13 69 29Z" fill="#ffce53" stroke="#93562c" stroke-width="2"/>';
    return '<svg class="specimen" viewBox="0 0 170 100" aria-hidden="true">'+art+'</svg>';
  }
  function companion(){
    return byId(s,buddy)||byId(s,selected)||s.cats[0];
  }
  function bond(b,c){
    const n=b.bonds[c.id]||0,l=Bay.level(n);
    return `<strong>${bondTitle[l]}</strong><small>${n} catches · ${l===3?"Maximum bond":"Next at "+[1,4,10][l]}</small>`;
  }
  function chapter(b){
    const ch=Bay.chapters[b.chapter];
    if(!ch)return `<section class="letter">${portArt(2,7)}<h3>Keeper of Lantern Bay</h3><p>Seven letters, fifteen fish and one very full café. The brass key is yours.</p></section>`;
    return `<section class="letter"><div class="overline">Letter ${b.chapter+1} of 7 · ${ch[1]}</div>
      <h3>${ch[0]}</h3><p>“${ch[2]}”</p>
      ${Bay.tasks(s).map(([label,n,goal])=>`<div class="taskline"><span>${n>=goal?"✓ ":""}${label}</span><b>${Math.min(n,goal)} / ${goal}</b><progress value="${n}" max="${goal}"></progress></div>`).join("")}
      <div class="gift">${price(ch[4])} <span>${ch[3]}</span></div>
      ${Bay.ready(s)?button("claim","Seal letter & collect","primary wide"):""}</section>`;
  }
  function chart(b){
    const c=companion();
    const companionOptions=[...s.cats].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<option value="${p.id}" ${p.id===c.id?"selected":""}>${catLabel(p)}</option>`).join("");
    return `<div class="bayGrid"><div>${chapter(b)}
      <div class="mate">${portrait(c,true)}<div><label>Companion <select id="bayCat">${companionOptions}</select></label>${bond(b,c)}</div></div>
      <small>A close bond widens the reel target. Kittens can come too.</small>
      </div><div class="destinations">${Bay.ports.map(([name,time,desc],i)=>{
        const locked=i>Bay.maxPort(b);
        return button("sail "+i,portArt(i,b.chapter)+`<span><b>${name}</b><small>${locked?"Unlock with letter "+(i===1?2:4):time+" · "+b.log.slice(i*5,i*5+5).filter(f=>f.n).length+" / 5 fish"}</small></span><i>${locked?"⌑":"→"}</i>`,"port",locked,'title="'+desc+'"');
      }).join("")}</div></div>
      <div class="bayOptions">${button("calm",s.reduced?"Calm fishing · Reduced Motion":"Calm fishing · "+(b.calm?"On":"Off"),"",s.reduced)}
      ${b.chapter?button("lights","Festival décor · "+(b.lights?"On":"Off")):""}
      ${b.chapter>=6&&b.lights?button("night","Lantern Night · "+(b.night?"On":"Off")):""}
      <small>Calm fishing keeps the reel in the target. No time limits or penalties.</small></div>`;
  }
  function guide(b){
    return `<div class="bookSummary">${Bay.count(b)} / 15 species · ${Bay.caught(b)} catches · ${Bay.served(b)} drinks</div>`+
      Bay.ports.map(([name],i)=>`<h3>${name}</h3><div class="fishGrid">${b.log.slice(i*5,i*5+5).map((f,j)=>{
        const id=i*5+j;
        return button("fish "+id,fishArt(id)+`<b>${f.n?Bay.fish[id][0]:"Unknown"}</b><small>${f.n?f.best+" cm · ×"+f.n:["Shallows","Shallows","Channel","Channel","Deep water"][j]}</small>`,f.n?"specCard":"specCard unseen");
      }).join("")}</div>`).join("")+`<h3>Keeper’s letters</h3>${Bay.chapters.slice(0,b.chapter).map(ch=>`<details class="instructions"><summary>${ch[0]} · ${ch[1]}</summary><p>${ch[2]}</p><small>${ch[3]}</small></details>`).join("")||"Complete the first letter to start the archive."}`;
  }
  function secret(b){
    const order=Bay.special(s);
    const correct=layers.length===4;
    return '<div class="serveRow">'+button("tab coffee","‹ Orders")+'<b>Secret menu · '+b.specials+' solved</b></div>'+
      '<section class="counter"><div class="orderText"><div class="overline">'+order.guest+' · 12 coins</div><h3>Four layers</h3>'+
      order.clues.map(clue=>'<div class="clue">'+(correct?(clue.test(layers)?"✓ ":"× "):"• ")+clue.text+'</div>').join("")+
      '</div>'+glass()+'</section><div class="ingredients four">'+order.choices.map(i=>ingredient(i,layers.includes(i))).join("")+'</div>'+
      '<div class="serveRow">'+button("undo","Undo","",!layers)+button("solve","Serve special","primary",!correct)+'</div>'+
      '<div role="status" class="barFeedback">'+(servedNote||"Use each ingredient once. Pour the bottom layer first.")+'</div>';
  }
  const ingredient=(i,disabled)=>button("pour "+i,'<i style="background:'+Bay.ingredients[i][1]+'"></i>'+Bay.ingredients[i][0],"ingredient",disabled);
  const glass=()=>'<div class="cupArt"><div class="glass">'+[...layers].map(i=>'<div style="background:'+Bay.ingredients[i][1]+';height:'+(tab==="secret"?25:100/3)+'%">'+Bay.ingredients[i][0]+'</div>').join("")+'</div><div class="saucer"></div></div>';

  function coffee(b){
    const ids=Bay.tickets(b);
    if(!ids.includes(ticket)){ticket=ids[0];layers="";}
    const [name,recipe,person,line]=Bay.drinks[ticket];
    const swatch=i=>`<i style="background:${Bay.ingredients[i][1]}"></i>`;
    return `<div class="orders">${ids.map(id=>button("ticket "+id,`<b>${Bay.drinks[id][0]}</b><small>${Bay.drinks[id][2]} · ${b.orders[id]?2:6} coins</small>`,id===ticket?"chosen":"")).join("")}</div>
      <section class="counter"><div class="orderText"><div class="overline">${person} at the counter</div><h3>${name}</h3>
      <p>“${line}”</p><div class="recipe">${[...recipe].map((i,n)=>`<span class="${layers[n]===i?"done":""}">${swatch(i)} ${n+1}. ${Bay.ingredients[i][0]}${layers[n]===i?" ✓":""}</span>`).join("")}</div></div>
      ${glass()}</section>
      <div class="ingredients">${Bay.ingredients.map((_,i)=>ingredient(i,layers.length===3)).join("")}</div>
      <div class="serveRow">${button("undo","Undo","",!layers)}${button("serve","Serve "+name,"primary",layers.length!==3)}</div>
      <div role="status" class="barFeedback">${servedNote||"Pour the three layers in order, from the bottom up."}</div>
      ${Bay.served(b)>=2?button("tab secret","Secret menu · Solve a recipe for 12 coins","wide"):"<small>Serve two drinks to unlock the secret menu.</small>"}
      <details class="instructions"><summary>Recipe book · ${Bay.variety(b)} / 9</summary>${Bay.drinks.map(([title,r],i)=>`<p><b>${b.orders[i]?"✓ "+title:"Untried"}</b> · ${b.orders[i]?[...r].map(j=>Bay.ingredients[j][0]).join(" → "):"Watch the order board"}</p>`).join("")}</details>`;
  }
  function page(){
    const b=Bay.read(s);
    if(chapterCard){
      return heading("Letter sealed",`<div class="sealed">${portArt(Math.min(2,Math.floor(b.chapter/2)),b.chapter)}<h3>${chapterCard[0]}</h3><p>${chapterCard[3]}</p>${price(chapterCard[4])}
      ${button("tab chart",b.chapter===7?"Return to the bay":"Read next letter","primary")}</div>`);
    }
    if(activeFish!==null){
      const f=b.log[activeFish];
      return heading("Field guide",`<div class="sealed ${f.n?"":"unseen"}">${fishArt(activeFish)}<h3>${f.n?Bay.fish[activeFish][0]:"Still out there"}</h3><p>${f.n?Bay.fish[activeFish][4]:"Look in "+Bay.ports[Math.floor(activeFish/5)][0]+"."}</p>
        ${f.n?`<b>Personal best · ${f.best} cm · ${f.n} caught</b>`:""}${button("tab guide","Back to guide","primary")}</div>`);
    }
    return heading("Lantern Bay",`<div class="bayTabs">${[["chart","Harbour"],["coffee","Coffee bar"],["guide","Field guide"]].map(([key,title])=>button("tab "+key,title+(key==="chart"&&Bay.ready(s)?" •":""),(tab===key||tab==="secret"&&key==="coffee")?"primary":"")).join("")}</div>
      ${tab==="chart"?chart(b):tab==="coffee"?coffee(b):tab==="secret"?secret(b):guide(b)}`);
  }
  function reset(){
    tab="chart";buddy=selected;chapterCard=null;activeFish=null;ticket=0;layers=servedNote="";
  }
  function open(which="chart",id=selected){
    reset();buddy=id;tab=which;openPanel("bay");
  }
  function handle(key,value){
    const id=Number(value);
    switch(key){
      case "tab": if(tab!==value)layers=servedNote="";tab=value;chapterCard=null;activeFish=null;break;
      case "fish":activeFish=id;break;
      case "claim":
        chapterCard=Bay.claim(s);
        if(!chapterCard)return;
        save();render();achievementChime();panel.scrollTop=0;return;
      case "calm": case "lights": case "night":
        s.bay=Bay.read(s);s.bay[key]=!s.bay[key];save();render();return;
      case "sail": sail(id);return;
      case "ticket":ticket=id;layers=servedNote="";break;
      case "pour":
        if(tab==="secret"?!layers.includes(value)&&layers.length<4:layers.length<3){layers+=value;servedNote="";jukebox.cue("pour");}
        break;
      case "undo":layers=layers.slice(0,-1);servedNote="";break;
      case "solve":
        if(!Bay.solve(s,layers)){servedNote="Check the crossed clues and undo a layer.";break;}
        servedNote="Puzzle solved! +12 coins";
        layers="";save();jukebox.cue("serve");render();return;
      case "serve":{
        const pay=Bay.serve(s,ticket,layers);
        if(!pay){servedNote="Check the order of the layers. Undo the last pour and try again.";break;}
        servedNote=Bay.drinks[ticket][2]+" loved it! +"+pay+" coins";
        layers="";ticket=Bay.tickets(s.bay)[0];save();jukebox.cue("serve");render();return;
      }
    }
    renderPanel();
    if(["tab","fish"].includes(key))panel.scrollTop=0;
  }
  $("panel").addEventListener("change",e=>{
    if(e.target.id==="bayCat"){buddy=Number(e.target.value);renderPanel();}
  });
  function sail(i){
    const c=companion();
    if(i>Bay.maxPort(Bay.read(s))||!c)return;
    if(activity.busy(c.id,Date.now()))return notify("Wait for "+c.name+" to finish first.");
    zone=i;panel.close();cancelPet();previous=0;
    trip={cat:c,zone,round:null,time:0,reduced:s.reduced,result:null};
    document.body.classList.add("atSea");jukebox.shore(true);
    $("cafeArea").inert=true;
    $bay.hidden=false;
    hud();$("shoal0").focus({preventScroll:true});
  }
  function back(){
    if(!trip)return;
    jukebox.shore(false);trip=null;window.harbor3D?.leaveCoast();document.body.classList.remove("atSea");$bay.hidden=true;$bay.replaceChildren();
    $("cafeArea").inert=false;render();openPanel("bay");panel.scrollTop=0;
  }
  function hud(){
    const b=Bay.read(s),r=trip.round,c=trip.cat;
    const phase=r?.phase;
    let controls="";
    if(!r){
      controls=`<div class="spots">${Bay.shoals(b,zone).map((id,i)=>btn("cast "+i,`<span>${["Shallows","Channel","Deep"][i]}</span><small>${b.log[id].n?"★".repeat(i+1):"New fish"}</small>`,"cast",false,'id="shoal'+i+'"')).join("")}</div>
        <div class="seaHint">Choose a ripple to cast · 1 / 2 / 3</div>`;
    }else if(phase==="cast"||phase==="reel"){
      controls=`<div class="reelBox"><div class="reelInfo"><span id="bite" role="status">Watching the float…</span><span id="tries"></span></div>
      <div class="track"><span id="sweet"></span><i id="needle"></i></div>
      ${btn("pull","Waiting…","primary",true,'id="pull"')}<small>${r.calm?"Calm water · Reel at your own pace":"Tap when the needle is in the mint band · Space"}</small></div>`;
    }else{
      const f=trip.result;
      controls=`<div class="catchCard" role="status">${phase==="lost"?"<h3>It slipped away</h3><p>Let the needle come to you. You can wait as long as you like.</p>":`
        <div class="overline">${f.fresh?"New in the field guide":f.record?"Personal best":"Catch & release"}</div>${fishArt(r.id)}
        <h3>${Bay.fish[r.id][0]}</h3><strong>${f.cm} cm · +${f.coins} coins${!r.misses?" · Perfect!":""}</strong>
        <p>${f.level?catLabel(c)+" · "+bondTitle[Bay.level(b.bonds[c.id])]:Bay.fish[r.id][4]}</p>`}
        ${btn("again","Cast again","primary")}${btn("ashore",Bay.ready(s)?"Return to seal letter ›":"Back to harbour")}</div>`;
    }
    $bay.innerHTML=`${window.harbor3D?"":portArt(zone,b.chapter)}<div class="seaTop">${btn("ashore","‹ Harbour")}<strong>${Bay.ports[zone][0]}</strong><span>${price(s.coins)}</span></div>
      <div class="seaMate">${portrait(c,true)}<span>${catLabel(c)}<small>${bondTitle[Bay.level(b.bonds[c.id]||0)]}</small></span></div>${controls}`;
  }
  function seaAction(key,id){
    if(!trip)return;
    const r=trip.round;
    if(key==="ashore")return back();
    if(key==="again"&&["lost","landed"].includes(r?.phase)){
      trip.round=null;trip.result=null;hud();return;
    }
    if(key==="cast"&&!r){
      trip.round=Bay.cast(s,trip.cat.id,zone,id);
      jukebox.cue("cast");hud();return;
    }
    if(key!=="pull"||r?.phase!=="reel")return;
    const misses=r.misses;
    Bay.pull(r);
    if(r.phase==="landed"){
      trip.result=Bay.land(s,r.catId,r.id,!r.misses);
      if(!trip.result){back();return;}
      save();jukebox.cue("catch");hud();
    }else if(r.phase==="lost"){jukebox.cue("miss");hud();}
    else if(r.elapsed===0){jukebox.cue(misses===r.misses?"reel":"miss");meter(r);}
  }
  function meter(r){
    const sweet=$("sweet");
    sweet.style.left=100*(r.center-r.radius)+"%";sweet.style.width=200*r.radius+"%";
    $("needle").style.left=100*r.marker+"%";
    const text=r.misses?"Line · "+(3-r.misses)+" left":"Line · 3 left";
    if($("tries").textContent!==text)$("tries").textContent=text;
    const prompt=r.hits+" / "+r.need+" pulls";
    if($("bite").textContent!==prompt)$("bite").textContent=prompt;
    if($("pull").disabled){$("pull").disabled=false;$("pull").textContent="Reel in";}
  }
  function frame(time){
    if(!trip)return;
    const dt=previous?Math.min(.1,(time-previous)/1000):0;
    previous=time;trip.time+=dt;
    const r=trip.round;
    if(r){
      const phase=r.phase;
      Bay.advance(r,dt);
      if(phase!==r.phase)jukebox.cue("bite");
      if(r.phase==="reel")meter(r);
    }
    window.harbor3D?.drawCoast(trip);
  }
  document.addEventListener("keydown",ev=>{
    if(!trip||ev.repeat)return;
    if(ev.key==="Escape"){ev.preventDefault();back();}
    else if(["1","2","3"].includes(ev.key))seaAction("cast",Number(ev.key)-1);
    else if(ev.code==="Space"){ev.preventDefault();seaAction("pull");}
  });
  return {page,handle,open,frame,seaAction,active:()=>!!trip};
})();
