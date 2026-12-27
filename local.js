// Keeps everything on this phone. Nothing is sent anywhere.
{
const DEMO=window.DEMO=location.hash==='#demo',KEY='my2027',subs=[];let M=DEMO?demoData():null;
if(!DEMO)try{M=JSON.parse(localStorage.getItem(KEY))}catch(e){}
const snap=c=>({docs:Object.keys(M).filter(k=>k.startsWith(c+'/')).sort().map(k=>({id:k.slice(c.length+1),data:()=>M[k]}))});
const put=(m,c)=>{if(!DEMO)localStorage.setItem(KEY,JSON.stringify(m));M=m;if(!DEMO)idb('readwrite',s=>s.put(m,'m'));subs.filter(s=>!c||s[0]===c).forEach(s=>s[1](snap(s[0])))};
const db={collection:c=>({onSnapshot:f=>{subs.push([c,f]);f(snap(c))}}),doc:p=>({set:async v=>put({...M,[p]:v},p.split('/')[0]),delete:async()=>{const m={...M};delete m[p];put(m,p.split('/')[0])}})};
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function unlock(code){
 const f=await(await fetch('plan.json')).json(),k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code.toLowerCase().replace(/[^a-z0-9]/g,'')),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(f.s),iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['decrypt']);
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(f.i)},key,b64(f.d))))}
const mine=location.hash.match(/k=([a-z0-9-]+)/i)?.[1];
const idb=(m,f)=>new Promise(r=>{try{const q=indexedDB.open('my2027',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onerror=()=>r();q.onsuccess=()=>{try{const x=q.result.transaction('s',m),v=f(x.objectStore('s'));x.oncomplete=()=>{q.result.close();r(v.result)};x.onerror=()=>r()}catch(e){r()}}}catch(e){r()}});
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone,ios=/iPhone|iPad/.test(navigator.userAgent);
function gate(done){
 const g=document.createElement('div');g.style.cssText='position:fixed;inset:0;z-index:50;background:#ffe783;color:#11100c;overflow:auto;padding:max(48px,env(safe-area-inset-top)) 24px 32px';
 const start=p=>{try{localStorage.setItem(KEY,JSON.stringify(p));M=p;idb('readwrite',s=>s.put(p,'m'))}catch(x){}navigator.storage?.persist?.();g.remove();done()};
 const show=async()=>{if(mine){g.innerHTML='<h1 style="font-size:46px">My 2027</h1><p>Opening your plan…</p>';try{return start(await unlock(mine))}catch(x){}}
 g.innerHTML=`<form style="padding:0;max-width:440px;margin:auto"><h1 style="font-size:46px">My 2027</h1><p>Open this app from your own link, or paste the link here.</p><label for="code">Your link<input id="code" autocomplete="off" autocapitalize="none" spellcheck="false" style="background:#fff8dc;color:#11100c;border-color:#11100c"></label><p id="gm" role="alert" style="min-height:24px"></p><button style="background:#11100c;color:#ffe783;border:0;border-radius:14px;font-weight:700;padding:12px">Open my plan</button><button type="button" data-demo style="background:none;border:0;text-decoration:underline;font-weight:600;color:inherit">Just looking? Try the demo</button></form>`;g.querySelector('[data-demo]').onclick=()=>{location.hash='demo';location.reload()};
  g.querySelector('form').onsubmit=async e=>{e.preventDefault();const m=g.querySelector('#gm');m.textContent='Opening…';let p;try{p=await unlock(g.querySelector('#code').value.replace(/^.*k=/,''))}catch(x){m.textContent=navigator.onLine?'That link didn’t work. Check it and try again.':'You need internet this one time.';return}
   try{localStorage.setItem(KEY,JSON.stringify(p));M=p}catch(x){m.textContent='This phone wouldn’t save it. Turn off private browsing and try again.';return}
   navigator.storage?.persist?.();g.remove();done()}};
 if(standalone||!/iPhone|iPad|Android/.test(navigator.userAgent))show();
 else{g.innerHTML=`<div style="max-width:440px;margin:auto;display:grid;gap:18px"><h1 style="font-size:46px">Put this on your phone first</h1>${ios?'<p>1. Tap the Share button, the square with an arrow.</p><p>2. Scroll down and tap <b>Add to Home Screen</b>, then <b>Add</b>.</p>':'<p>1. Tap the three dots at the top right.</p><p>2. Tap <b>Add to Home screen</b> or <b>Install app</b>.</p>'}<p>3. Close this and open <b>2027</b> from your home screen.</p><button type="button" style="background:none;border:0;text-decoration:underline;font-weight:600;color:inherit">Use it here instead</button></div>`;g.querySelector('button').onclick=show}
 document.body.append(g)}
window.planner={use:async n=>{if(n!=='db')return null;if(!M){const o=await idb('readonly',s=>s.get('m'));if(o){M=o;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}}if(!M)await new Promise(r=>gate(r));return db}};
const kept=()=>{try{localStorage.setItem('saved',Date.now())}catch(e){}document.dispatchEvent(new Event('visibilitychange'))};
const say=t=>{const e=document.getElementById('toast');e.firstChild.textContent=t;e.lastElementChild.hidden=true;e.hidden=false;setTimeout(()=>e.hidden=true,5000)};
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if('backup' in b.dataset){const f=new File([JSON.stringify(M)],'my-2027-backup.json',{type:'application/json'});
  if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});kept()}catch(x){}}else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();kept()}}
 if('restore' in b.dataset){const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const m=JSON.parse(await i.files[0].text());if(!m||Array.isArray(m)||!Object.keys(m).some(k=>/^(dates|tasks|projects)\//.test(k)))throw 0;const old=M;put(m);const t=document.getElementById('toast');say('Your copy is loaded');t.lastElementChild.hidden=false;t.lastElementChild.onclick=()=>{put(old);t.hidden=true}}catch(x){say('That file isn’t a My 2027 copy')}};i.click()}});
if(DEMO){const e=document.createElement('p');e.textContent='Sample data';e.style.cssText='position:absolute;top:26px;right:20px;z-index:3;background:#11100c;color:#ffe783;border-radius:99px;padding:5px 12px;font-size:13px;font-weight:600;margin:0';document.body.append(e)}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
}
