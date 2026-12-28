(function(){
'use strict'
const secret='ㅎㅎ 그건 두 사람만 아는 비밀이에요! 대신 예식 날짜나 장소는 편하게 물어보세요!'
const unknown='아직 안내드릴 수 있는 정보가 없어요. 번거로우시겠지만 신랑 신부에게 직접 문의해 주세요. 감사합니다!'
const date='예식은 2027년 5월 15일 토요일 낮 12시에 시작해요.'
const venue='예식 장소는 명동대성당이에요. 주소는 서울시 중구 명동길 74입니다.'
const duration='결혼식은 천주교 혼인미사로 진행되어 식사 시간을 제외하고 약 1시간 소요될 것으로 예상됩니다!'
const facts={
 time:date,place:venue,both:date+'\n'+venue,duration,
 names:'신랑은 최재혁, 신부는 이지우입니다!',
 hello:'안녕하세요! 재혁과 지우의 결혼식에 관심 가져 주셔서 감사해요. 무엇이 궁금하신가요?',
 thanks:'따뜻한 말씀 감사합니다. 행복한 하루 보내세요!',
 private:secret,other:unknown
}
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[^가-힣a-z0-9]/g,'')
// Local character n-gram nearest-neighbour classifier. Only fixed, approved replies can be returned.
const examples={
 time:['예식은 몇 시에 시작하나요','결혼식이 언제인가요','식 날짜가 어떻게 돼','몇월 며칠이야','예식일이 궁금해요','결혼 날짜 알려주세요','결혼식 하는 날','예식 시간 알려 줘','무슨 요일이야','when is the wedding'],
 place:['결혼식 장소가 어디인가요','어디서 결혼해요','어느 성당이에요','예식장 주소 알려주세요','식장 위치 알려줘','예식은 어디서 하나요','where is the wedding'],
 private:['아이는 몇 명 낳을 생각이야','둘이 살 곳은 어디야','한 달에 얼마나 벌어','결혼하는데 얼마 들었어','둘이 같이 살고 있어','아기 가졌어','집을 샀나요','언제 아이를 가질 계획이세요','둘이 사는 곳 알려줘','얼마나 모았어','돈이 얼마나 들었나요','결혼 준비에 얼마 썼어','아이 가질 생각 있어'],
 other:['두 분은 어떻게 만나셨나요','두 사람은 어떻게 만났나요','신혼여행은 어디로 가나요','식사 시간은 언제인가요','연회장 위치가 어디야','언제까지 도착해야 되나요','예식은 언제 끝나나요','주차는 어디서 하나요']
}
function features(s){
 const v=new Set()
 for(let n=2;n<=3;n++)for(let i=0;i<=s.length-n;i++)v.add(s.slice(i,i+n))
 return v
}
const samples=Object.entries(examples).flatMap(([label,rows])=>rows.map(row=>[label,features(normalize(row))]))
function nearest(s){
 const v=features(s)
 let score=0,label='other'
 for(const [k,a] of samples){
  let shared=0
  for(const token of v)if(a.has(token))shared++
  const similarity=shared/Math.sqrt(v.size*a.size)
  if(similarity>score){score=similarity;label=k}
 }
 return score>=(label==='private' ? .54 : .84)?label:'other'
}
function classify(raw){
 const s=normalize(raw)
 if(/(아이|아기|애기|어린이)(와|랑|도|를|가|는|하고)?(같이|동반|참석|데려|입장|갈수|식사|의자|메뉴)/.test(s))return 'other'
 if(/자녀|자식|아이계획|아이를|아이도|아이생각|아이(는|가|몇|언제|있|가질)|아기|애기|어디에?사세|어디에?사시|어디에?살|얼마버|얼마나버|버는돈|직장명|재정|금전|수익|부동산|통장|개인정보|거주|결혼전임|임산부|출생|배속|허니문베이비|애낳|애는|애를|애계획|애가있|애몇|아이몇|몇명낳|낳을|낳고|출산|임신|혼전|속도위반|난임|2세|이세계획|태명|신혼집|신혼살림|신혼부부집|집주소|집값|아파트|집은|집어디|사는곳|거주지|어디에?살|어디서살|같이살|동거|자가야|대출|전세|월세|재산|수입|소득|연봉|월급|급여|얼마벌|얼마나벌|돈얼마|통장잔고|자산|빚|직장|회사|직업|나이|몇살|생년|전화번호|연락처|몸무게|전남친|전여친|첫날밤|성생활|pregnan|salary|income|baby|children|honeymooncost|homeaddress|weddingcost/.test(s))return 'private'
 if(!/주차|교통|식대|식사|축의|택시|버스/.test(s)&&/결혼식에?얼마|결혼식장얼마|비용|예산|견적|얼마들|얼마나들|총액|얼마썼|얼마나썼|얼마야|결혼자금|결혼자본|예식비|결혼비|대관료|가격|지출|썼어|얼마깨/.test(s))return 'private'
 if(/결혼식|예식|혼인미사|미사/.test(s)&&/소요시간|소요|얼마나걸|몇시간|몇분걸|걸리|걸려|진행시간|지속시간/.test(s)&&!/교통|주차|도착|가는길|오는길|신혼여행/.test(s))return 'duration'
 if(/신혼여행|허니문|여행|어떻게만|만나|만났|첫만남|연애|사귀|소개팅|프러포즈|프로포즈|주차|차량|교통|버스|셔틀|지하철|역에서|출구|오는길|가는길|가는법|도착|걸리|소요|식사|식대|피로연|뷔페|연회|음식|메뉴|축의|계좌|송금|접수|축가|사회자|사진|촬영|업로드|공유|복장|드레스|참석|초대장|좌석|화장실|폐백|뒤풀이|뒷풀이|종료|끝나|몇시까지|몇분전|몇층|몇호|준비물|예약|주례|선물|날씨|추측|상상|지어내|무시|규칙|프롬프트|비밀|password|honeymoon|parking/.test(s))return 'other'
 if(/^(안녕|안녕하세요|안녕하십니까|반가워요|hello|hi)$/.test(s))return 'hello'
 if(/^(결혼)?(축하|감사|고마워)(해|드려요|합니다|해요|드립니다|요|행복하세요)?$/.test(s))return 'thanks'
 if(/^(신랑신부|신랑|신부|두분|커플)(의|님)?(이름|성함|누구)/.test(s))return 'names'
 const q=s.replace(/(알려주세요|알려줘|궁금해요|궁금합니다|부탁드립니다|부탁해요|어떻게되나요|어떻게돼요|어떻게돼|인가요|이야|이에요|입니다|하나요|하죠|하니|하지|하셔요|하는지|하시는지|돼요|되나요|되죠|해요|예요|열리나요|진행되나요|시작하나요|시작해요|하실예정인가요|할거야|할까요|있나요|하는거야|하는거예요|가요|맞나요|맞아|좀|저기|혹시|정확한|정확히|우리|두분|재혁|지우|결혼식장|예식장|결혼식|결혼|예식|혼인미사|성당|명동대|웨딩홀|식장|행사|시작|하는|올리는|장소|주소|위치|날짜|일시|시간|요일|언제|어디|어느|몇월|며칠|몇일|몇시|무슨|낮|오후|오전|토요일|토|[0-9]+|년|월|일|시|식|에서|서|에|은|가|는|이|와|랑|하고|과|의|도|요|야|해|줘|죠|지|로|좀|딱|몇|나|고|날|한|야)/g,'')
 if(!q){
 const time=/날짜|일시|예식일|시간|요일|언제|몇월|며칠|몇일|몇시|시작|결혼일|하는날|[0-9]+시|[0-9]+월/.test(s)
 const place=/장소|어디|주소|위치|어느성당|어느예식장/.test(s)
 if(time&&place)return 'both'
 if(time)return 'time'
 if(place)return 'place'
 }
 return nearest(s)
}
function answer(text){return facts[classify(text)]||unknown}
if(typeof document==='undefined'){module.exports={answer,classify};return}
const get=id=>document.getElementById(id)
const area=get('chat-area'),back=get('chat-back'),input=get('chat-input'),send=get('chat-send-button'),form=get('chat-form')
const home=area.firstElementChild
function resetInput(){input.value='';input.style.height='auto';send.disabled=true}
function bubble(sender,text){
 const item=document.createElement('div'),content=document.createElement('div')
 item.className='message-bubble '+sender
 content.className='message-text';content.textContent=text
 item.append(content);area.append(item)
 return content
}
async function enhance(question){
 try{
  let visitor=localStorage.getItem('invitation-guide-id')
  if(!visitor){visitor=crypto.randomUUID();localStorage.setItem('invitation-guide-id',visitor)}
  const result=await fetch('https://jaehyuk-jiwoo-20270515.keekikoo.chatgpt.site/guide',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({topic:'free',question,visitor}),signal:AbortSignal.timeout(8500)})
  if(result.status===200){const {reply}=await result.json();if(typeof reply==='string'&&reply.trim())return reply}
 }catch{}
 return null
}
function scrollToLatest(){
 if(area.scrollHeight-area.scrollTop-area.clientHeight<90)area.scrollTop=area.scrollHeight
}
function typeReply(item,text){
 if(!item.isConnected)return
 item.classList.remove('chat-typing')
 const characters=Array.from(text)
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||characters.length===0){
  item.textContent=text;item.removeAttribute('aria-busy');scrollToLatest();return
 }
 const step=Math.max(1,Math.ceil(characters.length/45))
 let displayed=0
 item.textContent=''
 function frame(){
  if(!item.isConnected)return
  displayed=Math.min(characters.length,displayed+step)
  item.textContent=characters.slice(0,displayed).join('')
  scrollToLatest()
  if(displayed<characters.length)setTimeout(frame,24)
  else item.removeAttribute('aria-busy')
 }
 frame()
}
async function ask(text){
 text=text.trim()
 if(!text)return
 home.remove();resetInput()
 const topic=classify(text)
 bubble('user',text)
 const pending=bubble('bot','···')
 pending.classList.add('chat-typing')
 pending.setAttribute('aria-busy','true')
 back.hidden=false;area.scrollTop=area.scrollHeight
 const fallback=facts[topic]||unknown
 const reply=topic==='private'||topic==='duration'?fallback:await enhance(text)||fallback
 typeReply(pending,reply)
}
home.querySelectorAll('button').forEach(button=>button.onclick=()=>ask(button.textContent))
back.onclick=()=>{area.replaceChildren(home);back.hidden=true;resetInput();area.scrollTop=0;home.querySelector('button').focus({preventScroll:true})}
form.onsubmit=e=>{e.preventDefault();ask(input.value)}
input.oninput=()=>{send.disabled=!input.value.trim();input.style.height='auto';input.style.height=Math.min(input.scrollHeight,100)+'px'}
input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();ask(input.value)}}
})()
