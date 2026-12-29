(() => {
  'use strict';
  const [brand,bg,accent,domain,film] = ["SimLab","#102454","#ffcd48","simlab.danielpro.dev","/assets/install-guide/install-guide-en-light-v5.mp4"];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const en = () => /^en/i.test(document.documentElement.lang);
  const t = (pt, eng) => en() ? eng : pt;
  const inline = document.getElementById('dp-guide-inline');
  const stream = () => window.framexPreview?.['edge-guide.mp4'] || film;
  const sample = inline?.querySelector('video');
  let visible = false, userPaused = false, popup = null;
  const sync = () => {
    if (!sample) return;
    if (!visible || popup || document.hidden || document.querySelector('dialog[open]')) {
      if (!sample.paused) sample.pause();
    } else if (!reduced.matches && !userPaused) sample.play().catch(()=>{});
  };
  if (sample) {
    sample.src = stream();
    sample.muted = true;
    sample.addEventListener('pause', () => {
      if (visible && !popup && !document.hidden && !document.querySelector('dialog[open]')) userPaused=true;
    });
    sample.addEventListener('play', () => {userPaused=false;});
    inline.querySelector('button').addEventListener('click', e => openGuide(e.currentTarget, ''));
    if (window.IntersectionObserver) new IntersectionObserver(([entry])=>{
      visible=entry.intersectionRatio>=0.45;
      sync();
    },{threshold:[0,.45]}).observe(sample);
    reduced.addEventListener('change',()=>{if(reduced.matches)sample.pause();else sync()});
    document.addEventListener('visibilitychange',sync);
    document.addEventListener('close',sync,true);
  }
  function openGuide(trigger, filename) {
    if (popup || !window.HTMLDialogElement || document.querySelector('dialog[open]')) return;
    const d=document.createElement('dialog');
    d.id='dp-guide';
    d.setAttribute('aria-labelledby','dp-guide-title');
    d.setAttribute('aria-describedby','dp-guide-stop');
    d.lang=en()?'en':'pt-MZ';
    const instructions=[
      t('Confirma o domínio, a versão e o nome do ficheiro.','Check the domain, version and file name.'),
      t('Só para o aviso de transferência pouco frequente, abre o menu ⋯ do ficheiro e escolhe Manter (Keep).','Only for an uncommon download notice, open the file menu ⋯ and select Keep.'),
      t('Se aparecer outra confirmação, abre a seta junto a Eliminar (Delete).','If prompted again, open the arrow beside Delete.'),
      t('Manter mesmo assim (Keep anyway) guarda o ficheiro. Deixa-o fechado.','Keep anyway saves the file. Leave it closed.'),
      t('Antes de abrir, compara o SHA-256 com o valor oficial desta versão.','Before opening, compare the SHA-256 with the official value for this version.')
    ];
    d.innerHTML='<div class="dg-card"><div class="dg-top"><div><div class="dg-brand"></div><h2 id="dp-guide-title"></h2></div><button type="button" autofocus class="dg-x">×</button></div>'+
      '<div class="dg-file" dir="ltr"></div><p id="dp-guide-stop"></p>'+
      '<div class="dg-stage"></div><div class="dg-controls"><button type="button" class="dg-toggle"></button><input type="range" min="0" max="1200" step="1" value="0"><button type="button" class="dg-again">↺</button></div>'+
      '<div class="dg-caption"><span></span><p></p></div><details><summary></summary><ol></ol></details></div>';
    const q=s=>d.querySelector(s);
    const label=(el,str)=>{el.title=str;el.setAttribute('aria-label',str)};
    q('.dg-brand').textContent=brand+'   /   MICROSOFT EDGE';
    q('h2').textContent=t('Antes de abrir o ficheiro','Before you open the file');
    q('.dg-file').textContent=filename || domain;
    label(q('.dg-x'),t('Fechar guia','Close guide'));
    q('#dp-guide-stop').textContent=t('Só para o aviso de ficheiro pouco frequente. Se houver perigo, bloqueio ou dúvida sobre a origem, pára. Mantém as protecções activas.','Only for uncommon downloads. Stop if the file is flagged as unsafe, blocked or from an uncertain source. Keep protections on.');
    q('summary').textContent=t('Ler os passos de verificação','Read the verification steps');
    for(const message of instructions){
      const li=document.createElement('li');li.textContent=message;q('ol').append(li);
    }
    const area=q('.dg-stage'), play=q('.dg-toggle'), bar=q('input');
    label(bar,t('Posição no guia','Guide position'));
    label(q('.dg-again'),t('Rever desde o início','Replay from start'));
    const motion=document.createElement(film?'video':'canvas');
    motion.width=1120;motion.height=630;
    motion.setAttribute('aria-hidden','true');
    area.append(motion);
    let running=false,at=0,prev=0,raf=0,lastStep=-1,unavailable=false;
    const duration=()=>film && Number.isFinite(motion.duration) && motion.duration>0?motion.duration:12;
    function render(){
      if (!film) drawGuide(motion.getContext('2d'),at,brand,bg,accent);
      const progress=at/duration();
      bar.value=Math.round(progress*1200);
      const step=film && brand!=='FRAMEX'?Math.min(4,Math.floor(progress*5)):at<3?0:at<5.4?1:at<7.55?2:at<9.8?3:4;
      if(lastStep!==step){
        lastStep=step;
        q('.dg-caption span').textContent='0'+(step+1)+' / 05';
        q('.dg-caption p').textContent=instructions[step];
      }
    }
    function tick(now){
      if(!running || !d.open)return;
      at=film?motion.currentTime:(at+Math.min((now-prev)/1000,.15))%12;
      prev=now;render();raf=requestAnimationFrame(tick);
    }
    function setPlay(active){
      cancelAnimationFrame(raf);
      running=active && !unavailable && d.open;
      play.textContent=running?'Ⅱ':'▶';
      label(play,running?t('Pausar guia','Pause guide'):t('Reproduzir guia','Play guide'));
      if(film){
        if(!running)motion.pause();
        else motion.play().catch(()=>{if(d.open && motion.paused)setPlay(false)});
      }
      if(running){prev=performance.now();raf=requestAnimationFrame(tick)}
    }
    function seek(pos){
      at=pos*duration();
      if(film)motion.currentTime=at;
      render();
    }
    if(film){
      motion.loop=true; motion.muted=true; motion.playsInline=true;
      motion.addEventListener('error',()=>{
        if(!d.open)return;
        unavailable=true;setPlay(false);area.hidden=true;
        q('.dg-controls').hidden=true;q('.dg-caption').hidden=true;q('details').open=true;
      });
      motion.src=stream();
    }
    bar.addEventListener('input',()=>{setPlay(false);seek(+bar.value/1200)});
    play.onclick=()=>setPlay(!running);
    q('.dg-again').onclick=()=>{seek(0);setPlay(true)};
    q('.dg-x').onclick=()=>d.close();
    d.addEventListener('click',e=>{if(e.target===d)d.close()});
    const hide=()=>{if(document.hidden)setPlay(false)};
    document.addEventListener('visibilitychange',hide);
    const stop=()=>{setPlay(false);document.removeEventListener('visibilitychange',hide);d.remove();popup=null;sync()};
    d.addEventListener('close',()=>{
      stop();
      if(trigger.isConnected)trigger.focus({preventScroll:true});
    },{once:true});
    popup=d;
    document.body.append(d);
    try{d.showModal();sync();render();setPlay(!reduced.matches)}
    catch{stop()}
  }
  // Observe a normal click without cancelling, replacing or reissuing its download.
  document.addEventListener('click',event=>{
    if(event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented)return;
    const a=event.target.closest?.('a[href]');
    if(!a || a.matches('[aria-disabled="true"]'))return;
    const url=new URL(a.href,document.baseURI);
    if(url.origin!==location.origin && !(url.origin==='https://github.com' && /^\/danielcodemoz\/[^/]+\/releases\/download\//i.test(url.pathname)))return;
    if(!/\.(?:exe|msi)$/i.test(url.pathname) && !/-windows-x64\.zip$/i.test(url.pathname))return;
    let file=url.pathname.split('/').pop();
    try{file=decodeURIComponent(file)}catch{return}
    openGuide(a,file);
  });
})();
