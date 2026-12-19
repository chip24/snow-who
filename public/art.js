// Vector picture book. Each drawing reads the same eight bits as the server.
const ink='#382c2c', cream='#fff6db', gold='#ffbf3d', red='#da4034', pine='#177765', blue='#246286'
const path=(d,f='none',w=2)=>`<path d="${d}" fill="${f}" stroke-width="${w}"/>`
const oval=(x,y,r,h,f,w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${f}" stroke-width="${w}"/>`
const dot=(x,y,r,f,w=0)=>oval(x,y,r,r,f,w)
const box=(x,y,w,h,f,r=4,s=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke-width="${s}"/>`
const at=(x,y,s,art,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${art}</g>`
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const pair=fn=>fn(-1)+fn(1)
const mirror=art=>art+'<g transform="translate(200 0) scale(-1 1)">'+art+'</g>'
const star=path('M0 -18L5 -6L18 -5L8 4L11 17L0 10L-11 17L-8 4L-18 -5L-5 -6Z',gold)
const bow=path('M0 0Q-33 -26 -23 4Q-23 20 0 4Q30 23 25 -5Q24 -20 0 0Z',red)+dot(0,1,7,gold,2)
const cane=path('M0 20V-10C0 -29 22 -27 22 -10','none',12).replace('<path','<path stroke="#452c25"')+
 '<g stroke="white">'+path('M0 20V-10C0 -29 22 -27 22 -10','none',9)+'</g><g stroke="#db2928" stroke-dasharray="6 6">'+path('M0 20V-10C0 -29 22 -27 22 -10','none',9)+'</g>'
function hat(c){
 return path('M-44 0Q-10 -88 51 -41Q23 -44 42 0Z',c)+dot(49,-40,11,cream,2)+box(-46,-11,92,18,cream,8)+at(-10,-24,.45,star)
}
function scarf(c){
 return path('M90 111L72 158L51 151L71 105Z',c)+path('M54 150l-3 6m9 -4l-2 6m10 -4l-2 6')+box(56,98,88,21,c,10)+many(5,i=>path('M'+(68+i*16)+' 100l-4 16','none',6).replace('<path','<path stroke="'+cream+'"'))
}
function face(smile,y,girl=false){
 return pair(s=>dot(100+s*31,y+7,8,'#f58668')+oval(100+s*17,y,3.6,5,ink,0)+dot(99+s*17,y-2,1,cream)+(girl?path('M'+(100+s*18)+' '+(y-2)+'l'+(5*s)+' -4'):''))+
 path('M89 '+(y+16)+(smile?'q11 15 22 0':'h22'),'none',3)
}
function elf([cap,specs,wrap,curls,spots,toy,point,smile],n){
 const girl=n%2,skin=['#ffdbaf','#f0ad78','#bf7650','#ffe0c6'][n%4],hair=['#884126','#532f2b','#352630','#f8b932','#b84e23'][n%5],coat=[pine,'#499979','#16665d'][n%3]
 return mirror(box(75,144,17,31,cream)+box(75,154,17,7,red,1,0)+(point?path('M93 168Q62 178 56 160Q42 192 93 185Z',red):box(61,168,33,17,red,8))+
 path('M73 110Q56 109 33 135L45 147L80 130Z',coat)+dot(37,143,10,skin,2))+
 path(girl?'M78 97H122L145 158Q100 170 55 158Z':'M70 98H130L135 155H65Z',coat)+box(67,132,66,10,ink)+box(93,130,14,14,gold)+
 (girl?mirror(oval(49,91,14,27,hair)+at(48,80,.52,bow)):'')+
 mirror(path('M62 69Q22 39 40 78Q48 92 65 88Z',skin))+
 oval(100,74,49,40,skin)+path('M51 76Q37 19 101 21Q160 21 149 74L130 55L120 64L101 52Q87 67 51 76Z',hair)+
 (curls?many(7,i=>dot(54+i*15,54+Math.abs(i-3)*4,11,hair,2.5)):'')+
 face(smile,78,girl)+(spots?pair(s=>many(3,i=>dot(100+s*(25+i*6),86+i%2*5,2.6,ink))):'')+
 (specs?pair(s=>dot(100+s*17,78,14,'none',3))+path('M97 78h6'):'')+
 (cap?at(100,49,.79,hat(red)):'')+(wrap?at(8,19,.92,scarf(red)):'')+
 (toy?at(30,120,.76,mirrorBear(),-15):'')
}
function mirrorBear(){
 return pair(s=>dot(s*15,-15,8,gold,2)+oval(s*15,23,8,10,gold))+oval(0,19,14,18,gold)+dot(0,0,20,gold,2)+pair(s=>dot(s*8,-3,2.5,ink))+dot(0,5,4,ink)
}
function cookie([tie,buttons,smile,hair,icing,cap,stick,bite],n){
 const girl=n%2, biscuit=['#ce763c','#df9051','#bc642f'][n%3]
 const outline='M76 99C6 71 14 148 67 132L55 163C42 194 87 201 100 158C111 200 157 194 145 163L133 132C186 148 194 71 124 99C167 76 148 24 100 24C52 24 33 76 76 99Z'
 return path(outline,biscuit)+(icing?'<g stroke="white">'+at(100,108,.9,at(-100,-108,1,path(outline,'none',6)))+'</g>':'')+
 (girl?path('M73 122L58 152Q100 164 142 152L127 122Z','#db5260')+at(57,73,.5,bow,-40):'')+
 (hair?path('M60 61Q58 29 100 30Q143 28 140 62L122 50Q103 65 98 47Q81 64 60 61Z','#633421'):'')+
 face(smile,69,girl)+(cap?at(100,48,.8,hat('#c43756')):'')+(tie?at(100,104,.8,bow):'')+
 (buttons?many(3,i=>dot(100,120+i*13,5,[pine,gold,blue][i],1.5)):'')+
 (stick?at(32,107,1,cane,-15):'')+
 (bite?'<g fill="white" stroke="none"><circle cx="161" cy="94" r="13"/><circle cx="173" cy="108" r="13"/><circle cx="176" cy="122" r="13"/></g>'+path('M148 95Q146 108 160 107Q157 118 165 119Q160 126 163 130')+dot(179,134,3,biscuit)+dot(186,127,2,biscuit):'')
}
function deer([horns,nose,wrap,bell,spots,smile,cap,boots],n){
 const fur=['#bd774e','#ac603b','#d49259','#ac7355'][n%4]
 return mirror(box(72,147,18,36,fur,8)+box(70,176,21,11,ink)+(boots?path('M67 162H94V188H52Q46 176 67 174Z',blue)+box(65,160,31,8,cream):''))+
 oval(100,132,47,35,fur)+oval(100,136,19,29,cream,0)+
 (spots?mirror(dot(66,127,6,cream)+dot(75,140,5,cream)+dot(63,145,4,cream)):'')+
 (horns?mirror('<g stroke="#553629">'+path('M72 63Q42 44 44 11M47 33Q25 31 22 16M48 36L61 19','none',9)+'</g>'):'')+
 mirror(path('M63 66Q49 43 15 57Q31 89 62 79Z',fur)+path('M52 71L29 62Q36 75 52 71Z','#f6ab88',0))+
 oval(100,80,48,37,fur)+oval(100,94,29,19,cream,0)+face(smile,80)+oval(100,88,11,8,nose?'#ff3028':ink)+dot(96,85,2.6,cream)+
 (cap?at(100,59,.78,hat(blue)):'')+(wrap?at(10,18,.9,scarf(blue)):'')+
 (bell?path('M75 113L100 135L125 113')+dot(100,151,5,ink)+path('M83 150C91 143 84 128 100 128C116 128 109 143 117 150Z',gold)+path('M90 144H110'):'')
}
function tree([top,lights,candy,snow,gifts,balls,garland,skirt],n){
 const fir=['#18634e','#287c5d','#175e57'][n%3]
 return (skirt?oval(100,177,76,15,red)+many(7,i=>dot(46+i*18,182,3,cream)):'')+box(90,143,20,36,'#885337')+
 many(3,i=>at(100,155-i*40,1-i*.19,path('M0 -91Q-38 -40 -80 -5Q-75 6 -55 1Q-40 11 -20 2Q0 14 19 2Q39 10 55 1Q72 8 80 -5Q38 -40 0 -91Z',fir)+
 (snow?path('M-80 -5Q-65 -21 -49 -12Q-31 -4 -17 -11Q0 -18 21 -10Q40 -5 54 -14Q69 -19 80 -5Q70 6 55 1Q39 10 19 2Q0 14 -20 2Q-40 11 -55 1Q-72 6 -80 -5Z','#fff',1):'')))+
 (garland?many(3,i=>at(100,67+i*38,.5+i*.23,'<g stroke="#ffd363">'+path('M-64 -11Q0 33 64 -11','none',7)+'</g>')):'')+
 (lights?many(3,i=>many(4+i*2,j=>dot(76-16*i+j*16,58+38*i+3*(j%2),5,[gold,'#68eaff','#ff94dd'][j%3],1))):'')+
 (balls?[[100,44],[76,85],[117,84],[144,123],[92,126],[54,141]].map(([x,y])=>dot(x,y,9,red,1.5)+dot(x-3,y-3,2,cream)).join(''):'')+
 (candy?at(49,102,.66,cane,18)+at(115,140,.72,cane,-15):'')+
 (top?at(100,24,1,star):'')+(gifts?pair(s=>at(100+s*42,174,.78,box(-23,-17,46,31,s===1?gold:red)+box(-4,-17,8,31,cream,0,0)+at(0,-17,.55,bow))):'')
}
function gift([ribbon,stripes,dots,tag,green,tall,flakes,open],n){
 const y=tall?81:103,w=tall?96:142,x=100-w/2,c=green?'#289768':['#a95ba8','#ae5085','#9264ba'][n%3]
 const flake=many(6,i=>at(0,0,1,path('M0 0V-14M-5 -10L0 -6L5 -10','none',3),60*i))
 return box(x,y,w,183-y,c)+
 (stripes?many(4,i=>box(x+5+i*w/4,y+2,10,179-y,'#542656',0,0)):'')+
 (dots?many(tall?4:3,i=>many(4,j=>dot(x+w*(j+.5)/4,y+17+i*22,6,gold,1))):'')+
 (flakes?'<g stroke="white">'+at(80,y+33,1,flake)+at(121,157,1,flake)+(tall?at(119,94,1,flake):'')+'</g>':'')+
 (open?oval(100,y,w/2,9,ink)+at(62,y-19,.4,star)+at(140,y-24,.32,star):'')+
 at(100,y-(open?36:0),1,box(-w/2-5,-12,w+10,23,c)+path('M-'+(w/2)+' -7h'+w,'none',3).replace('<path','<path stroke="#fff1ce"')+(ribbon?at(0,-13,1.1,bow):''),open?-10:0)+
 (tag?at(x+w-8,y,1,path('M0 0L12 26')+path('M12 19L27 31V62H-3V31Z',cream)+dot(12,29,3,ink)+path('M4 43h15M4 50h10'),-9):'')
}
const mouths={0:[148,102],2:[112,100],5:[110,83],7:[134,105],8:[135,111],11:[134,86],13:[132,90],15:[144,98],17:[130,95],18:[141,90],21:[129,95],23:[129,91]}
function picture(set,n,row){
 const draw={elf,tree,cookie,deer,gift}[set]
 if(!draw)return n+'.png'
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
 <defs><pattern id="hatch" width="5" height="7" patternUnits="userSpaceOnUse"><path d="M1 4l2 -3" stroke="#482b1a" opacity=".16" stroke-width=".9"/></pattern>
 <radialGradient id="shade" cx=".6" cy=".34" r=".64"><stop stop-color="#fff" stop-opacity=".08"/><stop offset=".69" stop-opacity="0"/><stop offset="1" stop-color="#412112" stop-opacity=".24"/></radialGradient></defs>
 <ellipse cx="100" cy="186" rx="68" ry="6" fill="#e9e6df"/>
 <g id="drawing" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${draw([...row].map(Number),n)}</g>
 <mask id="shape" mask-type="alpha"><use href="#drawing"/></mask><g mask="url(#shape)"><rect width="200" height="200" fill="url(#shade)"/><rect width="200" height="200" fill="url(#hatch)"/></g></svg>`
 return 'data:image/svg+xml,'+encodeURIComponent(svg)
}
