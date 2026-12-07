'use strict';
const file=document.getElementById('file'), frame=document.getElementById('preview'), status=document.getElementById('status');
let generation=0;
file.addEventListener('change',async()=>{
 const id=++generation; const f=file.files[0]; if(!f)return;
 frame.hidden=true; frame.removeAttribute('srcdoc');
 if(f.size>300000||!f.name.toLowerCase().endsWith('.html')){status.textContent='Choose an HTML file under 300 KB.';return;}
 try{
 const raw=await f.text(); if(id!==generation)return;
 const policy="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-src 'none'";
 frame.srcdoc='<!doctype html><meta http-equiv="Content-Security-Policy" content="'+policy+'">'+raw;
 frame.hidden=false; status.textContent='Preview: '+f.name+' — isolated, local session.';
 }catch{status.textContent='Could not read preview.';}
});
document.getElementById('clear').addEventListener('click',()=>{generation++;frame.hidden=true;frame.removeAttribute('srcdoc');file.value='';status.textContent='No preview loaded.';});
