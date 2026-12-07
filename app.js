const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

const REDESIGNS=[
 {k:'magnolia',name:'Magnolia Court Boutique Hotel',kind:'Boutique hotel · Melbourne',url:'https://magnolia-court-preview.vercel.app',was:'Built for desktops in the early 2000s. On a phone, guests pinch and zoom to find a room.',now:'Guests pick why they are visiting and for how many nights, and the page suggests a room.'},
 {k:'tm',name:'TM Garden Design',kind:'Landscape design · Ohio',url:'https://tm-garden-design-preview.vercel.app',was:'Last updated in 2012, still advertising an offer that ended that September.',now:'Pick a garden style and features, and the page sketches a plan you can text to the designer.'},
 {k:'atx',name:'ATX Flowers',kind:'Florist · Austin',url:'https://atx-flowers-preview.vercel.app',was:'A logo, a login button and a wall of text before the first bouquet.',now:'Check delivery by zip code, then see three real bouquets for your occasion and budget.'},
 {k:'cu',name:'Cú-Chulainn Driving Lessons',kind:'Driving school · Cork',url:'https://cu-chulainn-preview.vercel.app',was:'Spills off the side of a phone, with prices on a separate page.',now:'Plan your lessons and watch them laid out as a road to your test, with the total price.'},
 {k:'mutz',name:'Mutz N Moggies',kind:'Pet grooming · Leeds',url:'https://mutz-n-moggies-preview.vercel.app',was:'A stock template where the only way to book is to call.',now:'Tap your pet\u2019s size, coat and needs, and the page writes the booking text for you.'}
];
const MORE=[
 {name:'TruBlu Pool & Spa',kind:'Redesign · pool service',img:'trublu',url:'https://pinnaclecryptng.github.io/trublu-pool-spa-redesign-demo/',what:'A dated local site rebuilt to get quote requests.'},
 {name:'Sunbull Solar',kind:'Redesign · solar installer',img:'sunbull',url:'https://pinnaclecryptng.github.io/sunbull-solar-redesign-demo/',what:'Rebuilt around one action: book a free bill review.'}
];
const CONCEPTS=[
 {name:'Ofada House',kind:'Restaurant',img:'of_hero',url:'https://ofada-house-demo.vercel.app',what:'The cart is a plate. Tap a dish and it lands on it.'},
 {name:'Coach Tolu',kind:'Fitness coach',img:'ct_hero',url:'https://coach-tolu-demo.vercel.app',what:'Answer three questions and the page draws your first training week.'},
 {name:'Harmattan Presets',kind:'Digital product',img:'hp_hero',url:'https://harmattan-presets-demo.vercel.app',what:'Try the preset on your own photo before you pay.'}
];
const WORK=[
 {name:'XQUISITE',kind:'Fashion house',img:'xquisite',url:'https://xquisite-fashion-demo.vercel.app',what:'A quiet, editorial store for contemporary womenswear.'},
 {name:'KRM Gadgets',kind:'Electronics store',img:'krm',url:'https://krm-gadgets.vercel.app',what:'Phones, laptops and audio, with a clean catalogue and cart.'},
 {name:'Mona Fashion',kind:'Bespoke tailoring',img:'mona',url:'https://mona-fashion-nine.vercel.app',what:'Owambe couture, made to your measurements.'},
 {name:'Mona Cosmetics',kind:'UGC creator',img:'monacos',url:'https://mona-cosmetics.vercel.app',what:'A portfolio that gets a beauty creator brand deals.'},
 {name:'King Shezy Global',kind:'Group of companies',img:'kingshezy',url:'https://king-shezy-global-nig-ltd.vercel.app',what:'Four businesses, one site: snacks, events, farm produce and laundry.'}
];
const IDS={"trublu": "trublu", "sunbull": "sunbull", "of_hero": "ofada", "ct_hero": "coach", "hp_hero": "presets", "xquisite": "xquisite", "krm": "krm", "mona": "mona", "monacos": "monacos", "kingshezy": "kingshezy"};
const card=w=>`
 <a class="card reveal" id="${IDS[w.img]}" href="${w.url}" target="_blank" rel="noopener">
  <div class="shot"><img src="/img/w-${w.img}.webp" alt="${w.name} homepage" loading="lazy" width="1200" height="750"></div>
  <div class="meta"><h3>${w.name}</h3><span>${w.kind}</span></div>
  <p>${w.what}</p>
  <span class="open">Open the live site <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg></span>
 </a>`;
