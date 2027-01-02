"use strict";

const ink = "#36283a";
const fur = ["#48414C","#955B44","#8596AF","#BA9AB8","#e6793d","#e9bc81"];
const stripes = ["#928294","#603b37","#536785","#876887","#a64c27","#b37a48"];
const cream = "#fff8eb";
const svg = (view,body,cls="") => `<svg class="${cls}" viewBox="${view}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const path = (d,fill="none",stroke="none",width=3,attr="") => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${attr}/>`;
const oval = (x,y,rx,ry,fill,attr="") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${attr}/>`;
const rect = (x,y,w,h,fill,r=0,attr="") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${attr}/>`;
const repeat = (n,render) => Array.from({length:n},(_,i)=>render(i)).join("");
const paw = (color=ink) => svg("0 0 48 48",oval(24,33,15,11,color)+
  repeat(4,i=>oval(7+i*11.3,i===0||i===3?19:10,5.5,7,color,`transform="rotate(${i*20-30} ${7+i*11.3} 15)"`)));
const heart = color => path("M24 43C19 37 2 28 2 16C2 4 17 1 24 12C31 1 46 4 46 16C46 28 29 37 24 43Z",color,ink,2.5);
const bowl = filled => path("M3 19H45L40 36Q24 43 8 36Z","#f3a36c",ink,3)+
  oval(24,19,21,6,"#92574d",'stroke="#36283a" stroke-width="2.5"')+
  (filled?repeat(6,i=>oval(11+i*5,18-i%2*4,4,3,"#f8c46b")):"")+oval(24,31,5,4,cream);
const icons = {
  mad:bowl(true), love:heart("#ee786b"), coin:oval(24,24,21,21,"#ffca56",'stroke="#b67632" stroke-width="3"')+
    oval(24,24,15,15,"#ffe389")+path("M24 13L27 21L35 24L27 27L24 35L21 27L13 24L21 21Z","#cd8736"),
  album:path("M4 8Q16 4 24 11Q32 4 44 8V40Q32 36 24 43Q16 36 4 40Z","#ffdfa2",ink)+path("M24 11V43M10 17H17M10 23H17M31 17H38M31 23H38","none",ink),
  award:path("M13 25L8 45L17 40L23 45L25 29L30 45L36 40L43 44L35 24","#e27a62",ink)+oval(24,18,16,16,"#ffcd61",'stroke="#36283a" stroke-width="3"')+path("M24 8L27 15L35 16L29 21L30 28L24 24L18 28L19 21L13 16L21 15Z",cream),
  medal:path("M7 3H20L28 21H15ZM28 3H41L33 21H20Z","#307b79",ink,2.5)+
    oval(24,30,16,16,"#edab31",'stroke="#8e571c" stroke-width="2.5"')+
    oval(24,30,12,12,"#ffe591",'stroke="#d49831" stroke-width="1.5"')+path("M24 21L27 27L34 28L29 32L30 39L24 36L18 39L19 32L14 28L21 27Z","#b77520"),
  cosmetics:path("M24 4C11 4 3 13 3 25S13 44 24 44C31 44 34 39 29 35S29 27 35 28C45 30 48 19 41 11C37 6 31 4 24 4Z","#f6d5a5",ink)+
    oval(15,14,4,4,"#e97c60")+oval(28,11,4,4,"#559d8e")+oval(38,19,4,4,"#8596af")+oval(11,26,4,4,"#ceab58"),
  settings:repeat(8,i=>rect(20,1,8,11,ink,2,`transform="rotate(${45*i} 24 24)"`))+oval(24,24,18,18,ink)+oval(24,24,9,9,cream),
  cats:path("M5 26L6 5L18 13Q24 11 30 13L42 5L43 26Q42 42 24 42Q6 42 5 26Z","#f3a36c",ink)+oval(16,26,2,3,ink)+oval(32,26,2,3,ink)+path("M21 31L24 34L27 31",ink,ink,2),
  guests:rect(3,9,42,30,"#faad82",4,'stroke="#36283a" stroke-width="3"')+path("M4 12L24 28L44 12","none",ink),
  shop:path("M8 17V42H40V17","#ffdb9d",ink)+rect(15,27,9,15,"#559d8e")+path("M3 17L9 5H39L45 17Q42 28 34 21Q29 28 24 21Q19 28 14 21Q6 28 3 17Z","#e97c60",ink)
};
const icon = name => name==="paw" ? paw() : svg("0 0 48 48",icons[name]);

// Reuse the same crown and cheek markings at both head sizes.
function facePattern(type,mark) {
  if(type===0) return path("M59 33L73 56L69 30ZM75 28L81 54L87 28ZM93 30L89 56L103 33ZM28 65L46 72L27 74ZM134 65L116 72L135 74ZM33 85L50 83L38 94ZM129 85L112 83L124 94Z",mark);
  if(type===1) return path("M52 34Q70 23 72 39Q73 46 65 51Q69 37 52 34ZM110 34Q92 23 90 39Q89 46 97 51Q93 37 110 34ZM75 29Q81 27 87 29Q88 41 81 49Q74 41 75 29ZM29 62Q45 64 43 79Q31 76 29 62ZM133 62Q117 64 119 79Q131 76 133 62Z",mark);
  if(type===2) return oval(81,36,5,6,mark)+oval(65,42,5,4,mark)+oval(97,42,5,4,mark)+
    oval(36,65,5,6,mark)+oval(126,65,5,6,mark)+oval(41,76,3,3,mark)+oval(121,76,3,3,mark);
  return "";
}

// Tinted body fur keeps white socks and blazes visible on even the palest points.
const pointCoats=["#ead9c5","#f2ddc2","#e0e3e9","#ecdee6","#f7dfb9","#f6e5cb"];
function pointPaws(coat,point,top,bottom) {
  const id="pointPaws-"+(++specialArtSequence);
  // Keep the fade aligned across both pairs of paws.
  const defs=`<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${top}" y2="${bottom}">
    <stop stop-color="${coat}"/><stop offset="1" stop-color="${point}"/>
  </linearGradient></defs>`;
  return {defs,fill:`url(#${id})`};
}
function pointMask(point,patch,type,mark) {
  const mask="M38 61C43 44 61 48 69 40Q81 29 93 40C101 48 119 44 124 61Q132 80 110 91Q98 105 81 105Q64 105 52 91Q30 80 38 61Z";
  return path(mask,point,point+"40",7)+
    (patch?path("M92 40Q98 48 111 49Q124 53 124 68L109 60Q96 58 92 40ZM39 64Q51 56 46 73L54 89Q34 80 39 64Z",patch):"")+
    '<g transform="translate(15 14) scale(.815)">'+facePattern(type,mark)+'</g>'+
    oval(81,88,21,12,"#fff8eb33");
}

