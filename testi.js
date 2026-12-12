/* Menu Testimoni: pengunjung mengirim testimoni teks; langsung tampil (status otomatis "disetujui" di Supabase)
   (tabel alumni_testimoni, lihat supabase/alumni.sql). Tidak ada contoh/dummy testimoni. */
window.Testi=(function(){
 const MAX_TEXT=600, T='alumni_testimoni';
 let token=0, items=[], loaded=false, busy=false;
 const $=(s,r=document)=>r.querySelector(s);
 const U=()=>I18N[window.__lang||'id'];

 function html(u){
  const roles=['r1','r2','r3','r4','r5'].map(k=>`<option value="${u[k]}">${u[k]}</option>`).join('');
  return `<div class="wrap" id="testi">
  <header class="phead"><h1>${u.testiTitle}</h1><p>${u.testiSub}</p></header>
  <div class="card panel tform">
   <h2>${u.tfTitle}</h2>
   <p class="tstate" id="tstate" role="status" aria-live="polite"></p>
   <form id="tform" novalidate>
    <div class="trow">
     <label>${u.tfName} <span class="req">*</span><input id="tname" maxlength="60" autocomplete="name" required></label>
     <label>${u.tfRole}<select id="trole"><option value="">—</option>${roles}</select></label>
    </div>
    <div>
     <label>${u.tfMsg} <span class="req">*</span><textarea id="tmsg" rows="5" maxlength="${MAX_TEXT}" placeholder="${u.tfPh}"></textarea></label>
     <small id="tcount">0 / ${MAX_TEXT}</small>
    </div>
    <label class="consent"><input type="checkbox" id="tok"> <span>${u.tfConsent}</span></label>
    <p class="tnote">${u.tfReplace}</p>
    <p class="terr" id="terr" role="alert"></p>
    <button class="btn gold" id="tsend" type="submit">${u.tfSend}</button>
   </form>
  </div>
  <div class="thead"><h2>${u.tlTitle} <span id="tn" class="tn"></span></h2></div>
  <p class="tstate" id="tload" role="status"></p>
  <div class="tlist" id="tlist"></div></div>`;
 }

 function drawList(){
  const u=U(), box=$('#tlist'); if(!box)return;
  box.textContent='';
  $('#tn').textContent=items.length?'('+items.length+')':'';
  if(!items.length){if(loaded){const p=document.createElement('p');p.className='tempty card';p.textContent=u.tlEmpty;box.appendChild(p);}return;}
  const fmt=new Intl.DateTimeFormat(window.__lang||'id',{dateStyle:'medium'});
  items.forEach(i=>{
   const c=document.createElement('article');c.className='card tcard';
   const top=document.createElement('div');top.className='ttop';
   const av=document.createElement('span');av.className='avatar sm a'+(i.nama.length%6);av.setAttribute('aria-hidden','true');av.textContent=(i.nama.trim()[0]||'?').toUpperCase();
   const who=document.createElement('div');
   const n=document.createElement('b');n.textContent=i.nama;n.dir='auto';
   const m=document.createElement('small');m.dir='auto';m.textContent=[i.peran,i.created_at?fmt.format(new Date(i.created_at)):''].filter(Boolean).join(' · ');
   who.append(n,document.createElement('br'),m);
   top.append(av,who);c.appendChild(top);
   const p=document.createElement('p');p.dir='auto';p.className='tmsg';p.textContent=i.pesan;c.appendChild(p);
   box.appendChild(c);
  });
 }

 async function submit(e){
  e.preventDefault(); if(busy)return;
  const u=U(), err=$('#terr'), btn=$('#tsend'); err.textContent=''; $('#tstate').textContent='';
  const nama=$('#tname').value.trim(), peran=$('#trole').value, pesan=$('#tmsg').value.trim();
  if(nama.length<2){err.textContent=u.tErrName;$('#tname').focus();return;}
  if(pesan.length<10){err.textContent=u.tErrShort;$('#tmsg').focus();return;}
  if(!$('#tok').checked){err.textContent=u.tErrConsent;return;}
  busy=true;btn.disabled=true;const old=btn.textContent;btn.textContent=u.tSending;
  try{
   await Backend.insert(T,{nama,peran:peran||null,pesan,bahasa:window.__lang||'id'});
   $('#tform').reset();$('#tcount').textContent='0 / '+MAX_TEXT;
   $('#tstate').textContent=u.tThanks;
   try{const rows=await Backend.list(T,'id,nama,peran,pesan,bahasa,created_at','created_at.desc',200)||[];items=rows.filter(r=>r&&r.nama);drawList();}catch(_){}
  }catch(x){err.textContent=/terlalu banyak/i.test(x&&x.message||'')?u.tErrQuota:u.tErrGeneric;}
  busy=false;btn.disabled=false;btn.textContent=old;
 }

 async function init(){
  const my=++token, u=U(); window.__lang=document.documentElement.lang||'id';
  if(!$('#testi'))return;
  $('#tform').addEventListener('submit',submit);
  $('#tmsg').addEventListener('input',e=>{$('#tcount').textContent=e.target.value.length+' / '+MAX_TEXT;});
  drawList();
  $('#tload').textContent=u.tLoading;
  try{
   const rows=await Backend.list(T,'id,nama,peran,pesan,bahasa,created_at','created_at.desc',200)||[];
   if(my!==token)return;
   items=rows.filter(r=>r&&r.nama); $('#tload').textContent='';
  }catch(e){if(my!==token)return; $('#tload').textContent=u.tSlow;}
  loaded=true; drawList();
 }
 function stop(){token++;}
 return {html,init,stop};
})();