const pic=(k,s,alt)=>`<picture><source media="(max-width:600px)" srcset="/img/r-${k}-${s}-m.webp"><img src="/img/r-${k}-${s}.webp" alt="${alt}" loading="lazy" width="1200" height="750" draggable="false"></picture>`;
$('#baList').innerHTML=REDESIGNS.map((r,i)=>`
 <article class="ba-item reveal" id="${r.k}">
  <div class="ba" style="--p:50%">
   <div class="ba-pane before">${pic(r.k,'before',r.name+' current website')}</div>
   <div class="ba-pane after">${pic(r.k,'after',r.name+' redesign by Schwarz Labs')}</div>
   <span class="ba-tag l">Before</span><span class="ba-tag r">After</span>
   <span class="ba-line" aria-hidden="true"><i></i></span>
   <input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Compare the old ${r.name} site with the redesign">
  </div>
  <div class="ba-copy">
   <span class="ba-num">${String(i+1).padStart(2,'0')}</span>
   <h3>${r.name}</h3>
   <span class="ba-kind">${r.kind}</span>
   <dl><dt>Before</dt><dd>${r.was}</dd><dt>After</dt><dd>${r.now}</dd></dl>
   <a class="open" href="${r.url}" target="_blank" rel="noopener">Open the preview <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11 11 5M6 5h5v5"/></svg></a>
  </div>
 </article>`).join('');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.ba').forEach(b=>{
 const r=b.querySelector('.ba-range');let touched=false;
 r.addEventListener('input',()=>{touched=true;b.classList.remove('hint');b.style.setProperty('--p',r.value+'%')});
 if(still)return;
 const hio=new IntersectionObserver(es=>{if(es[0].isIntersecting){hio.disconnect();setTimeout(()=>{if(touched)return;b.classList.add('hint');const keys=[50,28,72,50];keys.forEach((v,i)=>setTimeout(()=>{if(!touched){b.style.setProperty('--p',v+'%');r.value=v}},i*650));setTimeout(()=>b.classList.remove('hint'),keys.length*650)},400)}},{threshold:.6});
 hio.observe(b);
});
$('#moreRedesigns').innerHTML=MORE.map(card).join('');
$('#concepts').innerHTML=CONCEPTS.map(card).join('');
$('#grid').innerHTML=WORK.map(card).join('');

const KINDS={
 restaurant:{img:'d-restaurant',accent:'#C8401E',bg:'#FBF3E8',nav:['Menu','Delivery','Reviews'],h:n=>`Hot food from ${n}, ordered in two taps.`,s:'Fresh every morning. Delivered in 45 minutes.',cta:'Order now',cards:['Today\u2019s menu','Delivery areas','What people say']},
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
 $('#labNote').innerHTML=`Rough draft done in ${parseFloat($('#clock').textContent.slice(3))} seconds. A real build takes us 48 hours, with your words, photos and payment links. <a href="https://x.com/schwarzlabs" target="_blank" rel="noopener">Get the real one</a>`;
}

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

let started=false;
const lio=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!started){started=true;setTimeout(build,900)}},{threshold:.4});
lio.observe($('#lab'));

const bar=$('#progress');
const onScroll=()=>{const h=document.documentElement;bar.style.transform=`scaleX(${h.scrollTop/((h.scrollHeight-h.clientHeight)||1)})`};
addEventListener('scroll',onScroll,{passive:true});onScroll();

const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);const el=e.target,n=+el.dataset.n;if(still){el.textContent=n;return}const t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
document.querySelectorAll('[data-n]').forEach(el=>cio.observe(el));

if(matchMedia('(hover:hover)').matches&&!still){const hero=$('.hero');hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');hero.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')})}
const jump=()=>{const t=location.hash&&document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView({block:'start',behavior:'instant'})};
addEventListener('load',()=>setTimeout(jump,50));
document.fonts&&document.fonts.ready.then(()=>setTimeout(jump,80));
