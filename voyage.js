"use strict";

window.BayUI=(()=>{
  let tier=0,cups=["","",""],servedNote="";
  const button=(action,body,cls="",disabled=false,extra="")=>btn("bayAction "+action,body,cls,disabled,extra);
  const swatch=i=>`<i style="background:${Bay.ingredients[i][1]}"></i>`;
  const ingredient=(i,disabled)=>button("pour "+i,swatch(i)+Bay.ingredients[i][0],"ingredient",disabled);
  function glass(layers,size){
    return `<div class="cupArt"><div class="glass">${[...layers].map(i=>
      `<div style="background:${Bay.ingredients[i][1]};height:${100/size}%">${Bay.ingredients[i][0]}</div>`
    ).join("")}</div><div class="saucer"></div></div>`;
  }
  function basic(id,layers){
    const [name,recipe,person,line]=Bay.drinks[id];
    return `<div class="overline">${person} at the counter</div><h3>${name}</h3>
      <p>“${line}”</p><div class="recipe">${[...recipe].map((i,n)=>
        `<span class="${layers[n]===i?"done":""}">${swatch(i)} ${n+1}. ${Bay.ingredients[i][0]}${layers[n]===i?" ✓":""}</span>`
      ).join("")}</div>`;
  }
  function clues(ticket,order,layers){
    return `<div class="overline">${order.guest} · ${ticket.size} ingredients</div><h3>${ticket.title}</h3>`+
      order.clues.map(clue=>`<div class="clue">${layers.length===ticket.size?(clue.test(layers)?"✓ ":"× "):"• "}${clue.text}</div>`).join("");
  }
  function recipeBook(b,ticket){
    const entries=Bay.book(b,tier);
    const open=panel.open&&panel.querySelector(".recipeBook[open]");
    return `<details class="instructions recipeBook" ${open?"open":""}>
      <summary>${ticket.level} recipe book · ${Bay.variety(b,tier)} / ${entries.length}</summary>
      <small>Serve a drink to reveal its layers, listed from bottom to top.</small>
      ${entries.map(({id,name,recipe})=>`<div class="bookEntry" ${id===ticket.id?'aria-current="true"':""}>
        <strong>${recipe?"✓ ":""}${name}${id===ticket.id?" · Current":""}</strong>
        ${recipe?`<div class="recipe">${[...recipe].map((i,n)=>`<span>${swatch(i)} ${n+1}. ${Bay.ingredients[i][0]}</span>`).join("")}</div>`:"<small>Unsolved</small>"}
      </div>`).join("")}</details>`;
  }
  function page(){
    const b=Bay.read(s),board=Bay.board(b);
    if(board[tier].locked)tier=0;
    const ticket=board[tier],layers=cups[tier],full=layers.length===ticket.size;
    const order=tier?Bay.special(s,ticket.size):null;
    const options=order?order.choices:Bay.ingredients.map((_,i)=>i);
    const prompt=order?"Use each ingredient once. Pour the bottom layer first.":"Follow the recipe from the bottom up.";
    return heading("Coffee bar",`<div class="orders">${board.map((t,i)=>button("ticket "+i,
      `<b>${i+1} · ${t.level}</b><small>${t.title}</small><span>${t.locked?"🔒 ":""}${t.pay} coins</span>`,
      i===tier?"chosen":"",t.locked,`aria-pressed="${i===tier}"`)).join("")}</div>
      ${board[1].locked?`<p class="orderUnlock">Serve ${2-Bay.served(b)} more Basic ${Bay.served(b)?"drink":"drinks"} to unlock both Secret menu puzzles.</p>`:""}
      <section class="counter"><div class="orderText">${order?clues(ticket,order,layers):basic(ticket.id,layers)}</div>
        ${glass(layers,ticket.size)}</section>
      <div class="ingredients ${order?(ticket.size===3?"three":"four"):""}">${options.map(i=>ingredient(i,full||!!order&&layers.includes(i))).join("")}</div>
      <div class="serveRow">${button("undo","Undo","",!layers)}${button("serve","Serve · "+ticket.pay+" coins","primary",!full)}</div>
      <div role="status" class="barFeedback">${servedNote||prompt}</div>
      ${recipeBook(b,ticket)}`);
  }
  function open(){
    if(!coffeeLevel(s))return;
    if(Bay.start(s))save();
    tier=0;cups=["","",""];servedNote="";openPanel("bay");
  }
  function handle(key,value){
    if(!coffeeLevel(s))return;
    const board=Bay.board(Bay.read(s)),ticket=board[tier],layers=cups[tier];
    servedNote="";
    switch(key){
      case "ticket":
        if(!board[value]||board[value].locked)return;
        tier=Number(value);break;
      case "pour":
        if(layers.length>=ticket.size||!Bay.ingredients[value]||
          tier&&(layers.includes(value)||!Bay.special(s,ticket.size).choices.includes(value)))return;
        cups[tier]+=value; jukebox.cue("pour");break;
      case "undo":cups[tier]=layers.slice(0,-1);break;
      case "serve":{
        const ok=tier?Bay.solve(s,layers,ticket.size):Bay.serve(s,ticket.id,layers);
        if(!ok){
          servedNote=tier?"Check the crossed clues. Undo a layer and try again.":"Check the order of the layers. Undo the last pour and try again.";
          break;
        }
        servedNote=(tier?"Puzzle solved!":Bay.drinks[ticket.id][2]+" loved it!")+" +"+ticket.pay+" coins";
        cups[tier]="";
        announceAwards(backfillAchievements(s,Date.now()));
        save();jukebox.cue("serve");render();return;
      }
    }
    renderPanel();
  }
  return {page,handle,open};
})();
