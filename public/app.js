const $=s=>document.querySelector(s)
const snowNames='Sam Tom Max Pip Wes Sid Ben Kit Jim Gus Ted Don Pat Tim Cam Bob Kai Dan Joe Jay Jed Bud Ray Rob'.split(' ')
const numbers=Array.from({length:24},(_,i)=>String(i+1))
const sets={
 snow:['Snowmen',snowNames,'a hat|a scarf|a carrot nose|something in hand|buttons|melting snow|gloves|a smile','Has a hat?|Has a scarf?|Has a carrot nose?|Holding something?|Has buttons?|Melting?|Wearing gloves?|Smiling?',9,'#dcedf5'],
 elf:['Female Elves','Mia Lily Ann Kim May Sue Amy Liz Eve Rose Ella Kate Joy Jane Lucy Anna Jill Emma Tess Beth Meg Pam Zoe Ruby'.split(' '),'a hat|glasses|a scarf|curly hair|freckles|a toy|pointy shoes|a smile','Wearing a hat?|Wearing glasses?|Wearing a scarf?|Has curly hair?|Has freckles?|Holding a toy?|Wearing pointy shoes?|Smiling?',16,'#d8efde'],
 boys:['Male Elves','Ben Leo Max Sam Dan Finn Tom Ted Jim Gus Jack Rob Bill Joe Nick Fred Mike Luke Pete Will John Paul Mark Dave'.split(' '),'outfit|hair|hat|pompom|accessory|mouth|glasses|freckles|holding','Is he wearing red?|Does he have blond hair?|Does his hat point up?|Does his hat have a pompom?|Is he wearing a bow tie?|Is he missing a tooth?|Does he wear glasses?|Does he have freckles?|Is he holding something?',12,'#f4e4bd'],
 tree:['Christmas trees',numbers,'a star|colored lights|candy canes|an angel|presents|red ornaments|gold garland|a tree skirt','Has a star on top?|Has colored lights?|Has candy canes?|Has an angel on top?|Has presents underneath?|Does it have red ornaments?|Has gold garland?|Has a red tree skirt?',16,'#d6ece9'],
 cookie:['Gingerbread Men','Ben Tom Max Sam Dan Tim Bob Ted Jim Gus Jack Rob Bill Joe Nick Fred Mike Luke Pete Will John Paul Mark Dave'.split(' '),'a bow tie|buttons|a smile|hair|white icing|a hat|a candy cane|a missing bite','Wearing a bow tie?|Has buttons?|Smiling?|Has hair?|Has white icing on the edges?|Wearing a hat?|Holding a candy cane?|Missing a bite?',10,'#ffe4cd'],
 deer:['Reindeer','Pepper Holly Nimbus Gumdrop Tinsel Jingle Snowy Cocoa Candy Sparky Frosty Ginger Pumpkin Bell Star Minty Cookie Twinkle Snowball Sunny Peanut Cherry Sleigh Misty'.split(' '),'antlers|a red nose|a scarf|a bell|spots|a smile|a hat|boots','Has antlers?|Has a red nose?|Wearing a scarf?|Wearing a bell?|Has spots?|Smiling?|Wearing a hat?|Wearing boots?',0,'#f8dfdb'],
 gift:['Presents',numbers,'a bag|green|pattern|a bow|a tag','Is it a bag?|Is it green?|Is it plain?|Does it have stripes?|Does it have polka dots?|Does it have snowflakes?|Does it have a bow?|Does it have a tag?',10,'#ffebcf']
}
let names,traits,questions,theme
const sheets={
 "boys":{"rows":["000122012", "010021111", "011111000", "131010111", "020102112", "120111001", "001001112", "110010012", "031102011", "100012110", "020010102", "130001013", "100100000", "131112103", "121120013", "011022003", "030020000", "010100101", "021001001", "101002000", "121022102", "111121110", "130121103", "001110113"]},
 "elf": {
  "order": [
   7,
   23,
   9,
   19,
   17,
   15,
   3,
   5,
   4,
   2,
   10,
   18,
   16,
   21,
   12,
   22,
   0,
   1,
   11,
   20,
   6,
   13,
   14,
   8
  ],
  "rows": [
   "10000100",
   "00010100",
   "11000001",
   "00101001",
   "01101001",
   "00111100",
   "10110001",
   "11000100",
   "11000110",
   "10111011",
   "10001011",
   "00101011",
   "01101011",
   "01010000",
   "01111110",
   "00010010",
   "11110011",
   "11110001",
   "10000101",
   "01010110",
   "10001110",
   "01111100",
   "00111110",
   "11001111"
  ]
 },
 "tree": {"rows": ["00001101", "01010100", "01001011", "00111110", "01010001", "00100100", "01100110", "11001010", "00011011", "10100101", "01101001", "10101010", "10101001", "01110100", "11000101", "00111011", "00011111", "00000110", "10100001", "00001001", "11001110", "11000110", "01100010", "01110000"]},
 "gift": {"rows": ["11300", "00311", "00101", "10200", "00000", "01310", "01001", "10010", "01211", "11110", "11000", "00011", "01100", "00210", "10111", "01201", "10210", "10101", "01110", "00300", "11201", "10301", "11311", "11011"]}
}
function illustrated(set,n,label){
 const i=sheets[set].order[n], sheet=Math.floor(i/12)
 const x=i%4*362, y=Math.floor(i%12/4)*362
 const top=y,height=362
 let accessory=''
 if(set==='elf' && i===8){
  accessory='<g fill="none" stroke="#281d15" stroke-width="3.4" transform="rotate(-6 224 90)"><circle cx="201" cy="90" r="19"/><circle cx="247" cy="90" r="19"/><path d="M220 90q4 -5 8 0M182 90h-24M266 90h14"/></g>'
 }
 const scale=Math.min(1,362/height)
 return `<svg class="portrait" role="img" aria-label="${label}" viewBox="0 0 362 362"><svg x="${181-181*scale}" y="${181-height*scale/2}" width="${362*scale}" height="${height*scale}" viewBox="${x} ${top} 362 ${height}" overflow="hidden"><image href="${set}${sheet}.png" width="1448" height="1086"/>${accessory}</svg></svg>`
}
function photo(n,key=theme){
 const label=sets[key][1][n]
 if(key==='boys')return boyCard(label,sheets.boys.rows[n])
 if(key==='gift')return parcel(label,sheets.gift.rows[n])
 if(key==='tree')return winterCard(key,label,sheets.tree.rows[n])
 if(sheets[key])return illustrated(key,n,label)
 if(key==='snow' && mouths[n]){
 const [x,y]=mouths[n]
 return `<svg class="portrait" role="img" aria-label="${label}" viewBox="0 0 256 256"><image href="${n}.png" width="256" height="256"/><ellipse cx="${x}" cy="${y}" rx="19" ry="9" fill="#fffdfa"/><path d="M${x-10} ${y+2}h20" stroke="#262222" stroke-width="2.6" stroke-linecap="round"/></svg>`
 }
 if(key==="snow")return `<img src="${n}.png" alt="${label}">`
 return winterCard(key,label,bits[n])
}
const main=$('#main'), modal=$('#modal')
let state, bits, picking=false, busy=false, timer
function describe(n){
 if(theme==='boys'){
  const [green,hair,down,pom,neck,mouth,glasses,freckles,held]=[...sheets.boys.rows[n]].map(Number)
  return [green?'green':'red',['black','brown','red','blond'][hair]+' hair',down?'drooping hat':'pointed hat',pom?'pompom':'no pompom',['white bow tie','white pointed collar','white scarf'][neck],['closed-mouth smile','missing tooth','tongue out'][mouth],glasses?'glasses':'no glasses',freckles?'freckles':'no freckles',['candy cane','cookie','doll','empty hands'][held]].join(', ')
 }
 if(theme==='tree'){
  const row=sheets.tree.rows[n]
  const clues=[...row].flatMap((x,i)=>x==='1'?[traits[i]]:[])
  if(row[0]==='0'&&row[3]==='0')clues.unshift('nothing on top')
  return clues.join(', ')
 }
 if(theme==='gift'){
  const [bag,green,pattern,bow,tag]=[...sheets.gift.rows[n]].map(Number)
  return [green?'green':'red',bag?'bag':'box',['plain','white stripes','white polka dots','white snowflakes'][pattern],bow?'bow':'no bow',tag?'tag':'no tag'].join(', ')
 }
 return [...(sheets[theme]?.rows||bits)[n]].map((x,i)=>x==='1'?traits[i]:'').filter(Boolean).join(', ') || 'No listed clues'
}
const forest=$('#forest')
for(let i=0;i<110;i++) forest.insertAdjacentHTML('beforeend',`<i style="left:${Math.random()*100}%;top:${Math.random()*90}%;opacity:${.3+Math.random()*.6};font-size:${9+Math.random()*17}px">${i%10?'•':'✧'}</i>`)
forest.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 1400 500" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
<defs><g id="tree"><path fill="#103f44" d="M0 0L-45 100H-25L-73 183H-46L-98 274H98L46 183H73L25 100H45Z"/><path fill="#d5ebdf" d="M0 0L-37 82L-12 70L0 78L18 65L36 80ZM-25 100L-65 169L-24 147L0 163L39 144L65 169L25 100L33 120L0 135L-35 120Z"/></g></defs>
<path fill="#aacfc9" d="M0 220Q700 440 1400 200V500H0Z"/>
${Array.from({length:22},(_,i)=>`<use href="#tree" transform="translate(${i*68} ${i%3*61+28}) scale(${1.2-i%3*.25})"/>`).join('')}
<path fill="#deefea" d="M0 299Q470 460 1400 290V500H0Z"/><path fill="#fffaf0" d="M0 450Q530 304 1400 443V500H0Z"/></svg>`)
function popup(html){
 $('dialog section').innerHTML=html
 modal.showModal()
}
$('#close').onclick=()=>modal.close()
$('#help').onclick=()=>popup(`<h2>How to play</h2><ol>
<li>Enter a nickname and choose a set. Share the code with a friend. They type it in and tap Join.</li>
<li>Keep your card secret! Decide together who goes first.</li>
<li>Ask and answer out loud. Open Hints for ideas if you like. Tap pictures that don’t match to flip them over. Tap again to bring one back. Tap Show all cards to turn all your cards face up.</li>
<li>You can guess at any time. Tap Guess, then tap a name or number. Two wrong guesses and your friend wins!</li></ol><p>Gloves include mittens. Look for a blue puddle to spot melting snow.</p>`)
function leave(){
 sessionStorage.removeItem('snow')
 location.reload()
}
$('#leave').onclick=()=>{if(confirm('Leave this game? You won’t be able to rejoin this seat.'))leave()}
function home(){
 main.innerHTML=`<div class="paper home menu"><small>★ &nbsp; A guessing game for two &nbsp; ★</small>
 <h1>Wonder <em>Who?</em></h1>
 <label for="nickname">Your name or nickname</label>
 <input id="nickname" maxlength="20" autocomplete="off" placeholder="Name" required>
 <p>Pick a set to start or join below</p>
 <div id="sets">${Object.entries(sets).map(([key,set])=>`<button style="background:${set[5]}" data-set="${key}">${photo(set[4],key)}<span>${set[0]}${key==='boys'?'<b class="level">Medium</b>':''}</span></button>`).join('')}</div>
 <form>
 <label for="code">Have a game code?</label>
 <div class="row"><input id="code" placeholder="Code" maxlength="5" required autocomplete="off"><button class="green">Join</button></div></form></div>`
 document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>send('create',null,null,b.dataset.set))
 $('form').onsubmit=e=>{e.preventDefault();send('join',null,$('#code').value.trim().toUpperCase())}
}
async function send(action,id,code,selection){
 const nickname=$('#nickname')?.value.trim()
 if(['create','join'].includes(action)&&!nickname){
   $('#nickname').focus()
   $('#nickname').setCustomValidity('Enter a name or nickname.')
   $('#nickname').reportValidity()
   $('#nickname').oninput=e=>e.target.setCustomValidity('')
   return
 }
 if(busy){if(action!=='poll') setTimeout(()=>send(action,id,code,selection),100);return}
 busy=true
 try{
 const auth=JSON.parse(sessionStorage.getItem('snow')||'{}')
 const response=await fetch('/game',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...auth,name:nickname,theme:selection,action,id,code:code||auth.code}),signal:AbortSignal.timeout(8000)})
 const next=await response.json()
 if(next.error){
 if(action==='poll'){sessionStorage.removeItem('snow');state=null;home();$('#leave').hidden=true}
 throw Error(next.error)
 }
 $('#error').hidden=true
 sessionStorage.setItem('snow',JSON.stringify({key:next.key,code:next.code}))
 if(JSON.stringify(next)!==JSON.stringify(state)){
 const previous=state
 state=next
 theme=next.theme
 names=sets[theme][1]
 traits=sets[theme][2].split('|')
 questions=sets[theme][3].split('|')
 document.documentElement.style.setProperty('--tint',sets[theme][5])
 if(next.winner!==null)picking=false
 render(previous)
 }
 }catch(e){
 $('#error').textContent=e.message
 $('#error').hidden=false
 clearTimeout(timer)
 timer=setTimeout(()=>$('#error').hidden=true,4000)
 }finally{busy=false}
}
function safeName(name){
 const span=document.createElement('span')
 span.textContent=name
 return span.innerHTML
}
function entry([i,kind,n,yes]){
 return `${safeName(state.players[i])} · ${names[n]}? <em>${yes?'Yes':'No'}!</em>`
}
function render(prev=state){
 const s=state, me=safeName(s.name), other=safeName(s.players[1-s.me]||"")
 $('#leave').hidden=false
 if(!s.ready){
 main.innerHTML=`<div class="home paper"><small>${me} · ${sets[theme][0]}</small>${photo(sets[theme][4])}<p>Give your friend this code</p><h1>${s.code}</h1><p>Waiting for your friend…</p></div>`
 return
 }
 if(!$('#game')){
 main.innerHTML='<div id="game"><div id="board"></div><aside class="paper"></aside></div>'
 $('#board').innerHTML=names.map((name,n)=>`<div class="card"><button class="face" aria-label="Flip ${name}, ${describe(n)}">${photo(n)}</button><button class="name">${name}</button></div>`).join('')
 }
 const done=s.winner!==null
 $('#board').classList.toggle('picking',picking)
 document.querySelectorAll('.card').forEach((c,n)=>{
 const down=s.flips.includes(n)
 c.classList.toggle('down',down)
 const [face,name]=c.children
 if(down)face.removeAttribute('title')
 else face.title=describe(n)
 face.setAttribute('aria-label',down?'Show '+names[n]:'Hide '+names[n]+', '+describe(n))
 face.setAttribute('aria-pressed',down)
 face.onclick=()=>{if(!done)send('flip',n)}
 name.onclick=()=>{
 if(picking){picking=false;render();send('guess',n)}
 else popup(`<h2>${names[n]}</h2>${photo(n)}<p>${describe(n)}</p>`)
 }
 })
 const win=s.winner===s.me
 $('aside').innerHTML=`<small>${sets[theme][0]}<br>${me} · ${s.code}</small>
 <h2>${done?(win?me:other)+" wins!":"Playing with "+other}</h2>
 ${photo(s.secret)}<div>Your secret is ${names[s.secret]}</div>
 <p>${24-s.flips.length} left · ${s.misses}/2 wrong</p>
 ${done?`<p>${other} had ${names[s.answer]}.</p><button class="green" id="again" ${s.again.includes(s.me)?'disabled':''}>${s.again.includes(s.me)?'Waiting…':'Play again'}</button>`:
 `<button class="green" id="ask">Hints</button>
 <button class="red" id="guess">${picking?'Cancel guess':'Guess'}</button>`}
 <p>${picking?'Tap a '+(names===numbers?'number':'name')+' to guess!':'Tap a picture to flip it.'}</p>
 <p>${s.log.slice(-1).map(entry).join('')}</p>
 ${done?'':`<button id="showAll" ${s.flips.length?'':'disabled'}>Show all cards</button>`}
 <button id="history">Guesses (${s.log.length})</button>`
 $('#history').onclick=()=>popup('<h2>Guesses</h2>'+ (s.log.map(a=>'<p>'+entry(a)+'</p>').join('')||'No guesses yet.'))
 if(done){
 $('#again').onclick=()=>send('again')
 if(prev?.winner==null){
 modal.close()
 popup(`<h2>${(win?me:other)+' wins!'}</h2>${photo(s.answer)}<p>${other} had ${names[s.answer]}.</p><button class="green" id="ok">Back to board</button>`)
 $('#ok').onclick=()=>modal.close()
 if(win)for(let i=0;i<80;i++){
 const f=document.createElement('i')
 f.className='flake';f.textContent=i%2?'❄':'★'
 f.style.cssText=`left:${Math.random()*96}%;font-size:${15+Math.random()*28}px;color:${['#ffc239','#ef4545','#21b694'][i%3]};animation-delay:${Math.random()*2}s`
 modal.append(f);setTimeout(()=>f.remove(),5500)
 }
 }
 return
 }
 $('#showAll').onclick=()=>{picking=false;send('show_all')}
 $('#guess').onclick=()=>{picking=!picking;render()}
 $('#ask').onclick=()=>popup('<h2>Question hints</h2><p>Ask '+other+' out loud.</p>'+questions.map((q,i)=>'<p>'+q+(theme==='boys'?'<span class="choices">'+['red · green','black · brown · red · blond','up · down','yes · no','bow tie · pointed collar · scarf','closed-mouth smile · missing tooth · tongue out','yes · no','yes · no','candy cane · cookie · doll · nothing'][i]+'</span>':'')+'</p>').join(''))
}
fetch('/traits.json').then(r=>r.json()).then(data=>{
 bits=data
 if(sessionStorage.snow)send('poll')
 else home()
 setInterval(()=>{if(sessionStorage.snow)send('poll')},1200)
})