let specialArtSequence=0;
// The illustrated portraits and the 3D coat textures share the same two-tone
// motifs. Each path is centered on the origin in a 20-unit square.
const specialPatterns={
  lagoon:{palette:["#0bbbc6","#123e87","#bafff5"],accent:"#51e5d6",
    shape:"M-10 4Q-4 -11 4 -7Q10 -5 7 1Q4 -4 1 0Q-1 5 10 4Q1 12 -10 4Z",detail:"M-9 5Q-4 0 -1 1Q-1 6 8 5Q0 11 -9 5Z"},
  honeycomb:{palette:["#e79b1f","#6e3616","#ffec85"],accent:"#af5611",
    shape:"M0 -10L9 -5V5L0 10L-9 5V-5Z",detail:"M0 -7L6 -3V3L0 7L-6 3V-3Z"},
  clover:{palette:["#5cbf55","#12603b","#dbff98"],accent:"#29904d",
    shape:"M0 0C-12 -1 -11 -10 -3 -9Q0 -9 0 -4C2 -13 14 -6 7 -1Q5 1 2 0C13 2 6 13 0 6C-5 13 -13 4 0 0Z",detail:"M0 -6L1 -1L6 -1L1 1L0 6L-1 1L-6 2L-2 0Z"},
  strawberry:{palette:["#ff506f","#ad1747","#fff4cd"],accent:"#74d673",
    shape:"M0 10C-18 -5 -5 -9 0 -5C5 -9 18 -5 0 10Z",detail:"M0 -4L-8 -8L-3 -8L0 -11L3 -8L8 -8L4 -4L6 -1L0 -3L-5 -1Z"},
  amethyst:{palette:["#ac64eb","#431164","#ffdeff"],accent:"#9546c7",
    shape:"M0 -11L7 -4L5 6L0 11L-6 5L-7 -4Z",detail:"M0 -9L3 -3L1 8L-2 4L-3 -3ZM4 -2L6 -3L4 5L2 7Z"},
  koi:{palette:["#fff3dc","#fa6937","#fffcf4"],accent:"#302e3a",
    shape:"M-11 0Q-4 -10 5 -2L10 -5L8 0L10 5L5 2Q-4 10 -11 0Z",detail:"M-8 -2Q-5 -6 -2 -4L-1 1Q-5 4 -8 -2ZM1 -3L5 -1L2 4Z"},
  firefly:{palette:["#156456","#082c36","#fbff76"],accent:"#4ecdaa",
    shape:"M0 -6C7 -6 7 7 0 9C-7 7 -7 -6 0 -6Z",detail:"M0 -2C-6 -15 -15 -5 -3 1L0 -1L3 1C15 -5 6 -15 0 -2Z"},
  monarch:{palette:["#e9711a","#301f39","#fff6d2"],accent:"#ed6515",
    shape:"M0 -2C-12 -15 -12 -3 -6 1C-11 8 -3 12 0 3C3 12 11 8 6 1C12 -3 12 -15 0 -2Z",detail:"M-1 -1L-8 -5L-6 0L-1 1L-5 3L-4 6L-1 3ZM1 -1L8 -5L6 0L1 1L5 3L4 6L1 3Z"},
  eclipse:{palette:["#373347","#121320","#ffbb5c"],accent:"#191729",
    shape:"M0 -10A10 10 0 1 1 -.01 -10Z",detail:"M-1 -8A8 8 0 1 1 -1.01 -8Z"},
  phoenix:{palette:["#cf2a36","#651440","#ffdb69"],accent:"#fd6d24",
    shape:"M0 11C-6 6 -11 2 -10 -8L-3 -1L0 -10L3 -1L10 -8C11 2 6 6 0 11Z",detail:"M0 9L-6 -1L-1 3L0 -4L1 3L6 -1Z"}
};
function specialOverlay(key, curled=false) {
  // Original pose geometry supplies the coat; ornaments are a separate layer.
  const pos=(x,y)=>curled?[25+x*.82,94+y*.38]:[x,y];
  const sparkle=(x,y,r,color)=>{const [px,py]=pos(x,y);return oval(px,py,r,r,color)};
  const star=(x,y,r,color)=>{const [px,py]=pos(x,y);return path(`M${px} ${py-r}L${px+r*.24} ${py-r*.24}L${px+r} ${py}L${px+r*.24} ${py+r*.24}L${px} ${py+r}L${px-r*.24} ${py+r*.24}L${px-r} ${py}L${px-r*.24} ${py-r*.24}Z`,color)};
  const ribbon=(d,color,width=5)=>path(d,"none",color,width);
  const gradient=(id,stops)=>'<defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1">'+stops.map(([offset,color])=>'<stop offset="'+offset+'" stop-color="'+color+'"/>').join("")+'</linearGradient></defs>';
  const jewel=(x,y,color)=>{const [px,py]=pos(x,y);return path(`M${px} ${py-8}L${px+7} ${py-2}L${px+4} ${py+8}L${px-4} ${py+8}L${px-7} ${py-2}Z`,color,"#fff4df",1.5)};
  let art="";
  const motif=specialPatterns[key];
  if(motif) {
    const [base,tip,light]=motif.palette;
    art=gradient("special"+key,[[0,tip],[.42,base],[.62,base],[1,tip]])+
      [[42,48,1],[81,37,.9],[120,46,1],[57,122,.8],[100,117,1.15],[134,143,.85],[81,152,.72]].map(([x,y,r],i)=>{
        const [px,py]=pos(x,y);
        return `<g transform="translate(${px} ${py}) rotate(${(i%3-1)*17}) scale(${r*(curled?.72:1)})">`+
          path(motif.shape,light,tip,.8)+path(motif.detail,motif.accent)+"</g>";
      }).join("")+[[58,40],[108,54],[76,132],[118,146],[147,118]].map(([x,y])=>star(x,y,3,light)).join("");
  } else if(key==="rainbow") {
    art=gradient("specialRainbow",[[0,"#ff315d"],[".18","#ff9c36"],[".36","#ffe64d"],[".54","#45d77d"],[".72","#35baff"],["1","#b65cff"]])+
      ribbon(curled?"M24 128Q67 91 103 124T174 130":"M24 137Q58 103 91 132T178 132","#fff2b0",5)+
      [ [43,54],[120,44],[148,115],[58,153],[103,91] ].map(([x,y])=>star(x,y,5,"#fff6d8")).join("");
  } else if(key==="golden") {
    art=gradient("specialGolden",[[0,"#fff3a1"],[".35","#ffc52e"],[".7","#e58b16"],["1","#fff0a0"]])+
      ribbon(curled?"M27 145Q91 112 173 147":"M28 148Q83 118 139 150","#fff0a0",4)+
      [ [42,51],[119,43],[147,112],[58,151],[104,91] ].map(([x,y])=>jewel(x,y,"#fff1a0")).join("")+
      star(81,18,8,"#fff3b0");
  } else if(key==="cosmic") {
    art=gradient("specialCosmic",[[0,"#28205f"],[".45","#7044a5"],["1","#263d85"]])+
      [ [44,48,5],[119,42,4],[147,105,6],[56,151,4],[103,91,5],[82,132,3] ].map(([x,y,r])=>star(x,y,r,"#fff4d6")).join("")+
      [ [64,67],[128,79],[91,158] ].map(([x,y])=>{const [px,py]=pos(x,y);return oval(px,py,12,12,"none",'stroke="#a9c8ff" stroke-width="1.8"')+oval(px,py,3,3,"#fff4d6")}).join("")+
      ribbon(curled?"M25 121Q89 88 174 121":"M24 118Q83 70 155 116","#bca7ff",3);
  } else if(key==="aurora") {
    art=gradient("specialAurora",[[0,"#3ce0b4"],[".45","#5dcbcf"],["1","#b2f6d4"]])+
      ribbon(curled?"M21 123Q67 87 104 119T178 124":"M22 116Q65 67 106 105T178 116","#d5fff0",7)+
      ribbon(curled?"M25 139Q81 107 171 141":"M28 137Q85 91 157 137","#80ffe1",4)+
      [ [45,52],[121,44],[147,110],[62,151] ].map(([x,y])=>sparkle(x,y,4,"#edfff4")).join("");
  } else if(key==="frost") {
    art=gradient("specialFrost",[[0,"#e8ffff"],[".4","#8de4ff"],["1","#6a9cdb"]])+
      [ [43,48],[119,42],[149,106],[58,151],[102,91],[82,133] ].map(([x,y])=>star(x,y,6,"#fff")).join("")+
      ribbon(curled?"M28 121L75 104L115 130L167 112":"M29 119L72 86L112 117L162 87","#efffff",3);
  } else if(key==="sakura") {
    art=gradient("specialSakura",[[0,"#ff83bb"],[".5","#ffc5df"],["1","#e878b3"]])+
      [ [43,53],[119,45],[147,112],[58,151],[104,91] ].map(([x,y])=>{const [px,py]=pos(x,y);return repeat(5,i=>oval(px+Math.cos(i*Math.PI*2/5)*7,py+Math.sin(i*Math.PI*2/5)*7,4,5,"#fff0f7"))+oval(px,py,4,4,"#ffe18b")}).join("")+
      ribbon(curled?"M27 137Q80 108 171 138":"M28 145Q83 111 151 145","#ffe6f2",3);
  } else if(key==="ember") {
    art=gradient("specialEmber",[[0,"#ffef7a"],[".4","#ff8b38"],["1","#d93630"]])+
      [ [42,52],[119,44],[147,112],[58,151],[104,91] ].map(([x,y])=>star(x,y,5,"#fff0a3")).join("")+
      ribbon(curled?"M28 141Q78 105 171 142":"M28 149Q82 108 151 146","#ffd36c",5)+
      [ [54,123],[137,137] ].map(([x,y])=>{const [px,py]=pos(x,y);return path(`M${px} ${py+8}Q${px-8} ${py-2} ${px} ${py-12}Q${px+9} ${py-2} ${px} ${py+8}Z`,"#fff0a3")}).join("");
  } else if(key==="moonlight") {
    art=gradient("specialMoonlight",[[0,"#b7caff"],[".45","#8299df"],["1","#4b579c"]])+
      [ [44,51],[121,45],[148,111],[57,151] ].map(([x,y])=>star(x,y,4,"#fff6d6")).join("")+
      (()=>{const [x,y]=pos(94,77);return oval(x,y,15,15,"#fff2b3")+oval(x+7,y-5,14,14,"#788bd0")})()+
      ribbon(curled?"M25 139Q80 105 174 138":"M27 144Q84 106 155 143","#dfe8ff",3);
  } else if(key==="prism") {
    art=gradient("specialPrism",[[0,"#ff8bca"],[".32","#7aeaff"],[".65","#fff18b"],["1","#ad83ff"]])+
      [ [46,51],[119,43],[149,109],[57,151] ].map(([x,y])=>jewel(x,y,"#fff5c8")).join("")+
      path(curled?"M125 86L151 115L125 144L99 115Z":"M81 22L112 78L81 132L50 78Z","none","#fff5d0",4)+
      path(curled?"M125 86V144M99 115H151":"M81 22L81 132M50 78H112","none","#ff9ee9",2.5);
  } else if(key==="stardust") {
    art=gradient("specialStardust",[[0,"#d4c5ff"],[".4","#8c78d8"],["1","#394a91"]])+
      [ [42,47],[119,42],[149,105],[55,151],[102,91],[82,133],[137,66] ].map(([x,y])=>star(x,y,6,"#fff6d8")).join("")+
      [ [65,67],[129,79],[91,158] ].map(([x,y])=>{const [px,py]=pos(x,y);return path(`M${px-9} ${py}H${px+9}M${px} ${py-9}V${py+9}`,"none","#fff",1.5)}).join("")+
      ribbon(curled?"M25 128Q85 91 173 127":"M24 128Q81 77 161 125","#e3d8ff",3);
  }
  if(!art) return "";
  return art.replace("</defs>",'</defs><g class="special-ornament-'+key+'">')+"</g>";
}


