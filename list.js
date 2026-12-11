const FAMOUS=["Aarav","Aadhya","Ananya","Arjun","Diya","Kavya","Krishna","Lakshmi","Meera","Nandini","Priya","Rahul","Riya","Rohan","Sneha","Anika","Aditya","Aisha","Mohammed","Fatima","Imran","Sara","Joseph","David","Anna","Rakesh","Deepa","Girish","Manjunath","Naveen","Pooja","Divya","Nikhil","Varun","Keerthi","Darshan","Ashwini","Chandan","Bhavya","Harsha","Megha","Sagar","Rashmi","Aaradhya","Abhay","Kaveri","Gowri","Maryam","Zainab"];
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function num(name){const m={a:1,b:2,c:3,d:4,e:5,f:6,g:7,h:8,i:9,j:1,k:2,l:3,m:4,n:5,o:6,p:7,q:8,r:9,s:1,t:2,u:3,v:4,w:5,x:6,y:7,z:8};let s=0;for(const c of name.toLowerCase())s+=m[c]||0;while(s>9)s=String(s).split('').reduce((a,b)=>a+ +b,0);return s}
function matches(n,q){return n[0].toLowerCase().includes(q)||n[1].includes(q)||n[2].toLowerCase().includes(q)||(n[3]||'').includes(q)}
const F=document.body.dataset.filter||'famous';
function baseList(){
  if(F==='famous')return NAMES.filter(n=>FAMOUS.includes(n[0]));
  if(F==='kannada')return NAMES.filter(n=>n[5]==='Hindu'||n[5]==='Kannada');
  const[k,v]=F.split(':');
  if(k==='letter')return NAMES.filter(n=>n[0].toLowerCase().startsWith(v));
  if(k==='gender')return NAMES.filter(n=>n[4]===v);
  if(k==='religion')return NAMES.filter(n=>n[5]===v);
  if(k==='origin')return NAMES.filter(n=>n[6]===v);
  return NAMES;
}
const BASE=baseList();
let shown=100,current=BASE;
function card(n){return `<article class="card"><h3>${esc(n[0])}</h3><div class="kn">${esc(n[1])}</div>${n[3]?`<p>${esc(n[3])}</p>`:''}${n[2]?`<p>${esc(n[2])}</p>`:''}<div class="tags"><span class="tag">${n[4]==='boy'?'ಹುಡುಗ':n[4]==='girl'?'ಹುಡುಗಿ':'ಹುಡುಗ/ಹುಡುಗಿ'}</span><span class="tag">${esc(n[5])}</span>${n[6]?`<span class="tag">${esc(n[6])}</span>`:''}<span class="tag">ಅದೃಷ್ಟ ಸಂಖ್ಯೆ ${num(n[0])}</span></div></article>`}
function render(){
  const q=$('#search').value.trim().toLowerCase();
  current=q?NAMES.filter(n=>matches(n,q)):BASE;
  $('#count').textContent=(q?'':(F==='famous'?'ಪ್ರಸಿದ್ಧ ':''))+current.length+' ಹೆಸರುಗಳು';
  $('#grid').innerHTML=current.slice(0,shown).map(card).join('')||'<p style="text-align:center">ಹೆಸರು ಸಿಗಲಿಲ್ಲ</p>';
  const b=$('#showMore');if(b)b.style.display=current.length>shown?'':'none';
}
const sug=$('#suggest');
function suggest(){
  const q=$('#search').value.trim().toLowerCase();
  if(!q){sug.innerHTML='';sug.style.display='none';return}
  const m=[];
  for(const n of NAMES){if(n[0].toLowerCase().startsWith(q)||n[1].startsWith(q)){m.push(n);if(m.length>=10)break}}
  if(m.length<10)for(const n of NAMES){if(!m.includes(n)&&matches(n,q)){m.push(n);if(m.length>=10)break}}
  sug.innerHTML=m.map(n=>`<button type="button" data-name="${esc(n[0])}"><b>${esc(n[0])}</b> <span>${esc(n[1])}</span> <small>${esc(n[3]||n[2])}</small></button>`).join('');
  sug.style.display=m.length?'block':'none';
  sug.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('#search').value=b.dataset.name;sug.style.display='none';shown=100;render()});
}
$('#searchBtn').addEventListener('click',()=>{sug.style.display='none';shown=100;render()});
$('#search').addEventListener('input',()=>{shown=100;render();suggest()});
$('#search').addEventListener('focus',suggest);
document.addEventListener('click',e=>{if(!e.target.closest('.searchwrap'))sug.style.display='none'});
const sm=$('#showMore');if(sm)sm.addEventListener('click',()=>{shown+=100;render()});
const q0=new URLSearchParams(location.search).get('q');if(q0){$('#search').value=q0}
render();
