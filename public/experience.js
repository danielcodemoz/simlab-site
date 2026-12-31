(() => {
  'use strict';
  const app='simlab';
  // Fixed categories only. No visitor identifier, note text, filename or key press.
  const sent=new Set();
  function send(kind,raw=false){
    if(location.hostname!==app+'.danielpro.dev'||navigator.doNotTrack==='1'||navigator.globalPrivacyControl||sent.has(kind))return;
    sent.add(kind);
    fetch('https://danielpro.dev/platform-info.php?app='+app,{method:'POST',body:raw?kind:'exp-'+kind,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',keepalive:true}).catch(()=>{});
  }
  const ua=navigator.userAgent;
  send(/iPad|Tablet|Android(?!.*Mobile)/i.test(ua)?'tablet':/Mobile/i.test(ua)?'mobile':'desktop');
  document.addEventListener('timeupdate',event=>{
    const v=event.target;
    if(v.tagName!=='VIDEO'||document.hidden||v.paused||!(v.duration>0)||v.currentTime<1||/safety|guide/.test(v.id))return;
    const rect=v.getBoundingClientRect();
    if(rect.height>0&&rect.top<innerHeight-30&&rect.bottom>30)send('video-'+Math.min(5,1+Math.floor(5*v.currentTime/v.duration)));
  },true);
  const host=document.createElement('div');
  host.id='try-'+app;
  const root=host.attachShadow({mode:'open'});
  const $=q=>root.querySelector(q);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const en=()=>document.documentElement.lang.startsWith('en');
  const t=(pt,eng)=>en()?eng:pt;
  function update(){
    root.querySelectorAll('[data-en]').forEach(el=>{
      if(!el.dataset.pt)el.dataset.pt=el.textContent;
      el.textContent=t(el.dataset.pt,el.dataset.en);
    });
    const html=document.documentElement;
    host.toggleAttribute('dark',(app==='mediapulse'&&html.dataset.theme!=='light')||html.dataset.theme==='dark'||html.classList.contains('dark')||document.body.classList.contains('dark'));
  }
  function show(anchor,colour,body,custom){
    if(!anchor)return;
    anchor.after(host);
    root.innerHTML='<style>'+base+custom+'</style>'+body;
    host.style.setProperty('--accent',colour);
    update();
    const observer=new MutationObserver(update);
    for(const node of [document.documentElement,document.body])observer.observe(node,{attributes:true,attributeFilter:['lang','class','data-theme']});
  }
  const base=`
  :host{display:block;position:relative;--bg:#fff;--ink:#1a273a;--dim:#526177;--tint:color-mix(in srgb,var(--accent) 9%,var(--bg));color:var(--ink);font:inherit;line-height:1.45}
  :host([dark]){--bg:#182132;--ink:#edf3ff;--dim:#b8c7de;--tint:#232f45}
  *{box-sizing:border-box}
  section{width:min(1100px,92%);margin:40px auto;padding:clamp(18px,3.6vw,52px);border-radius:26px;background:var(--tint);display:grid;grid-template-columns:1fr 1.12fr;gap:clamp(20px,4vw,64px);align-items:center}
  section>*{min-width:0}
  h2{font:inherit;font-size:clamp(23px,3vw,36px);font-weight:750;line-height:1.14;letter-spacing:-.03em;margin:10px 0 14px}
  small{font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}
  p{font-size:15px;color:var(--dim);margin:8px 0 17px}
  .sheet{background:var(--bg);padding:clamp(14px,2.4vw,28px);border-radius:17px;box-shadow:0 14px 38px #152b4b12}
  button,select,textarea,input{font:inherit;color:inherit;font-size:15px;accent-color:var(--accent)}
  button,select{font-weight:600;cursor:pointer;border:1px solid #8591a657;border-radius:10px;padding:9px 14px;background:var(--bg)}
  button.main,button[aria-pressed=true]{background:var(--accent);color:white;border-color:transparent}
  button:hover{filter:brightness(.94)}button:disabled{opacity:.7;cursor:wait}
  .row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  :focus-visible{outline:3px solid #508af5;outline-offset:2px}
  @media(max-width:720px){section{grid-template-columns:1fr;margin:22px auto}button,select{font-size:14px;padding:9px 11px}}
  @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
  `;
  function mount(){
    const hero=document.querySelector('main .hero');
    if(!hero||host.isConnected)return;
    if($('.sheet')){hero.after(host);update();return;}
    show(hero,'#1964bb',`
    <section><div><small data-en="Physics · Simple pendulum">Física · Pêndulo simples</small>
    <h2 data-en="What changes the swing?">O que muda a oscilação?</h2>
    <p data-en="Compare one full swing on Earth and on the Moon. Small-angle model, without friction.">Compara uma oscilação completa na Terra e na Lua. Modelo de pequenos ângulos, sem atrito.</p>
    <label><span data-en="Length">Comprimento</span> · <b></b><input type="range" min="25" max="200" value="100" step="5"></label>
    <div class="row"><select aria-label="Gravidade / Gravity"><option value="9.81" data-en="Earth">Terra</option><option value="1.62" data-en="Moon">Lua</option><option value="3.71" data-en="Mars">Marte</option></select>
    <button class="main"></button></div></div>
    <div class="sheet"><svg viewBox="0 0 300 185" aria-hidden="true"><defs>
    <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#789aca" opacity=".5"/></pattern>
    <radialGradient id="bob" cx=".35" cy=".25" r=".75"><stop stop-color="#9de9ff"/><stop offset="1" stop-color="#1864bd"/></radialGradient>
    </defs><rect width="300" height="185" fill="url(#dots)"/><path d="M110 12H190" stroke="currentColor" stroke-width="5"/><path d="M150 12V172" stroke="currentColor" stroke-dasharray="3 4" opacity=".4"/>
    <g><line x1="150" y1="12" x2="150" stroke="currentColor" stroke-width="1.7"/><circle cx="150" r="12" fill="url(#bob)"/></g></svg>
    <div><span data-en="Period">Período</span> · <output></output></div></div></section>`,`
    label{display:block}input,svg{width:100%;display:block}input{margin:16px 0 22px} .sheet{text-align:center;font-variant-numeric:tabular-nums}output{font-size:22px;font-weight:700}`);
    let live=!reduce.matches,visible=false,phase=0,prev=0,id=0,period;
    const draw=()=> $('g').setAttribute('transform','rotate('+(12*Math.cos(phase))+' 150 12)');
    function frame(time){
      if(prev)phase+=2*Math.PI*Math.min(60,time-prev)/(period*1000);
      prev=time;draw();id=requestAnimationFrame(frame);
    }
    function run(){
      cancelAnimationFrame(id);prev=0;
      if(visible&&live)id=requestAnimationFrame(frame);
      $('button').textContent=live?t('Pausar','Pause'):t('Iniciar','Start');
    }
    function measure(){
      const length=Number($('input').value)/100;
      period=2*Math.PI*Math.sqrt(length/Number($('select').value));
      $('b').textContent=length.toFixed(2)+' m';$('output').textContent=period.toFixed(2)+' s';
      $('line').setAttribute('y2',12+length*73);$('circle[fill="url(#bob)"]').setAttribute('cy',12+length*73);draw();
    }
    $('input').oninput=()=>{measure();send('length');};
    $('select').onchange=()=>{measure();send('gravity');};
    $('button').onclick=()=>{live=!live;run();send('demo');};
    measure();run();
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run();}).observe(host);
    new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  }
  mount();new MutationObserver(mount).observe(document.getElementById('app'),{childList:true,subtree:true});
})();
