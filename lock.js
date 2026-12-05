{
const B=window.LOCKED,KEY='sv-unlock';
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const $=id=>document.getElementById(id);
const f=$('lock'),err=$('err'),out=$('private'),go=$('go'),bar=$('lockbar');
async function unlock(pw){
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64(B.s),iterations:200000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['decrypt']);
  return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(B.i)},key,b64(B.c)));
}
async function tryOpen(pw,quiet){
  go.textContent='Checking…';err.hidden=true;
  try{
    out.innerHTML=await unlock(pw);out.hidden=false;f.hidden=true;bar.hidden=false;$('pw').value='';
    try{sessionStorage.setItem(KEY,pw)}catch(x){}
  }catch(x){if(!quiet)err.hidden=false;}
  go.textContent='Unlock';
}
f.addEventListener('submit',e=>{e.preventDefault();tryOpen($('pw').value,false);});
$('relock').addEventListener('click',()=>{out.innerHTML='';out.hidden=true;bar.hidden=true;f.hidden=false;try{sessionStorage.removeItem(KEY)}catch(x){}});
let saved=null;try{saved=sessionStorage.getItem(KEY)}catch(x){}
if(saved)tryOpen(saved,true);
}
