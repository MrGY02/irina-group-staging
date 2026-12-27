(()=>{
const d=document,root=d.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,c=d)=>c.querySelector(s),$$=(s,c=d)=>[...c.querySelectorAll(s)];
// header shadow
const hdr=$('#hdr');const onS=()=>hdr&&hdr.classList.toggle('scrolled',scrollY>8);addEventListener('scroll',onS,{passive:true});onS();
// dropdowns
const dds=$$('.dd');const closeAll=(x)=>dds.forEach(dd=>{if(dd!==x){dd.classList.remove('open');$('.ddb',dd).setAttribute('aria-expanded','false')}});
dds.forEach(dd=>{const b=$('.ddb',dd);let t;
 b.addEventListener('click',e=>{e.stopPropagation();const o=!dd.classList.contains('open');closeAll(dd);dd.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
 if(matchMedia('(hover:hover)').matches){dd.addEventListener('mouseenter',()=>{clearTimeout(t);closeAll(dd);dd.classList.add('open');b.setAttribute('aria-expanded','true')});dd.addEventListener('mouseleave',()=>{t=setTimeout(()=>{dd.classList.remove('open');b.setAttribute('aria-expanded','false')},180)})}
});
d.addEventListener('click',()=>closeAll());d.addEventListener('keydown',e=>{if(e.key==='Escape'){closeAll();const lb=$('#lb');if(lb&&lb.open)lb.close()}});
// drawer
const bg=$('.burger'),dr=$('#drawer');if(bg&&dr)bg.addEventListener('click',()=>{const o=bg.getAttribute('aria-expanded')!=='true';bg.setAttribute('aria-expanded',o);dr.hidden=!o;root.style.overflow=o?'hidden':''});
// accordions
$$('.ai button').forEach(b=>b.addEventListener('click',()=>{const it=b.closest('.ai');const o=!it.classList.contains('open');it.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}));
// expandable cards
$$('.xc-tog').forEach(b=>b.addEventListener('click',()=>{const c=b.closest('.xc');const o=!c.classList.contains('open');c.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}));
// stats
$$('.stat').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')));
// flip
$$('.flip-in').forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
// tabs
$$('[data-tabs]').forEach(w=>{const tabs=$$('[role=tab]',w);const sel=(t,f)=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()};
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowRight'||e.key==='ArrowDown')j=(i+1)%tabs.length;if(e.key==='ArrowLeft'||e.key==='ArrowUp')j=(i-1+tabs.length)%tabs.length;if(e.key==='Home')j=0;if(e.key==='End')j=tabs.length-1;if(j!==null){e.preventDefault();sel(tabs[j],true)}})})});
// filter
$$('[data-filter]').forEach(w=>{const chips=$$('.fchip',w),cards=$$('.xc,.acard',w),cnt=$('.f-count',w);const fr=root.lang==='fr';
 chips.forEach(c=>c.addEventListener('click',()=>{const f=c.dataset.f;chips.forEach(x=>x.setAttribute('aria-pressed',x===c));let n=0;cards.forEach(k=>{const on=f==='*'||k.dataset.cat===f;k.classList.toggle('is-out',!on);k.classList.remove('is-in');if(on){n++;void k.offsetWidth;k.classList.add('is-in')}});const nn=w.dataset.noun||'service';if(cnt)cnt.textContent=n+(fr?' '+nn+(n>1?'s':'')+' affiché'+(n>1?'s':''):' '+nn+(n>1?'s':'')+' shown')}))});
// timeline
$$('[data-tl]').forEach(tl=>{const steps=$$('.tl-step',tl),bar=$('.tl-bar span',tl);steps.forEach((s,i)=>{$('button',s).addEventListener('click',()=>{steps.forEach((x,j)=>{x.classList.toggle('on',j===i);$('button',x).setAttribute('aria-expanded',j===i)});if(bar)bar.style.width=((i+1)/steps.length*100)+'%'})})});
// counters
const fmt=(n,src)=>{const s=String(Math.round(n));return src.includes(' ')?s.replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0'):src.includes(',')?s.replace(/\B(?=(\d{3})+(?!\d))/g,','):s};
const count=el=>{const end=+el.dataset.count,src=el.textContent;if(RM||!end||end===2011){return}const t0=performance.now(),dur=1600;const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=fmt(end*e,src);if(p<1)requestAnimationFrame(step);else el.textContent=src};el.textContent='0';requestAnimationFrame(step)};
// reveal
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');$$('[data-count]',e.target).forEach(count);io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
$$('.rv,.cta').forEach(el=>io?io.observe(el):el.classList.add('in'));
// parallax
if(!RM&&innerWidth>900){const px=$$('[data-parallax]');let tk=false;const run=()=>{tk=false;const h=innerHeight;px.forEach(f=>{const r=f.getBoundingClientRect();if(r.bottom<0||r.top>h)return;const k=+f.dataset.parallax,m=+f.dataset.parallaxMax||24;const im=$('img',f);if(im)im.style.setProperty('--py',Math.max(-m,Math.min(m,(r.top+r.height/2-h/2)*-k)).toFixed(1)+'px')})};addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(run)}},{passive:true});run()}
// lightbox
const lb=$('#lb');if(lb){const im=$('img',lb),cap=$('figcaption',lb);$$('.gi').forEach(g=>g.addEventListener('click',()=>{im.src=g.dataset.full;im.alt=g.dataset.cap;im.removeAttribute('width');im.removeAttribute('height');cap.textContent=g.dataset.cap;lb.showModal()}));$('.lb-x',lb).addEventListener('click',()=>lb.close());lb.addEventListener('click',e=>{if(e.target===lb)lb.close()})}
// mobile gallery carousel
const rmq=matchMedia('(prefers-reduced-motion: reduce)'),mob=matchMedia('(max-width:767px)');
$$('[data-gm]').forEach(g=>{const main=$('.gm-main img',g),cap=$('.gm-cap',g),cnt=$('.gm-n',g),ts=$$('.gm-t',g),strip=$('.gm-thumbs',g),open=$('.gm-open',g);let i=0,paused=false,vis=false,rt=null;
const go=(n,dir)=>{i=(n+ts.length)%ts.length;const t=ts[i];const swap=()=>{main.srcset=t.dataset.srcset;main.src=t.dataset.src;main.alt=t.dataset.cap;cap.textContent=t.dataset.cap;cnt.textContent=(i+1)+' / '+ts.length};
if(rmq.matches){swap()}else{main.style.setProperty('--dx',(dir<0?-24:24)+'px');main.classList.add('sw');setTimeout(()=>{swap();const done=()=>{main.classList.remove('sw');main.removeEventListener('load',done)};if(main.complete)requestAnimationFrame(done);else main.addEventListener('load',done)},300)}
ts.forEach((x,j)=>x.setAttribute('aria-current',j===i));strip.scrollTo({left:t.offsetLeft-strip.offsetLeft-(strip.clientWidth-t.offsetWidth)/2,behavior:rmq.matches?'auto':'smooth'})};
ts.forEach((t,j)=>t.addEventListener('click',()=>{go(j,j<i?-1:1);hold()}));
const hold=()=>{paused=true;clearTimeout(rt);rt=setTimeout(()=>{paused=false},6000)};
g.addEventListener('pointerenter',()=>{paused=true});g.addEventListener('pointerleave',()=>{hold()});g.addEventListener('touchstart',()=>hold(),{passive:true});g.addEventListener('focusin',()=>{paused=true});g.addEventListener('focusout',()=>hold());
let x0=null;main.parentElement.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});main.parentElement.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){go(i+(dx<0?1:-1),dx<0?1:-1);hold()}});
open.addEventListener('click',()=>{const lb=$('#lb');if(!lb)return;const t=ts[i],im=$('img',lb);im.src=t.dataset.full;im.alt=t.dataset.cap;im.removeAttribute('width');im.removeAttribute('height');$('figcaption',lb).textContent=t.dataset.cap;lb.showModal()});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(g);else vis=true;
setInterval(()=>{if(vis&&!paused&&mob.matches&&!rmq.matches&&!document.hidden)go(i+1,1)},4000)});
// article toc highlight
(()=>{const links=$$('.art-toc a[href^="#"]');if(!links.length||!('IntersectionObserver' in window))return;const map=new Map(links.map(l=>[l.getAttribute('href').slice(1),l]));
 const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.remove('on'));const l=map.get(e.target.id);if(l)l.classList.add('on')}})},{rootMargin:'-20% 0px -70% 0px'});
 map.forEach((l,id)=>{const h=document.getElementById(id);if(h)io.observe(h)})})();
