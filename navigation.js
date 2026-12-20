'use strict'
labels.home='Басты бет|Главная|Home'
const basePath=location.pathname
const initialProfile=Number(new URL(location.href).searchParams.get('pro'))-1
let currentPage={page:'home',depth:0,results:false}
let goingHome=false
const navigationBar=(extra='')=>`<div class="phead">
 ${b('back',ic('left')+t('back'),'navBack')}
 ${extra}
 ${b('reset',ic('home')+t('home'),'navHome')}
</div>`

function catalogNavBar(){
 const el=$('#catalogNav')
 el.hidden=!currentPage.results
 el.innerHTML=el.hidden?'':navigationBar()
}

// Keep the exact list, carousel and scroll position when opening a detail.
function snapshot(){
 return {...currentPage,cat,district,query,favourites,sortMode,pos,limit,
  scroll:window.scrollY,chips:$('.chips').scrollLeft,
  detail:dialog.open?dialog.scrollTop:0,
  slide:viewer.open?slide:0}
}
function remember(){
 history.replaceState(snapshot(),'')
}
// Refresh the list entry after a filter change, before a reload or forward visit.
function saveResults(){
 if(currentPage.page==='results')remember()
}
document.addEventListener('input',saveResults)
document.addEventListener('click',saveResults)
function setPage(next,replace=false){
 currentPage=next
 const url=new URL(location.href)
 url.search=''
 url.hash=''
 if(ids.includes(next.id))url.searchParams.set('pro',next.id+1)
 history[replace?'replaceState':'pushState'](next,'',url.href)
}
function enterResults(replace=false){
 if(currentPage.page==='results')return
 if(!replace)remember()
 setPage({...snapshot(),results:true,page:'results',id:null,depth:currentPage.depth+(replace?0:1)},replace)
 catalogNavBar()
}
function visit(page,id=null,photo=0,replace=false){
 if(!replace)remember()
 const next={...snapshot(),page,id,slide:photo,fromProfile:currentPage.page==='profile',
  depth:currentPage.depth+(replace?0:1)}
 if(page!=='photo')next.detail=0
 setPage(next,replace)
 showDetail(next)
}
function showDetail(s){
 switch(s.page){
 case 'profile':profile(s.id);dialog.scrollTop=s.detail;break
 case 'photo':
  if(!dialog.open||!dialog.classList.contains('dossier')||Number(dialog.dataset.id)!==s.id)profile(s.id)
  dialog.scrollTop=s.detail
  openPhoto(s.slide)
  break
 case 'tel':case 'wa':contactBox(s.id,s.page==='wa');break
 case 'filters':filters();break
 case 'about':popup('<h2>'+t('about')+'</h2><p>'+t('try')+'</p><p>'+t('note')+'</p><p>'+t('test')+'</p>'+b('share',ic('share')+t('public'),'primary'));break
 default:dialog.close()
 }
}
function stepBack(){
 if(currentPage.depth>0)history.back()
 else resetHome()
}
function resetHome(){
 viewer.close()
 dialog.close()
 cat=district=sortMode=-1
 favourites=false
 query=''
 currentPage={page:'home',depth:0,results:false}
 refresh()
 $('.chips').scrollLeft=0
 scrollTo(0,0)
 setPage(snapshot(),true)
}
function goHome(){
 if(!currentPage.depth){resetHome();return}
 goingHome=true
 history.go(-currentPage.depth)
}
for(const panel of [dialog,viewer]){
 panel.addEventListener('cancel',e=>{e.preventDefault();stepBack()})
}
window.addEventListener('popstate',event=>{
 const s=event.state
 if(goingHome||!s?.page){
  goingHome=false
  resetHome()
  return
 }
 if(viewer.open)viewer.close()
 currentPage=s
 ;({cat,district,query,favourites,sortMode,pos,limit}=s)
 draw()
 $('.chips').scrollLeft=s.chips
 showDetail(s)
 scrollTo(0,s.scroll)
})
window.addEventListener('DOMContentLoaded',()=>{
 history.scrollRestoration='manual'
 const previous=history.state
 if(previous?.page&&previous.depth>0){
  window.dispatchEvent(new PopStateEvent('popstate',{state:previous}))
  return
 }
 draw()
 setPage(snapshot(),true)
 if(ids.includes(initialProfile))visit('profile',initialProfile)
})

