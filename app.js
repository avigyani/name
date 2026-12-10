const FAMOUS=["Aarav", "Aadhya", "Ananya", "Arjun", "Diya", "Kavya", "Krishna", "Lakshmi", "Meera", "Nandini", "Priya", "Rahul", "Riya", "Rohan", "Sneha", "Anika", "Aditya", "Aisha", "Mohammed", "Fatima", "Imran", "Sara", "Joseph", "David", "Anna", "Rakesh", "Deepa", "Girish", "Manjunath", "Naveen", "Pooja", "Divya", "Nikhil", "Varun", "Keerthi", "Darshan", "Ashwini", "Chandan", "Bhavya", "Harsha", "Megha", "Sagar", "Rashmi", "Aaradhya", "Abhay", "Kaveri", "Gowri", "Maryam", "Zainab"];
const $=s=>document.querySelector(s);
let gender='all',cat='all',letter='';
function num(name){const m={a:1,b:2,c:3,d:4,e:5,f:6,g:7,h:8,i:9,j:1,k:2,l:3,m:4,n:5,o:6,p:7,q:8,r:9,s:1,t:2,u:3,v:4,w:5,x:6,y:7,z:8};let s=0;for(const c of name.toLowerCase())s+=m[c]||0;while(s>9)s=String(s).split('').reduce((a,b)=>a+ +b,0);return s}
function render(){
 const q=$('#search').value.trim().toLowerCase();
 const isDefault=!q&&gender==='all'&&cat==='all'&&!letter;
 const list=(isDefault?NAMES.filter(n=>FAMOUS.includes(n[0])):NAMES).filter(n=>{
  if(gender!=='all'&&n[4]!==gender)return false;
  if(cat!=='all'&&n[5]!==cat&&!(n[7]||[]).includes(cat))return false;
  if(letter&&!n[0].toUpperCase().startsWith(letter))return false;
  if(q&&!(n[0].toLowerCase().includes(q)||n[1].includes(q)||n[2].toLowerCase().includes(q)))return false;
  return true});
 $('#count').textContent=(isDefault?'ಪ್ರಸಿದ್ಧ ':'')+list.length+' ಹೆಸರುಗಳು';
 $('#grid').innerHTML=list.slice(0,120).map(n=>`<article class="card"><h3>${n[0]}</h3><div class="kn">${n[1]}</div>${n[3]?`<p>${n[3]}</p>`:''}<p>${n[2]}</p><div class="tags"><span class="tag">${n[4]==='boy'?'ಹುಡುಗ':n[4]==='girl'?'ಹುಡುಗಿ':'ಹುಡುಗ/ಹುಡುಗಿ'}</span><span class="tag">${n[5]}</span><span class="tag">${n[6]}</span><span class="tag">ಅದೃಷ್ಟ ಸಂಖ್ಯೆ ${num(n[0])}</span></div></article>`).join('')||'<p style="text-align:center">ಹೆಸರು ಸಿಗಲಿಲ್ಲ</p>';
}
document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{gender=b.dataset.g;document.querySelectorAll('[data-g]').forEach(x=>x.classList.toggle('on',x===b));render()});
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cat=b.dataset.c;document.querySelectorAll('[data-c]').forEach(x=>x.classList.toggle('on',x===b));render()});
const L=$('#letters')||$('.letters');'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(c=>{const b=document.createElement('button');b.textContent=c;b.onclick=()=>{letter=letter===c?'':c;[...L.children].forEach(x=>x.classList.toggle('on',x.textContent===letter));render()};L.appendChild(b)});
$('#search').addEventListener('input',render);render();

const sug=$('#suggest');
$('#search').addEventListener('input',e=>{
 const q=e.target.value.trim().toLowerCase();
 if(!q){sug.innerHTML='';sug.style.display='none';return}
 const m=[];for(const n of NAMES){if(n[0].toLowerCase().startsWith(q)||n[1].startsWith(q)){m.push(n);if(m.length>=8)break}}
 if(m.length<8)for(const n of NAMES){if(!m.includes(n)&&n[0].toLowerCase().includes(q)){m.push(n);if(m.length>=8)break}}
 sug.innerHTML=m.map(n=>`<button type="button" data-name="${n[0]}"><b>${n[0]}</b> <span>${n[1]}</span> <small>${n[3]||n[2]}</small></button>`).join('');
 sug.style.display=m.length?'block':'none';
 sug.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('#search').value=b.dataset.name;sug.style.display='none';render()});
});
document.addEventListener('click',e=>{if(!e.target.closest('.searchwrap'))sug.style.display='none'});
