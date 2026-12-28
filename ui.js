const $=id=>document.getElementById(id),grid=$('photo-grid'),box=$('gallery-lightbox')
const photos=["113cf262b4dcc9-0","9ade0b228c0dca-1","92a8a94c820aba-2","1c54959d6f0cec-3","a9d346cc9cc6e9-4","b7d9971bada428-5","fa0b714089e533-6","be5fd03c610abb-7","b1793badca4f2e-8","8daa27848b2956-9","7a60215e1c6ee2-10","f8d024aae97a57-11","a8c643a1e20e52-12","3c7305943b5b4b-13","399ee074e042f0-14","5891b23105dcba-15","fa2ff2e26b5438-16","e046deaf1f0378-17","02379e995b6b75-18","82a87649761803-19","3acf120867e3e9-20","52d7beb5d1d6e7-21","9ae515edf8c609-22","e2d3240650fde8-23","3e8b235eb84b4e-24","c0330074279030-25","49ac155455e85b-26","f973c1bdbbb49a-27","77fe3ceabf02a3-28","11ace226a78080-29"]

let pos=0
const count=photos.length
const counter=document.createElement('span')
counter.style='position:absolute;bottom:2rem;color:white'
if(count>1)box.append(counter)
else box.querySelectorAll('.gallery-lightbox-nav').forEach(b=>b.remove())
function navigateLightbox(n){
 pos=(pos+n+count)%count
 const image=$('lightbox-image')
 image.src='/wedding-invitation-pages/photos/'+photos[pos]+'-1600.jpg'
 image.alt='웨딩 사진 '+(pos+1)
 counter.textContent=(pos+1)+' / '+count
}
function closeGalleryLightbox(){box.style.display='none'}
photos.forEach((id,i)=>{
 const b=document.createElement('button')
 b.className='photo-item'
 const img=new Image()
 img.alt='웨딩 사진 '+(i+1)
 img.loading='lazy';img.decoding='async'
 img.src='/wedding-invitation-pages/photos/'+id+'-480.jpg'
 b.append(img);b.hidden=i>=9
 if(count===1)b.style.gridColumn='2'
 b.onclick=()=>{pos=i;navigateLightbox(0);box.style.display='flex'}
 grid.append(b)
})
if(count>9){
const more=document.createElement('button')
more.className='gallery-expand-btn'
more.setAttribute('aria-expanded','false')
more.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg><span>펼치기</span>'

more.onclick=()=>{
 Array.from(grid.children).slice(9).forEach(b=>b.hidden=false)
 more.remove()
}
grid.after(more)
}
box.onclick=e=>{if(e.target===box)closeGalleryLightbox()}
let start;box.ontouchstart=e=>start=e.touches[0].clientX;box.ontouchend=e=>{let d=start-e.changedTouches[0].clientX;if(Math.abs(d)>40)navigateLightbox(Math.sign(d))}
for(const q of ['주차가 가능한가요?','대중교통으로 어떻게 가나요?','식사는 제공되나요?']){
 const el=document.createElement('div');el.className='accordion-item';el.innerHTML='<button class="accordion-header" aria-expanded="false"><span class="question">'+q+'</span><span class="chevron"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="lucide lucide-chevron-down"><path d="m6 9 6 6 6-6"/></svg></span></button><div class="accordion-content collapsed"><div class="answer">(수정예정)</div></div>';el.firstChild.onclick=()=>{const open=el.classList.toggle('open');el.firstChild.setAttribute('aria-expanded',String(open));el.lastChild.className='accordion-content '+(open?'expanded':'collapsed');el.querySelector('.chevron').classList.toggle('rotated',open)};$('qna-accordion').append(el)
}
const accountNames = {
 groom: ['신랑 최재혁', '아버지 최광훈', '어머니 신란영'],
 bride: ['신부 이지우', '아버지 이동엽', '어머니 김향란']
}
for (const [side, names] of Object.entries(accountNames)) {
 const container=$(side+'-cards')
 for (const name of names) {
  const card=document.createElement('div')
  card.className='account-card'
  card.innerHTML=`<div class="account-card-name"></div>
   <div class="account-card-info">
    <div class="account-card-bank-row">
     <div class="account-card-bank-info">
      <div class="account-card-bank-name">OO은행</div>
      <div class="account-card-number">000000-00-000000</div>
     </div>
     <div class="account-card-actions">
      <button type="button" class="account-card-copy-button"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1"/></svg><span>복사</span></button>
      <button type="button" class="account-card-pay-button" aria-label="카카오페이 송금" aria-disabled="true"></button>
     </div>
    </div>
   </div>`
  card.querySelector('.account-card-name').textContent=name
  const copy=card.querySelector('.account-card-copy-button')
  const copyText=copy.querySelector('span')
  copy.onclick=async()=>{
   try{
    await navigator.clipboard.writeText(card.querySelector('.account-card-number').textContent)
    copyText.textContent='복사 완료'
    setTimeout(()=>copyText.textContent='복사',1200)
   }catch{alert('계좌번호를 직접 복사해 주세요.')}
  }
  container.append(card)
 }
}
function toggleAccountAccordion(t){
 const item=$(t+'-accordion')
 const open=item.classList.toggle('active')
 item.querySelector('.account-accordion-button').setAttribute('aria-expanded',String(open))
}
const modal=$('guestbook-modal'),form=$('guestbook-modal-form'),list=$('messages-container'),msg=$('guestbook-modal-message')
const guestbookHearts=['❤️','🩷','🧡','💛','💚','💙','🩵','💜']
let current,mode
function closeGuestbookModal(){modal.style.display='none';form.reset()}
function openForm(action,row){
 current=row;mode=action;form.reset();form.elements.name.value=row?.name||'';msg.value=row?.message||'';msg.oninput();modal.querySelector('h2').textContent='방명록';$('guestbook-submit-text').textContent=action==='작성'?'작성 완료':action;form.elements.name.readOnly=msg.readOnly=action==='삭제';modal.style.display='flex'
 $('guestbook-delete-option').hidden=action!=='수정'
 if(action==='삭제')$('guestbook-submit-text').textContent='삭제 확인'
}
$('guestbook-delete-option').onclick=()=>openForm('삭제',current)
msg.oninput=()=>$('guestbook-char-counter').textContent=msg.value.length+' / 500'
$('open-guestbook-btn').onclick=()=>openForm('작성')
document.onkeydown=e=>{if(e.key==='Escape'){closeGalleryLightbox();closeGuestbookModal()}}
async function loadWishes(){
 try{let r=await fetch('https://jaehyuk-jiwoo-20270515.keekikoo.chatgpt.site/wishes');if(!r.ok)throw Error();const rows=await r.json();list.replaceChildren()
 if(!rows.length)list.innerHTML='<div class="empty-state">첫 축하 메시지를 남겨주세요.</div>'
 for(let row of rows){let el=document.createElement('article');el.className='message-card';el.dataset.heart=guestbookHearts[parseInt(String(row.id).slice(0,8),16)%guestbookHearts.length]||guestbookHearts[0];el.innerHTML='<div class="message-header"><div class="message-actions"><button class="edit-button" title="수정/삭제">수정/삭제</button></div></div><div class="message-content"><p></p></div><div class="author-display"></div><small class="timestamp"></small>';el.querySelector('p').textContent=row.message;el.querySelector('.author-display').textContent='- '+row.name+' -';el.querySelector('small').textContent=new Date(row.created).toLocaleDateString('ko-KR');el.querySelector('.edit-button').onclick=()=>openForm('수정',row);list.append(el)}
 }catch{list.innerHTML='<button>방명록 다시 불러오기</button>';list.firstChild.onclick=loadWishes}
}
async function submitGuestbook(e){
 e.preventDefault();const b=$('guestbook-submit-btn');b.disabled=true
 try{const body=Object.fromEntries(new FormData(form));body.id=current?.id;const r=await fetch('https://jaehyuk-jiwoo-20270515.keekikoo.chatgpt.site/wishes',{method:mode==='작성'?'POST':mode==='수정'?'PUT':'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});if(!r.ok)throw Error(r.status===403?'비밀번호를 확인해 주세요.':'이름, 메시지와 비밀번호를 확인해 주세요.');closeGuestbookModal();await loadWishes();list.scrollTop=0}catch(err){alert(err.message)}finally{b.disabled=false}
}
loadWishes()
async function loadVisitorStats(){
 try{
  let visitor=localStorage.getItem('wedding-visitor-id')
  if(!visitor){visitor=crypto.randomUUID();localStorage.setItem('wedding-visitor-id',visitor)}
  const response=await fetch('https://jaehyuk-jiwoo-20270515.keekikoo.chatgpt.site/api/visitor-stats',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({visitor})})
  if(!response.ok)return
  const stats=await response.json()
  $('today-count').textContent=stats.today.toLocaleString('ko-KR')
  $('total-count').textContent=stats.total.toLocaleString('ko-KR')
 }catch{}
}
loadVisitorStats()

