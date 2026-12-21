const mouths={0:[148,102],2:[112,100],5:[110,83],7:[134,105],8:[135,111],11:[134,86],13:[132,90],15:[144,98],17:[130,95],18:[141,90],21:[129,95],23:[129,91]}

// Coordinates in the two illustration sheets. A nested viewport clips each sprite.
const details={
 hat:[18,53,404,321], scarf:[455,60,379,321], bell:[909,60,278,314],
 bow:[50,520,346,217], cane:[497,435,224,383], star:[866,458,350,331],
 blue:[80,868,285,322], red:[480,864,285,325], ball:[895,837,291,380]
}
function sprite(file,rect,x,y,w,h){
 const size=file==='winter'?'width="1536" height="1024"':'width="1254" height="1254"'
 return `<svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="hidden" viewBox="${rect.join(' ')}" preserveAspectRatio="none"><image href="${file}.png" ${size}/></svg>`
}
const base=(col,row)=>sprite('winter',[512*col,512*row,512,512],0,0,512,512)
const item=(kind,x,y,w,h)=>sprite('details',details[kind],x,y,w,h)
const line=(d,fill='none',stroke='#301909',width=4)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`
const circle=(x,y,r,color,edge='none',width=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${edge}" stroke-width="${width}"/>`
const group=(transform,art)=>`<g transform="${transform}">${art}</g>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')

function tree([star,lights,canes,snow,gifts,balls,garland,skirt]){
 let art=base(2,snow)
 if(skirt)art+=`<ellipse cx="221" cy="466" rx="164" ry="34" fill="#c62624" stroke="#6c1912" stroke-width="4"/>`+
   line('M69 469Q220 518 373 469','none','#ffe6b2',5)+
   line('M190 431L251 431L256 455Q226 463 186 455Z','#814421')+
   repeat(5,i=>line('M'+(198+i*11)+' 432l-2 19','none','#ad622d',3))
 if(star)art+=item('star',181,-14,80,76)
 if(lights)art+=line('M146 141Q219 184 296 141','none','#2b2815',5)+
   repeat(5,i=>group('translate('+(149+i*36)+' '+[148,162,167,162,148][i]+')',
   line('M-6 -8L-6 1C-23 31 23 31 6 1L6 -8Z',['#43deff','#ffe23e','#ff7cca','#ffe23e','#43deff'][i],'#261e15',3)+circle(-3,8,3,'white')))
 if(canes)art+=item('cane',99,205,46,78)+group('translate(442 0) scale(-1 1)',item('cane',99,205,46,78))
 if(garland)art+=line('M75 302Q221 390 367 302','none','#8e5310',6)+repeat(21,i=>{
  const x=75+i*14.6,y=302+176*i/20*(1-i/20)
  return circle(x,y,7,'#ffbd18','#663409')+circle(x-2,y-2,2.5,'#fff9be')
 })
 if(balls)art+=item('ball',201,62,40,52)+item('ball',103,337,40,52)+item('ball',299,337,40,52)
 if(gifts)art+=item('blue',111,403,74,84)+item('red',256,403,74,84)
 return group('translate(35 19) scale(.975)',art)
}

function deer([antlers,nose,scarf,bell,spots,smile,hat,boots]){
 let art=base(1,1-antlers)
 const dy=antlers?0:-8
 if(spots)for(const [x,y] of [[151,274],[182,263],[214,275],[163,305],[197,298],[231,302]])art+=circle(x,y+dy,11,'#fff9da','#c27b38')
 if(smile)art+=group('translate(0 '+dy+')',line('M388 153Q423 151 419 179L393 183Z','#ffe9ba','none')+line('M378 164Q394 190 417 161','none','#291509',6))
 if(nose)art+=circle(414,129+dy,21,'#e92a23','#512516',4)+circle(408,121+dy,6,'white')
 if(hat)art+=group('translate(701 0) scale(-1 1) rotate(17 368 81)',item('hat',247,dy-5,190,132))
 if(scarf)art+=item('scarf',239,187+dy,202,145)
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
 if(cane)art+=item('cane',43,116,125,216)
 if(bite)art+=line('M395 212Q383 242 412 248Q385 268 411 292L482 313V189Z','white','none')+
   line('M395 213Q383 242 412 248Q385 268 411 292')+circle(449,264,7,'#d58023','#683b12')+circle(430,285,5,'#db8831')
 return group('translate(8 81) scale(.89)',art)
}
function winterCard(key,label,row){
 const draw={tree,cookie,deer}[key]
 return `<svg class="portrait" role="img" aria-label="${label}" viewBox="0 0 512 512" stroke-linecap="round" stroke-linejoin="round">${draw([...row].map(Number))}</svg>`
}
