/* Grafik batang horizontal SVG murni, mendukung RTL, tooltip, dan animasi */
window.Charts=(function(){
 const NS="http://www.w3.org/2000/svg";
 const el=(n,a,t)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;return e;};
 let tip;
 function showTip(ev,text){
  if(!tip){tip=document.createElement('div');tip.className='tip';tip.setAttribute('role','tooltip');document.body.appendChild(tip);}
  tip.textContent=text;tip.style.display='block';
  const r=ev.target.getBoundingClientRect(), x=ev.clientX||r.left+r.width/2, y=ev.clientY||r.top;
  tip.style.left=Math.max(8,Math.min(innerWidth-tip.offsetWidth-8,x-tip.offsetWidth/2))+'px';
  tip.style.top=Math.max(8,y-tip.offsetHeight-12)+'px';
 }
 const hide=()=>{if(tip)tip.style.display='none';};
 // rows: [{label, value, tip, passive}]
 function bars(box,rows,rtl){
  box.innerHTML='';
  const W=Math.max(260,box.clientWidth||600), stacked=W<520, lw=stacked?0:Math.min(340,W*.44), rh=stacked?46:34;
  const H=rows.length*rh+4, max=Math.max(1,...rows.map(r=>r.value)), bw=W-lw-46;
  const svg=el('svg',{viewBox:`0 0 ${W} ${H}`,width:'100%',role:'img',direction:'ltr'});
  const X=(x,w=0)=>rtl?W-x-w:x;
  rows.forEach((r,i)=>{
   const y=i*rh+2, by=stacked?y+20:y+7, w=Math.max(3,r.value/max*bw);
   svg.appendChild(el('text',{x:X(stacked?0:lw-10),y:stacked?y+13:y+22,'text-anchor':stacked?(rtl?'end':'start'):(rtl?'start':'end'),class:'clabel'},r.label));
   const b=el('rect',{x:X(lw,w),y:by,width:w,height:18,rx:4,class:'bar'+(r.passive?' passive':''),tabindex:0,'aria-label':r.tip});
   b.style.transformOrigin=(rtl?X(lw):lw)+'px 0';
   b.style.animationDelay=i*45+'ms';
   ['pointerenter','pointermove','focus','click'].forEach(t=>b.addEventListener(t,e=>showTip(e,r.tip)));
   b.addEventListener('pointerleave',hide);b.addEventListener('blur',hide);
   svg.appendChild(b);
   svg.appendChild(el('text',{x:X(lw+w+8),y:by+14,'text-anchor':rtl?'end':'start',class:'cval'},r.value));
  });
  box.appendChild(svg);
 }
 return {bars,hide};
})();
