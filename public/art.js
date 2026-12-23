const mouths={0:[148,102],2:[112,100],5:[110,83],7:[134,105],8:[135,111],11:[134,86],13:[132,90],15:[144,98],17:[130,95],18:[141,90],21:[129,95],23:[129,91]}

// Coordinates in the two illustration sheets. A nested viewport clips each sprite.
const details={
 hat:[18,53,404,321], scarf:[455,60,379,321], bell:[909,60,278,314],
 bow:[50,520,346,217], cane:[497,435,224,383], star:[866,458,350,331],
 blue:[80,868,285,322], red:[480,864,285,325], ball:[895,837,291,380]
}
function sprite(file,rect,x,y,w,h){
 const size=(file==='winter'||file==='extras')?'width="1536" height="1024"':'width="1254" height="1254"'
 return `<svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="hidden" viewBox="${rect.join(' ')}" preserveAspectRatio="none"><image href="${file}.png" ${size}/></svg>`
}
const base=(col,row)=>sprite('winter',[512*col,512*row,512,512],0,0,512,512)
const item=(kind,x,y,w,h)=>sprite('details',details[kind],x,y,w,h)
const line=(d,fill='none',stroke='#301909',width=4)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
const circle=(x,y,r,color,edge='none',width=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${edge}" stroke-width="${width}"/>`
const group=(transform,art)=>`<g transform="${transform}">${art}</g>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')

// Leave the handles and the vertical gold band clear.
function printPaper(bag,pattern){
 const points=bag?[[128,236],[271,246],[189,293],[118,354],[264,364]]:[[115,219],[291,214],[115,331],[292,329]]
 const flake=repeat(6,i=>group('rotate('+60*i+')',line('M0 0V-35M-10 -25L0 -16L10 -25','none','white',6)))
 if(pattern===3)return points.map(([x,y])=>group('translate('+x+' '+y+')',flake)).join('')
 const dots=bag?[[126,223],[201,223],[276,223],[161,294],[244,294],[120,362],[196,362],[272,362]]:
 [[111,152],[292,152],[117,233],[288,233],[117,304],[288,304],[117,365],[288,365]]
 return dots.map(([x,y])=>circle(x,y,21,'white')).join('')
}

function angel(){
 const wing=line('M-7 48C-34 3 -80 9 -46 47Q-52 67 -17 61Z','#fffdf0','#34445a',4)+
  line('M-45 34L-24 48M-40 47L-29 51','none','#9bbfd1',3)
 return group('translate(221 -28)',
  wing+group('scale(-1 1)',wing)+
  line('M-13 38L-32 79Q0 90 32 79L13 38Z','#79c9e8','#26394b',4)+
  line('M-25 73Q0 81 25 73','none','white',6)+
  circle(0,26,21,'#ffdaab','#4a2719',4)+
  line('M-21 29Q-31 0 0 2Q28 0 22 30L7 16Q-5 25 -21 25Z','#935126')+
  circle(-8,29,2.6,'#391e12')+circle(8,29,2.6,'#391e12')+
  line('M-5 36Q0 41 5 36','none','#652d1d',2)+
  '<ellipse cy="-5" rx="20" ry="5" fill="none" stroke="#eeac10" stroke-width="5"/>')
}

function parcel(label,row){
 const [bag,green,pattern,bow,tag]=[...row].map(Number)
 const x=(green+(pattern===1?2:0))*443.5,y=bag?0:443.5
 let art=`<svg width="444" height="444" overflow="hidden" viewBox="${x} ${y} 443.5 443.5"><image href="parcels.png" width="1774" height="887"/></svg>`
 if(bag){
  art+=sprite('extras',[1024,580,510,323],65,28,307,130)
  // Bring the front handle back over the tissue.
  const handle='M143 175C108 -9 292 -8 263 175'
  art+=line(handle,'none','#42220e',14)+line(handle,'none','#eea416',8)+line(handle,'none','#ffdf72',3)
 }
 if(pattern>=2)art+=printPaper(bag,pattern)
 if(tag){
  const cord=bag?'M265 169Q311 179 297 238':'M213 106Q255 118 282 195'
  art+=line(cord,'none','#4a2709',8)+line(cord,'none','#ffc345',4)+
   group(bag?'translate(297 238) rotate(17)':'translate(282 195) rotate(-20)',
    line('M-21 -13H21L43 13V108H-43V13Z','#fff9db','#4e2a10',5)+circle(0,3,9,'#bf7611','#4e2a10',3)+circle(0,3,5,'#553916'))
 }
 if(bow){
  const half=line('M0 0Q-82 5 -104 62L-72 55L-55 81Q-46 35 0 14Z','#f5a609')+
    line('M0 0C-45 -85 -114 -74 -107 -15Q-98 21 0 10Z','#ffbf16')+
    line('M-105 -9Q-77 -44 -6 7Q-93 19 -105 -9Z','#aa5103')+
    line('M-94 -29Q-66 -67 -13 -1M-77 36Q-61 19 -37 17','none','#fff1a1',6)
  art+=group(bag?'translate(202 151) scale(.86)':'translate(214 88)',
    half+group('scale(-1 1)',half)+line('M-17 -16Q0 -23 17 -16L16 17Q0 24 -16 17Z','#ffbc11')+line('M-8 -11L-8 9','none','#ffec9a',5))
 }
 return `<svg class="portrait" role="img" aria-label="${label}" viewBox="0 0 444 444" stroke-linejoin="round">${art}</svg>`
}

// Repeat a strand on three successively wider tiers.
function strands(lights,garland){
 let art=''
 for(const [level,r] of [66,105,140].entries()){
  const y=104+level*91
  const arc=dy=>'M'+(221-r)+' '+(y+dy)+'q'+r+' 46 '+(2*r)+' 0'
  if(garland){
   const offset=38
   art+=line(arc(offset),'none','#80500c',15)+line(arc(offset),'none','#df8c0e',12)+line(arc(offset),'none','#ffca25',8)
   for(const [j,color] of ['#bc6c07','#ffd13e','#fff3a4'].entries()){
    let fibers=''
    for(let i=0;i<r;i++){
     const t=i/r,x=221-r+2*i,h=y+offset+Math.round(92*t*(1-t))
     const len=5+(i*7+j*3)%6,skew=(i*5+j*4)%13-6
     fibers+='M'+x+' '+h+'l'+skew+' -'+len+'M'+x+' '+h+'l'+(-skew)+' '+len
    }
    art+=line(fibers,'none',color,1.7)
   }
  }
  if(lights){
   art+=line(arc(0),'none','#16221e',7)
   art+=repeat(level+3,i=>{
    const t=(i+.3)/(level+2.6)
    const color=['#25ceff','#ffe532','#ff922a','#ff77d3'][(i+level)%4]
    return group('translate('+(221-r+2*r*t)+' '+(y+92*t*(1-t))+') rotate('+(24-48*t)+')',
     `<g opacity=".33">${circle(0,19,19,color)}</g>`+
     line('M-7 -4H7V6H-7Z','#234334','#0d211c',3)+
     line('M-6 6C-14 11 -9 29 0 38C9 29 14 11 6 6Z',color,'#222316',2.4)+
     line('M-3 11Q-5 19 0 29','none','#fffce0',4))
   })
  }
 }
 return art
}

function tree([star,lights,canes,hasAngel,gifts,balls,garland,skirt]){
 let art=base(2,0)
 if(skirt)art+=`<ellipse cx="221" cy="466" rx="164" ry="34" fill="#c62624" stroke="#6c1912" stroke-width="4"/>`+
   line('M69 469Q220 518 373 469','none','#ffe6b2',5)+
   line('M190 431L251 431L256 455Q226 463 186 455Z','#814421')+
   repeat(5,i=>line('M'+(198+i*11)+' 432l-2 19','none','#ad622d',3))
 if(hasAngel)art+=angel()
 if(star)art+=item('star',181,-14,80,76)
 art+=strands(lights,garland)
 if(canes)art+=item('cane',73,211,45,72)+group('translate(442 0) scale(-1 1)',item('cane',73,211,45,72))
 if(balls)for(const [x,y] of [[221,85],[155,191],[287,191],[98,370],[344,370]])art+=item('ball',x-18,y-25,36,47)
 if(gifts)art+=item('blue',111,403,74,84)+item('red',256,403,74,84)
 return group('translate(48 44) scale(.92)',art)
}

let scarfId=0
function deer([antlers,nose,scarf,bell,spots,smile,hat,boots]){
 let art=base(1,1-antlers)
 const dy=antlers?0:-8
 if(spots)for(const [x,y] of [[151,274],[182,263],[214,275],[163,305],[197,298],[231,302]])art+=circle(x,y+dy,11,'#fff9da','#c27b38')
 if(smile)art+=group('translate(0 '+dy+')',line('M388 153Q423 151 419 179L393 183Z','#ffe9ba','none')+line('M378 164Q394 190 417 161','none','#291509',6))
 if(nose)art+=circle(414,129+dy,21,'#e92a23','#512516',4)+circle(408,121+dy,6,'white')
 if(hat)art+=group('translate(701 0) scale(-1 1) rotate(17 368 81)',item('hat',247,dy-5,190,132))
 // Hide the rear rim behind the neck but keep both hanging ends visible.
 if(scarf)art+=group('translate(0 '+dy+')',
   `<defs><clipPath id="wrap${++scarfId}"><path d="M240 194 L267 194 Q316 242 369 195 H470 V365 H240 Z"/></clipPath></defs><g clip-path="url(#wrap${scarfId})">
     ${item('scarf',248,174,194,164)}
    </g>`)
 if(bell)art+=line(scarf?'M270 246L299 296L323 250':'M272 213L315 266L362 222','none','#42251b',7)+item('bell',scarf?259:275,scarf?283:255,79,88)
 if(boots)for(const [x,y] of [[109,443],[200,437],[276,447],[333,437]]){
  art+=group('translate('+x+' '+(y+dy)+')',line('M-28 -38H24L27 -8Q61 -6 45 26Q1 33 -25 26Z','#cb2723')+line('M-23 18Q7 24 47 18','none','#6e2014',6)+line('M-14 -17L-13 6M29 1L37 5','none','#f57854',5)+repeat(5,k=>line('M'+(k*6-20)+' 14l7 -12','none','#991f1c',2))+line('M-32 -48Q-4 -54 30 -47V-27Q0 -21 -32 -27Z','#fff1d8'))
 }
 return group('translate(-8 12) scale(.97)',art)
}
function cookie([tie,buttons,smile,hair,icing,hat,cane,bite]){
 let art=base(0,icing)
 if(smile)art+=line('M265 172H311V188H266Z','#ffb455','none')+line('M262 174Q290 215 319 173','none','#311c0e',7)
 if(hair)art+=line('M188 146Q167 52 276 44Q393 40 395 147Q356 145 331 96Q320 144 263 125Q296 112 279 92Q247 136 188 146Z','#713418')+
   line('M204 128Q246 112 252 87M296 119Q327 98 304 78M349 90Q353 113 380 129','none','#b16934',5)
 if(hat)art+=item('hat',95,-72,306,233)
 if(tie)art+=item('bow',222,205,132,80)
 if(buttons)art+=repeat(3,i=>circle(289,299+37*i,16,['#258c5b','#d82e24','#248f61'][i],'#692e0d',3)+circle(284,293+37*i,5,'#fff8bf'))
 if(cane)art+=item('cane',43,116,125,2.6)
 if(bite)art+=line('M395 212Q383 242 412 248Q385 268 411 292L482 313V189Z','white','none')+
   line('M395 213Q383 242 412 248Q385 268 411 292')+circle(449,264,7,'#d58023','#683b12')+circle(430,285,5,'#db8831')
 return group('translate(8 81) scale(.89)',art)
}
function winterCard(key,label,row){
 const draw={tree,cookie,deer}[key]
 return `<svg class="portrait" role="img" aria-label="${label}" viewBox="0 0 512 512" stroke-linecap="round" stroke-linejoin="round">${draw([...row].map(Number))}</svg>`
}

// All the face and clothing details are positioned relative to the eyes.
function boyCard(label,row){
 const [green,hair,down,pom,neck,mouth,glasses,freckles,held]=[...row].map(Number)
 const pose=down*2+green
 const x=[[217,498,764,1045],[217,498,765,1045],[214,486,759,1033],[215,488,760,1034]][pose][hair]
 const y=[134,444,730,1027][pose]
 const top=down?-100:green?-129:-137
 const height=[180,181,182,190][pose]
 let art=sprite('boys',[x-130,y+top,260,height-top],-130,top,260,height-top)
 if(pom)art+=sprite('extras',[1060,45,438,419],down?65:-24,down?21:-151,49,47)
 if(glasses)art+=circle(-25,0,19,'none','#23191a',3.5)+circle(25,0,19,'none','#23191a',3.5)+line('M-6 0Q0 -6 6 0M-44 0L-61 -6M44 0L61 -6','none','#23191a',3)
 if(freckles)for(const s of [-1,1])for(const [u,v] of [[27,22],[36,27],[44,20],[36,17]])art+=circle(u*s,v,2.7,'#6b2814')
 if(mouth===0)art+=line('M-15 20Q0 38 15 20','none','#451c11',3.5)
 if(mouth===1)art+=line('M-20 17Q0 22 20 17Q14 41 0 40Q-15 40 -20 17Z','#4e2018','#3c1b11',2)+line('M-18 19L-5 20V29H-14ZM4 20L18 19L14 29H4Z','white','none')
 if(mouth===2)art+=line('M-12 24Q-11 57 0 54Q12 54 12 24Z','#ff687a','#732a30',2)+line('M0 27V42','none','#d3374a',2)+line('M-18 19Q0 33 18 19','none','#452019',3)
 if(neck===0)art+=sprite('extras',[15,117,480,280],-39,51,78,45)
 if(neck===1)art+=line('M-30 47Q0 59 30 47L52 70L32 66L26 89L10 72L0 95L-10 72L-26 89L-32 66L-52 70Z','#fffdf7','#67422a',2)
 if(neck===2)art+=`<defs><clipPath id="knit${++scarfId}"><path d="M-44 40Q-5 68 39 39H64V152H-44Z"/></clipPath></defs><g clip-path="url(#knit${scarfId})">${sprite('extras',[530,39,482,451],-43,30,102,105)}</g>`
 if(held===0)art+=item('cane',-110,46,61,108)
 if(held===1)art+=sprite('extras',[37,547,440,430],-112,58,70,69)
 if(held===2)art+=sprite('extras',[568,514,378,499],-118,42,80,106)
 if(held!==3)art+=circle(-56,106,8,'#ffd19e','#653613',1.8)
 return `<svg class="portrait" role="img" aria-label="${label}" viewBox="-177 -155 354 354" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`
}