// larger text
const bt=$('.bigtext');if(bt){const set=on=>{root.classList.toggle('big',on);bt.setAttribute('aria-pressed',on);$('.bt-l',bt).textContent=on?bt.dataset.on:bt.dataset.off;bt.setAttribute('aria-label',on?bt.dataset.on:bt.dataset.off);try{localStorage.setItem('irina-big',on?'1':'0')}catch(e){}};set(root.classList.contains('big'));bt.addEventListener('click',()=>set(!root.classList.contains('big')))}
// mobile AA tab: hidden while the hero is in view, slides in after it, tucks to the edge while scrolling
(()=>{const bt=$('.bigtext');if(!bt)return;const hero=$('.hero');const mq=matchMedia('(max-width:767px)');let timer=null,past=false;
const setHero=inView=>{bt.classList.toggle('bt-hero',inView&&mq.matches);if(inView&&mq.matches)bt.setAttribute('tabindex','-1');else bt.removeAttribute('tabindex');bt.classList.remove('bt-pre')};
if(hero&&'IntersectionObserver' in window){new IntersectionObserver(es=>{past=!es[0].isIntersecting;setHero(!past)},{threshold:0}).observe(hero)}else{setHero(false)}
addEventListener('scroll',()=>{if(!mq.matches)return;bt.classList.add('bt-scroll');clearTimeout(timer);timer=setTimeout(()=>bt.classList.remove('bt-scroll'),600)},{passive:true});
bt.addEventListener('focus',()=>bt.classList.remove('bt-scroll'));
mq.addEventListener('change',()=>{if(hero)setHero(!past);if(!mq.matches){bt.classList.remove('bt-scroll','bt-hero');bt.removeAttribute('tabindex')}})})();
// form: preselect inquiry from ?demande=, staging composes an email, production posts to send.php
const f=$('[data-form]');if(f){const q=new URLSearchParams(location.search).get('demande');const sel=f.elements.inquiry;if(q&&sel&&[...sel.options].some(o=>o.value===q))sel.value=q;
const v=n=>(f.elements[n]&&f.elements[n].value)||'';const ok=$('.f-ok',f),er=$('.f-err',f);
f.addEventListener('submit',e=>{e.preventDefault();const m=f.querySelector('[name=method]:checked');
if('staging'==='staging'){const s=sel?sel.options[sel.selectedIndex].text:'';const body=['Nom / Name: '+v('name'),'Tel: '+v('phone'),'Email: '+v('email'),'Demande / Inquiry: '+s,'Contact: '+(m?m.value:''),'Moment: '+v('time'),'',v('note')].join('\n');location.href='mailto:infos@irina-group.com?subject='+encodeURIComponent('Site Irina Group: '+s)+'&body='+encodeURIComponent(body);ok.hidden=false;return}
const b=$('button[type=submit]',f);b.disabled=true;er.hidden=true;fetch(f.action,{method:'POST',body:new FormData(f)}).then(r=>r.json()).then(d=>{if(d.ok){ok.hidden=false;f.reset()}else{er.textContent=d.error||'';er.hidden=false}}).catch(()=>{er.textContent=document.documentElement.lang==='en'?'Sending failed. Please call or email infos@irina-group.com.':"L'envoi a échoué. Appelez-nous ou écrivez à infos@irina-group.com.";er.hidden=false}).finally(()=>{b.disabled=false})})}
/* Mobile company switcher: bring the current page tab (and current company pill) fully into view on load */
(function(){
 const place=strip=>{const cur=strip.querySelector('[aria-current=page],[aria-current=true]');if(!cur)return;
  if(strip.scrollWidth<=strip.clientWidth+1){strip.scrollLeft=0;return}
  const sr=strip.getBoundingClientRect(),cr=cur.getBoundingClientRect(),cs=getComputedStyle(strip);
  const mask=cs.maskImage||cs.webkitMaskImage||'none';
  const fade=(mask&&mask!=='none')?strip.clientWidth*0.14:8;
  const viewR=sr.right-fade, viewL=sr.left+4;
  if(cr.right>viewR) strip.scrollLeft+=cr.right-viewR+2;
  else if(cr.left<viewL) strip.scrollLeft-=viewL-cr.left+2;};
 const all=()=>document.querySelectorAll('.switch .sw-cos,.switch .sw-subs').forEach(place);
 all();
 if(document.fonts&&document.fonts.ready) document.fonts.ready.then(all);
 window.addEventListener('load',all);
 let rt;window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(all,150)});
})();
})();

