"use strict";

// Four cats in front, five in the middle, four behind and two on the furniture.
const slots=[[30,76],[70,76],[40,102],[20,102],[80,102],[50,76],[8,76],[92,76],
  [24,53],[76,53],[60,102],[-3,50],[103,50]];
// Empty spot beside the front row, in the same coordinates as the cats.
const cozyCorner=[0,102];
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
const smoothToy=t=>clamp(t)**2*(3-2*clamp(t));
// Keep the cat planted across impact. Both renderers use the same clock.
function toyBeat(ms) {
  const pulse=(a,b,c,d)=>smoothToy((ms-a)/(b-a))*smoothToy((d-ms)/(d-c));
  return {
    plant:pulse(-650,-125,165,740),
    crouch:pulse(-410,-205,-125,45),
    raise:pulse(-260,-125,-100,0),
    reach:pulse(-124,0,45,295),
    follow:pulse(0,90,110,340),
    focus:pulse(-420,-175,170,445)
  };
}
// Two diminishing parabolic bounces, followed by a quiet roll.
function toyBounce(t) {
  const arc=u=>4*clamp(u)*(1-clamp(u));
  return arc(t/.37)+.28*arc((t-.37)/.21);
}
const eatingMs=2000, pettingMs=1250, walkMs=540;
function careWalking(a,time) {
  if(!a?.phase?.target || a.instant) return false;
  return (time-a.start<walkMs && walkDistance(a.from,a.phase.target)>0) ||
    (a.phase.returnHome && a.until-time<walkMs);
}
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
    this.ball=[...ballHome];this.ballLift=0;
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
    // Each concurrent manual meal gets a distinct spot on the floor.
    const occupied=new Set([...this.care.values()].flat().filter(p=>
      p.type==="food" && p.until>now && p.room===room && p.mealSlot!==null && p.mealSlot!==undefined).map(p=>p.mealSlot));
    let mealSlot=0;
    while(occupied.has(mealSlot)) mealSlot++;
    let end=now;
    this.care.set(id,types.map(type=>{
      const start=end;
      end=hold?Infinity:end+(type==="food"?eatingMs:pettingMs);
      let target=guest?[guestX/9.6,52]:null;
      if(type==="food" && !stationary && !guest) target=[(mealSlot%5)*15,97-Math.floor(mealSlot/5)*17];
      return {type,start,until:end,guestX,guestSlot:guest?.slot,target,room,mealSlot:type==="food" && !stationary && !guest?mealSlot:null,returnHome:type===types.at(-1)};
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
        // Adding a regular changes the layout, but not the serving guest's slot.
        if(phase.guestSlot!==undefined) {
          phase.guestX=guestSeats[regularCount(state)][phase.guestSlot];
          phase.target[0]=phase.guestX/9.6;
        }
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
    const targets=cafeCats(state).filter(missingCare);
    return targets.length>0 && targets.every(c=>!this.busy(c.id,now));
  }
  perform(state,action,now,petHold=false) {
    const {type,id,key}=action;
    const busy=id=>this.busy(id,now);
    if(type==="kit" && !this.kitReady(state,now)) return null;
    const targets=type==="kit"?cafeCats(state).filter(missingCare):
      type==="pairCare"?[byId(state,action.a),byId(state,action.b)].filter(c=>c && missingCare(c)):
      [];
    if(type==="care" && (petHold?key!=="love" || this.carePhase(id,now)?.until!==Infinity:busy(id))) return null;
    if(["breed","pairCare"].includes(type) && [action.a,action.b].some(busy)) return null;
    if(type==="visit") action={...action,skip:state.cats.filter(c=>busy(c.id)).map(c=>c.id)};
    const plans=targets.map(c=>[c.id,["food","love"].filter(k=>!c[k])]);
    const result=type==="gardenBirth"?Garden.attempt(state,now,busy,action.turn):act(state,action,now);
    if(!result) return null;
    if(type==="decorate" && key==="cozy" && !state.active.includes("cozy")){
      for(const [id,a] of this.actions) if(a.seat===2)this.release(id);
    }
    if(type==="care" && !petHold) this.beginCare(id,[key],now,false,false,null,roomOf(byId(state,id)));
    if(result.visit) {
      const {cat,slot,fed,petted}=result.visit;
      const guest={slot,x:guestSeats[regularCount(state)][slot]};
      this.beginCare(cat.id,[...(petted?["love"]:[]),...(fed?["food"]:[])],now,false,false,guest,roomOf(cat));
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
      this.ball=[...ballHome];this.ballLift=0;
    }
  }
  sit(c,room,seat,asleep=false,instant=false) {
    this.room=room;
    if(this.reserved.has(seat) || [...this.actions.values()].some(a=>a.seat===seat) || this.actions.has(c.id)) return false;
    if(seat===2 && !asleep) return false;
    if(seat!==2 && seat!==3 && !roomSeats(room)[seat]) return false;
    this.actions.set(c.id,{type:asleep?"sleep":"sit",seat,start:this.time,until:this.time+this.interval(asleep?30:20,asleep?80:60),instant});
    return true;
  }
  wake(c) {
    this.release(c.id);
  }
  availableToPlay(cats,now) {
    return cats.filter(c=>!this.busy(c.id,now) && !["sleep","startled","together","stroll"].includes(this.actions.get(c.id)?.type));
  }
  tapToy(state,now,toy) {
    if(this.run)return;
    const spoon=toy==="spoon",count=regularCount(state);
    if(spoon ? !count : !state.ballOut)return;
    const ready=this.availableToPlay(roomCats(state),now);
    if(!ready.length)return "Wait for a cat to wake up or finish what it’s doing.";
    if(!spoon || state.reduced){
      this.play(ready,now,!spoon,false,null,state.reduced);
    }else{
      const leader=ready.find(c=>!adult(c,now))||ready[0];
      this.playWithSpoon(ready,leader,now,count,false,true);
    }
    // Leave time for a replay before an automatic greeting can claim both cats.
    if(this.run)this.nextSocial=Math.max(this.nextSocial,this.time+this.run.duration+3000);
  }
  play(cats,now,withBall,spontaneous=false,chosen=null,reduced=false) {
    if(this.run || spontaneous && this.time-this.lastPlay<20000) return false;
    const ready=this.availableToPlay(cats,now);
    if(chosen && !ready.includes(chosen) || !ready.length) return false;
    const kittens=ready.filter(c=>!adult(c,now));
    const pool=kittens.length?kittens:ready;
    const cat=chosen||(withBall?pool.reduce((a,b)=>
      walkDistance(this.position(a,now),this.ball)<=walkDistance(this.position(b,now),this.ball)?a:b
    ):pool[Math.floor(this.random()*pool.length)]);
    const start=cat?this.position(cat,now):null;
    if(cat) this.actions.delete(cat.id);
    const fast=cat && !adult(cat,now);
    const duration=reduced?650:fast?2600:2200;
    const dir=withBall?(start[0]>this.ball[0]?-1:1):(start?.[0]>50?-1:1);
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
      // Send the ball to a paw's reach in front of the receiver's seat.
      // Choose the next player before placing the ball to avoid a cross-room dash.
      let next,to;
      if(relay){
        const ideal=[50+dir*24,92];
        remaining.sort((a,b)=>walkDistance(home(a,now,this.compact),ideal)-walkDistance(home(b,now,this.compact),ideal));
        next=remaining.shift();
        const [rx,ry]=home(next,now,this.compact);
        const tx=rx-dir*widthFor(next,now,this.compact)*.45;
        const across=dir>0?Math.max(from[0]+10,tx):Math.min(from[0]-10,tx);
        to=[Math.max(14,Math.min(86,across)),Math.max(76,Math.min(110,ry+10))];
      }else to=[50+dir*this.random()*20,115];
      const duration=relay?800+this.random()*250:1150;
      const start=player===first?r.start:home(player,now,this.compact);
      if(player) this.actions.delete(player.id);
      r.passes.push({id:player?.id,start,at,dir,from,to,duration,hop:player && !adult(player,now)?11:5});
      at+=duration;
      if(!relay) break;
      player=next;
      from=to;
      dir=-dir;
    } while(player);
    r.duration=at;
  }
  playWithSpoon(cats,leader,now,count,spontaneous=false,manual=false) {
    if(!count || this.run || spontaneous && this.time-this.lastPlay<20000)return false;
    const ready=this.availableToPlay(cats,now);
    if(!ready.includes(leader))return false;
    const players=ready.filter(c=>c!==leader).slice(0,2);
    // Natural encounters still need a kitten and two receivers. A tap can
    // also invite a lone cat to knock the spoon down, or a pair to pass it.
    if(!manual && (adult(leader,now)||players.length<2))return false;
    const [x,y]=spoonHome(count);
    const start=this.position(leader,now);
    const spoonRow=this.spoonRow??73;
    // Keep the same two contact points and the same stance for the entire rally.
    players.sort((a,b)=>this.position(a,now)[0]-this.position(b,now)[0]);
    const ends=[[40,spoonRow],[60,spoonRow]];
    const positions=players.map((c,i)=>{
      const from=this.position(c,now);
      const side=players.length===1&&from[0]>50?1:i;
      const dir=side?-1:1,reach=widthFor(c,now,this.compact)*.45;
      return {id:c.id,from,dir,target:ends[side],to:ends[1-side],
        spot:[ends[side][0]-dir*reach,spoonRow-reach]};
    });
    for(const c of [leader,...players]) this.actions.delete(c.id);
    const passes=[];
    for(let i=0;i<(players.length===2?4:players.length);i++) {
      const {id,dir,target,to}=positions[i%2];
      passes.push({id,from:target,to,dir,at:spoonLand+550+i*900,duration:900});
    }
    this.run={id:leader.id,start,at:this.time,duration:(passes.at(-1)?.at??spoonLand)+1550,passes,
      spoon:{home:[x,y],row:spoonRow,x,y,angle:-8,lift:0,positions}};
    this.lastPlay=this.time;
    return true;
  }
  moveSpoon(elapsed) {
    const {spoon,passes}=this.run;
    const [x,y]=spoon.home;
    const fall=clamp((elapsed-spoonTap)/(spoonLand-spoonTap));
    if(!passes.length || elapsed<passes[0].at) {
      spoon.x=passes.length?lerp(x,passes[0].from[0]*9.6,ease((elapsed-spoonTap)/(passes[0].at-spoonTap))):x;
      spoon.lift=toyBounce((elapsed-spoonLand)/800)*.115;
      spoon.y=lerp(y,spoon.row*5.7,fall**2);
      spoon.angle=-8+fall*188;
      return;
    }
    const pass=passes.findLast(p=>elapsed>=p.at);
    const t=clamp((elapsed-pass.at)/pass.duration);
    spoon.x=lerp(pass.from[0],pass.to[0],ease(t))*9.6;
    spoon.y=lerp(pass.from[1],pass.to[1],ease(t))*5.7;
    spoon.lift=toyBounce(t)*.045;
    spoon.angle=172+(passes.indexOf(pass)%2?1-ease(t):ease(t))*150;
  }
  spoonStance(id) {
    const run=this.run,player=run?.spoon?.positions.find(p=>p.id===id);
    if(!player)return null;
    const elapsed=this.time-run.at,remaining=run.duration-elapsed;
    return {...player,returning:remaining<850,
      travel:smoothToy(Math.min(elapsed-spoonTap,remaining)/850)};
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
      const warmth=[a,b].some(cat=>natureOf(state,cat)===1)?1.5:1;
      const weight=warmth/(1+walkDistance(p,q)/42);
      pairs.push({a,b,left,right,mid,row,rank:this.random()*weight});
    }
    if(!pairs.length)return false;
    const {a,b,left,right,mid,row}=pairs.sort((a,b)=>b.rank-a.rank)[0];
    const types=[natureOf(state,a),natureOf(state,b)];
    const lively=types.some(i=>i===2||i===4)||!adult(a,now)||!adult(b,now);
    const quiet=types.includes(3)||types.includes(5);
    const options=lively?["tag","groom","tag","nap"]:quiet?["nap","groom","rub","nap"]:["groom","nap","tag","rub"];
    if(state.reduced)kind="rub";
    kind??=options[Math.floor(this.random()*options.length)];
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
      const t=smoothToy(Math.min(elapsed,run.duration-elapsed)/800);
      const [sx,sy]=elapsed<800?run.start:[x,y];
      const [spoonX]=run.spoon.home;
      return [lerp(sx,(spoonX+22)/9.6,t),lerp(sy,27,t)-Math.sin(t*Math.PI)*10];
    }
    const stance=this.spoonStance(c.id);
    if(stance){
      const [sx,sy]=stance.returning?[x,y]:stance.from;
      return [lerp(sx,stance.spot[0],stance.travel),lerp(sy,stance.spot[1],stance.travel)];
    }
    const pass=this.swat(c.id);
    if(pass) {
      const ms=this.time-run.at-pass.at;
      const t=toyBeat(ms).plant;
      const reach=widthFor(c,now,this.compact)*.45;
      const origin=ms<0?pass.start:[x,y];
      return [lerp(origin[0],pass.from[0]-pass.dir*reach,t),
        lerp(origin[1],pass.from[1]-reach,t)];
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
      if(a.phase.guestX!=null) return [lerp(sx,tx,t),lerp(sy,ty,t)];
      return [lerp(sx,tx,t),lerp(sy,ty,t)-Math.sin(t*Math.PI)*4];
    }
    if(a.type==="startled") return [x,y-Math.sin(elapsed/760*Math.PI)*4];
    if(a.seat===undefined) return [x,y];
    let [px,py]=cozyCorner;
    if(a.seat!==2){
      const target=a.seat===3?{x:475,y:260}:roomSeats(this.room)[a.seat];
      px=target.x/9.6;
      py=target.y/5.7-widthFor(c,now,this.compact)*.45*960/570;
    }
    const t=a.instant?1:clamp(Math.min(elapsed,a.until-this.time)/900);
    if(t===1)return [px,py];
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
        this.events.push({kind:"greeting",id});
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
        this.ball=[...ballHome];this.ballLift=0;
      } else {
        if(r.spoon) this.moveSpoon(elapsed);
        else if(r.passes && elapsed>=r.contact) {
          const p=r.passes.findLast(p=>elapsed>=p.at);
          const t=clamp((elapsed-p.at)/p.duration);
          this.ballLift=toyBounce(t)*p.hop*.037;
          this.ball=[lerp(p.from[0],p.to[0],ease(t)),lerp(p.from[1],p.to[1],ease(t))];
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
        } else {
          const seats=state.active.includes("cozy")?[2,0,1]:[0,1];
          if(!seats.some(seat=>this.sit(c,this.room,seat,true,state.reduced)))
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
// The two beckoning cats sit between the album and mission cups.
const crownAwards=[19,47,16,whiteNeko,goldenNeko,63,48,29];
const trophyColumns=10;
const trophyRows=Math.ceil((achievements.length-crownAwards.length)/trophyColumns);
const trophySlots=(()=>{
  let ordinary=0;
  return achievements.map((_,index)=>{
    const crown=crownAwards.indexOf(index);
    if(crown>=0)return {row:-1,col:crown};
    // Keep the original seven shelves in order. Center the four coffee cups.
    const slot=ordinary<60?(ordinary*23+7)%60:ordinary+(ordinary>=70?3:0);
    ordinary++;
    return {row:Math.floor(slot/trophyColumns),col:slot%trophyColumns};
  });
})();
function trophyList(state){
  return achievements.map((_,i)=>i).filter(i=>earnedAward(state,i))
    .sort((a,b)=>state.awards[awardId(a)]-state.awards[awardId(b)])
    .map(i=>({index:i,...trophySlots[i],...awardTheme(i)}));
}
function placedTrophies(state){
  return trophyList(state).filter(t=>!state.pendingTrophies?.includes(awardId(t.index)));
}
function trophyArt(index){
  if(index===whiteNeko||index===goldenNeko)return awardArt(index,true).replace('class="awardArt"','class="prizeCup"');
  const {shape,color}=awardTheme(index),grand=trophySlots[index].row<0;
  const emblem=`<polygon points="${trophyShapes[shape].join(" ")}" fill="${color}" stroke="#fff1b1" stroke-width="1.6"/>`;
  return `<svg viewBox="-24 -26 48 52" aria-hidden="true" class="prizeCup">
    <path d="M-12 -11H-20Q-21 2 -7 3M12 -11H20Q21 2 7 3" fill="none" stroke="#cf8427" stroke-width="3"/>
    <path d="M-3 3H3L4 13L10 16H-10L-4 13Z" fill="#ecaa36" stroke="#995120"/>
    <path d="M-14 -14H14Q14 7 0 8Q-14 7 -14 -14Z" fill="#ffce58" stroke="#a86422" stroke-width="1.3"/>
    <path d="M-10 -11Q-9 0 -4 3" stroke="#fff3ac" stroke-width="2.5" fill="none"/>
    <g transform="translate(0 -4) scale(.8)">${emblem}</g>
    <rect x="-13" y="15" width="26" height="9" rx="2" fill="#6b3825"/>
    <rect x="-10" y="16" width="20" height="6" rx="1" fill="#ffe18b"/>
    ${grand?`<path d="M-13 -14L-15 -23L-6 -18L0 -25L6 -18L15 -23L13 -14Z" fill="#ffcb46" stroke="#aa6122"/>
      <circle cy="-19" r="2.5" fill="${color}"/>`:""}
  </svg>`;
}
function shelfPoint(index){
  const {row,col}=trophySlots[index];
  return row<0?[11.5+20*col,-10]:[14+col*15,40+row*130/(trophyRows-1)];
}
function cabinetArt(list,expanded=false){
  const cups=list.map(({shape,color,index,row})=>{
    const [x,y]=shelfPoint(index);
    if(row<0)return trophyArt(index).replace("<svg ",`<svg x="${x-10}" y="-21" width="20" height="23" `);
    return `<g transform="translate(${x} ${y}) scale(.75)">
      <path d="M-1 1H1V9H-1Z" fill="#ffda67"/>
      <polygon points="${trophyShapes[shape].join(" ")}" transform="scale(.56)" fill="${color}" stroke="#ffe0a2" stroke-width="1.7"/>
      <rect x="-5" y="8" width="10" height="4" rx="1" fill="#ffcf64"/></g>`;
  }).join("");
  return `<svg viewBox="0 ${expanded?"-26 163 216":"0 163 190"}" aria-hidden="true">
    <rect x="3" y="3" width="157" height="184" rx="6" stroke="#965132" stroke-width="6" fill="#21484a"/>
    <text x="81" y="21" fill="#ffdf86" text-anchor="middle" font-weight="bold">${list.length} / ${achievements.length}</text>
    ${repeat(trophyRows,i=>rect(5,49+i*130/(trophyRows-1),153,4,"#d7894f"))}${cups}</svg>`;
}
function renderCabinet(){
  const button=$("trophies"),key=JSON.stringify([s.awards,s.pendingTrophies]);
  if(button.dataset.awards===key)return;
  button.dataset.awards=key;
  const list=placedTrophies(s);
  button.title="Awards · "+list.length+" / "+achievements.length;
  button.setAttribute("aria-label",button.title);
  if(!window.harbor3D)button.innerHTML=cabinetArt(list);
  let crowns=$("crownTargets");
  if(!crowns){
    crowns=document.createElement("div");
    crowns.id="crownTargets";
    button.after(crowns);
  }
  crowns.innerHTML=list.filter(t=>t.row<0).map(({index})=>{
    const name="Inspect "+achievements[index][0];
    return `<button id="crown${index}" data-action="inspectAward ${index}" title="${name}" aria-label="${name}" style="left:${shelfPoint(index)[0]*100/163}%"></button>`;
  }).join("");
}
let railStamp="";
function renderRail() {
  const cards=s.rail.map(id=>s.cards.find(card=>card.id===id));
  const stamp=JSON.stringify(cards.map(c=>[c.id,c.name,c.g,c.special]));
  if(railStamp===stamp)return;
  railStamp=stamp;
  document.querySelectorAll("#scene .railPhoto").forEach(button=>button.remove());
  cards.forEach((card,i)=>{
    const button=document.createElement("button");
    button.className="railPhoto";
    button.id="railPhoto"+card.id;
    button.dataset.action="postcard "+card.id;
    button.title="Read postcard from "+card.name;
    button.setAttribute("aria-label",button.title);
    if(!window.harbor3D)button.style.left=(521+80*i)/12+"%";
    $("scene").append(button);
  });
}
function renderScene() {
  renderCabinet();
  renderRail();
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
  const key=[s.currentRoom,total(s),s.owned.join(),s.active.join(),harborView(s),railStamp,regulars(s).join()].join("/");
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
  $("tapYarn").hidden=!s.ballOut;
  $("tapSpoon").hidden=!regularCount(s);
  const toy=$("ball");
  if(window.harbor3D){
    if(!cats.some(c=>c.id===selected)) harbor3D.closeup(false);
    paintScene();
    return;
  }
  if(!s.ballOut) toy.replaceChildren();
  else if(!toy.firstChild || toy.dataset.color!==String(s.ballColor)) {
    toy.dataset.color=s.ballColor;
    toy.innerHTML=`<span class="yarn" aria-hidden="true">${yarn(s.ballColor)}</span>`;
  }
  paintScene();
}
// Follow a visitor's own care appointment first, then play, then the room.
function guestFocus(cats,activity,seat,slot,reduced) {
  if(reduced || !cats.length) return null;
  const visit=cats.find(c=>activity.actions.get(c.id)?.phase?.guestX===seat);
  if(visit) return visit;
  const player=cats.find(c=>c.id===activity.run?.id);
  if(player) return player;
  const turn=Math.floor((activity.time+slot*1370)/5800);
  return cats[(slot+turn)%cats.length];
}
function paintScene() {
  if($("greenhouse").open)return;
  const now=Date.now();
  activity.syncCare(s,now);
  $("tapYarn").disabled=$("tapSpoon").disabled=!!activity.run;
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
    const walking=careWalking(a,activity.time);
    if(visiting && type==="love" && !walking) petting.add(a.phase.guestX);
    const meal=type==="food" && !localMeal && !walking;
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
    const player=activity.spoonStance(c.id);
    const contact=pass || (sprint?run:null);
    const elapsed=contact?activity.time-run.at-(pass?.at??run.contact):0;
    let pose=contact?(run.reduced || Math.abs(elapsed)<140?"pawing":elapsed< -470?"crouch":"running"):type;
    if(watching) {
      const ms=activity.time-run.at;
      pose=ms<800 || ms>run.duration-800?"running":ms<spoonTap-170?"crouch":ms<spoonTap+160?"pawing":"watching";
      pet.style.setProperty("--gaze",Math.max(-1,Math.min(1,(run.spoon.x-run.spoon.home[0]-22)/90)));
    } else if(player){
      pose=player.travel===1?"watching":player.travel>0?"running":type;
      pet.style.setProperty("--gaze",clamp((run.spoon.x/9.6-player.target[0])*player.dir/20)*.4);
    }
    if(pass&&!player&&walkDistance(pass.start,pass.from)<15){
      pose="watching";
      pet.style.setProperty("--gaze","0");
    }
    if(!s.reduced&&(pass||watching)){
      const beat=toyBeat(watching?activity.time-run.at-spoonTap:elapsed);
      if(beat.raise||beat.reach||beat.follow)pose="pawing";
      pet.style.setProperty("--bat",(-45*beat.raise-71*beat.reach-17*beat.follow)+"deg");
    }
    if(!s.reduced&&(type==="moment"||type==="together"))pose+=" "+a.kind;
    if(type==="together"&&a.kind==="tag"&&!s.reduced){
      const beat=pawExchange(activity.time,a);
      pose+=a.side===1?" facingRight":" facingLeft";
      pet.style.setProperty("--tap",(a.side*(-52*beat.reach-17*beat.raise))+"deg");
      pet.style.setProperty("--duck",(a.side*(6*beat.coil-8*beat.duck))+"deg");
    }
    if(!pass&&!watching||s.reduced)pet.style.removeProperty("--bat");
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
  const seats=guestSeats[regularCount(s)],cats=roomCats(s);
  seats.forEach((x,slot)=>{
    $("regular"+slot)?.classList.toggle("petting",petting.has(x));
    const cat=guestFocus(cats,activity,x,slot,s.reduced);
    const gaze=cat?Math.max(-1,Math.min(1,(activity.position(cat,now)[0]*9.6-x)/240)):0;
    const face=$("guestHead"+slot);
    face?.style.setProperty("--turn",(gaze*6).toFixed(1)+"deg");
    face?.style.setProperty("--look",(gaze*2).toFixed(1)+"px");
  });
  const spoon=$("teaspoon");
  if(spoon) {
    const moving=activity.run?.spoon;
    const remaining=moving?activity.run.duration-(activity.time-activity.run.at):0;
    const onFloor=remaining>250;
    const [sx,sy]=onFloor?
      [moving.x,moving.y]:spoonHome(regularCount(s));
    const drawY=sy-(onFloor?moving.lift*65:0);
    $("tapSpoon").style.left=sx/9.6+"%";
    $("tapSpoon").style.top=drawY/5.7+"%";
    if(moving || spoon.dataset.moving) {
      spoon.setAttribute("transform",`translate(${sx} ${drawY}) rotate(${onFloor?moving.angle:-8})`);
      spoon.style.opacity=moving?clamp(Math.abs(remaining-250)/250):1;
      spoon.dataset.moving=moving?"yes":"";
    }
  }
  const ball=$("ball").firstElementChild;
  if(ball) {
    $("tapYarn").style.left=ball.style.left=activity.ball[0]+"%";
    $("tapYarn").style.top=ball.style.top=(activity.ball[1]-activity.ballLift*11)+"%";
    ball.firstChild.style.rotate=activity.angle+"deg";
    const hits=activity.run?.hits||0;
    if(ball.dataset.hits!==String(hits)) {
      ball.dataset.hits=hits;
      ball.querySelector(".rally")?.remove();
      if(hits) ball.insertAdjacentHTML("beforeend",`<span aria-hidden="true" class="rally">${hits>1?"×"+hits:"✦"}</span>`);
    }
  }
}
const graphicsProfiles={
  Performance:{fps:30,pixels:1000000,shadow:0},
  Balanced:{fps:60,pixels:2350000,shadow:1024},
  High:{fps:Infinity,pixels:4150000,shadow:1536}
};
const idleDelayMs=15000;
let graphics="Balanced",limitIdleFps=true,lastInput=0,nextSceneTime=0;
function wakeScene(){
  const now=performance.now();
  if(limitIdleFps && now-lastInput>=idleDelayMs)nextSceneTime=0;
  lastInput=now;
}
function sceneRate(profile,idle){
  return limitIdleFps && idle?30:graphicsProfiles[profile].fps;
}
// Carry fractional frame time forward on displays that don't divide evenly
// into the target rate. Never replay a backlog after a stall.
function nextSceneDeadline(time,deadline,fps){
  const interval=1000/fps;
  return (time-deadline<interval?deadline:time)+interval;
}
function animateScene(time) {
  frameId=null;
  if(time+.5<nextSceneTime){
    frameId=requestAnimationFrame(animateScene);
    return;
  }
  nextSceneTime=nextSceneDeadline(time,nextSceneTime,sceneRate(graphics,time-lastInput>=idleDelayMs));
  if(prizeFlight){
    // Keep the cabinet still and leave the frame budget to the trophy overlay.
    lastFrame=null;
  } else if($("greenhouse").open){
    if(!document.hidden&&!panel.open&&!confirmBox.open)GardenUI.frame(time);
    lastFrame=null;
  } else if(!document.hidden && !panel.open && !detail.open && !confirmBox.open) {
    activity.frame(s,Date.now(),lastFrame===null?0:Math.min(100,time-lastFrame));
    for(const ev of activity.events.splice(0)){
      const c=byId(s,ev.id);
      if(c&&ev.kind==="call")activity.chirp={id:c.id,x:activity.position(c,Date.now())[0],at:activity.time};
      jukebox.voice(c,ev.kind==="greeting");
    }
    paintScene();
    lastFrame=time;
  } else lastFrame=null;
  frameId=requestAnimationFrame(animateScene);
}
function startScene() {
  if(frameId===null) frameId=requestAnimationFrame(animateScene);
}
