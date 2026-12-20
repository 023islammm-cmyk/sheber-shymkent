'use strict'
const $=s=>document.querySelector(s), dialog=$('dialog'), ids=names.map((_,i)=>i)
Object.assign(labels,{
  demo:'Демо|Демо|Demo',district:'Аудан|Район|District',allAreas:'Барлық аудан|Все районы|All districts',
  search:'Іздеу|Поиск|Search',hint:'Аты, қызметі немесе ауданы|Имя, услуга или район|Name, service or district',
  reset:'Бәрін көрсету|Показать всех|Show everyone',title:'Өз шеберіңді|Выбери|Find your',last:'таңда.|мастера.|expert.',
  project:'Жұмыс үлгісі|Пример работы|Sample project',about:'Бұл қалай жұмыс істейді?|Как это работает?|How does it work?',
  try:'Маманның суретін басып, қызметі мен жұмыс үлгісін қараңыз. Жүрекшені бассаңыз, профиль осы құрылғыда сақталады.|Нажмите на фото мастера, чтобы посмотреть услуги и пример работы. Сердечко сохранит профиль на этом устройстве.|Tap a photo for services and an example project. Tap the heart to save the profile on this device.',
  copyUrl:'Сілтемені көшіру|Копировать ссылку|Copy link',public:'Сайтты бөлісу|Поделиться сайтом|Share site',
  message:'Тапсырыс мәтіні|Текст заявки|Your request',send:'Мәтінді өңдеп, көшіре аласыз.|Текст можно изменить и скопировать.|You can edit and copy this text.',
  sample:'Үлгі мекенжай|Пример адреса|Sample address',matches:'Нәтижелер|Результаты|Results',
  filters:'Сүзгі|Фильтр|Filter', apply:'Көрсету|Показать|Show results', order:'Сұрыптау|Сортировка|Sort',
  exp:'Тәжірибесі көп мамандар|Сначала опытные|Most experienced first',service:'Қызмет түрі|Вид услуги|Service',
  add:'Таңдаулыларға қосу|В избранное|Save profile',remove:'Тізімнен алып тастау|Удалить из избранного|Remove from favourites',
  savedHere:'Осы құрылғыда сақталды|Сохранено на устройстве|Saved on this device',
  telTest:'Үлгі нөмір|Демо-номер|Sample number'
})
let lang=0, saved=new Set(), cat=-1, district=-1, query='', favourites=false, experienced=false, pos=0, limit=6, timer
try{lang=Math.max(0,['kk','ru','en'].indexOf(localStorage.shebertongue));saved=new Set(JSON.parse(localStorage.shebersaved||'[]').filter(i=>ids.includes(i)))}catch{}
const t=key=>(labels[key]||key).split('|')[lang]
const person=i=>lang===2?latin[i]:names[i]
const profession=i=>t(i===14?'Жөндеу шебері|Мастер по ремонту|Apartment renovator':trades[i%10])
const areaId=i=>(i+2*Math.floor(i/10))%5
const area=i=>t(areas[areaId(i)])
const exp=i=>yrs[i]+' '+(lang===1?(yrs[i]===21?'год':'лет'):lang===0?'жыл':'yrs')
const num=i=>'+7 (000) 000 00 '+String(i+1).padStart(2,'0')
const face=i=>`<span class="face" style="background-position:${i%5*25}% ${Math.floor(i/5)*20}%"></span>`
const b=(a,txt,cls='',label='')=>`<button type="button" data-a="${a}" class="${cls}" ${label?'aria-label="'+t(label)+'"':''}>${txt}</button>`
const heart=i=>b('fav:'+i,ic('heart'),'heart '+(saved.has(i)?'liked':''),saved.has(i)?'remove':'add')
const contact=i=>`<div class="actions">${b('wa:'+i,ic('wa')+'WhatsApp','primary')}${b('tel:'+i,ic('phone'),'call','phone')}</div>`
const normalize=s=>s.toLowerCase().replaceAll('ё','е').trim()
const aliases=['свет ток тоқ жарық электрика проводка','вода кран су унитаз суағар','краска маляр обои тұсқағаз','котел котлов газ отопление жылу жылыту','ремонт квартиры квартира жөндеу дизайн','кафель плитка','монтаж көмек handyman','ағаш шкаф мебель','тазалау клининг','ауа сплит кондиционер']
const terms=ids.map(i=>normalize([names[i],latin[i],cats[i%10],trades[i%10],work[i],examples[i],areas[areaId(i)],issues[i%10],aliases[i%10]].join(' ')))
function filtered(){
 const words=normalize(query).split(/\s+/)
 return ids.filter(i=>(cat<0||i%10===cat)&&(district<0||areaId(i)===district)&&(!favourites||saved.has(i))&&words.every(w=>terms[i].includes(w))).sort((a,b)=>experienced?yrs[b]-yrs[a]:a-b)
}
function notify(text){
 clearTimeout(timer)
 let el=$('aside')
 if(dialog.open){el=$('dialog output')||dialog.appendChild(document.createElement('output'))}
 el.textContent=text;el.hidden=false;timer=setTimeout(()=>{el.hidden=true},2450)
}
function topBar(){
 $('header').innerHTML=b('reset','SHEBER<img src="assets/mark.svg" alt="">','brand')+
 b('filters',ic('pin')+t('city'),'city','district')+
 '<div class="langs">'+['ҚАЗ','РУС','ENG'].map((s,i)=>b('lang:'+i,s,i===lang?'on':'')).join('')+'</div>'
}
function tools(){
 $('.tools').innerHTML=b('search',ic('search'),'round','search')+b('favs',ic('heart')+' '+saved.size,favourites?'liked':'','saved')
}
function draw(){
 const offset=$('.chips')?.scrollLeft||0
 document.documentElement.lang=['kk','ru','en'][lang]
 document.title='SHEBER · '+t('city')
 topBar()
 $('#left').innerHTML=`<div class="top"><h1>${t('title')}<br><span>${t('last')}</span></h1><div class="tools"></div></div>
 <div class="chips">${[-1,0,1,3,4,2,6,5,7,8,9].map(i=>b('cat:'+i,i<0?t('all'):t(cats[i]),cat===i?'on':'')).join('')}</div>
 <div id="stage"></div>`
 tools();$('.chips').scrollLeft=offset
 $('#catalog').innerHTML=`<div class="heading"><h2></h2>${b('filters',ic('sort')+t('filters'),district!==-1||experienced?'active':'')}</div>
 <label class="search">${ic('search')}<input type="search" autocomplete="off" aria-label="${t('search')}" placeholder="${t('hint')}">${b('clear',ic('x'),'erase','clear')}</label><div id="tags"></div><div id="list"></div>`
 $('input').value=query
 $('input').oninput=e=>{query=e.target.value;pos=0;limit=6;update(true)}
 $('input').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
 $('footer').innerHTML=`<div>${b('share',ic('share')+t('public'),'line')}${b('about',t('about'),'line')}</div><p>${t('note')} ${t('test')}</p><small>${t('sample')} · ${t('city')}, ${t('address')}</small>`
 update()
}
function stage(list){
 const slot=$('#stage')
 const i=list[pos]
 if(i===undefined){slot.innerHTML='';return}
 slot.innerHTML=`<div class="poster">
 <button class="portrait" data-a="profile:${i}" aria-label="${t('profile')} · ${person(i)}">${face(i)}</button>
 <div class="count">${String(pos+1).padStart(2,'0')} / ${list.length}</div>${b('about',t('demo'),'badge')}
 <div class="buttons">${b('share:'+i,ic('share'),'','share')}${heart(i)}</div>
 <div class="caption"><strong>${profession(i)} · ${exp(i)}</strong><h2>${person(i)} ${ic('go')}</h2><p>${t(work[i])}</p></div>
 ${list.length>1?'<div class="arrows">'+b('prev',ic('left'),'','prev')+b('next',ic('right'),'','next')+'</div>':''}</div>${contact(i)}`
 const el=$('.portrait')
 let origin
 el.ontouchstart=e=>{origin=e.touches[0]}
 el.ontouchend=e=>{
  if(!origin)return
  const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){if(e.cancelable)e.preventDefault();advance(dx<0?1:-1)}
 }
}
function advance(d){
 const list=filtered()
 if(!list.length)return
 pos=(pos+d+list.length)%list.length
 stage(list)
}
function card(i){
 return `<article><button class="bio" data-a="profile:${i}">${face(i)}<div><h3>${person(i)} ${ic('go')}</h3><strong>${profession(i)}</strong><small>${ic('clock')} ${exp(i)} · ${area(i)}</small></div></button>${heart(i)}<p>${t(work[i])}</p>${contact(i)}</article>`
}
function update(keep=false){
 const list=filtered()
 if(pos>=list.length)pos=0
 const y=$('.search').getBoundingClientRect().top
 stage(list)
 if(keep)window.scrollBy(0,$('.search').getBoundingClientRect().top-y)
 $('.heading h2').innerHTML=t(favourites?'saved':query?'matches':'pros')+' <small>'+list.length+'</small>'
 $('.erase').hidden=!query
 $('#tags').innerHTML=(cat>=0?b('cat:-1',t(cats[cat])+ic('x')):'')+(district>=0?b('area',areaText()+ic('x')):'')+(experienced?b('order',t('sort')+ic('x')):'')+(favourites?b('favs',t('saved')+ic('x')):'')
 $('#list').innerHTML=list.length?'<div class="grid">'+list.slice(0,limit).map(card).join('')+'</div>'+(limit<list.length?b('more',t('more')+' '+ic('down'),'more'):''):`<div class="empty">${t(favourites&&!saved.size?'noneFav':'none')}<br>${b('reset',t('reset'),'line')}</div>`
}
const areaText=()=>t(areas[district])
function popup(inner){
 dialog.innerHTML=b('close',ic('x'),'close','close')+inner
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function filters(){
 const sel=(id,title,items,n)=>`<label>${t(title)}<select id="${id}">${items.map((s,i)=>`<option value="${i-1}" ${n===i-1?'selected':''}>${t(s)}</option>`).join('')}</select></label>`
 popup(`<h2>${t('filters')}</h2>${sel('district','district',['allAreas',...areas],district)}${sel('trade','service',['all',...cats],cat)}${sel('order','order',['defaultSort','exp'],experienced?0:-1)}${b('apply',t('apply'),'primary')}${b('reset',t('clear'),'line')}`)
}
function profile(i){
 popup(`<div class="profile">${face(i)}<span class="demo">${t('demo')}</span><h2>${person(i)}</h2><strong>${profession(i)} · ${exp(i)}</strong><p>${ic('pin')} ${t('city')}, ${area(i)}</p><p>${t(work[i])}</p><div class="example"><small>${t('project')}</small>${t(examples[i])}</div><p>${t('telTest')} · ${num(i)}</p>${contact(i)}<div class="row">${b('share:'+i,ic('share')+t('share'),'line')}${heart(i)}</div><small>${t('note')}</small></div>`)
}
function contactBox(i,wa){
 popup(`<span class="demo">${t('demo')}</span><h2>${wa?'WhatsApp':t('phone')}</h2><b>${person(i)} · ${num(i)}</b>
 ${wa?`<label>${t('message')}<textarea rows="5" maxlength="1200">${t('hello')}, ${person(i)}! ${t(work[i])}. ${t('request')}</textarea></label>${b('copy',t('copy'),'primary')}`:''}
 <p>${t('test')}</p>${b('profile:'+i,t('profile')+ic('right'),'line')}`)
}
async function copy(text){
 try{await navigator.clipboard.writeText(text)}catch{
 const el=document.createElement('textarea');(dialog.open?dialog:document.body).append(el);el.value=text;el.select();const ok=document.execCommand('copy');el.remove()
 if(!ok){popup('<h2>'+t('copyUrl')+'</h2><textarea readonly></textarea>');$('dialog textarea').value=text;$('dialog textarea').select();return}
 }
 notify(t('copied'))
}
async function share(i){
 const url=new URL(location.pathname,location.origin)
 if(ids.includes(i))url.searchParams.set('pro',i+1)
 const title='SHEBER · '+t('city'),text=(ids.includes(i)?person(i)+' · '+profession(i):title)+' · '+t('demo')
 if(navigator.share)try{await navigator.share({title,text,url:url.href});return}catch(e){if(e.name==='AbortError')return}
 await copy(url.href)
}
function refresh(){limit=6;pos=0;draw()}
function toCatalog(){if(innerWidth<940)$('#catalog').scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-a]')
 if(!button)return
 const [action,value]=button.dataset.a.split(':'),i=Number(value)
 switch(action){
 case 'lang':lang=i;try{localStorage.shebertongue=['kk','ru','en'][lang]}catch{}draw();break
 case 'search':toCatalog();$('input').focus({preventScroll:true});break
 case 'clear':query='';$('input').value='';pos=0;limit=6;update(true);$('input').focus();break
 case 'reset':cat=district=-1;query='';favourites=experienced=false;dialog.close();refresh();$('.chips').scrollLeft=0;scrollTo(0,0);break
 case 'next':advance(1);break
 case 'prev':advance(-1);break
 case 'profile':profile(i);break
 case 'fav':
  saved.has(i)?saved.delete(i):saved.add(i)
  try{localStorage.shebersaved=JSON.stringify([...saved])}catch{}
  if(dialog.open)profile(i)
  tools();update();break
 case 'favs':favourites=!favourites;cat=district=-1;query='';refresh();scrollTo(0,0);break
 case 'filters':filters();break
 case 'apply':
  district=Number($('#district').value);cat=Number($('#trade').value);experienced=$('#order').value==='0';dialog.close();refresh()
  $('.chips .on').scrollIntoView({block:'nearest',inline:'center'});scrollTo(0,0);break
 case 'cat':cat=cat===i?-1:i;query='';refresh();$('.chips .on').scrollIntoView({block:'nearest',inline:'center'});scrollTo(0,0);break
 case 'area':district=-1;refresh();toCatalog();break
 case 'order':experienced=false;refresh();toCatalog();break
 case 'more':limit+=6;update();break
 case 'close':dialog.close();break
 case 'tel':case 'wa':contactBox(i,action==='wa');break
 case 'copy':copy($('textarea').value);break
 case 'share':share(i);break
 case 'about':popup('<h2>'+t('about')+'</h2><p>'+t('try')+'</p><p>'+t('note')+'</p><p>'+t('test')+'</p>'+b('share',ic('share')+t('public'),'primary'));break
 }
})
dialog.addEventListener('click',e=>{
 const r=dialog.getBoundingClientRect()
 if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()
})
document.addEventListener('keydown',e=>{
 if(!dialog.open&&document.activeElement.tagName!=='INPUT'&&['ArrowLeft','ArrowRight'].includes(e.key))advance(e.key==='ArrowLeft'?-1:1)
})
const initial=Number(new URL(location.href).searchParams.get('pro'))-1
if(ids.includes(initial))pos=initial
draw()
if(ids.includes(initial)){profile(initial);history.replaceState(null,'',location.pathname)}

