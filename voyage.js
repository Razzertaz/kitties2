"use strict";

window.BayUI=(()=>{
  let tab="coffee",ticket=0,layers="",servedNote="";
  const button=(action,body,cls="",disabled=false,extra="")=>btn("bayAction "+action,body,cls,disabled,extra);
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
    return heading("Coffee bar",tab==="secret"?secret(b):coffee(b));
  }
  function open(){
    if(!coffeeLevel(s))return;
    tab="coffee";ticket=0;layers=servedNote="";openPanel("bay");
  }
  function completeOrder(){
    const earned=backfillAchievements(s,Date.now());
    announceAwards(earned);
    save();jukebox.cue("serve");render();
  }
  function handle(key,value){
    if(!coffeeLevel(s))return;
    const id=Number(value);
    switch(key){
      case "tab": layers=servedNote="";tab=value;break;
      case "ticket":ticket=id;layers=servedNote="";break;
      case "pour":
        if(tab==="secret"?!layers.includes(value)&&layers.length<4:layers.length<3){layers+=value;servedNote="";jukebox.cue("pour");}
        break;
      case "undo":layers=layers.slice(0,-1);servedNote="";break;
      case "solve":
        if(!Bay.solve(s,layers)){servedNote="Check the crossed clues and undo a layer.";break;}
        servedNote="Puzzle solved! +12 coins";
        layers="";completeOrder();return;
      case "serve":{
        const pay=Bay.serve(s,ticket,layers);
        if(!pay){servedNote="Check the order of the layers. Undo the last pour and try again.";break;}
        servedNote=Bay.drinks[ticket][2]+" loved it! +"+pay+" coins";
        layers="";ticket=Bay.tickets(s.bay)[0];completeOrder();return;
      }
    }
    renderPanel();
    if(key==="tab")panel.scrollTop=0;
  }
  return {page,handle,open};
})();
