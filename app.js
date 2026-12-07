const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

const WORK=[
 {name:'Ofada House',kind:'Restaurant · concept',img:'of_hero',url:'https://ofada-house-demo.vercel.app',what:'The cart is a plate. Tap a dish and it lands on it, then order on WhatsApp.',fresh:true},
 {name:'Coach Tolu',kind:'Fitness coach · concept',img:'ct_hero',url:'https://coach-tolu-demo.vercel.app',what:'Answer three questions and the page draws your first training week.',fresh:true},
 {name:'Harmattan Presets',kind:'Digital product · concept',img:'hp_hero',url:'https://harmattan-presets-demo.vercel.app',what:'Try the preset on your own photo before you pay.',fresh:true},
 {name:'XQUISITE',kind:'Fashion house',img:'xquisite',url:'https://xquisite-fashion-demo.vercel.app',what:'A quiet, editorial store for contemporary womenswear.'},
 {name:'KRM Gadgets',kind:'Electronics store',img:'krm',url:'https://krm-gadgets.vercel.app',what:'Phones, laptops and audio, with a clean catalogue and cart.'},
 {name:'Mona Fashion',kind:'Bespoke tailoring',img:'mona',url:'https://mona-fashion-nine.vercel.app',what:'Owambe couture with measurements and orders on WhatsApp.'},
 {name:'Mona Cosmetics',kind:'UGC creator',img:'monacos',url:'https://mona-cosmetics.vercel.app',what:'A portfolio that gets a beauty creator brand deals.'},
 {name:'King Shezy Global',kind:'Group of companies',img:'kingshezy',url:'https://king-shezy-global-nig-ltd.vercel.app',what:'Four businesses, one site: snacks, events, farm produce and laundry.'},
 {name:'TruBlu Pool & Spa',kind:'Redesign · pool service',img:'trublu',url:'https://pinnaclecryptng.github.io/trublu-pool-spa-redesign-demo/',what:'A dated local site rebuilt to get quote requests.'},
 {name:'Sunbull Solar',kind:'Redesign · solar installer',img:'sunbull',url:'https://pinnaclecryptng.github.io/sunbull-solar-redesign-demo/',what:'Rebuilt around one action: book a free bill review.'}
];
$('#grid').innerHTML=WORK.map((w,i)=>`
 <a class="card reveal${i<3?' big':''}" href="${w.url}" target="_blank" rel="noopener">
  <div class="shot"><img src="/img/w-${w.img}.webp" alt="${w.name} homepage" loading="lazy" width="1200" height="750">${w.fresh?'<span class="new">New</span>':''}</div>
  <div class="meta"><h3>${w.name}</h3><span>${w.kind}</span></div>
  <p>${w.what}</p>
  <span class="open">Open the live site <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg></span>
 </a>`).join('');

const KINDS={
 restaurant:{img:'d-restaurant',accent:'#C8401E',bg:'#FBF3E8',nav:['Menu','Delivery','Reviews'],h:n=>`Hot food from ${n}, ordered in two taps.`,s:'Fresh every morning. Delivered in 45 minutes.',cta:'Order on WhatsApp',cards:['Today\u2019s menu','Delivery areas','What people say']},
 coach:{img:'d-coach',accent:'#1F4FD8',bg:'#EEF1F7',nav:['Programs','Results','Prices'],h:n=>`Train with ${n}. First week free.`,s:'Online or in person. Plans that fit your week.',cta:'Book a free call',cards:['Programs','Client results','Prices']},
 shop:{img:'d-shop',accent:'#111111',bg:'#F5F1EC',nav:['New in','Sizes','Delivery'],h:n=>`New in at ${n}.`,s:'Made in small batches. Delivered nationwide.',cta:'Shop the drop',cards:['Bestsellers','Size guide','Delivery & returns']},
 creator:{img:'d-creator',accent:'#7A3FD1',bg:'#F4EFFA',nav:['The guide','Reviews','FAQ'],h:n=>`Learn it from ${n}.`,s:'The step-by-step guide you wish you had sooner.',cta:'Get the guide',cards:['What\u2019s inside','Reader reviews','Price']}
};
let kind='restaurant',timer=null,t0=0;
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>(s.toLowerCase().replace(/[^a-z0-9]+/g,'')||'yourbusiness')+'.com';

document.querySelectorAll('.kinds button').forEach(b=>b.addEventListener('click',()=>{
 kind=b.dataset.k;
 document.querySelectorAll('.kinds button').forEach(x=>x.setAttribute('aria-checked',x===b));
 build();
}));
$('#labForm').addEventListener('submit',e=>{e.preventDefault();build()});
$('#bizName').addEventListener('input',()=>{$('#url').textContent=slug($('#bizName').value)});

function tick(){
 const s=(performance.now()-t0)/1000;
 $('#clock').textContent='00:'+s.toFixed(1).padStart(4,'0');
}
function build(){
 const name=esc($('#bizName').value.trim()||'Your Business'),k=KINDS[kind],d=$('#draft');
 $('#url').textContent=slug($('#bizName').value);
 d.style.setProperty('--a',k.accent);d.style.setProperty('--bg',k.bg);
 d.innerHTML=`
  <div class="b d-nav"><b>${name}</b><span>${k.nav.map(x=>`<i>${x}</i>`).join('')}</span></div>
  <div class="d-hero">
   <div class="d-copy"><h4 class="b">${k.h(name)}</h4><p class="b">${k.s}</p><span class="b d-btn">${k.cta}</span></div>
   <div class="b d-img"><img src="/img/${k.img}.webp" alt=""></div>
  </div>
  <div class="d-cards">${k.cards.map(c=>`<div class="b"><i></i>${c}</div>`).join('')}</div>`;
 const blocks=[...d.querySelectorAll('.b')];
 const lab=$('#lab');lab.classList.remove('done');lab.classList.add('building');
 $('#labNote').textContent='Building…';
 clearInterval(timer);t0=performance.now();
 if(reduce){blocks.forEach(b=>b.classList.add('in'));finish();return}
 timer=setInterval(tick,50);
 const gap=520;
 blocks.forEach((b,i)=>setTimeout(()=>b.classList.add('in'),280+i*gap));
 setTimeout(finish,280+blocks.length*gap+200);
}
function finish(){
 clearInterval(timer);tick();
 const lab=$('#lab');lab.classList.remove('building');lab.classList.add('done');
 $('#labNote').innerHTML=`Rough draft done in ${parseFloat($('#clock').textContent.slice(3))} seconds. A real build takes us 48 hours, with your words, photos and payment links. <a href="https://wa.me/2349110383545?text=${encodeURIComponent('Hi Shwarz Labs, I want a real version of the '+kind+' site for '+($('#bizName').value.trim()||'my business')+'.')}" target="_blank" rel="noopener">Get the real one</a>`;
}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

let started=false;
const lio=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;setTimeout(build,900)}},{threshold:.4});
lio.observe($('#lab'));
