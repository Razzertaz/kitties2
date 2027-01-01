"use strict";

// Four cats in front, five in the middle, four behind and two on the furniture.
const slots=[[30,76],[70,76],[40,102],[20,102],[80,102],[50,76],[8,76],[92,76],
  [24,53],[76,53],[60,102],[-3,50],[103,50]];
const localSeat=c=>c.seat%roomSize;
function home(c,now,compact) {
  const seat=localSeat(c);
  if(seat<slots.length) return slots[seat];
  const target=roomSeats(roomOf(c))[seat-slots.length];
  return [target.x/9.6,target.y/5.7-widthFor(c,now,compact)*.45*960/570];
}
const lerp=(a,b,t)=>a+(b-a)*t;
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=t=>1-(1-clamp(t))**2;
const widthFor=(c,now,compact=false)=>compact?(adult(c,now)?13.6:9.52):(adult(c,now)?17:11.9);
const walkDistance=([x,y],[u,v])=>Math.hypot((u-x)*1.25,v-y);
const ballHome=[50,115];
const spoonTap=1150, spoonLand=1750;
const eatingMs=2000, pettingMs=1250, walkMs=540;
const activityLabel={food:"Eating…",love:"Enjoying pets…",play:"Playing…"};
// Shared by the illustrated and 3D cats. The receiver raises a guard
// just after the other cat winds up. Both paws arrive on the same beat.
function pawExchange(time,a){
  const u=(time-a.start-a.out)/1000;
  const smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const beat=(x,rise,hold,fall)=>smooth(1+x/rise)*smooth(1-(x-hold)/fall);
  let raise=0,reach=0,duck=0,coil=0,flick=0;
  for(const [at,lead] of [[1.13,1],[2.48,-1],[3.46,1]]){
    const t=u-at,first=a.side===lead;
    const lift=beat(t+.12,first ? .34 : .17,.24,first ? .38 : .31);
    const tap=beat(t,first ? .26 : .17,.055,first ? .29 : .21);
    raise+=lift;
    reach+=tap;
    if(first)coil+=beat(t+.37,.23,.06,.26);
    else duck+=beat(t-.09,.21,.03,.35);
    flick+=beat(t-.16,.12,0,.24);
  }
  return {raise,reach,duck,coil,flick};
}
class RoomActivity {
  constructor(random=Math.random) {
    this.random=random;
    this.time=0;
    this.lastPlay=-Infinity;
    this.startled=new Map();
    this.care=new Map();
    this.clear();
  }
  interval(min,max) { return 1000*(min+(max-min)*this.random()); }
  clear() {
    this.actions=new Map();
    this.reserved=new Set();
    this.compact=false;
    this.litter=null;
    this.run=null;
    this.ball=[...ballHome];
    this.angle=0;
    this.nextSocial=this.time+5100;
    this.nextMoment=this.time+1500;
    this.events=[];
    this.chirp=null;
    this.nextQuiet=this.time+this.interval(15,30);
    this.nextSleep=this.time+this.interval(25,45);
    this.nextPlay=this.time+this.interval(75,120);
  }
  // Care uses real time and survives scene changes, unlike ambient animations.
  carePhase(id,now) {
    const phases=this.care.get(id);
    if(!phases) return null;
    const phase=phases.find(p=>now<p.until);
    if(!phase) this.care.delete(id);
    return phase||null;
  }
  busy(id,now) {
    return this.carePhase(id,now)?.type ||
      (this.run && (this.run.id===id || this.run.passes?.some(p=>p.id===id))?"play":"");
  }
  beginCare(id,types,now,hold=false,stationary=false,guest=null,room=null) {
    if(!types.length || this.busy(id,now)) return false;
    const guestX=guest?.x??null;
    // Each concurrent manual meal gets a distinct spot near the shared bowl.
    const occupied=new Set([...this.care.values()].flat().filter(p=>
      p.type==="food" && p.until>now && p.room===room && p.mealSlot!==null && p.mealSlot!==undefined).map(p=>p.mealSlot));
    let mealSlot=0;
    while(occupied.has(mealSlot)) mealSlot++;
    let end=now;
    this.care.set(id,types.map(type=>{
      const start=end;
      end=hold?Infinity:end+(type==="food"?eatingMs:pettingMs);
      const portable=type==="food" && (stationary || mealSlot>0);
      let target=null;
      if(type==="love" && guestX!==null) target=[guestX/9.6+2,49];
      if(type==="food" && !stationary && !guest) target=[(mealSlot%5)*15,97-Math.floor(mealSlot/5)*17];
      if(type==="food" && guest) target=portable?guest.meal:[0,97];
      return {type,start,until:end,guestX,target,portable,room,mealSlot:type==="food" && !stationary?mealSlot:null,returnHome:type===types.at(-1)};
    }));
    return true;
  }
  finishPet(id,now) {
    const phase=this.carePhase(id,now);
    if(phase?.type==="love" && phase.until===Infinity) phase.until=now+pettingMs;
  }
  syncCare(state,now) {
    // Drop expired/departed cats even if they are in another room.
    const ids=new Set(state.cats.map(c=>c.id));
    for(const id of this.care.keys()) {
      if(!ids.has(id)) this.care.delete(id);
      else this.carePhase(id,now);
    }
    for(const c of roomCats(state)) {
      const phase=this.carePhase(c.id,now),a=this.actions.get(c.id);
      if(phase) {
        if(a?.phase!==phase) {
          const from=a?.phase?.target||this.position(c,now);
          this.interrupt(c);
          this.actions.set(c.id,{type:phase.type,phase,from,start:this.time-(now-phase.start),until:Infinity,instant:state.reduced});
        }
        // Translate real-time expiry into the animation clock for the walking pose.
        this.actions.get(c.id).until=this.time+phase.until-now;
      } else if(a?.phase) {
        this.actions.delete(c.id);
        // Stationary care interrupts a walk. Start a fresh pause at the
        // actual stopping point so the old return deadline cannot teleport it.
        if(!a.phase.target && !a.instant && !state.reduced){
          const back=home(c,now,this.compact);
          if(a.from[0]!==back[0] || a.from[1]!==back[1])
            this.startStroll(c,a.from,a.from,back);
        }
      }
    }
  }
  kitReady(state,now) {
    if(!state.owned.includes("kit")) return false;
    const targets=state.cats.filter(missingCare);
    return targets.length>0 && targets.every(c=>!this.busy(c.id,now));
  }
  perform(state,action,now,petHold=false) {
    const {type,id,key}=action;
    const busy=id=>this.busy(id,now);
    if(type==="kit" && !this.kitReady(state,now)) return null;
    const targets=type==="kit"?state.cats.filter(missingCare):
      type==="pairCare"?[byId(state,action.a),byId(state,action.b)].filter(c=>c && missingCare(c)):
      [];
    if(type==="care" && (petHold?key!=="love" || this.carePhase(id,now)?.until!==Infinity:busy(id))) return null;
    if(["breed","pairCare"].includes(type) && [action.a,action.b].some(busy)) return null;
    if(type==="visit") action={...action,skip:state.cats.filter(c=>busy(c.id)).map(c=>c.id)};
    const plans=targets.map(c=>[c.id,["food","love"].filter(k=>!c[k])]);
    const result=type==="gardenBirth"?Garden.attempt(state,now,busy,action.turn):act(state,action,now);
    if(!result) return null;
    if(type==="care" && !petHold) this.beginCare(id,[key],now,false,false,null,roomOf(byId(state,id)));
    if(result.visits) {
      const seats=guestSeats[regularCount(state)];
      const crowded=roomCats(state).length>8;
      for(const {cat,slot,fed,petted} of result.visits) {
        // The cat's own space is clear while it visits the table.
        const [x,y]=home(cat,now,this.compact);
        const meal=crowded && petted?[x,Math.min(y+4,105)]:[seats[slot]/9.6,94];
        this.beginCare(cat.id,[...(petted?["love"]:[]),...(fed?["food"]:[])],now,false,false,{x:seats[slot],meal},roomOf(cat));
      }
    }
    for(const [id,types] of plans) this.beginCare(id,types,now,false,true);
    return result;
  }
  arrange(cats,withGuests=false) {
    this.compact=withGuests || cats.some(c=>localSeat(c)>=6);
    this.reserved=new Set(cats.map(c=>localSeat(c)-slots.length).filter(i=>i>=0));
    for(const [id,a] of this.actions) if(this.reserved.has(a.seat)) this.actions.delete(id);
  }
  schedule(cats) {
    this.litter={ids:cats.map(c=>c.id),at:this.time+this.interval(3,7)};
  }
  release(id) {
    this.actions.delete(id);
    if(this.run?.id===id || this.run?.passes?.some(p=>p.id===id)) {
      this.run=null;
      this.ball=[...ballHome];
    }
  }
  sit(c,room,seat,asleep=false,instant=false) {
    this.room=room;
    if(this.reserved.has(seat) || [...this.actions.values()].some(a=>a.seat===seat) || this.actions.has(c.id)) return false;
    const target=seat===3?{x:475,y:260}:roomSeats(room)[seat];
    if(!target) return false;
    this.actions.set(c.id,{type:asleep?"sleep":"sit",seat,start:this.time,until:this.time+this.interval(asleep?30:20,asleep?80:60),instant});
    return true;
  }
  wake(c) {
    this.release(c.id);
  }
  play(cats,now,withBall,spontaneous=false,chosen=null,reduced=false) {
    if(this.run || spontaneous && this.time-this.lastPlay<20000) return false;
    const ready=cats.filter(c=>!this.busy(c.id,now) && !["sleep","startled","together","stroll"].includes(this.actions.get(c.id)?.type));
    if(chosen && !ready.includes(chosen) || !ready.length) return false;
    const kittens=ready.filter(c=>!adult(c,now));
    const pool=kittens.length?kittens:ready;
    const cat=chosen||pool[Math.floor(this.random()*pool.length)];
    const start=cat?this.position(cat,now):null;
    if(cat) this.actions.delete(cat.id);
    const fast=cat && !adult(cat,now);
    const duration=reduced?650:fast?2600:2200;
    const dir=withBall?(this.ball[0]>50?-1:1):(start?.[0]>50?-1:1);
    const distance=fast?30:cat?17:24;
    this.run={id:cat?.id,start,at:this.time,duration,withBall,origin:[...this.ball],dir,distance,reduced,contact:cat?650:0};
    this.lastPlay=this.time;
    if(withBall && !reduced) {
      this.planPasses(ready,cat,now);
      return true;
    }
    if(fast && !reduced && this.random()<.2) {
      const nearby=ready.find(p=>adult(p,now) && !this.actions.has(p.id) &&
        this.time-(this.startled.get(p.id)??-Infinity)>=60000 && Math.abs(home(p,now,this.compact)[0]-start[0])<35);
      if(nearby) {
        this.startled.set(nearby.id,this.time);
        this.actions.set(nearby.id,{type:"startled",start:this.time,until:this.time+760});
      }
    }
    return true;
  }
  planPasses(ready,first,now) {
    const r=this.run;
    r.passes=[];
    let from=r.origin,dir=r.dir,at=r.contact,player=first;
    const remaining=ready.filter(c=>c!==first);
    const limit=3+Math.floor(this.random()*3);
    // Each swat is both the end of one roll and the start of the next.
    do {
      const relay=remaining.length && r.passes.length+1<limit;
      const to=relay?[50+dir*(18+this.random()*15),89+this.random()*18]:[50+dir*this.random()*20,115];
      const duration=relay?800+this.random()*250:1150;
      const start=player===first?r.start:home(player,now,this.compact);
      if(player) this.actions.delete(player.id);
      r.passes.push({id:player?.id,start,at,dir,from,to,duration,hop:player && !adult(player,now)?11:5});
      at+=duration;
      if(!relay) break;
      // Prefer a receiver near the landing spot. Each cat gets one turn.
      remaining.sort((a,b)=>Math.abs(home(a,now,this.compact)[0]-to[0])-Math.abs(home(b,now,this.compact)[0]-to[0]));
      player=remaining.shift();
      from=to;
      dir=-dir;
    } while(player);
    r.duration=at;
  }
  tapSpoon(state,now) {
    const count=regularCount(state);
    if(!count || this.run) return;
    if(state.reduced) return "Turn off Reduced Motion to play with the teaspoon.";
    const cats=roomCats(state);
    const kittens=cats.filter(c=>!adult(c,now));
    if(!kittens.length) return "Bring a kitten into this room to play with the teaspoon.";
    const kitten=kittens.find(c=>!this.busy(c.id,now));
    if(!kitten) return "Wait until a kitten is free.";
    if(!this.playWithSpoon(cats,kitten,now,count)) return "Two more cats need to be awake and free to play.";
  }
  playWithSpoon(cats,kitten,now,count,spontaneous=false) {
    if(!count || adult(kitten,now) || this.run || spontaneous && this.time-this.lastPlay<20000 || this.busy(kitten.id,now)) return false;
    const players=cats.filter(c=>c!==kitten && !this.busy(c.id,now) &&
      !["sleep","startled","together","stroll"].includes(this.actions.get(c.id)?.type)).slice(0,2);
    if(players.length<2) return false;
    const [x,y]=spoonHome(count);
    const start=this.position(kitten,now);
    const positions=players.map((c,i)=>({id:c.id,from:this.position(c,now),spot:[i?68:32,54]}));
    for(const c of [kitten,...players]) this.actions.delete(c.id);
    const passes=[];
    let from=[x/9.6,59];
    for(let i=0;i<4;i++) {
      const side=i%2;
      const to=[side?43:58,side?59:61];
      passes.push({id:players[side].id,start:positions[side].spot,
        from,to,dir:side?-1:1,at:spoonLand+550+i*900,duration:900,hop:2});
      from=to;
    }
    this.run={id:kitten.id,start,at:this.time,duration:passes.at(-1).at+1550,passes,
      spoon:{home:[x,y],x,y,angle:-8,positions}};
    this.lastPlay=this.time;
    return true;
  }
  moveSpoon(elapsed) {
    const {spoon,passes}=this.run;
    const [x,y]=spoon.home;
    const fall=clamp((elapsed-spoonTap)/(spoonLand-spoonTap));
    if(elapsed<passes[0].at) {
      spoon.x=x;
      spoon.y=lerp(y,passes[0].from[1]*5.7,fall**2);
      spoon.angle=-8+fall*188;
      return;
    }
    const pass=passes.findLast(p=>elapsed>=p.at);
    const t=clamp((elapsed-pass.at)/pass.duration);
    spoon.x=lerp(pass.from[0],pass.to[0],ease(t))*9.6;
    spoon.y=lerp(pass.from[1],pass.to[1],ease(t))*5.7-Math.sin(t*Math.PI)*9;
    spoon.angle=180+(passes.indexOf(pass)%2?1-ease(t):ease(t))*150;
  }
  swat(id) {
    const r=this.run;
    if(!r?.passes) return null;
    const elapsed=this.time-r.at;
    return r.passes.find(p=>p.id===id && elapsed>=p.at-650 && elapsed<=p.at+740);
  }
  // A pair shares one clock. Both paths begin and end at their real seats.
  meet(state,now,first=null,kind=null) {
    if(state.reduced&&!first||this.run)return false;
    const cats=roomCats(state);
    if([...this.actions.values()].some(a=>a.type==="together"))return false;
    const free=cats.filter(c=>localSeat(c)<slots.length&&!this.busy(c.id,now)&&
      (!this.actions.has(c.id)||this.actions.get(c.id).type==="moment"));
    const pairs=[];
    for(const c of free)for(const d of free){
      if(c.id>=d.id||first&&first!==c&&first!==d)continue;
      const p=home(c,now,this.compact),q=home(d,now,this.compact);
      if(Math.abs(p[0]-q[0])<10||walkDistance(p,q)>72)continue;
      const [a,b]=p[0]<q[0]?[c,d]:[d,c];
      const left=home(a,now,this.compact),right=home(b,now,this.compact);
      const mid=(left[0]+right[0])/2,row=(left[1]+right[1])/2;
      if(cats.some(other=>other!==a&&other!==b&&walkDistance(this.position(other,now),[mid,row])<22))continue;
      const bond=friendLevel(state,a.id,b.id);
      const warmth=[a,b].some(cat=>natureOf(state,cat)===1)?1.5:1;
      const weight=warmth*(1+.18*bond)/(1+walkDistance(p,q)/42);
      pairs.push({a,b,left,right,mid,row,bond,rank:this.random()*weight});
    }
    if(!pairs.length)return false;
    const {a,b,left,right,mid,row,bond}=pairs.sort((a,b)=>b.rank-a.rank)[0];
    const types=[natureOf(state,a),natureOf(state,b)];
    const lively=types.some(i=>i===2||i===4)||!adult(a,now)||!adult(b,now);
    const quiet=types.includes(3)||types.includes(5);
    const options=lively?["tag","groom","tag","nap"]:quiet?["nap","groom","rub","nap"]:["groom","nap","tag","rub"];
    if(state.reduced)kind="rub";
    kind??=bond?options[Math.floor(this.random()*options.length)]:"rub";
    const size=c=>(adult(c,now)?1:.67)*(this.compact?.83:cats.length<4?1.12:1);
    const span=(size(a)+size(b))*(kind==="tag"?3.74:kind==="nap"?3.85:3.48);
    const out=state.reduced?0:Math.max(850,Math.max(walkDistance(left,[mid-span,row]),walkDistance(right,[mid+span,row]))*(quiet?60:41));
    const hold=state.reduced?2300:kind==="nap"?10600:kind==="tag"?4700:4800;
    const start=this.time,until=start+2*out+hold;
    for(const [c,partner,from,side] of [[a,b,left,1],[b,a,right,-1]]){
      this.actions.set(c.id,{type:"together",partner:partner.id,kind,from,side,start,until,out,hold,
        height:Math.sign(size(c)-size(partner)),span,target:[mid-side*span,row]});
    }
    this.nextSocial=until+7500;
    return true;
  }
  pairPosition(a){
    if(!a.out)return a.from;
    const ms=this.time-a.start;
    const t=clamp(Math.min(ms,a.until-this.time)/a.out);
    const blend=t*t*(3-2*t);
    const [x,y]=a.from;
    const [u,v]=a.target;
    const mid=u+a.side*a.span;
    const touch=this.fitPair?this.fitPair(mid,u):u;
    return [lerp(x,touch,blend),lerp(y,v,blend)];
  }
  interrupt(c){
    const a=this.actions.get(c.id);
    if(a?.type!=="together")return;
    const other=this.actions.get(a.partner);
    if(other?.partner!==c.id)return;
    if(!a.out){this.actions.delete(a.partner);return;}
    const from=this.pairPosition(other);
    this.startStroll({id:a.partner},from,from,other.from,300);
  }
  life(state,cats,now){
    if(state.reduced||this.run)return;
    if(this.time>=this.nextSocial){
      const met=this.meet(state,now);
      this.nextSocial=this.time+(met?this.interval(17,26):6000);
    }
    if(this.time>=this.nextMoment){
      this.nextMoment=this.time+this.interval(4,8);
      const idle=cats.filter(c=>!this.actions.has(c.id)&&!this.busy(c.id,now)&&localSeat(c)<slots.length);
      if(!idle.length)return;
      const c=idle[Math.floor(this.random()*idle.length)];
      const list=temperaments[natureOf(state,c)];
      const kind=c.special&&this.random()<.48?signatures[c.special][1]:!adult(c,now)&&this.random()<.54?"pounce":list[2+Math.floor(this.random()*3)];
      if(kind==="look"&&this.random()<.25)this.events.push({kind:"call",id:c.id});
      this.actions.set(c.id,{type:"moment",kind,start:this.time,until:this.time+4400});
    }
  }
  stroll(state,c,now,x,y) {
    if(!c || state.reduced || this.run || roomOf(c)!==state.currentRoom || this.busy(c.id,now))return false;
    const action=this.actions.get(c.id);
    if(action && !["stroll","moment","together"].includes(action.type))return false;
    const from=this.position(c,now),back=home(c,now,this.compact);
    const target=[Math.min(96,Math.max(4,x)),Math.min(105,Math.max(62,y))];
    const distance=p=>walkDistance(p,target);
    if(distance(from)<3 || roomCats(state).some(other=>other!==c && distance(this.position(other,now))<14))return false;
    this.interrupt(c);
    this.startStroll(c,from,target,back);
    return true;
  }
  startStroll(c,from,target,back,pause=2600) {
    const duration=p=>Math.max(440,Math.round(walkDistance(p,target)*24));
    const out=walkDistance(from,target)===0?0:duration(from),returnMs=duration(back);
    this.actions.set(c.id,{type:"stroll",start:this.time,until:this.time+out+pause+returnMs,from,target,out,returnMs});
  }
  position(c,now) {
    const [x,y]=home(c,now,this.compact),a=this.actions.get(c.id);
    const run=this.run;
    if(run?.spoon && run.id===c.id) {
      const elapsed=this.time-run.at;
      const t=clamp(Math.min(elapsed,run.duration-elapsed)/800);
      const [sx,sy]=elapsed<800?run.start:[x,y];
      const [spoonX]=run.spoon.home;
      return [lerp(sx,(spoonX+22)/9.6,t),lerp(sy,27,t)-Math.sin(t*Math.PI)*10];
    }
    const pass=this.swat(c.id);
    if(pass) {
      const ms=this.time-run.at-pass.at;
      const t=clamp(ms<0?1+ms/650:1-(ms-140)/600);
      const reach=widthFor(c,now,this.compact)*.45;
      const origin=ms<0 || run.spoon?pass.start:[x,y];
      return [lerp(origin[0],pass.from[0]-pass.dir*reach,t),
        lerp(origin[1],pass.from[1]-reach,t)-Math.sin(t*Math.PI)*(pass.hop+3)];
    }
    const player=run?.spoon?.positions.find(p=>p.id===c.id);
    if(player) {
      const elapsed=this.time-run.at;
      const t=clamp(Math.min(elapsed-spoonTap,run.duration-elapsed)/500);
      const [sx,sy]=elapsed<spoonLand?player.from:[x,y];
      return [lerp(sx,player.spot[0],t),lerp(sy,player.spot[1],t)-Math.sin(t*Math.PI)*5];
    }
    if(run?.id===c.id && !run.reduced && !run.passes) {
      const elapsed=this.time-run.at;
      const [sx,sy]=run.start;
      const [,by]=run.origin;
      const contactX=Math.max(23,Math.min(77,sx));
      const endX=Math.max(16,Math.min(84,contactX+run.dir*run.distance));
      if(elapsed<650) {
        const t=elapsed/650;
        return [lerp(sx,contactX,t),lerp(sy,by-9,t)-Math.sin(t*Math.PI)*9];
      }
      if(elapsed<1650) return [lerp(contactX,endX,ease((elapsed-650)/1000)),by-9];
      const t=clamp((elapsed-1650)/(run.duration-1650));
      return [lerp(endX,x,t),lerp(by-9,y,t)-Math.sin(t*Math.PI)*5];
    }
    if(!a) return [x,y];
    const elapsed=this.time-a.start;
    if(a.type==="together")return this.pairPosition(a);
    if(a.type==="stroll"){
      const remaining=a.until-this.time;
      if(elapsed>=a.out && remaining>=a.returnMs)return a.target;
      const returning=remaining<a.returnMs;
      const [sx,sy]=returning?[x,y]:a.from;
      const t=clamp(returning?remaining/a.returnMs:elapsed/a.out);
      const blend=t*t*(3-2*t);
      return [lerp(sx,a.target[0],blend),lerp(sy,a.target[1],blend)];
    }
    if(a.phase && !a.phase.target && !a.instant)return a.from;
    if(a.phase?.target && !a.instant) {
      const [tx,ty]=a.phase.target;
      const returning=a.phase.returnHome && this.time>a.until-walkMs;
      const t=ease(returning?(a.until-this.time)/walkMs:elapsed/walkMs);
      const [sx,sy]=returning?[x,y]:a.from;
      return [lerp(sx,tx,t),lerp(sy,ty,t)-Math.sin(t*Math.PI)*4];
    }
    if(a.type==="startled") return [x,y-Math.sin(elapsed/760*Math.PI)*4];
    if(a.seat===undefined) return [x,y];
    const target=a.seat===2?{x:475,y:324}:a.seat===3?{x:475,y:260}:roomSeats(this.room)[a.seat];
    const px=target.x/9.6,py=target.y/5.7-widthFor(c,now,this.compact)*.45*960/570;
    if(a.instant) return [px,py];
    const t=clamp(Math.min(elapsed,a.until-this.time)/900);
    return [lerp(x,px,t),lerp(y,py,t)-Math.sin(t*Math.PI)*9];
  }
  frame(state,now,delta) {
    this.time+=delta;
    this.room=state.currentRoom;
    const cats=roomCats(state);
    const visible=new Set(cats.map(c=>c.id));
    for(const [id,a] of this.actions){
      if(a.kind==="sing"&&!a.sang&&this.time-a.start>1250){
        this.events.push({kind:"call",id});a.sang=true;
      }
      if(a.type==="together"&&(!visible.has(a.partner)||!visible.has(id))){
        if(visible.has(id))this.startStroll({id},this.pairPosition(a),this.pairPosition(a),a.from);
        else this.release(id);
        continue;
      }
      if(a.type==="together"&&a.side===1&&!a.met&&this.time>=a.start+a.out+a.hold*.67){
        a.met=true;
        if(makeFriends(state,id,a.partner))this.events.push({kind:"bond",id,partner:a.partner});
      }
      if(!visible.has(id)||(!a.phase&&this.time>=a.until)){
        this.release(id);
        if(visible.has(id)&&a.type==="sleep"&&!state.reduced&&a.seat===undefined)
          this.actions.set(id,{type:"moment",kind:"stretch",start:this.time,until:this.time+4400});
      }
    }
    this.syncCare(state,now);
    if(this.run) {
      const r=this.run,elapsed=this.time-r.at;
      if(r.id && !visible.has(r.id) || r.passes?.some(p=>p.id && !visible.has(p.id)) ||
        !state.ballOut && r.withBall || r.spoon && (state.reduced || !state.owned.includes("regulars"))) {
        this.run=null;
        this.ball=[...ballHome];
      } else {
        if(r.spoon) this.moveSpoon(elapsed);
        else if(r.passes && elapsed>=r.contact) {
          const p=r.passes.findLast(p=>elapsed>=p.at);
          const t=clamp((elapsed-p.at)/p.duration);
          const bounce=Math.abs(Math.sin(t*Math.PI*2))*(1-t)**2*p.hop;
          this.ball=[lerp(p.from[0],p.to[0],ease(t)),lerp(p.from[1],p.to[1],t)-bounce];
          this.angle=(this.ball[0]-ballHome[0])*18;
          r.hits=p.id?r.passes.indexOf(p)+1:0;
        }
        if(elapsed>=r.duration) this.run=null;
      }
    }
    if(this.litter && this.time>=this.litter.at) {
      const {ids}=this.litter;
      this.litter=null;
      const candidates=cats.filter(c=>ids.includes(c.id) && c.adultAt>now+2600 &&
        (!this.actions.has(c.id) || this.actions.get(c.id).type==="sit"));
      if(candidates.length && !state.reduced && this.random()<.75) {
        const kitten=candidates[Math.floor(this.random()*candidates.length)];
        const count=regularCount(state);
        if(!count || this.random()>=.35 || !this.playWithSpoon(cats,kitten,now,count,true)) {
          this.play(cats,now,state.ballOut && this.random()<.8,true,kitten);
        }
      }
    }
    this.life(state,cats,now);
    const available=cats.filter(c=>!this.actions.has(c.id) && !this.busy(c.id,now));
    const awake=available.filter(c=>adult(c,now));
    if(this.time>=this.nextPlay) {
      this.nextPlay=this.time+this.interval(75,120);
      if(!this.run && !state.reduced && state.ballOut && awake.length && this.random()<.25) this.play(cats,now,true,true,awake.find(c=>natureOf(state,c)===2)||awake[0]);
    }
    if(this.time>=this.nextQuiet) {
      this.nextQuiet=this.time+this.interval(15,30);
      if(!this.run && available.length && this.random()<.5) {
        const c=available[Math.floor(this.random()*available.length)];
        const first=this.random()<.5?0:1;
        const bench=this.room===1 && state.owned.includes("bench") && (natureOf(state,c)===6||this.random()<.25) && this.sit(c,this.room,3,false,state.reduced);
        if(!bench && !this.sit(c,this.room,first,false,state.reduced) && !this.sit(c,this.room,1-first,false,state.reduced)) {
          this.actions.set(c.id,{type:"habit",start:this.time,until:this.time+8000});
        }
      }
    }
    if(this.time>=this.nextSleep) {
      this.nextSleep=this.time+this.interval(25,45);
      const sleeping=[...this.actions.values()].filter(a=>a.type==="sleep").length;
      const candidates=cats.filter(c=>adult(c,now) && !this.busy(c.id,now) && (!this.actions.has(c.id) || this.actions.get(c.id).type==="sit"));
      if(!this.run && sleeping<Math.floor(cats.length/2) && candidates.length) {
        const c=candidates.find(c=>natureOf(state,c)===3)||candidates[Math.floor(this.random()*candidates.length)];
        const a=this.actions.get(c.id);
        if(a) {
          a.type="sleep";
          a.until=this.time+this.interval(30,80);
        } else if(state.active.includes("cozy") && ![...this.actions.values()].some(a=>a.seat===2)) {
          this.actions.set(c.id,{type:"sleep",seat:2,instant:state.reduced,start:this.time,until:this.time+this.interval(30,80)});
        } else if(!this.sit(c,this.room,0,true,state.reduced) && !this.sit(c,this.room,1,true,state.reduced)) {
          this.actions.set(c.id,{type:"sleep",start:this.time,until:this.time+this.interval(30,80)});
        }
      }
    }
  }
}
const activity=new RoomActivity();
let viewKey="",sceneRoom=0,lastFrame=null,frameId=null;
function stopScene() {
  activity.clear();
  activity.arrange(roomCats(s),s.owned.includes("regulars"));
  lastFrame=null;
  if(frameId!==null) cancelAnimationFrame(frameId);
  frameId=null;
  paintScene();
  if(!document.hidden) startScene();
}
function scheduleLitter(cats) { activity.schedule(cats); }
function rollBall() {
  if(s.ballOut) {
    activity.play(roomCats(s),Date.now(),true,false,null,s.reduced);
    paintScene();
  }
}
function renderScene() {
  const change=sceneRoom!==s.currentRoom;
  if(change) {
    activity.clear();
    $("scene").style.setProperty("--direction",sceneRoom?Math.sign(s.currentRoom-sceneRoom):0);
    sceneRoom=s.currentRoom;
    activity.room=sceneRoom;
    $("scene").classList.remove("arrive");
    void $("scene").offsetWidth;
    if(!s.reduced) $("scene").classList.add("arrive");
    $("visitor").replaceChildren();
  }
  const key=[s.currentRoom,total(s),s.owned.join(),s.active.join(),s.sky,s.rail.join(),regulars(s).join()].join("/");
  if(viewKey!==key) {
    if(!change) $("scene").classList.remove("arrive");
    if(!window.harbor3D) $("view").innerHTML=cafe(s);
    viewKey=key;
  }
  const cats=roomCats(s);
  activity.arrange(cats,s.owned.includes("regulars"));
  $("meals").replaceChildren();
  for(const el of [...$("animals").children]) if(!cats.some(c=>el.id==="pet"+c.id)) {
    activity.release(Number(el.id.slice(3)));
    el.remove();
  }
  for(const c of cats) {
    let pet=$("pet"+c.id);
    if(!pet) {
      pet=document.createElement("button");
      pet.id="pet"+c.id;
      pet.dataset.action="cat "+c.id;
      pet.style.setProperty("--delay",-(c.id%12)+"s");
      $("animals").append(pet);
    }
    pet.setAttribute("aria-label",c.name+" · "+sex(c)+" · "+age(c)+(c.special?" · "+specialName(c):""));
  }
  if(!window.harbor3D && change && cats.length && !activity.busy(cats[0].id,Date.now())) activity.sit(cats[0],s.currentRoom,0,false,true);
  const toy=$("ball");
  const count=regularCount(s);
  const spoonButton=$("spoonButton");
  spoonButton.hidden=!count;
  if(window.harbor3D){
    if(!cats.some(c=>c.id===selected)) harbor3D.closeup(false);
    toy.innerHTML=s.ballOut?btn("roll","","",false,'id="roll3" aria-label="Start Yarn Rally"'):"";
    paintScene();
    return;
  }
  if(count) {
    const [x,y]=spoonHome(count);
    spoonButton.style.left=x/9.6+"%";
    spoonButton.style.top=y/5.7+"%";
  }
  if(!s.ballOut) toy.replaceChildren();
  else if(!toy.firstChild || toy.dataset.color!==String(s.ballColor)) {
    toy.dataset.color=s.ballColor;
    toy.innerHTML=btn("roll",yarn(s.ballColor),"yarn",false,'aria-label="Start Yarn Rally"');
  }
  paintScene();
}
function paintScene() {
  if(window.BayUI?.active()||$("greenhouse").open||$("playTable").open)return;
  const now=Date.now();
  activity.syncCare(s,now);
  syncCareControls(now);
  if(window.harbor3D){
    harbor3D.frame(s,roomCats(s),selected,activity,now);
    return;
  }
  const petting=new Set();
  for(const c of roomCats(s)) {
    const pet=$("pet"+c.id);
    if(!pet) continue;
    const a=activity.actions.get(c.id), type=a?.type||"";
    const pass=activity.swat(c.id);
    const run=activity.run;
    const sprint=run?.id===c.id && !run.passes;
    const sleep=type==="sleep"||!s.reduced&&a?.kind==="nap"&&activity.time>a.start+a.out+600&&activity.time<a.until-a.out-880;
    const [x,y]=activity.position(c,now);
    const width=widthFor(c,now,activity.compact);
    const localMeal=type==="food" && (a.instant || !a.phase.target);
    const visiting=a?.phase?.guestX!=null && !a.instant;
    const walking=visiting && (activity.time-a.start<walkMs ||
      a.phase.returnHome && a.until-activity.time<walkMs);
    if(visiting && type==="love" && !walking) petting.add(a.phase.guestX);
    const meal=type==="food" && a.phase.portable && a.phase.target && !a.instant;
    const dish=$("dish"+c.id);
    if(meal && !dish) {
      const [x,y]=a.phase.target;
      $("meals").insertAdjacentHTML("beforeend",`<div id="dish${c.id}" style="left:${x+4}%;top:${y+9}%">${svg("0 0 48 48",bowl(true))}</div>`);
    } else if(dish && !meal) dish.remove();
    const art=[field(c.g),c.wear,c.name,c.special||"",sleep,type==="food",localMeal].join("/");
    if(pet.dataset.art!==art) {
      pet.dataset.art=art;
      pet.innerHTML=`<span class="actor">${sleep?sleepingCat(field(c.g),c.wear,c.special||""):portrait(c,true)}<span class="prop">${localMeal?svg("0 0 48 48",bowl(true)):""}</span>
        <span class="reaction">${icon(type==="food"?"mad":"love")}</span></span><span class="nameTag"><span>${label(c)}</span>${c.special?`<strong class="special-name">★ ${escapeText(specialVariants.find(v=>v.id===c.special)?.name||"Special cat")}</strong>`:""}</span>`;
    }
    const watching=run?.spoon && run.id===c.id;
    const player=run?.spoon?.positions.find(p=>p.id===c.id);
    const contact=pass || (sprint?run:null);
    const elapsed=contact?activity.time-run.at-(pass?.at??run.contact):0;
    let pose=contact?(run.reduced || Math.abs(elapsed)<140?"pawing":elapsed< -470?"crouch":"running"):type;
    if(watching) {
      const ms=activity.time-run.at;
      pose=ms<800 || ms>run.duration-800?"running":ms<spoonTap-170?"crouch":ms<spoonTap+160?"pawing":"watching";
      pet.style.setProperty("--gaze",Math.max(-1,Math.min(1,(run.spoon.x-run.spoon.home[0]-22)/90)));
    } else if(player && !pass) {
      const ms=activity.time-run.at;
      if(ms>=spoonTap && ms<run.duration-500) pose=ms<spoonTap+500?"running":"crouch";
      else if(ms>=run.duration-500) pose="running";
    }
    if(!s.reduced&&(type==="moment"||type==="together"))pose+=" "+a.kind;
    if(type==="together"&&a.kind==="tag"&&!s.reduced){
      const beat=pawExchange(activity.time,a);
      pose+=a.side===1?" facingRight":" facingLeft";
      pet.style.setProperty("--tap",(a.side*(-52*beat.reach-17*beat.raise))+"deg");
      pet.style.setProperty("--duck",(a.side*(6*beat.coil-8*beat.duck))+"deg");
    }
    const cls="pet habit"+c.id%3+" "+pose+(watching?" spoon-kitten":"")+(localMeal?" local-meal":"")+(walking?" walking":"")+(selected===c.id?" chosen":"")+(c.special?" special-cat":"");
    if(pet.className!==cls) pet.className=cls;
    if(pet.style.left!==x+"%") pet.style.left=x+"%";
    if(pet.style.top!==y+"%") pet.style.top=y+"%";
    if(pet.style.zIndex!==String(Math.round(y))) pet.style.zIndex=Math.round(y);
    if(pet.style.getPropertyValue("--width")!==width+"%") {
      pet.style.setProperty("--width",width+"%");
    }
    if(pet.firstChild.style.width!==width+"cqw") pet.firstChild.style.width=width+"cqw";
    const direction=watching?-1:contact && !run.reduced?contact.dir:player?.spot[0]>50?-1:1;
    if(pet.style.getPropertyValue("--face")!==String(direction)) pet.style.setProperty("--face",direction);
  }
  guestSeats[regularCount(s)].forEach((x,slot)=>$("regular"+slot)?.classList.toggle("petting",petting.has(x)));
  const spoon=$("teaspoon");
  if(spoon) {
    $("spoonButton").disabled=!!activity.run;
    const moving=activity.run?.spoon;
    if(moving || spoon.dataset.moving) {
      const remaining=moving?activity.run.duration-(activity.time-activity.run.at):0;
      const onFloor=remaining>250;
      const [x,y]=onFloor?[moving.x,moving.y]:spoonHome(regularCount(s));
      spoon.setAttribute("transform",`translate(${x} ${y}) rotate(${onFloor?moving.angle:-8})`);
      spoon.style.opacity=moving?clamp(Math.abs(remaining-250)/250):1;
      spoon.dataset.moving=moving?"yes":"";
    }
  }
  const ball=$("ball").firstElementChild;
  if(ball) {
    ball.style.left=activity.ball[0]+"%";
    ball.style.top=activity.ball[1]+"%";
    ball.firstChild.style.rotate=activity.angle+"deg";
    const hits=activity.run?.hits||0;
    if(ball.dataset.hits!==String(hits)) {
      ball.dataset.hits=hits;
      ball.querySelector(".rally")?.remove();
      if(hits) ball.insertAdjacentHTML("beforeend",`<span aria-hidden="true" class="rally">${hits>1?"×"+hits:"✦"}</span>`);
    }
  }
}
function animateScene(time) {
  frameId=null;
  if($("playTable").open){
    if(!document.hidden)playTableUI.frame(lastFrame===null?0:Math.min(.1,(time-lastFrame)/1000));
    lastFrame=document.hidden?null:time;
  }else if($("greenhouse").open){
    if(!document.hidden&&!panel.open&&!confirmBox.open)GardenUI.frame(time);
    lastFrame=null;
  }else if(window.BayUI?.active()){
    if(!document.hidden)BayUI.frame(time);
    lastFrame=null;
  } else if(!document.hidden && !panel.open && !detail.open && !confirmBox.open) {
    activity.frame(s,Date.now(),lastFrame===null?0:Math.min(100,time-lastFrame));
    for(const ev of activity.events.splice(0)){
      const c=byId(s,ev.id);
      if(ev.kind==="bond"){
        save();
        if(friendLevel(s,ev.id,ev.partner)===3&&c&&byId(s,ev.partner))
          notify(c.name+" & "+byId(s,ev.partner).name+" are best friends!");
      }
      if(c&&ev.kind==="call")activity.chirp={id:c.id,x:activity.position(c,Date.now())[0],at:activity.time};
      jukebox.voice(c,ev.kind==="bond");
    }
    paintScene();
    lastFrame=time;
  } else lastFrame=null;
  frameId=requestAnimationFrame(animateScene);
}
function startScene() {
  if(frameId===null) frameId=requestAnimationFrame(animateScene);
}

