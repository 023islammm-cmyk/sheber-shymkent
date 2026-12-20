Object.assign(labels,{
 portfolio:'Жұмыстары|Портфолио|Portfolio', tariffs:'Қызмет бағасы|Стоимость услуг|Service prices',
 rating:'Рейтинг|Рейтинг|Rating',best:'Рейтингі жоғары|Сначала с высоким рейтингом|Highest rated first',
 opinions:'Клиент пікірлері|Отзывы клиентов|Customer reviews',rateNote:'Үлгі бағалар, материалдар бөлек.|Пример цен без материалов.|Sample labour prices, materials excluded.',
 disclosure:'Демо · Суреттерді ЖИ жасады. Бағалар, рейтинг пен пікірлер ойдан алынған.|Демо · Фото созданы ИИ. Цены, оценки и отзывы вымышлены.|Demo · AI-generated photos. Prices, ratings and reviews are fictional.',
 photo:'Фото|Фото|Photo',art:'ЖИ жасаған үлгі|Пример от ИИ|AI illustration',sampleOnly:'Үлгі|Пример|Sample',
 reviewCount:'3 пікір|3 отзыва|3 reviews',viewWork:'Профильді ашу|Открыть профиль|View profile',estimate:'Үлгі баға|Пример цены|Sample price'
})
const rating=i=>Array.from(scoreSets[i],Number).reduce((a,b)=>a+b,0)/reviews[i].length
const displayRating=i=>rating(i).toFixed(1).replace('.',lang===2?'.':',')
const star=i=>`<span class="score"><span aria-hidden="true">★</span> ${displayRating(i)}</span>`
const photoUrl=(i,n)=>'assets/jobs/'+(i+1)+'-'+(n+1)+'.webp'
const amount=(i,n)=>cash(prices[i][n])+' / '+t(units[unitCode(i,n)])
function mini(i){
 const j=mainPrice[i]
 return b('profile:'+i,`<span>${t(service(i,j))}<b>${amount(i,j)}</b></span><span>${star(i)} <small>${t('demo')}</small></span>`,'mini')
}
function review(i,j){
 const n=Number(scoreSets[i][j])
 const author=authors[(7*i+11*j+2)%authors.length].split('|')[lang===2?1:0]
 return `<div class="review"><div><b>${author}</b><span aria-label="${n}/5">${'★'.repeat(n)}<em>${'★'.repeat(5-n)}</em></span></div><p>${t(reviews[i][j])}</p></div>`
}
function profile(i){
 const order=[0,1,2]
 popup(`<div class="profile">
 <div class="phead"><span>${t('profile')}</span>${b('share:'+i,ic('share'),'','share')}${heart(i)}${b('close',ic('x'),'','close')}</div>
 <div class="idcard">${face(i)}<div><h2>${person(i)}</h2><strong>${profession(i)} · ${exp(i)}</strong><small>${ic('pin')} ${t('city')} · ${area(i)}</small></div></div>
 <div class="notice">${t('disclosure')}</div>
 <div class="sectionTitle"><h3>${t('portfolio')}</h3>${b('jump',star(i)+' · '+t('reviewCount')+ic('down'),'jump')}</div>
 <div class="shots">${order.map(j=>b('pic:'+j,`<img src="${photoUrl(i,j)}" alt="${t('photo')} ${j+1} · ${t(service(i,mainPrice[i]))}">${ic('go')}`,'shot')).join('')}</div>
 <p class="example">${t(examples[i])}</p>
 <h3>${t('tariffs')}</h3>
 <div class="priceList">${order.map(j=>`<div><span>${t(service(i,j))}</span><b>${amount(i,j)}</b></div>`).join('')}</div>
 <small>${t('rateNote')}</small>
 <div class="sectionTitle" id="opinions"><h3>${t('opinions')}</h3><span class="demo">${t('sampleOnly')}</span></div>
 <div class="ratingBox">${star(i)}<span>/ 5 · ${t('reviewCount')}</span></div>
 ${order.map(j=>review(i,j)).join('')}
 <p>${t('telTest')} · ${num(i)}</p><small>${t('note')}</small>
 <div class="pfoot">${contact(i)}</div>
 </div>`,true)
 dialog.dataset.id=i
}
const viewer=document.createElement('dialog')
viewer.className='viewer'
document.body.append(viewer)
let slide=0
function openPhoto(j){
 const i=Number(dialog.dataset.id)
 slide=(j+3)%3
 viewer.innerHTML=`<div class="row"><b>${person(i)} · ${t('portfolio')}</b>${b('exitPic',ic('x'),'','close')}</div>
 <img class="zoom" alt="${t('photo')} ${slide+1} · ${t('art')}" src="${photoUrl(i,slide)}">
 <div class="row">${b('backPic',ic('left'),'','prev')}<span>${slide+1} / 3 · ${t('art')}</span>${b('nextPic',ic('right'),'','next')}</div>`
 if(!viewer.open)viewer.showModal()
}
viewer.addEventListener('click',e=>{
 const r=viewer.getBoundingClientRect()
 if(e.target===viewer&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))viewer.close()
})
let startTouch
viewer.ontouchstart=e=>{startTouch=e.touches.length===1?e.touches[0].clientX:null}
viewer.ontouchend=e=>{
 if(startTouch===null)return
 const dx=e.changedTouches[0].clientX-startTouch
 if(Math.abs(dx)>45)openPhoto(slide+(dx<0?1:-1))
 startTouch=null
}
viewer.onkeydown=e=>{
 if(['ArrowRight','ArrowLeft'].includes(e.key))openPhoto(slide+(e.key==='ArrowRight'?1:-1))
}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-a]')?.dataset.a||''
 if(a.startsWith('pic:'))openPhoto(Number(a.split(':')[1]))
 if(a==='exitPic')viewer.close()
 if(a==='nextPic')openPhoto(slide+1)
 if(a==='backPic')openPhoto(slide-1)
 if(a==='jump')$('#opinions').scrollIntoView({block:'start',behavior:'smooth'})
})