function specialCoat(key,curled) {
  const art=specialOverlay(key,curled);
  const match=art.match(/<defs><linearGradient id="([^"]+)"[\s\S]*?<\/defs>/);
  if(!match) return null;
  const id=match[1]+"-"+(++specialArtSequence);
  const defs=match[0].replace('id="'+match[1]+'"','id="'+id+'"').replace('x1="0" y1="0" x2="1" y2="1"','gradientUnits="userSpaceOnUse" x1="20" y1="'+(curled?75:8)+'" x2="180" y2="184"');
  return {fill:"url(#"+id+")",defs,ornaments:art.slice(match[0].length),id};
}
function specialDetails(skin,body) {
  if(!skin) return "";
  const shapes=(body.match(/<(?:path|ellipse)\b[^>]*>/g)||[]).filter(tag=>tag.includes('fill="'+skin.fill+'"')).map(tag=>tag.replace(/fill="[^"]*"/,'fill="white"').replace(/stroke="[^"]*"/g,'stroke="none"')).join("");
  return '<defs><clipPath id="'+skin.id+'-clip">'+shapes+'</clipPath></defs><g clip-path="url(#'+skin.id+'-clip)" pointer-events="none">'+skin.ornaments+'</g>';
}
function cosmicOrbit(body,curled) {
  const transform=curled?"translate(60 88) rotate(12) scale(.8)":"translate(81 23) rotate(9)";
  const arc=d=>'<g transform="'+transform+'">'+path(d,"none","#70429d",6)+path(d,"none","#ffe6a3",3)+'</g>';
  return arc("M-70 0A70 14 0 0 1 70 0")+body+arc("M-70 0A70 14 0 0 0 70 0")+
    '<g transform="'+transform+'">'+oval(56,8,6,6,"#82eeff",'stroke="#543777" stroke-width="2"')+'</g>';
}
function cat(id,accessory="",shadow=true,special="") {
  const [color,,inheritedPattern,long,inheritedWhite,inheritedPoint] = parts(id);
  const skin=specialCoat(special,false), patternType=skin?-1:inheritedPattern, white=skin?0:inheritedWhite, colorpoint=skin?false:inheritedPoint;
  const striped=patternType===0,marbled=patternType===1,spotted=patternType===2;
  const point=skin?skin.fill:fur[color%6], coat=colorpoint?pointCoats[color%6]:point, mark=stripes[color%6];
  const patch=!skin && color>=6?fur[color>=8?5:4]:null;
  const outline = (d,fill=coat)=>path(d,fill,ink,3.4);
  const pattern = d=>path(d,"none",mark,6);
  const face = long ?
    "M31 53Q23 19 34 9Q43 8 61 29Q81 22 101 29Q119 9 129 9Q139 19 131 53Q143 66 137 77L146 84L137 86L141 96L129 95Q115 115 81 115Q47 115 33 95L21 96L25 86L16 84L25 77Q19 66 31 53Z" :
    "M31 53Q23 19 34 9Q43 8 61 29Q81 22 101 29Q119 9 129 9Q139 19 131 53Q141 64 137 82Q131 111 81 112Q31 111 25 82Q21 64 31 53Z";
  const tail = "M114 159Q166 174 158 132Q154 117 168 115Q183 115 184 142Q186 194 111 180Z";
  let body = shadow ? oval(91,183,76,8,"#35203238") : "";
  body += `<g class="tail">`+(long ?
    outline("M106 149Q137 154 144 142L139 130L147 133Q142 113 155 102L156 110Q169 93 183 107L178 110Q191 124 185 142L191 139Q190 163 174 173L181 176Q150 197 104 179Z",point) : outline(tail,point))+
    (patch?path("M157 128Q166 111 176 122Q184 132 181 146Q173 141 168 148Q164 153 158 151Q162 144 157 128Z",patch)+path("M136 162Q136 169 143 171L146 180L131 181L127 163Z",patch):"")+
    (striped?pattern("M146 165L153 177M160 153L178 157M163 136L179 134")+(long?pattern("M153 122L178 115"):""):marbled?pattern("M142 166Q152 167 151 178M163 145Q174 144 179 136"):
      spotted?oval(145,173,6,6,mark)+oval(164,163,5,5,mark)+oval(171,136,6,7,mark):"")+"</g>";
  body += outline("M51 88Q15 135 28 171Q81 187 134 171Q147 135 111 88Z");
  if(patch && !colorpoint) body+=path("M34 118Q52 118 46 132Q45 143 31 153L28 151Q27 137 34 118ZM111 110Q127 116 132 145Q114 151 110 131Z",patch);
  if(striped && !colorpoint) body+=pattern("M37 124L48 132M31 141L44 146M125 124L114 132M131 141L118 146");
  if(marbled && !colorpoint) body+=path("M43 116C60 128 39 130 35 141C31 154 47 157 45 144M119 116C102 128 123 130 127 141C131 154 115 157 117 144","none",mark,6);
  if(spotted && !colorpoint) body+=repeat(6,i=>oval([41,35,42,121,127,120][i],[124,138,150][i%3],5,6,mark));
  const paws=colorpoint?pointPaws(coat,point,138,171):null;
  if(paws) body+=paws.defs;
  for(const x of [38,124]) body+=oval(x,171,19,11,white?cream:(paws?.fill??point),'stroke="#36283a" stroke-width="3"');
  for(const x of [62,100]) {
    body+=`<g class="foot">`+path(`M${x-12} 137V165Q${x-22} 184 ${x} 184Q${x+22} 184 ${x+12} 165V137`,paws?.fill??coat,ink,3)+
      (white?path(`M${x-10} 154Q${x} 158 ${x+10} 154V166Q${x+19} 182 ${x} 182Q${x-19} 182 ${x-10} 166Z`,cream):"")+
      path(`M${x-5} 181V176M${x+5} 181V176`,"none",ink,2)+"</g>";
  }
  if(long) body+=path("M45 98L37 120L47 116L42 134L54 128L61 143L69 137L81 154L93 137L101 143L108 128L120 134L115 116L125 120L117 98Z",striped && !colorpoint?mark:coat,ink,2.5);
  if(white===2) body+=path("M57 99Q55 126 81 145Q107 126 105 99Z",cream);
  body+=outline(face);
  if(colorpoint) body+=path("M31 53Q21 17 34 7Q45 6 62 28Q45 34 31 53ZM131 53Q141 17 128 7Q117 6 100 28Q117 34 131 53Z",point,ink,3.4)+
    pointMask(point,patch,patternType,mark);
  body+=path("M34 42Q31 25 36 17L53 33ZM128 42Q131 25 126 17L109 33Z","#eb9d92",ink,2);
  if(patch && !colorpoint) body+=path("M36 55Q51 56 41 72Q41 81 53 89Q47 103 34 93Q23 77 36 55ZM90 31Q111 31 124 48Q134 58 124 66Q109 49 97 52Q92 45 90 31Z",patch);
  if(!skin && !colorpoint) body+=facePattern(patternType,mark);
  if(white===2) body+=path("M77 36L85 36L89 69Q112 90 98 103Q81 113 64 103Q50 90 73 69Z",cream);
  if(skin) body+=specialDetails(skin,body);
  for(const x of [56,106]) {
    body+=oval(x,65,10,12,ink,'class="eye"')+oval(x,68,7,7,colorpoint?"#76ddff":color%2===1?"#8bd3b9":"#ffce77",'class="eye"')+
      oval(x,65,5,9,ink,'class="eye"')+oval(x-3,60,3.3,3.3,"white",'class="eye"')+
      path(`M${x-9} 67q9 8 18 0`,"none",ink,3,'class="closed"')+oval(x,81,8,4,"#ec998c99");
  }
  body+=path("M75 77Q81 74 87 77Q86 82 81 84Q76 82 75 77Z","#f59689",ink,2)+
    path("M81 84Q75 94 68 87M81 84Q87 94 94 87","none",ink,2.5)+
    path("M43 82L9 76M43 88L8 91M46 94L16 104M119 82L153 76M119 88L154 91M116 94L146 104","none",ink,2);
  if(accessory==="bow") body+=path("M82 116Q50 91 56 127Q57 139 82 122Q110 140 109 118Q110 96 82 116Z","#ed464d",ink)+oval(82,119,8,8,"#ff7765",'stroke="#36283a" stroke-width="2"');
  if(accessory==="scarf") body+=path("M42 102Q83 122 121 102L115 121L126 149L110 143L87 132Q59 127 42 119Z","#71d8b8",ink);
  if(special==="cosmic") body=cosmicOrbit(body,false);
  return svg("0 0 194 194",(skin?skin.defs:"")+body,"cat"+(special?" special-cat-art":""));
}

