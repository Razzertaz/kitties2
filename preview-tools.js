"use strict";

// Require a separate local or PR save even when the script is loaded directly.
const previewTools=previewId && (()=>{
  const keys=Object.keys(items);
  const shopPhotos=Math.max(...keys.map(key=>items[key][3]||0));
  const bonus=50000;

  function apply(state,action,now=Date.now()){
    // Validate a copy so a failed grant cannot leave a partial upgrade in a save.
    const next=structuredClone(state);
    function photos(count){
      let missing=count-total(next);
      for(const id of fields){
        if(missing<=0)break;
        if(next.album[id] || id===next.target && count<albumSize)continue;
        const g=targets[id].map((allowed,i)=>(allowed||variants[i])[0]);
        next.album[id]={name:"Preview",g,at:now};
        missing--;
      }
    }
    function unlock(key){
      if(next.owned.includes(key))return;
      const room=key==="room"?roomOffer(next):null;
      const requires=room?"bench":items[key][4];
      if(requires)unlock(requires);
      photos(room?room.photos:items[key][3]||0);
      // Let the real purchase path initialise the garden, décor and toys.
      next.coins=room?room.cost:items[key][1];
      if(!buy(next,key,now,null,room?.room))throw Error("Cannot unlock "+key);
      next.coins=state.coins;
    }
    if(action==="coins")next.coins+=bonus;
    else if(action==="photos")photos(shopPhotos);
    else if(action==="album"){
      photos(albumSize);
      for(const variant of specialVariants)register(next,{...next.cats[0],name:"Preview",special:variant.id},now);
    }
    else if(action==="all"){
      keys.forEach(unlock);
      while(roomOffer(next))unlock("room");
    }else if(action==="secret"){
      unlock("coffee1");
      next.bay=Bay.read(next);
      next.bay.orders[0]+=Math.max(0,2-Bay.served(next.bay));
    }else if(keys.includes(action) || action==="room" && roomOffer(next))unlock(action);
    else return null;
    next.previewOnly=true;
    finish(next,now);
    return validGame(next,now)?next:null;
  }

  function show(message=""){
    const choices=keys.filter(key=>!s.owned.includes(key)).map(key=>[key,items[key][0]]);
    if(roomOffer(s))choices.push(["room","Room "+roomOffer(s).room]);
    if(!coffeeLevel(s)||Bay.served(Bay.read(s))<2)choices.push(["secret","Secret menu"]);
    const options=choices.map(([key,name])=>`<option value="${key}">${escapeText(name)}</option>`).join("");
    showDialog(detail,heading("Developer tools",`
      <p>${previewId.toUpperCase()} · Using a shortcut makes this save preview-only. Export it first to keep a clean copy.</p>
      <div class="actions">${price(s.coins)} · ${total(s)} / ${albumSize} photos · ${s.roomCount} / 10 rooms
        ${s.garden?" · Nursery "+s.garden.nursery.length+"/"+Garden.nurseryCapacity(s):""}</div>
      <h3>Unlock a feature</h3>
      <small>Includes required upgrades and photos. Keeps your coin balance.</small>
      <div class="actions">
        ${options?`<select id="previewItem" aria-label="Feature" style="max-width:100%">${options}</select>
          ${btn("preview item","Unlock","primary")}`:"All features unlocked"}
        ${btn("preview all","Unlock all shop items &amp; rooms","gold",keys.every(k=>s.owned.includes(k))&&!roomOffer(s))}
      </div>
      <h3>Test purchases and progress</h3>
      <div class="actions">
        ${btn("preview coins","+"+number(bonus)+" coins")}
        ${btn("preview photos","Reach "+shopPhotos+" photos","",total(s)>=shopPhotos)}
        ${btn("preview album","Complete album","",!!s.wonAt)}
      </div>
      <p role="status">${escapeText(message)}</p>`,"detailTitle"));
  }

  function mount(){
    $("menu").insertAdjacentHTML("beforebegin",btn("preview open","Developer tools · Preview","gold",false,'style="width:100%;margin-bottom:8px"'));
    document.addEventListener("click",event=>{
      const button=event.target.closest('[data-action^="preview "]');
      if(!button || button.disabled || event.detail>1)return;
      const action=button.dataset.action.split(" ")[1];
      if(action==="open")return show();
      const item=action==="item"?$("previewItem"):null;
      const name=item?item.selectedOptions[0].textContent:button.textContent;
      const next=apply(s,item?item.value:action);
      if(!next)return show("Could not apply shortcut. Café unchanged.");
      if(regularCount(next)!==regularCount(s)||coffeeLevel(next)!==coffeeLevel(s))
        runGuestTimers=guestTimers(next,Date.now());
      s=next;
      bestCache=null;
      save();
      render();
      show("✓ "+name);
    });
  }
  return {apply,mount};
})();
if(previewTools && typeof document!=="undefined")previewTools.mount();