/* Projects portfolio interactive filter */
(()=>{
 const bar=document.querySelector('[data-pf-bar]'),grid=document.querySelector('[data-pf-grid]');
 if(!bar||!grid)return;
 const sels=[...bar.querySelectorAll('select[data-pf]')],cards=[...grid.querySelectorAll('.proj-card')],cnt=bar.querySelector('[data-pf-count]');
 const lbl=cnt?cnt.textContent.replace(/^\d+\s*/,''):'';
 const apply=()=>{
  const v={};sels.forEach(s=>v[s.dataset.pf]=s.value);
  let shown=0;
  cards.forEach(c=>{
   const okSec=!v.sector||c.dataset.sector===v.sector;
   const okSvc=!v.service||(c.dataset.services||'').split(',').includes(v.service);
   const okSt=!v.status||c.dataset.status===v.status;
   const show=okSec&&okSvc&&okSt;
   c.style.display=show?'':'none';
   if(show)shown++;
  });
  if(cnt)cnt.textContent=shown+' '+lbl;
 };
 sels.forEach(s=>s.addEventListener('change',apply));
})();


/* hide grouped subsections that have no visible card after filtering */
(()=>{
 const sync=()=>{document.querySelectorAll('[data-fgroup],[data-pf-group]').forEach(g=>{
  const cards=[...g.querySelectorAll('.xc,.proj-card')];
  g.hidden=cards.length>0&&cards.every(c=>c.hidden||c.style.display==='none'||getComputedStyle(c).display==='none');
 });};
 document.addEventListener('click',e=>{if(e.target.closest('.fchip'))setTimeout(sync,0);});
 document.addEventListener('change',e=>{if(e.target.closest('[data-pf]'))setTimeout(sync,0);});
})();


// mobile Call/WhatsApp bar: hidden while the hero's own CTA buttons are visible, shown once they scroll out of view
(()=>{const bar=document.querySelector('.mbar');if(!bar||!('IntersectionObserver' in window))return;
const ctas=[...document.querySelectorAll('main .hero .hero-cta')];if(!ctas.length)return;
const mq=matchMedia('(max-width:767px)');const seen=new Map();
const apply=()=>{const hide=mq.matches&&[...seen.values()].some(Boolean);
 bar.classList.toggle('mbar-away',hide);
 if(hide){bar.setAttribute('aria-hidden','true');bar.setAttribute('inert','')}else{bar.removeAttribute('aria-hidden');bar.removeAttribute('inert')}};
const io=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target,e.isIntersecting));apply()},{threshold:0});
ctas.forEach(c=>io.observe(c));
mq.addEventListener('change',apply)})();