// Stable award numbers link each illustration to its achievement. The small
// shelf trophies use one silhouette and enamel color per collection.
const achievementGroups=[
  ["Getting Started",[0,1,8,9],"cup","#ef9761"],
  ["Breeding & Genetics",[3,4,5,6,38,39,40,41,42,43,44,45,46,47,48,49],"cat","#bc9bde"],
  ["Coat Collection",[2,7,12,13,14,15,16,whiteNeko],"book","#73bade"],
  ["Care & Growth",[17,18,19,20,21,36,37,64,65],"heart","#ef8888"],
  ["Café & Community",[22,23,24,25,30,60,61,62,78,79,80,81,63],"house","#75c6af"],
  ["Expansion & Style",[10,11,26,27,28,29,31,32,33,34,35],"gem","#eeabd0"],
  ["Special Discoveries",[...specialAwardIndices,goldenNeko],"star","#ffd258"]
];
const trophyShapes={
  cup:[[-9,-9],[9,-9],[7,0],[4,4],[0,6],[-4,4],[-7,0]],
  cat:[[-9,-9],[-3,-5],[3,-5],[9,-9],[10,1],[8,5],[4,8],[-4,8],[-8,5],[-10,1]],
  book:[[-10,-7],[-4,-7],[0,-5],[4,-7],[10,-7],[10,6],[4,6],[0,8],[-4,6],[-10,6]],
  heart:[[0,-5],[4,-9],[8,-8],[10,-4],[9,0],[0,9],[-9,0],[-10,-4],[-8,-8],[-4,-9]],
  house:[[-10,0],[0,-10],[10,0],[8,0],[8,8],[-8,8],[-8,0]],
  gem:[[-10,-3],[-5,-9],[5,-9],[10,-3],[0,9]],
  star:[[0,-11],[3,-4],[11,-3],[5,2],[7,9],[0,6],[-7,9],[-5,2],[-11,-3],[-3,-4]]
};
const coffeeGlazes=["#63c7b1","#f7a359","#b491de","#ffcc58"];
function awardTheme(i){
  const [title,,shape,color]=achievementGroups.find(([,ids])=>ids.includes(i));
  if(coffeeGlazes[i-78])return {title,shape:"cup",color:coffeeGlazes[i-78]};
  return {title,shape,color};
}
function awardArt(i,earned,legacy=false){
  const id=i+1,gold="#ffcc58",red="#ea6357",mint="#63c7b1";
  const border='stroke="'+ink+'" stroke-width="2.5"';
  const place=(art,x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})">${art}</g>`;
  const text=(value,x,y,size,color=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-family="Nunito,sans-serif" font-weight="900" font-size="${size}">${value}</text>`;
  const tag=value=>rect(13,42,38,20,ink,8)+text(value,32,57,15,cream);
  const kitten=(color,x=0,y=0,size=64,offset=0,wear="")=>
    cat(color*pageSize+offset,wear,false).replace("<svg ",`<svg x="${x}" y="${y}" width="${size}" height="${size}" `);
  const family=(a,b,c)=>kitten(a,0,3,33)+kitten(b,31,3,33)+kitten(c,14,23,40);
  const home=path("M9 29V54H55V29L32 10Z",cream,ink)+path("M3 30L32 5L61 30L56 35L32 15L8 35Z",red,ink);
  const letter=place(icons.guests,1,-1,1.3);
  const frame=rect(6,5,52,53,cream,5,border)+rect(11,10,42,36,"#91cecf",3);
  const care=place(heart(red),14,0,.75)+place(bowl(true),4,15,1.16);
  const gene=value=>path("M13 5C13 26 51 24 51 45M51 5C51 26 13 24 13 45","none",ink,5)+
    path("M19 11H45M19 39H45M24 17H40M24 33H40","none",mint,4)+tag(value);
  const portraits=()=>kitten(4,0,6,35,0,"bow")+kitten(2,27,16,38,0,"scarf");
  const award=(body)=>svg("0 0 64 64",body,"awardArt");
  if(i===whiteNeko||i===goldenNeko){
    const body=i===goldenNeko?gold:"#fff7e7";
    return award(oval(32,42,19,17,body,border)+rect(13,31,37,8,red,4,border)+
      path("M13 21L14 4L25 11Q32 9 39 11L50 4L51 21Q54 36 32 36Q10 36 13 21Z",body,ink)+
      path("M20 22Q24 16 28 22M36 22Q40 16 44 22M28 27Q30 30 32 26Q34 30 36 27","none",ink,2.5)+
      oval(31,40,5,5,gold,border)+oval(47,48,9,12,gold,border)+text(i===goldenNeko?"★":"♢",47,53,14)+
      '<g class="luckyPaw">'+rect(4,17,14,30,body,7,border)+oval(11,24,4,3,"#f19182")+'</g>');
  }
  if(specialAward(i)){
    if(!earned)return award(place(icons.cats,1,2,1.29)+oval(32,34,17,17,ink)+text("?",32,43,26,cream));
    return cat(0,"",false,specialVariants[specialAwardIndices.indexOf(i)].id);
  }
  if(id>=13&&id<=17)return award(frame+kitten(id-13,15,9,36)+tag(legacy||milestones[id-13]));
  if(id>=18&&id<=20)return award(kitten(4,6,-1,52)+tag([25,100,500][id-18]));
  switch(id){
    case 1:return award(kitten(4,0,0,58)+place(heart(red),39,33,.52));
    case 2:case 21:case 22:return award(care+tag(id===2?10:id===21?100:500));
    case 3:return award(repeat(6,j=>oval(13+19*(j%3),21+22*Math.floor(j/3),9,10,fur[j],border)));
    case 4:return award(kitten(1,1,1,30)+kitten(4,33,1,30)+kitten(5,9,17,49,3));
    case 5:return award(gene("dd"));
    case 6:return award(gene("8×"));
    case 7:return award(kitten(3)+place(heart(red),38,34,.5));
    case 8:return award(repeat(3,j=>kitten(0,j*18-1,13+(j%2)*13,31,j)));
    case 9:return award(home+place(heart(red),18,23,.59));
    case 10:case 25:case 26:return award(letter+place(heart(red),22,18,.42)+tag(id===10?3:id===25?10:30));
    case 11:return award(path("M16 20L40 52","none",ink,12)+path("M16 20L40 52","none",mint,7)+
      rect(5,6,32,21,gold,7,border)+path("M13 11V21M21 11V21M29 11V21","none",ink,2)+tag("4"));
    case 12:return award(frame+kitten(4,12,7,44,0,"bow"));
    case 23:case 24:return award(home+place(icons.cats,19,19,.52)+tag(id===23?25:100));
    case 27:case 28:return award(home+rect(23,26,18,24,mint,2,border)+tag(id===27?5:10));
    case 29:case 30:return award(family(3,4,2)+tag(id===29?15:150));
    case 31:return award(path("M46 23C67 18 65 44 43 41","none",ink,5)+path("M6 20H48L44 46Q26 57 10 46Z",cream,ink)+oval(27,20,21,6,"#804638",border)+path("M19 11Q14 7 19 3M32 11Q27 7 32 3M6 54H51","none",ink,3));
    case 32:return award(place(icons.shop,2,0,1.2)+tag("6"));
    case 33:return award(portraits());
    case 34:return award(place(icons.album,2,0,1.25)+place(heart(red),17,10,.64)+tag("3"));
    case 35:return award(path("M2 12H62","none",ink,5)+repeat(3,j=>place(icons.guests,2+j*20,13+j%2*13,.42))+tag("3"));
    case 36:return award(place(icons.album,0,3,1.2)+kitten(1,20,7,46));
    case 37:return award(place(bowl(true),0,11,1.1)+oval(45,19,15,15,cream,border)+path("M45 10V19L53 23","none",ink));
    case 38:return award(path("M8 11L32 3L56 11V31Q54 49 32 61Q10 49 8 31Z",mint,ink)+place(icons.cats,14,13,.75));
    case 39:return award(kitten(2));
    case 40:return award(kitten(5));
    case 41:return award(repeat(3,j=>kitten(4,j*18-1,10+(j%2)*15,32,(j+1)*coatSize)));
    case 42:return award(kitten(0,0,0,64,baseFieldCount));
    case 43:case 44:return award(kitten(4,3,-2,58,coatSize*(id===43?3:2))+tag(id===43?"pp":"PP"));
    case 45:return award(kitten(1,3,-2,58,baseFieldCount)+tag("cc"));
    case 46:return award(kitten(6));
    case 47:return award(kitten(6,0,0,64,baseFieldCount));
    case 48:case 49:return award(gene(id===48?"bb":"BB"));
    case 50:return award(family(4,2,5));
    case 61:return award(path("M45 24Q67 21 55 38L45 40M19 17Q12 11 19 5M32 17Q25 11 32 5","none",ink,4)+
      path("M9 21H48Q48 52 29 52Q9 52 9 21Z",mint,ink,3)+oval(28,22,18,4,"#804934")+rect(6,51,48,5,ink,2));
    case 62:case 63:return award(path("M14 11H50L45 51H19Z",cream,ink,3)+
      repeat(id===62?3:4,j=>rect(18+j,14+j*8,28-2*j,8,[red,gold,mint,"#9464be"][j]))+tag(id===62?"9/9":"?"));
    case 64:return award(rect(4,5,55,40,cream,12,border)+path("M14 44L9 56L30 44",cream,ink,2)+
      path("M19 24L28 32L44 15","none","#267964",6)+tag("24"));
    case 65:case 66:return award(kitten(4,0,0,52)+repeat(6,j=>oval(48+9*Math.cos(j*Math.PI/3),18+9*Math.sin(j*Math.PI/3),6,6,red,border))+oval(48,18,6,6,gold)+tag(id===65?1:50));
    case 79:case 80:case 81:case 82:{
      const glaze=coffeeGlazes[id-79];
      return award(path("M46 15Q66 14 56 31L45 35","none",ink,5)+
        path("M9 15H49L44 43H14Z",glaze,ink,3)+oval(29,15,20,6,"#754130",border)+
        oval(29,15,10,3,cream)+text(id===82?"♥":"★".repeat(id-78),29,36,11)+tag(id===82?"100":"10"));
    }
  }
}

const lights = n => [12,30,60,90].map(limit=>n>=limit);
function harbor(n,sky="day",room=1) {
  // The boats pass the window faster than the village and the distant hills.
  const layer=speed=>`<g class="pan" transform="translate(${-(room-1)*speed} 0)" style="--drift:${speed}px">`;
  const [bakery,chain,boats,beacon] = lights(n);
  const night=sky==="night", sunset=sky==="golden";
  const gold = "#ffed8b";
  const glow = (x,y,r) => oval(x,y,r*3,r*3,"#ffe98255")+oval(x,y,r*1.7,r*1.7,"#ffdf67aa")+oval(x,y,r,r,"#fff9c6");
  let view = `<defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${night?"#172349":sunset?"#e47761":"#83c9d4"}"/><stop offset="1" stop-color="${night?"#665e95":sunset?"#ffcd75":"#ffe4ab"}"/></linearGradient>
    <linearGradient id="sea" x2="0" y2="1"><stop stop-color="${night?"#3f547c":sunset?"#e8a770":"#81b9b8"}"/><stop offset="1" stop-color="${night?"#24334c":"#437e8c"}"/></linearGradient>
    <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#ba7052"/><stop offset="1" stop-color="#e7a274"/></linearGradient>
  </defs>`+rect(0,0,960,205,"url(#sky)")+rect(0,164,960,118,"url(#sea)")+
    layer(4)+oval(627,90,58,58,"#ffdf99")+oval(627,90,46,46,"#fff3c3");
  if(night) view+=repeat(59,i=>oval(i*67%1000,18+i*19%109,1.8,1.8,"#ffefbf"));
  if(!night) for(const [x,y] of [[91,55],[366,86],[750,53],[1040,62]]) {
    view+=oval(x,y,77,10,"#fff8df")+oval(x-24,y-6,32,14,"#fff8df")+oval(x+11,y-13,27,21,"#fff8df");
  }
  view+="</g>"+layer(9)+path("M0 128Q196 65 317 146Q398 105 492 150Q540 136 615 164Q724 113 824 137L960 109L1070 135V167H0Z","#83aaa9")+
    path("M0 121Q114 111 242 165Q402 124 532 170L0 179Z","#628e8b");
  view+=repeat(24,i=>path(`M${i*91%1070} ${178+i*13%81}h${22+i*23%64}`,"none","#ffebc899",3));
  view+=path("M724 166Q778 138 851 147L925 169Z","#456e71")+
    path("M790 149L802 64H827L841 149Z",cream,ink,2)+path("M799 88H831L834 108H796ZM804 134H826V151H804Z","#cb644c")+
    rect(797,42,36,25,beacon?gold:"#658391",2,'stroke="#36283a" stroke-width="2"')+
    path("M790 42L815 23L840 42ZM790 64H840V71H790Z","#86434b",ink,2);
  if(beacon) view+=path("M810 52L470 24L470 100L810 60Z","#ffe9839c")+glow(815,54,10)+
    repeat(10,i=>rect(815-i*3,173+i*9,8+i*7,5,gold,2));
  view+="</g>"+layer(14);
  for(const [x,y,w,c] of [[0,94, 90,"#da8b64"],[85,111,85,"#ffcb86"],[165,78,101,"#ca6e54"],[264,116,79,"#f1bc86"],[341,127,81,"#83a2a3"]]) {
    view+=rect(x,y,w,194-y,c)+path(`M${x-6} ${y}l${w/2+6} -32l${w/2+6} 32Z`,"#864b50",ink,2);
    for(const dx of [18,w-36]) view+=rect(x+dx,y+9,17,22,night?"#ffdc86":"#526477",3)+path(`M${x+dx+8} ${y+10}v20`,"none",cream,2);
    view+=rect(x+15,157,w-30,36,"#52465a",3);
  }
  view+=rect(172,134,86,17,"#fff2ca",5)+`<text x="215" y="146" fill="#613d41" font-size="12" font-weight="bold" text-anchor="middle">BAKERY</text>`+
    rect(183,156,62,33,bakery?gold:"#526477",3)+path("M214 155V190M184 171H244","none","#8e5c4c");
  if(bakery) view+=glow(200,165,8)+glow(230,165,8);
  view+=rect(0,192,437,10,"#795054")+rect(0,202,437,8,"#a16a55")+
    repeat(9,i=>rect(i*52,193,10,30,"#734f52",3));
  view+=path("M5 153Q113 203 216 154Q326 203 416 153","none",ink,2);
  for(let i=0;i<20;i++) {
    const x=12+i*21, y=156+23*Math.sin((x-5)*Math.PI/210)**2;
    view+=chain?glow(x,y,4):oval(x,y,4,5,"#5b5059");
  }
  view+="</g>"+layer(21);
  for(const [x,y,c] of [[467,205,"#d96750"],[624,236,"#f5b96b"],[864,201,"#e98869"],[1080,225,"#539f96"]]) {
    view+=path(`M${x} ${y}v-81`,"none",ink,3)+path(`M${x-5} ${y-76}l-43 65h43Z`,cream)+
      path(`M${x+5} ${y-55}l29 44h-29Z`,"#ffc681")+
      path(`M${x-60} ${y}h120l-22 19h-76Z`,c,ink,2)+rect(x+38,y-10,9,10,"#52475e",2);
    if(boats) view+=glow(x+43,y-8,6);
  }
  return view+"</g>";
}
function plant(x,y) {
  return `<g transform="translate(${x} ${y})">`+path("M-31 6L0 -86L31 6M0 -86V-150","none","#683e38",4)+
    path("M-38 0H38L25 39H-25Z","#db7954",ink)+repeat(10,i=>{
      const dx=(i-4.5)*12;
      return path(`M0 3Q${dx} -64 ${dx*1.4} ${i%2?17:-22}Q${dx} 9 0 3Z`,i%2?"#4a8f69":"#254e47");
    })+repeat(6,i=>oval(-37+Math.sin(i)*10,i*14,9,14,i%2?"#2d6c56":"#529663"))+"</g>";
}
function cafe(s) {
  const guests=regulars(s);
  let scene = rect(-120,0,1200,712.5,"#f6c68c")+harbor(total(s),harborView(s)==="lantern"?"night":s.sky,s.currentRoom);
  scene+=rect(0,0,960,17,"#764a43");
  for(const x of [0,301,608,930]) scene+=rect(x,0,30,278,"#8a5546")+rect(x+4,0,9,277,"#cf895f")+rect(x+19,0,4,277,"#59383a");
  scene+=rect(-120,252,1200,19,"#623f3e")+rect(-120,250,1200,12,"#e2a36d")+
    rect(-120,271,1200,47,"#bf7857")+repeat(4,i=>rect(-120,281+i*10,1200,2,"#a4604b"))+
    rect(-120,318,1200,395,"url(#floor)")+
    repeat(17,i=>path(`M${480+(i-8)*75} 318L${480+(i-8)*252} 713`,"none","#a75d49",3))+
    repeat(8,i=>rect(-120,327+i*25+i*i*4,1200,3,"#b46c50"));
  scene+=path("M325 319L-140 713H142L425 319ZM601 319L508 713H719L669 319Z","#ffdb932e");
  for(const x of [-120,960]) {
    scene+=rect(x,0,120,250,"#f6cf97")+rect(x,0,120,17,"#764a43")+
      rect(x+12,32,96,207,"#e7aa73",8)+rect(x+17,37,86,197,"#ffdbab",6)+
      path(`M${x+24} 229V46H${x+96}V229Z`,"none","#df9e65",2);
  }
  scene+=`<g transform="translate(-60 110)">`+
    oval(0,0,35,43,"#835145")+oval(0,0,29,37,"#ffeab9")+
    `<g transform="translate(-22 -22) scale(.92)">`+paw("#ac6954").replace("<svg ","<svg width='48' height='48' ")+"</g></g>";
  scene+=`<g transform="translate(1020 110)">`+
    oval(0,0,35,43,"#835145")+oval(0,0,29,37,"#ffeab9")+
    path("M-17 -12H13L10 6Q-2 17 -14 6Z","#5b9e91",ink,2)+
    path("M13 -7Q25 -7 12 3M-18 17H16","none",ink,3)+
    path("M-9 -19Q-15 -25 -7 -28M1 -19Q-5 -25 3 -28","none","#b37d55",3)+"</g>";
  if(s.active.includes("rug")) scene+=oval(480,528,406,132,"#bb633f")+oval(480,523,401,128,"#ffca65")+oval(480,523,377,115,"#ffe5a0")+
    repeat(28,i=>oval(480+348*Math.cos(i*Math.PI/14),523+101*Math.sin(i*Math.PI/14),13,4,"#e8964e"));
  if(s.currentRoom===1 && s.owned.includes("bench")) scene+=rect(349,263,245,65,"#743f37",11)+rect(339,249,265,32,"#4b9480",14)+rect(349,254,243,9,"#a0d4ad",5);
  scene+=`<g transform="translate(986 606) scale(${s.owned.includes("basket")?.82:.61})">`+
    oval(0,35,94,17,"#42253544")+oval(0,0,87,35,"#9d573c")+oval(0,-5,75,27,"#f7d8b2")+
    path("M-85 0Q0 42 85 0L72 40Q0 70 -72 40Z","#dd9e54",ink)+
    repeat(3,i=>path(`M-75 ${14+i*10}Q0 ${44+i*10} 75 ${14+i*10}`,"none","#9c5739",4))+"</g>";
  if(s.active.includes("plant")) scene+=plant(890,96);
  scene+=plant(68,86);
  if(harborView(s)==="golden") scene+=path("M236 335L127 553H250L320 335ZM702 345L510 566H637L781 356Z","#74304a35");
  if(s.active.includes("cozy")){
    // The curled portrait rests in the lower half of its square.
    const x=cozyCorner[0]*9.6,y=cozyCorner[1]*5.7+46;
    scene+=oval(x,y+7,91,36,"#bd7368")+oval(x,y,81,27,"#fae2bc")+
      (s.active.includes("blanket")?rect(x-54,y-8,108,33,"#79afa2",10):"");
  }
  scene+=furniture(s.currentRoom);
  if(s.rail.length) {
    scene+=rect(351,94,256,7,"#754442",3);
    s.rail.forEach((id,i)=>{
      const card=s.cards.find(c=>c.id===id);
      scene+=`<g transform="translate(${370+80*i} 100)">`+rect(0,0,62,69,card.special?"#ffcd58":cream,4)+
        rect(3,3,56,56,card.special?"#52508c":"#a8d7ce",2)+
        cat(field(card.g),"",true,card.special).replace("<svg ","<svg width='62' height='62' y='1' ")+
        rect(28,-9,6,16,"#a76131",2)+rect(8,63,46,3,"#d4a778",1)+"</g>";
    });
  }
  const lights=s.sky==="lantern",flags=s.active.includes("bunting");
  if(lights||flags){
    scene+=path("M40 20Q480 119 920 20","none",ink,3);
    scene+=repeat(21,i=>{
      const x=60+42*i,y=70-.000255*(x-480)**2;
      if(lights&&i%2===0)return rect(x-9,y,18,30,ink,3)+oval(x,y+15,14,12,"#ff9755")+oval(x,y+15,7,10,"#ffe483");
      return flags?path(`M${x-13} ${y}h26l-13 25Z`,["#ffd372","#e86b51","#56ad99"][i%3]):"";
    });
  }
  if(s.active.includes("bell"))scene+=path("M87 237Q96 233 96 220Q107 194 118 220Q118 233 127 237Z","#ffbf42",ink)+oval(107,240,5,4,ink);
  if(s.active.includes("guardian"))scene+=oval(838,228,21,24,"#e7a532")+path("M814 204L817 178L831 190H845L859 178L862 204Q838 231 814 204Z","#ffcf61",ink)+oval(828,201,3,4,ink)+oval(848,201,3,4,ink);
  if(guests.length) scene+=coffeeTable(guests,coffeeLevel(s));
  return svg("-120 0 1200 712.5",scene,"harbor");
}

const rooms=[
  {name:"Harbor Café",left:["chair","#c98451","cup"],right:["pouf","#5282ae","wool"]},
  {name:"Reading Nook",left:["shelf","#b8814d","books"],right:["chair","#396e58","bookmark"]},
  {name:"Sunroom",left:["pouf","#f0b547","sun"],right:["sofa","#f3dfb9","stripes"]},
  {name:"Boathouse",left:["chest","#537f9e","brass"],right:["shelf","#a58d76","rope"]},
  {name:"Yarn Loft",left:["pouf","#bda3d2","yarn"],right:["chest","#d8a066","woven"]},
  {name:"Tea Room",left:["sofa","#d395a3","flowers"],right:["chair","#f8e5c4","flowers"]},
  {name:"Map Room",left:["shelf","#b98052","maps"],right:["pouf","#ac613c","compass"]},
  {name:"Captain’s Cabin",left:["chair","#364b73","brass"],right:["chest","#815642","anchor"]},
  {name:"Garden Lounge",left:["sofa","#82a98d","flowers"],right:["shelf","#987150","vine"]},
  {name:"Starlight Lounge",left:["chest","#503a42","moons"],right:["sofa","#354368","stars"]}
];
const furnitureTypes={
  chair:{width:202,y:275},shelf:{width:212,y:235},sofa:{width:253,y:276},
  chest:{width:205,y:252},pouf:{width:182,y:288}
};
function roomSeats(room) {
  const {left,right}=rooms[room-1];
  return [left,right].map(([type],i)=>({x:i?819:141,...furnitureTypes[type]}));
}
function furniture(room) {
  const {left,right}=rooms[room-1];
  return [left,right].map(([type,color,detail],i)=>{
    const {x,y,width}=roomSeats(room)[i],w=width/2;
    const depth=340-y;
    const trim="#ffde9a", edge='stroke="#36283a" stroke-width="3"';
    let body=oval(0,depth,w,12,"#39243a44");
    if(type==="pouf") {
      body+=rect(-w,-10,width,depth+6,color,24,edge)+oval(0,0,w,20,color,edge)+
        repeat(8,j=>path(`M${-w+13+j*23} 16v${depth-25}`,"none","#fff3d941",3));
    } else if(type==="chest" || type==="shelf") {
      body+=rect(-w,-9,width,depth+4,color,7,edge)+rect(-w-4,-12,width+8,15,color,6,edge);
      if(type==="shelf") {
        body+=rect(-w+11,12,width-22,depth-26,"#694441",4);
        body+=repeat(9,j=>rect(-w+19+j*19,depth-20-(j%3)*7,15,8+(j%3)*7,["#dd7864","#92b7ac","#edc468"][j%3],2));
      } else {
        body+=rect(-w,12,width,6,"#39203955")+rect(-16,1,32,28,trim,5,edge)+oval(0,13,5,6,ink);
        for(const x of [-w+24,w-36]) body+=rect(x,-9,12,depth+3,"#d1a459",2);
      }
    } else {
      body+=rect(-w+12,-96,width-24,depth+88,color,34,edge);
      if(type==="sofa") body+=path("M0 -93V-14","none","#36283a66",3);
      body+=rect(-w+14,-12,width-28,depth-8,color,14,edge)+rect(-w+23,-13,width-46,23,"#fff4df55",10,edge);
      for(const x of [-w,w-32]) body+=rect(x,-41,32,depth+35,color,13,edge)+rect(x+5,depth-8,20,11,"#754442",3);
    }
    const sign=(xx,yy,d)=>`<g transform="translate(${xx} ${yy})">${d}</g>`;
    if(detail==="cup") body+=sign(-55,-66,rect(-15,-12,30,22,cream,6)+path("M15 -8Q33 -5 15 6M-19 14H20","none",cream,4));
    if(detail==="stripes") body+=sign(64,-56,rect(-24,-22,48,44,"#ce8173",9)+repeat(4,j=>rect(-18+j*10,-19,5,38,cream))+oval(0,0,13,13,trim));
    if(detail==="rope" || detail==="maps") body+=sign(42,44,repeat(4,j=>oval(0,0,22-j*4,25-j*4,"#d8b274",edge)));
    if(detail==="vine") body+=sign(93,1,repeat(6,j=>oval(Math.sin(j)*7,j*13,8,12,"#367353")));
    if(detail==="anchor") body+=sign(51,48,path("M0 -20V19M-13 -9H13M-18 6Q0 27 18 6","none",trim,5));
    if(detail==="flowers" || detail==="stars" || detail==="moons") body+=repeat(3,j=>sign(-53+j*53,type==="chest"?46:-66,
      detail==="flowers"?repeat(6,k=>oval(9*Math.cos(k),9*Math.sin(k),6,6,cream))+oval(0,0,6,6,trim):
      detail==="moons"?oval(0,0,12,14,trim)+oval(5,-4,10,12,color):path("M0 -17L4 -4L17 0L4 4L0 17L-4 4L-17 0L-4 -4Z",trim)));
    if(detail==="sun" || detail==="compass" || detail==="yarn") body+=sign(0,30,oval(0,0,16,16,trim)+path("M-12 0H12M0 -12V12M-8 -8L8 8M-8 8L8 -8","none",color,3));
    if(detail==="woven") body+=repeat(4,j=>path(`M-71 ${33+j*10}h142`,"none","#9c6443",3));
    if(detail==="bookmark") body+=rect(43,-96,15,37,trim,2);
    return `<g transform="translate(${x} ${y})">${body}</g>`;
  }).join("");
}
const roomArt=room=>svg("10 135 940 235",furniture(room));
function projectArt(key) {
  const art={
    journal:icons.album,rail:icons.guests,kit:bowl(true),
    golden:oval(24,22,18,18,"#f3a36c")+rect(0,23,48,20,"#f6ce77",5),
    night:rect(0,0,48,48,"#373d69",7)+oval(24,24,16,16,cream)+oval(31,18,14,14,"#373d69"),
    cozy:rect(3,14,42,24,"#b17067",10)+oval(24,21,17,9,cream)
  };
  return svg("0 0 48 48",art[key]);
}
const visitorColors=["#478f83","#cf6760","#568eb7"];
const visitorSkin=["#ffcb9d","#c28360","#f4b994"];
const guestSeats=[[],[480],[410,550],[350,480,610]];
const spoonHome=count=>[count===2?458:518,200];
function teaspoon(count) {
  const [x,y]=spoonHome(count);
  return `<g id="teaspoon" transform="translate(${x} ${y}) rotate(-8)">`+
    oval(0,5,28,4,"#5d383733")+
    path("M-15 -2L21 -3Q29 -3 29 0Q29 3 21 3L-15 2Z","#e6edf2","#4c5369",1.8)+
    oval(-19,0,11,7,"#b8c5d3",'stroke="#4c5369" stroke-width="1.8"')+
    path("M-26 1Q-22 -6 -14 -3M-9 -1H24","none","#fff",1.9)+"</g>";
}
function visitorPortrait(id) {
  return svg("0 0 64 64",oval(32,32,31,31,"#ffdf95")+visitorFace(id));
}
function visitorFace(id) {
  const i=id%3;
  const hair=["#804239","#423042","#db8a41"][i],skin=visitorSkin[i];
  return oval(32,30,23,26,hair)+path("M7 61Q10 43 32 43Q54 43 57 61Z",visitorColors[i],ink,2)+
    oval(32,30,19,21,skin,'stroke="#36283a" stroke-width="2"')+
    path("M11 28Q10 5 31 5Q54 5 53 28Q38 25 32 16Q27 24 11 28Z",hair)+
    repeat(2,j=>oval(24+j*16,32,2,2.7,ink,'class="guest-eye"')+
      path(`M${20+j*16} 32q4 4 8 0`,"none",ink,1.8,'class="sip-eye"')+
      oval(20+j*24,37,4,2,"#e97c6099"))+
    (i===0?repeat(2,j=>oval(23+j*18,32,8,7,"none",'stroke="#36283a" stroke-width="2"'))+path("M31 32h2","none",ink,2):"")+
    (i===2?path("M9 20Q11 -3 39 5Q52 5 55 20Z","#388075",ink,2)+rect(7,15,50,8,"#71bd9c",4):"")+
    path("M27 40Q32 46 37 40","none",ink,2);
}
function coffeeTable(guests,level) {
  const glaze=level===2?"#277a76":cream;
  const seats=guestSeats[guests.length],radius=(seats.at(-1)-seats[0])/2+72;
  const edge='stroke="#36283a" stroke-width="3"';
  let scene=oval(480,298,radius,15,"#39243a44");
  for(const [slot,x] of seats.entries()) {
    scene+=`<g transform="translate(${x} 0)">`+
      rect(-49,79,98,143,"#965a44",32,edge)+rect(-42,87,84,108,"#edac68",28)+
      path("M-39 117Q-39 90 -11 90H11Q39 90 39 117","none","#ffda92",4)+
      path("M-36 213V285M36 213V285","none","#58383b",10)+
      path("M-34 153H34L29 219H-29Z", "#4d5366",ink)+
      path("M-22 212V255M22 212V255","none","#424157",21)+
      oval(-20,257,17,9,ink)+oval(20,257,17,9,ink)+
      `<g class="guest-face guest${slot}${level?" sipping":""}" transform="translate(-54 50) scale(1.69)">`+
      `<g id="guestHead${slot}" class="guestHead">`+visitorFace(guests[slot])+"</g></g></g>";
  }
  for(const x of guests.length===1?[480]:[480-radius*.55,480+radius*.55]) {
    scene+=rect(x-9,197,18,91,"#694039",4,edge)+rect(x-5,218,5,62,"#b87852",2)+
      oval(x,290,31,9,"#875345",edge);
  }
  scene+=oval(480,190,radius,36,"#97543c",edge)+oval(480,181,radius,33,"#ffc578",edge)+
    oval(480,181,radius-8,26,"#ffe2a0")+
    path(`M${498-radius} 186Q480 226 ${462+radius} 186`,"none","#fff3ca",3);
  return scene+guests.map((id,slot)=>{
    const shirt=visitorColors[id%3],skin=visitorSkin[id%3];
    return `<g class="regular guest${slot}" id="regular${slot}" transform="translate(${seats[slot]} 0)">`+
      (level?oval(-12,187,32,8,"#d69464")+oval(-12,184,30,8,cream,'stroke="#c88353" stroke-width="2"')+
      oval(-12,183,20,5,"#e1c4a0")+
      path("M-30 139L-45 149","none",shirt,20)+
      '<g class="coffee-arm">'+path("M-45 149Q-51 162 -42 169","none",shirt,18)+
      '<g class="coffee">'+
      path("M-28 160C-51 155 -51 179 -26 174","none",ink,8)+
      path("M-28 160C-51 155 -51 179 -26 174","none",glaze,5)+
      path("M-30 155H6L3 176Q-12 189 -27 176Z",glaze,ink,2)+
      path("M-27 168Q-12 175 3 168","none",level===2?"#ffbc4c":shirt,4)+
      oval(-12,155,18,6,"#704435",'stroke="#fff8eb" stroke-width="3"')+
      path("M-12 158Q-24 154 -17 153Q-14 152 -12 154Q-8 151 -5 153Q-2 155 -12 158Z","#ffdda9")+
      path("M-17 145Q-25 138 -17 129M-6 144Q-13 138 -5 131","none","#fff8ebbb",3,'class="steam"')+
      oval(-43,168,7,9,skin)+path("M-47 166H-41M-47 170H-41","none","#7a3c364f",1.5)+"</g></g>":
      path("M-30 139Q-55 159 -32 178","none",shirt,20)+oval(-32,178,11,9,skin))+
      '<g class="guest-arm">'+path("M30 139Q55 159 32 178","none",shirt,20)+
      oval(32,178,11,9,skin)+"</g>"+
      '<g class="stroking">'+path("M34 140Q56 185 19 222","none",shirt,22)+
      oval(19,222,14,10,skin)+"</g></g>";
  }).join("")+teaspoon(guests.length);
}
function yarn(color) {
  const hue=["#d75a56","#458cbe","#ffb483","#aaa5db"][color];
  return svg("0 0 68 68",oval(34,32,27,27,hue,'stroke="#36283a" stroke-width="3"')+
    path("M17 13Q45 21 55 47M10 24Q36 25 48 55M9 35Q32 37 37 58M30 7Q28 24 11 36M44 9Q41 22 32 27M52 17L41 34M58 31L49 42","none","#fff4dfaa",3));
}
function sleepingCat(id,wear="",special="") {
  const [col,,inheritedPattern,long,inheritedWhite,inheritedPoint]=parts(id);
  const skin=specialCoat(special,true), patternType=skin?-1:inheritedPattern, white=skin?0:inheritedWhite, colorpoint=skin?false:inheritedPoint;
  const striped=patternType===0,marbled=patternType===1,spotted=patternType===2;
  const point=skin?skin.fill:fur[col%6],coat=colorpoint?pointCoats[col%6]:point,patch=!skin && col>=6?fur[col>=8?5:4]:null,mark=stripes[col%6];
  let body=oval(95,180,90,9,"#35203238")+
    path("M32 143Q34 74 105 74Q175 74 185 144Q185 179 122 179H46Z",coat,ink,3.4);
  if(patch && !colorpoint) body+=path("M75 91Q130 59 150 102Q135 123 119 111Q93 117 75 91Z",patch);
  if(striped && !colorpoint) body+=path("M89 82L100 105M110 80L121 102M135 86L146 115M157 104L170 131","none",mark,6);
  if(marbled && !colorpoint) body+=path("M88 83Q117 90 114 119C110 150 151 150 151 122C151 99 124 102 129 121Q131 129 138 123M120 83Q161 89 165 119","none",mark,7);
  if(spotted && !colorpoint) body+=repeat(7,i=>oval([90,111,135,118,144,164,132][i],[87,97,93,119,114,124,138][i],6,7,mark));
  body+=path(long?"M180 144L185 156L179 155L179 166Q147 195 78 177L81 169L73 167Q75 138 104 146Q145 160 166 122Z":"M182 135Q196 187 101 182Q66 179 78 157Q85 146 107 155Q145 168 165 130Z",point,ink,3);
  if(patch) body+=path("M122 162Q146 163 163 145L168 170Q151 178 120 179Z",patch);
  if(striped) body+=path("M92 154L88 175M112 160L110 179M135 161L137 178M158 151L166 168","none",mark,5);
  if(marbled) body+=path("M101 158Q110 166 104 177M139 160Q152 166 148 174","none",mark,7);
  if(spotted) body+=oval(95,167,6,6,mark)+oval(120,172,6,5,mark)+oval(148,166,6,6,mark)+oval(168,151,5,6,mark);
  const paws=colorpoint && !white?pointPaws(coat,point,149,173):null;
  if(paws) body+=paws.defs;
  body+=oval(52,169,32,13,white?cream:(paws?.fill??point),'stroke="#36283a" stroke-width="3"');
  body+=path(long?"M19 112L17 77L44 92Q64 85 81 93L104 77L102 112L115 135L106 134L112 145L101 144Q83 172 37 159L16 148L8 151L12 139L5 137Z":"M19 112L17 77L44 92Q64 85 81 93L104 77L102 112Q121 150 81 161Q39 172 20 151Q8 141 19 112Z",coat,ink,3);
  if(colorpoint) body+=path("M20 110L19 80L42 93Q29 98 20 110ZM101 110L102 80L82 94Q94 98 101 110Z",point)+
    '<g transform="translate(-5 67) scale(.8 .86)">'+pointMask(point,patch,patternType,mark)+'</g>';
  body+=path("M22 104L22 86L36 97ZM98 104L99 86L85 97Z","#f09e95");
  if(patch && !colorpoint) body+=path("M22 114Q39 96 48 111Q43 128 31 139L19 132ZM71 94Q91 95 101 117L84 112Z",patch);
  if(patternType>=0 && !colorpoint) body+='<g transform="translate(-5 70) scale(.8)">'+facePattern(patternType,mark)+'</g>';
  if(white===2) body+=path("M55 99H65L70 133Q92 162 60 162Q26 162 50 133Z",cream);
  if(skin) body+=specialDetails(skin,body);
  body+=path("M32 127Q42 137 50 127M70 127Q79 137 88 127","none",ink,3)+
    path("M55 139Q60 134 65 139L60 145Z","#f69b83",ink,2)+path("M60 145Q56 150 52 147M60 145Q64 150 68 147","none",ink,2);
  if(wear==="bow") body+=path("M96 124Q77 103 83 126Q85 143 96 129Q116 143 114 121Q114 111 96 124Z","#ed464d",ink);
  if(wear==="scarf") body+=path("M99 118Q117 126 116 156L106 153L97 145Z","#71d8b8",ink);
  if(special==="cosmic") body=cosmicOrbit(body,true);
  return svg("0 0 194 194",(skin?skin.defs:"")+body,"cat curled"+(special?" special-cat-art":""));
}