// The play table runs on the café's animation clock. Neither game advances in a hidden tab.
class PlayRound {
  constructor(kind,slow=false,random=Math.random) {
    this.kind=kind;
    this.slow=slow;
    this.random=random;
    this.goal=kind==="ball"?10:4;
    this.score=this.time=this.x=this.paddle=this.catX=this.index=0;
    this.lives=3;
    this.z=-1.24;
    this.phase="ready";
    this.notes=[];
    this.flash=-1;
    this.strike=-1;
    this.effect="";
    this.until=0;
    this.beat=slow?.94:.72;
    this.sounds=[];
  }
  signal(effect,note=-1) {
    this.effect=effect;
    this.flash=note;
    this.strike=this.time;
    this.sounds.push(note<0?effect:note);
  }
  start() {
    if(this.phase!=="ready")return;
    if(this.kind==="ball")this.serve();
    else this.listen(true);
  }
  serve() {
    this.phase="flight";
    const speed=(3.75+this.score*.37)*(this.slow?.65:1);
    this.vz=speed;
    const target=this.x>1?-1:this.x< -1?1:this.random()<.5?-1:1;
    this.vx=(target*(1.55+this.random()*2.35)-this.x)*speed/4.86;
    this.signal("swat");
  }
  listen(extend=false) {
    if(extend){
      if(!this.notes.length)this.notes.push(Math.floor(this.random()*3));
      const last=this.notes.at(-1);
      this.notes.push((last+1+Math.floor(this.random()*2))%3);
    }
    this.phase="listen";
    this.index=0;
    this.until=this.time+.65;
  }
  tap(i) {
    if(this.phase!=="echo"||![0,1,2].includes(i))return;
    if(i!==this.notes[this.index])return this.miss();
    this.signal("note",i);
    if(++this.index===this.notes.length){
      this.score++;
      this.phase=this.score===this.goal?"done":"bravo";
      this.until=this.time+.92;
    }
  }
  miss() {
    this.signal("miss");
    this.phase=--this.lives?"retry":"done";
    this.until=this.time+1.12;
  }
  move(x) {
    this.paddle=Math.max(-3.42,Math.min(3.42,x));
  }
  step(dt) {
    if(this.phase==="ready"||this.phase==="done")return;
    this.time+=dt;
    if(this.phase==="retry"&&this.time>=this.until){
      if(this.kind==="ball"){
        this.x=this.catX=0;this.z=-1.24;
        this.serve();
      }else this.listen();
    }
    if(this.phase==="bravo"&&this.time>=this.until)this.listen(true);
    if(this.phase==="listen"&&this.time>=this.until){
      if(this.index===this.notes.length){
        this.index=0;this.phase="echo";
      }else{
        this.signal("note",this.notes[this.index++]);
        this.until=this.time+this.beat;
      }
    }
    if(this.phase!=="flight")return;
    // Small steps keep the collision plane stable on slower GPUs.
    while(dt>0&&this.phase==="flight"){
      const slice=Math.min(.008,dt);dt-=slice;
      this.x+=this.vx*slice;this.z+=this.vz*slice;
      if(Math.abs(this.x)>4.12){
        this.x=Math.sign(this.x)*(8.24-Math.abs(this.x));
        this.vx*=-1;
      }
      if(this.vz<0){
        this.catX+=(this.x*.88-this.catX)*Math.min(1,slice*(this.z<0?35:10));
        if(this.z<=-1.24){this.z=-1.24;this.serve();}
      }else if(this.z>=3.62){
        this.z=3.62;
        const offset=this.x-this.paddle;
        if(Math.abs(offset)>1.43){this.miss();break;}
        this.signal("catch");
        if(++this.score===this.goal){this.phase="done";break;}
        this.vz*=-1;
        this.vx=offset*Math.abs(this.vz)*.78;
      }
    }
  }
  bank(state) {
    if(!this.score)return 0;
    const best=state.playBest??={ball:0,spoon:0};
    const gain=Math.max(0,this.score-best[this.kind])*(this.kind==="ball"?2:5);
    if(gain){
      best[this.kind]=this.score;
      state.coins+=gain;
    }
    return gain;
  }
}
