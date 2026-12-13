const {createIcons,icons}=(()=>{(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},t=([e,n,r])=>{let i=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(n).forEach(e=>{i.setAttribute(e,String(n[e]))}),r?.length&&r.forEach(e=>{let n=t(e);i.appendChild(n)}),i},n=(n,r={})=>t([`svg`,{...e,...r},n]),r=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),i=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},a=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},o=e=>{let t=a(e);return t.charAt(0).toUpperCase()+t.slice(1)},s=e=>Array.from(e.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),c=e=>typeof e==`string`?e:!e||!e.class?``:e.class&&typeof e.class==`string`?e.class.split(` `):e.class&&Array.isArray(e.class)?e.class:``,l=(t,{nameAttr:a,icons:l,attrs:u})=>{let d=t.getAttribute(a);if(d==null)return;let f=l[o(d)];if(!f)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);let p=s(t),m=i(p)?{}:{"aria-hidden":`true`},h={...e,"data-lucide":d,...m,...u,...p},g=c(p),_=c(u),v=r(`lucide`,`lucide-${d}`,...g,..._);v&&Object.assign(h,{class:v});let y=n(f,h);return t.parentNode?.replaceChild(y,t)},u=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],d=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],f=[[`circle`,{cx:`12`,cy:`12`,r:`1`}],[`path`,{d:`M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z`}],[`path`,{d:`M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z`}]],p=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],m=[[`path`,{d:`m10 16 1.5 1.5`}],[`path`,{d:`m14 8-1.5-1.5`}],[`path`,{d:`M15 2c-1.798 1.998-2.518 3.995-2.807 5.993`}],[`path`,{d:`m16.5 10.5 1 1`}],[`path`,{d:`m17 6-2.891-2.891`}],[`path`,{d:`M2 15c6.667-6 13.333 0 20-6`}],[`path`,{d:`m20 9 .891.891`}],[`path`,{d:`M3.109 14.109 4 15`}],[`path`,{d:`m6.5 12.5 1 1`}],[`path`,{d:`m7 18 2.891 2.891`}],[`path`,{d:`M9 22c1.798-1.998 2.518-3.995 2.807-5.993`}]],h=[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],g=[[`path`,{d:`M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`}],[`path`,{d:`M6.453 15h11.094`}],[`path`,{d:`M8.5 2h7`}]],_=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`}],[`path`,{d:`M2 12h20`}]],v=[[`path`,{d:`M4 5h16`}],[`path`,{d:`M4 12h16`}],[`path`,{d:`M4 19h16`}]],y=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],ee=[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],b=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],x=[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`}],[`path`,{d:`m9 12 2 2 4-4`}]],S=[[`path`,{d:`M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2`}]],te=[[`path`,{d:`M10 5H3`}],[`path`,{d:`M12 19H3`}],[`path`,{d:`M14 3v4`}],[`path`,{d:`M16 17v4`}],[`path`,{d:`M21 12h-9`}],[`path`,{d:`M21 19h-5`}],[`path`,{d:`M21 5h-7`}],[`path`,{d:`M8 10v4`}],[`path`,{d:`M8 12H3`}]],C=[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],ne=[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 5.17-2.69`}],[`path`,{d:`M19 12.859a10 10 0 0 0-2.007-1.523`}],[`path`,{d:`M2 8.82a15 15 0 0 1 4.177-2.643`}],[`path`,{d:`M22 8.82a15 15 0 0 0-11.288-3.764`}],[`path`,{d:`m2 2 20 20`}]],w=({icons:e={},nameAttr:t=`data-lucide`,attrs:n={},root:r=document,inTemplates:i}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(r===void 0)throw Error("`createIcons()` only works in a browser environment.");if(Array.from(r.querySelectorAll(`[${t}]`)).forEach(r=>l(r,{nameAttr:t,icons:e,attrs:n})),i&&Array.from(r.querySelectorAll(`template`)).forEach(r=>w({icons:e,nameAttr:t,attrs:n,root:r.content,inTemplates:i})),t===`data-lucide`){let t=r.querySelectorAll(`[icon-name]`);t.length>0&&(console.warn(`[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide`),Array.from(t).forEach(t=>l(t,{nameAttr:`icon-name`,icons:e,attrs:n})))}};return {createIcons:w,icons:{ShieldCheck:x,Clock:p,Atom:f,FlaskConical:g,Sigma:S,Dna:m,ArrowUpRight:d,ArrowRight:u,Download:h,WifiOff:ne,SlidersHorizontal:te,Globe:_,Menu:v,Play:ee,Search:b,Sun:C,Moon:y}};})();
const catalogue = [{"id":"projectile","pt":"Lançamento de projécteis","en":"Projectile motion","cat":"physics","dim":"2D"},{"id":"pendulum","pt":"Pêndulo simples","en":"Simple pendulum","cat":"physics","dim":"2D"},{"id":"spring-mass","pt":"Oscilador massa-mola","en":"Mass on a spring","cat":"physics","dim":"2D"},{"id":"inclined-plane","pt":"Plano inclinado","en":"Inclined plane","cat":"physics","dim":"2D"},{"id":"collisions","pt":"Colisões a uma dimensão","en":"Collisions in one dimension","cat":"physics","dim":"2D"},{"id":"circular-motion","pt":"Movimento circular uniforme","en":"Uniform circular motion","cat":"physics","dim":"2D"},{"id":"atwood","pt":"Máquina de Atwood","en":"Atwood machine","cat":"physics","dim":"2D"},{"id":"buoyancy","pt":"Impulsão e densidade","en":"Buoyancy and density","cat":"physics","dim":"2D"},{"id":"heating-curve","pt":"Calor e mudanças de estado","en":"Heat and changes of state","cat":"physics","dim":"2D"},{"id":"ideal-gas","pt":"Gás ideal","en":"Ideal gas","cat":"physics","dim":"2D"},{"id":"waves","pt":"Ondas numa corda","en":"Waves on a string","cat":"physics","dim":"2D"},{"id":"doppler","pt":"Efeito Doppler","en":"Doppler effect","cat":"physics","dim":"2D"},{"id":"refraction","pt":"Refracção e lei de Snell","en":"Refraction and Snell’s law","cat":"physics","dim":"2D"},{"id":"lens","pt":"Lentes delgadas","en":"Thin lenses","cat":"physics","dim":"2D"},{"id":"orbits-3d","pt":"Gravitação e órbitas","en":"Gravity and orbits","cat":"physics","dim":"3D"},{"id":"circuit-builder","pt":"Construtor de circuitos","en":"Circuit builder","cat":"physics","dim":"2D"},{"id":"ohms-law","pt":"Lei de Ohm","en":"Ohm’s law","cat":"physics","dim":"2D"},{"id":"series-circuit","pt":"Circuito em série","en":"Series circuit","cat":"physics","dim":"2D"},{"id":"parallel-circuit","pt":"Circuito em paralelo","en":"Parallel circuit","cat":"physics","dim":"2D"},{"id":"series-parallel","pt":"Associação mista de resistências","en":"Series-parallel resistors","cat":"physics","dim":"2D"},{"id":"switch-lamps","pt":"Interruptores e lâmpadas","en":"Switches and lamps","cat":"physics","dim":"2D"},{"id":"voltage-divider","pt":"Divisor de tensão","en":"Voltage divider","cat":"physics","dim":"2D"},{"id":"potentiometer","pt":"Potenciómetro","en":"Potentiometer","cat":"physics","dim":"2D"},{"id":"wheatstone","pt":"Ponte de Wheatstone","en":"Wheatstone bridge","cat":"physics","dim":"2D"},{"id":"kirchhoff","pt":"Leis de Kirchhoff","en":"Kirchhoff’s laws","cat":"physics","dim":"2D"},{"id":"thevenin","pt":"Equivalente de Thévenin","en":"Thévenin equivalent","cat":"physics","dim":"2D"},{"id":"max-power","pt":"Máxima transferência de potência","en":"Maximum power transfer","cat":"physics","dim":"2D"},{"id":"diode","pt":"Díodo de silício","en":"Silicon diode","cat":"physics","dim":"2D"},{"id":"led","pt":"LED e resistência de proteção","en":"LED and series resistor","cat":"physics","dim":"2D"},{"id":"rc-circuit","pt":"Circuito RC","en":"RC circuit","cat":"physics","dim":"2D"},{"id":"rl-circuit","pt":"Circuito RL","en":"RL circuit","cat":"physics","dim":"2D"},{"id":"rlc-circuit","pt":"Circuito RLC em série","en":"Series RLC circuit","cat":"physics","dim":"2D"},{"id":"capacitor-field","pt":"Campo eléctrico num condensador","en":"Electric field in a capacitor","cat":"physics","dim":"2D"},{"id":"magnetic-field-3d","pt":"Carga num campo magnético","en":"Charge in a magnetic field","cat":"physics","dim":"3D"},{"id":"fractions","pt":"Frações","en":"Fractions","cat":"maths","dim":"2D"},{"id":"function-grapher","pt":"Gráficos de funções","en":"Function grapher","cat":"maths","dim":"2D"},{"id":"linear-function","pt":"Função afim","en":"Linear function","cat":"maths","dim":"2D"},{"id":"quadratic","pt":"Função quadrática","en":"Quadratic function","cat":"maths","dim":"2D"},{"id":"exponential","pt":"Função exponencial e logaritmo","en":"Exponential function and logarithm","cat":"maths","dim":"2D"},{"id":"derivative","pt":"Derivada: da secante à tangente","en":"Derivative: from secant to tangent","cat":"maths","dim":"2D"},{"id":"integral","pt":"Integral e somas de Riemann","en":"Integral and Riemann sums","cat":"maths","dim":"2D"},{"id":"pythagoras","pt":"Teorema de Pitágoras e trigonometria","en":"Pythagoras’ theorem and trigonometry","cat":"maths","dim":"2D"},{"id":"unit-circle","pt":"Círculo trigonométrico","en":"Unit circle","cat":"maths","dim":"2D"},{"id":"vectors","pt":"Vectores no plano","en":"Vectors in the plane","cat":"maths","dim":"2D"},{"id":"transformations","pt":"Transformações geométricas","en":"Geometric transformations","cat":"maths","dim":"2D"},{"id":"polar","pt":"Coordenadas polares","en":"Polar coordinates","cat":"maths","dim":"2D"},{"id":"surface-3d","pt":"Superfícies em 3D","en":"Surfaces in 3D","cat":"maths","dim":"3D"},{"id":"dice","pt":"Probabilidades com moedas e dados","en":"Probability with coins and dice","cat":"maths","dim":"2D"},{"id":"normal-distribution","pt":"Distribuição normal","en":"Normal distribution","cat":"maths","dim":"2D"},{"id":"states-of-matter","pt":"Estados da matéria","en":"States of matter","cat":"chemistry","dim":"2D"},{"id":"boyle","pt":"Lei de Boyle-Mariotte","en":"Boyle’s law","cat":"chemistry","dim":"2D"},{"id":"build-atom","pt":"Construir um átomo","en":"Build an atom","cat":"chemistry","dim":"2D"},{"id":"periodic-table","pt":"Tabela periódica","en":"Periodic table","cat":"chemistry","dim":"2D"},{"id":"molecule-3d","pt":"Moléculas em 3D","en":"Molecules in 3D","cat":"chemistry","dim":"3D"},{"id":"flame-test","pt":"Teste de chama","en":"Flame test","cat":"chemistry","dim":"2D"},{"id":"balancing","pt":"Acertar equações químicas","en":"Balancing chemical equations","cat":"chemistry","dim":"2D"},{"id":"stoichiometry","pt":"Estequiometria e reagente limitante","en":"Stoichiometry and limiting reactant","cat":"chemistry","dim":"2D"},{"id":"reaction-rates","pt":"Velocidade das reacções","en":"Reaction rates","cat":"chemistry","dim":"2D"},{"id":"equilibrium","pt":"Equilíbrio químico","en":"Chemical equilibrium","cat":"chemistry","dim":"2D"},{"id":"precipitation","pt":"Reacções de precipitação","en":"Precipitation reactions","cat":"chemistry","dim":"2D"},{"id":"calorimetry","pt":"Termoquímica e calorimetria","en":"Thermochemistry and calorimetry","cat":"chemistry","dim":"2D"},{"id":"electrochemical-cell","pt":"Pilha electroquímica","en":"Electrochemical cell","cat":"chemistry","dim":"2D"},{"id":"electrolysis","pt":"Eletrólise da água","en":"Electrolysis of water","cat":"chemistry","dim":"2D"},{"id":"ph-scale","pt":"Escala de pH","en":"pH scale","cat":"chemistry","dim":"2D"},{"id":"titration","pt":"Titulação ácido-base","en":"Acid-base titration","cat":"chemistry","dim":"2D"},{"id":"molarity","pt":"Concentração de soluções","en":"Concentration of solutions","cat":"chemistry","dim":"2D"},{"id":"dilution","pt":"Diluição de soluções","en":"Diluting solutions","cat":"chemistry","dim":"2D"},{"id":"cell-3d","pt":"Explorador da célula","en":"Cell explorer","cat":"biology","dim":"3D"},{"id":"osmosis","pt":"Difusão e osmose","en":"Diffusion and osmosis","cat":"biology","dim":"2D"},{"id":"mitosis","pt":"Mitose","en":"Mitosis","cat":"biology","dim":"2D"},{"id":"photosynthesis","pt":"Fotossíntese","en":"Photosynthesis","cat":"biology","dim":"2D"},{"id":"respiration","pt":"Respiração celular","en":"Cellular respiration","cat":"biology","dim":"2D"},{"id":"dna-3d","pt":"Dupla hélice de ADN","en":"DNA double helix","cat":"biology","dim":"3D"},{"id":"punnett","pt":"Hereditariedade: quadro de Punnett","en":"Heredity: Punnett square","cat":"biology","dim":"2D"},{"id":"heart","pt":"Coração e circulação","en":"Heart and circulation","cat":"biology","dim":"2D"},{"id":"predator-prey","pt":"Ecossistema: predador e presa","en":"Ecosystem: predator and prey","cat":"biology","dim":"2D"},{"id":"sandbox","pt":"Caixa de bolas","en":"Ball sandbox","cat":"physics","dim":"2D"},{"id":"inclined-plane-3d","pt":"Plano inclinado em 3D","en":"Inclined plane in 3D","cat":"physics","dim":"3D"},{"id":"geometry-bench","pt":"Bancada de geometria","en":"Geometry bench","cat":"maths","dim":"2D"},{"id":"chemistry-bench","pt":"Bancada de química: ácidos e bases","en":"Chemistry bench: acids and bases","cat":"chemistry","dim":"2D"},{"id":"microscope","pt":"Microscópio","en":"Microscope","cat":"biology","dim":"2D"},{"id":"galton-board","pt":"Tabuleiro de Galton","en":"Galton board","cat":"maths","dim":"2D"},{"id":"data-lab","pt":"Laboratório de dados","en":"Data lab","cat":"maths","dim":"2D"},{"id":"studio","pt":"Estúdio de criação","en":"Creation studio","cat":"physics","dim":"2D"},{"id":"gravity-force","pt":"Força gravítica","en":"Gravitational force","cat":"physics","dim":"2D"},{"id":"wave-interference","pt":"Interferência de ondas","en":"Wave interference","cat":"physics","dim":"2D"},{"id":"radioactive-decay","pt":"Decaimento radioactivo","en":"Radioactive decay","cat":"physics","dim":"2D"},{"id":"skate-park","pt":"Energia no parque de skate","en":"Energy skate park","cat":"physics","dim":"2D"},{"id":"natural-selection","pt":"Selecção natural","en":"Natural selection","cat":"biology","dim":"2D"}];
const downloads = {"version":"1.0.3","status":"available","setup":{"url":"https://simlab.danielpro.dev/downloads/SimLab-1.0.3-setup.exe","filename":"SimLab-1.0.3-setup.exe","bytes":86653878,"sha256":"126f271325e20a47718e934094178c14ea2aea1211ba40a177ea46e0da23a7cb","status":"available","verification":{"source":"https-download","date":"2026-12-12","http_status":200,"size_and_sha256_match":true},"version":"1.0.3"},"portable":{"url":"https://simlab.danielpro.dev/downloads/SimLab-1.0.3-portable.exe","filename":"SimLab-1.0.3-portable.exe","bytes":86484971,"sha256":"a03a021dda338b4b06bf50fa8ff194839e2598a4d18590d45a637ce618d44662","status":"available","verification":{"source":"https-download","date":"2026-12-12","http_status":200,"size_and_sha256_match":true},"version":"1.0.3"},"appimage":{"status":"available","url":"https://simlab.danielpro.dev/downloads/SimLab-1.0.3.AppImage","filename":"SimLab-1.0.3.AppImage","bytes":91720437,"sha256":"d192ce33762607b725ae73cc8c4f1343804b26a35b07a9911615045e8cc066b5","verification":{"source":"https-download","date":"2026-12-12","http_status":200,"size_and_sha256_match":true},"version":"1.0.3"}};
const colorPreference = matchMedia("(prefers-color-scheme: dark)");
let theme = colorPreference.matches ? "dark" : "light";
let explicitTheme = false;
try {
  const saved = localStorage.getItem("simlab-theme");
  if (saved === "light" || saved === "dark") {
    theme = saved;
    explicitTheme = true;
  }
} catch {}
document.documentElement.dataset.theme = theme;
colorPreference.addEventListener("change", ({ matches }) => {
  if (explicitTheme) return;
  theme = matches ? "dark" : "light";
  applyTheme();
});
let cardObserver;
let motionCleanup = () => {};
let galleryPaused = false;
let updateGalleryToggle = () => {};
const manuallyPausedVideos = new WeakSet();
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
motionPreference.addEventListener("change", () => setupMotion());
function platformIcon(key) {
  return key === "appimage"
    ? '<svg viewBox="0 0 32 32" aria-hidden="true" class="os-icon"><ellipse cx="16" cy="18" rx="9" ry="12" fill="currentColor"/><ellipse cx="16" cy="20" rx="6" ry="8" fill="var(--os-belly, #fff)"/><circle cx="13" cy="10" r="2" fill="white"/><circle cx="19" cy="10" r="2" fill="white"/><circle cx="13" cy="10" r=".8" fill="#14213d"/><circle cx="19" cy="10" r=".8" fill="#14213d"/><path d="m12 14 4-3 4 3-4 3ZM5 29l7-4 3 5H5Zm22 0-7-4-3 5h10Z" fill="#f3b828"/></svg>'
    : '<svg viewBox="0 0 32 32" aria-hidden="true" class="os-icon"><path fill="currentColor" d="M2 5 14 3v12H2Zm14-2 14-2v14H16ZM2 17h12v12L2 27Zm14 0h14v14l-14-2Z"/></svg>';
}
function setupMotion() {
  motionCleanup();
  const gallery = document.querySelector(".preview-main");
  const toggle = document.querySelector("#gallery-motion");
  if (!gallery || !toggle) return;
  let visible = false;
  let hovering = false;
  const reduced = motionPreference.matches;
  const buttons = [...document.querySelectorAll("[data-preview]")];
  updateGalleryToggle = () => {
    toggle.textContent =
      galleryPaused || reduced
        ? t("Reproduzir galeria", "Play gallery")
        : t("Pausar galeria", "Pause gallery");
    if (reduced)
      toggle.textContent = t(
        "Galeria manual · movimento reduzido",
        "Manual gallery · reduced motion",
      );
    toggle.disabled = reduced;
    toggle.setAttribute("aria-pressed", String(!galleryPaused && !reduced));
  };
  updateGalleryToggle();
  toggle.onclick = () => {
    galleryPaused = !galleryPaused;
    updateGalleryToggle();
  };
  const enter = () => {
    hovering = true;
  };
  const leave = () => {
    hovering = false;
  };
  gallery.addEventListener("mouseenter", enter);
  gallery.addEventListener("mouseleave", leave);
  const galleryObserver = new IntersectionObserver(
    (entries) => {
      visible =
        entries[0].isIntersecting && entries[0].intersectionRatio >= 0.3;
    },
    { threshold: 0.3 },
  );
  galleryObserver.observe(gallery);
  const timer = setInterval(() => {
    if (
      !visible ||
      reduced ||
      galleryPaused ||
      hovering ||
      document.hidden ||
      gallery.contains(document.activeElement) ||
      document.activeElement.matches(
        ".gallery-controls :focus-visible, #gallery-motion:focus-visible",
      )
    )
      return;
    const index = buttons.findIndex(
      (b) => b.getAttribute("aria-pressed") === "true",
    );
    buttons[(index + 1) % buttons.length].onclick();
  }, 6000);
  const video = document.querySelector(".studio video");
  let videoVisible = false;
  let autoPausing = false;
  const onPause = () => {
    if (!autoPausing) manuallyPausedVideos.add(video);
    autoPausing = false;
  };
  const pauseOffscreen = () => {
    if (!video.paused) {
      autoPausing = true;
      video.pause();
    }
  };
  const onPlay = () => manuallyPausedVideos.delete(video);
  video.addEventListener("pause", onPause);
  video.addEventListener("play", onPlay);
  const resumeVisibleVideo = () => {
    if (
      !videoVisible ||
      reduced ||
      manuallyPausedVideos.has(video) ||
      document.hidden
    )
      return;
    if (video.hasAttribute("src")) {
      video.play().catch(() => {});
    } else {
      video.parentElement.querySelector(".demo-play").click();
    }
  };
  const videoObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      videoVisible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      if (!videoVisible) pauseOffscreen();
      else resumeVisibleVideo();
    },
    { threshold: 0.35 },
  );
  if (reduced) pauseOffscreen();
  videoObserver.observe(video);
  const hide = () => {
    if (document.hidden) pauseOffscreen();
    else resumeVisibleVideo();
  };
  document.addEventListener("visibilitychange", hide);
  motionCleanup = () => {
    clearInterval(timer);
    galleryObserver.disconnect();
    videoObserver.disconnect();
    video.removeEventListener("pause", onPause);
    video.removeEventListener("play", onPlay);
    gallery.removeEventListener("mouseenter", enter);
    gallery.removeEventListener("mouseleave", leave);
    document.removeEventListener("visibilitychange", hide);
  };
}

function captureSrc(id) {
  return `/assets/captures/${id}-${lang}-${theme}.png`;
}
function applyTheme() {
  motionCleanup();
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content =
    theme === "dark" ? "#14213d" : "#f5f7fc";
  document.querySelectorAll("img[data-capture]").forEach((img) => {
    img.src = captureSrc(img.dataset.capture);
    img.closest("a").href = img.src;
  });
  document.querySelectorAll("video[data-demo]").forEach((video) => {
    manuallyPausedVideos.delete(video);
    video.pause();
    video.poster = captureSrc(video.dataset.demo);
    video.removeAttribute("src");
    video.dataset.src = `/assets/video/${video.dataset.demo}-${lang}-${theme}.mp4`;
    video.controls = false;
    video.load();
    video.nextElementSibling.hidden = false;
  });
  const button = document.querySelector("#theme");
  if (button) {
    button.innerHTML = icon(theme === "dark" ? "sun" : "moon");
    button.setAttribute(
      "aria-label",
      theme === "dark"
        ? t("Activar tema claro", "Switch to light theme")
        : t("Activar tema escuro", "Switch to dark theme"),
    );
  }
  createIcons({ icons, root: button });
  setupMotion();
}
let lang = "pt",
  filter = "all",
  query = "";
try {
  lang = localStorage.getItem("simlab-language") === "en" ? "en" : "pt";
} catch {}
const t = (pt, en) => (lang === "pt" ? pt : en);
const icon = (name) => `<i data-lucide="${name}" aria-hidden="true"></i>`;
const cats = {
  physics: ["Física", "Physics", "atom"],
  chemistry: ["Química", "Chemistry", "flask-conical"],
  maths: ["Matemática", "Mathematics", "sigma"],
  biology: ["Biologia", "Biology", "dna"],
};
const htmlEntities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
const escapeHtml = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => htmlEntities[char]);

function downloadUrl(value) {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password)
      return url.href;
  } catch {}
  return null;
}

const normalizeSearch = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
const searchIndex = catalogue
  .filter(({ cat }) => Object.hasOwn(cats, cat))
  .map((entry) => ({
    ...entry,
    search: { pt: normalizeSearch(entry.pt), en: normalizeSearch(entry.en) },
  }));

function renderDownloads() {
  const cards = [
    [
      "setup",
      t("Instalador Windows", "Windows installer"),
      t(
        "Para instalar no teu computador.",
        "For installation on your computer.",
      ),
      t(
        "A opção habitual para usar o SimLab neste computador.",
        "The usual choice for using SimLab on this computer.",
      ),
      ".exe",
    ],
    [
      "portable",
      t("Windows portátil", "Windows portable"),
      t("Abre sem instalação.", "Run without installation."),
      t(
        "A mesma aplicação, num ficheiro que podes levar contigo.",
        "The same application, in a file you can take with you.",
      ),
      ".exe",
    ],
    [
      "appimage",
      "Linux AppImage",
      t("Um executável para Linux.", "One executable for Linux."),
      t(
        "Transfere o AppImage, permite a execução nas propriedades do ficheiro e abre-o.",
        "Download the AppImage, allow execution in the file properties, then open it.",
      ),
      ".AppImage",
    ],
  ];
  return cards
    .map(([key, title, lead, detail, extension]) => {
      const file = downloads[key] ?? {};
      const url = downloadUrl(file.url);
      const ready = file.status === "available" && url;
      const status = ready
        ? t("Disponível", "Available")
        : key === "appimage"
          ? t("Em preparação", "In preparation")
          : t("Ligação pública pendente", "Public link pending");
      const label = ready
        ? t("Transferir", "Download")
        : key === "appimage"
          ? t("AppImage em preparação", "AppImage in preparation")
          : t("Transferência ainda indisponível", "Download not yet available");
      return `<article class="platform-card ${key}" data-download="${key}"><div class="platform-top"><span class="platform-icon">${platformIcon(key)}</span><span class="format-tag">${extension}</span></div><div class="availability"><i></i> ${status}</div><h3>${title}</h3><p class="download-lead">${lead}</p><p class="download-detail">${detail}</p><div class="file-meta">${file.bytes ? `<span>v${escapeHtml(file.version ?? downloads.version)}</span><span>${new Intl.NumberFormat(lang === "pt" ? "pt-MZ" : "en", { maximumFractionDigits: 1 }).format(file.bytes / 1e6)} MB</span>` : `<span>v${escapeHtml(file.version ?? downloads.version)}</span>`}</div>${ready ? `<a class="download-action" aria-label="${label} · ${title}" href="${escapeHtml(url)}">${icon("download")} ${label}</a>` : `<button class="download-action" disabled>${icon("clock")} ${label}</button>`}${file.sha256 ? `<details class="file-verification"><summary>${t("Detalhes do ficheiro e SHA256", "File details and SHA256")}</summary><p>${escapeHtml(file.filename)}</p><code>${escapeHtml(file.sha256)}</code><small>${t("SHA256 de referência, para comparares com o ficheiro transferido.", "Reference SHA256, for comparison with your downloaded file.")}</small></details>` : `<p class="linux-note">${t("Não há download Linux disponível nesta página.", "No Linux download is available on this page.")}</p>`}</article>`;
    })
    .join("");
}
const inks = ["#173aac","#bf3617","#5b2eaf","#006858"];
const pi = Math.PI,seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),line=(x,y,X,Y,c,w=1,o=1)=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'" stroke-linecap="round"/>',circle=(x,y,r,c,o=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+o+'"/>',path=(p,c,w=1,o=1)=>'<path d="'+p+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'"/>',label=(x,y,s,c)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="I" font-size="13" fill="'+c+'">'+s+'</text>';
function art(i){
let c=inks[i],drawing='';

  if(i===0){drawing=seq(35,j=>path(seq(161,k=>{
  let t=k/160;return (k?'L':'M')+(10+230*t)+' '+(84+(25+28*Math.sin(pi*t))*Math.sin(7*t+1.9*j/34-.5)+(j-17)*1.18)}),c,1.34,.92))}

  if(i===1){let pts=[[57,35,21],[192,42,24],[108,131,27],[209,115,14],[39,110,13],[121,74,38]];drawing='<defs><radialGradient id="red" cx=".29" cy=".2" r=".86"><stop stop-color="#fffbd4"/><stop offset=".22" stop-color="#ff9353"/><stop offset=".58" stop-color="#ee4d16"/><stop offset=".86" stop-color="#aa2110"/><stop offset="1" stop-color="#661720"/></radialGradient></defs>'+pts.slice(0,5).map(([x,y])=>line(121,74,x,y,c,8)+line(119,72,x-2,y-2,'#ff9659',3)).join('')+pts.map(([x,y,r])=>circle(x,y,r,'url(#red)')).join('')}

  if(i===2){drawing=seq(54,j=>{
  let a=j*pi/27,x=125+65*Math.cos(a),y=82+37*Math.sin(a);return '<ellipse cx="'+x+'" cy="'+y+'" rx="40" ry="23" transform="rotate('+(j*360/54+35)+' '+x+' '+y+')" stroke="'+c+'" stroke-width="1.4" fill="none"/>'})}

  if(i===3){let dna=t=>[125+(t-.5)*199,80+(t-.5)*-75,Math.sin(t*11.4-1.1)*36];drawing=seq(34,j=>{
  let [x,y,a]=dna(j/33);return line(x-a*.38,y-a,x+a*.38,y+a,c,2.5,.75)})+[-1,1].map(k=>path(seq(150,j=>{
  let [x,y,a]=dna(j/149);return(j?'L':'M')+(x+k*a*.38)+' '+(y+k*a)}),c,6)).join('')+seq(34,j=>{
  let [x,y,a]=dna(j/33);return circle(x-a*.38,y-a,4.3,c)+circle(x+a*.38,y+a,4.3,c)})}
return '<svg class="art" viewBox="0 0 250 165" aria-hidden="true">'+drawing+'</svg>'}

let disposePendulum = () => {};
function mountPendulum() {
  const el = selector => document.querySelector(selector);
  const xy=(a,r)=>[315+Math.sin(a)*r,46+Math.cos(a)*r],arc=(r,a,b)=>'M'+xy(a,r).join(' ')+' A'+r+' '+r+' 0 0 0 '+xy(b,r).join(' ');

  el('#ticks').innerHTML=[106,193,299].map(r=>path(arc(r,-1.1,1.1),'#86c5fc',1,.23)).join('')+seq(121,j=>{let a=(j-60)*pi/180;return line(...xy(a,300),...xy(a,j%10?305:314),'#a2d5ff',j%10?1:2,j % 10 ? .42 : .9)})+seq(7,j=>{let v=20*(j-3);return label(...xy(v*pi/180,336),v+'°','#abcaeb')})+[-1,1].map(k=>line(315,46,...xy(k*pi/3,300),'#9ad9ff',1,.35)).join('');

  const range = el("#rope"), run = el("#run"), swing = el("#swing");
  const angle = Math.PI / 4;
  const fmt = new Intl.NumberFormat(lang === "pt" ? "pt-PT" : "en", {minimumFractionDigits:2, maximumFractionDigits:2});
  let length, period, frame, previous, phase = 0, playing = false, visible = true;
  // Finite-amplitude period for a 45° release, using the elliptic integral series.
  const m = Math.sin(angle / 2) ** 2;
  const factor = 2 * Math.PI * (1 + m/4 + 9*m*m/64 + 25*m**3/256 + 1225*m**4/16384);
  const theta = p => angle*Math.cos(p) + angle**3*(Math.cos(p)-Math.cos(3*p))/192;
  swing.innerHTML = '<path id="trace" stroke="#77d9ff" fill="none" opacity=".6" stroke-width="2"/>' +
    seq(12,j=>circle(0,0,8+j*1.75,'#68b5ff',.028+j*.014)) +
    line(315,46,315,46,'url(#wire)',2.6) + '<g>' + circle(0,0,80,'url(#glow)') +
    circle(0,0,37,'url(#gold)') + circle(-13,-16,6,'white',.46) + '</g>';
  const trail=swing.querySelectorAll(':scope > circle'), wire=swing.querySelector('line'), bob=swing.querySelector('g');
  function draw() {
    const r = 230*length, [x,y] = xy(theta(phase),r);
    wire.setAttribute('x2',x); wire.setAttribute('y2',y);
    bob.setAttribute("transform","translate("+x+" "+y+")");
    trail.forEach((node,j)=>{
      const [cx,cy] = xy(theta(phase-(12-j)*.12),r);
      node.setAttribute("cx",cx); node.setAttribute("cy",cy);
    });
  }
  function update() {
    length = Number(range.value);
    period = factor * Math.sqrt(length/9.81);
    el("#trace").setAttribute("d",arc(230*length,-angle,angle));
    el("#len").textContent = fmt.format(length)+" m";
    range.setAttribute("aria-valuetext",el("#len").textContent);
    el("#period").textContent = fmt.format(period)+" s";
    draw();
  }
  function tick(now) {
    phase += Math.min(100,now-previous)*.001*2*pi/period;
    previous = now;
    draw();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if(playing && visible && !document.hidden){
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function setPlaying(value){
    playing = value;
    run.innerHTML = playing ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>' : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3v18l15-9z"/></svg>';
    run.setAttribute("aria-label", playing ? t("Pausar pêndulo","Pause pendulum") : t("Iniciar pêndulo","Start pendulum"));
    sync();
  }
  run.onclick = () => setPlaying(!playing);
  range.oninput = update;
  el("#reset").onclick = () => {phase=0; range.value="1"; update(); setPlaying(false)};
  update();
  setPlaying(false);
  const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
  observer.observe(swing.ownerSVGElement);
  document.addEventListener("visibilitychange",sync);
  disposePendulum = () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    document.removeEventListener("visibilitychange",sync);
  };
}

function renderInstallerSafety() {
  return `<section class="wrap installer-safety" id="windows-safety" aria-label="${t("Ajuda para Windows","Windows help")}">
    <details class="guide"><summary>${t("Como verificar o ficheiro no Windows","How to check your file on Windows")}<span aria-hidden="true">+</span></summary>
    <div class="safety-grid"><div class="safety-copy">
    <h3>${t("Antes de abrir o ficheiro","Before opening the file")}</h3>
    <ol>
      <li>${t("Confirma que iniciaste a transferência em","Check that you started the download at")} <code>simlab.danielpro.dev</code>.</li>
      <li>${t("Confere o nome e a versão em «Detalhes do ficheiro e SHA256». Um aviso de transferência pouco frequente, por si só, não garante a segurança do ficheiro.","Check the name and version under “File details and SHA256”. An uncommon download notice alone does not establish that the file is safe.")}</li>
      <li>${t("Compara o SHA-256 do ficheiro com o da opção escolhida. Mantém as protecções activas.","Compare the file’s SHA-256 with the value for your selected download. Keep protections enabled.")}</li>
    </ol>
  <p class="safety-stop">${t("Se não puder verificar a origem ou o ficheiro, o SHA-256 for diferente ou houver um aviso de perigo, de malware ou um bloqueio por política ou pelo administrador, não prossiga nem execute. Mantenha as protecções activas.", "If you cannot verify the source or file, the SHA-256 differs, or there is an unsafe-file or malware warning or a policy or administrator block, stop and do not run the file. Keep protections enabled.")}</p>
  <details class="safety-hashes"><summary>${t("Comparar SHA-256 no PowerShell", "Compare SHA-256 in PowerShell")}</summary><p>${t("Na pasta onde guardaste o ficheiro, executa o comando correspondente. Compara todos os caracteres do resultado com a referência. Um hash igual confirma integridade, não segurança nem identidade do editor.", "In the folder where you saved the file, run the corresponding command. Compare every character of the result with the reference. A matching hash confirms integrity, not safety or publisher identity.")}</p>
  ${["setup", "portable"].map((key) => `<div class="safety-hash"><strong>${downloads[key].filename}</strong><code>Get-FileHash -LiteralPath '.\\${downloads[key].filename}' -Algorithm SHA256</code><code>${downloads[key].sha256}</code></div>`).join("")}</details>
  <p class="safety-contact"><a href="https://danielpro.dev">${t("Contactar o programador →", "Contact the developer →")}</a></p></div>
  <figure class="safety-visual"><video id="safety-video" controls muted loop playsinline preload="none" width="960" height="540" poster="/assets/install-guide/install-guide-en-light-v5-poster.webp" aria-label="${t("Ilustração: verificar um instalador Windows", "Illustration: checking a Windows installer")}"><source src="/assets/install-guide/install-guide-en-light-v5.mp4" type="video/mp4"></video><figcaption>${t("Simulação sem som: guardar no Microsoft Edge e verificar o SHA-256 antes de executar.", "Silent simulation: saving in Microsoft Edge and checking the SHA-256 before running.")}</figcaption></figure>
    </div></details></section>`;
}
let safetyCleanup = () => {};
function render() {
  disposePendulum();
  safetyCleanup();
  motionCleanup();
  cardObserver?.disconnect();
  document.documentElement.lang = lang === "pt" ? "pt-MZ" : "en";
  document.title = t(
    "SimLab — A ciência em movimento",
    "SimLab — Science in motion",
  );
  document.querySelector('meta[name="description"]').content = t(
    "Explora Física, Química, Matemática e Biologia com o SimLab. 89 experiências, incluindo o Estúdio de criação. Disponível para Windows e Linux. Funciona sem internet.",
    "Explore Physics, Chemistry, Mathematics and Biology with SimLab. 89 experiences, including the creation Studio. Available for Windows and Linux. Works offline.",
  );
  document.querySelector("#app").innerHTML = `
 <a class="skip" href="#main">${t("Saltar para o conteúdo", "Skip to content")}</a>
 <header><a class="brand" href="#" aria-label="SimLab"><img src="/assets/mark.svg" width="40" height="40" alt=""><span>SimLab</span></a><nav id="primary-nav" aria-label="${t("Navegação principal", "Main navigation")}"><a href="#explorar">${t("Catálogo", "Catalogue")}</a><a href="#experiencia">${t("Galeria", "Gallery")}</a><a href="#estudio">${t("Estúdio","Studio")}</a><a href="#perguntas">${t("Perguntas", "Questions")}</a></nav><div class="header-actions"><button id="language" aria-label="${t("Switch to English", "Mudar para português")}" class="language">${icon("globe")} ${lang === "pt" ? "EN" : "PT"}</button><button id="theme" class="language" type="button"></button><a class="button small" href="#download">${t("Obter o SimLab", "Get SimLab")} ${icon("arrow-up-right")}</a><button class="menu" type="button" aria-controls="primary-nav" aria-expanded="false" aria-label="${t("Abrir menu", "Open menu")}">${icon("menu")}</button></div></header>
<main id="main" tabindex="-1">
<section class="hero wrap">
  <div class="hero-copy">
    <div class="eyebrow"><i></i> ${t("Laboratório virtual","Virtual laboratory")} &nbsp; / &nbsp; 2D + 3D</div>
    <h1>${t("A ciência em<br><span>movimento.</span>","Science in<br><span>motion.</span>")}</h1>
    <p>${t("Encurta o fio do pêndulo e observa o que muda. No SimLab tens 89 experiências para explorar, mesmo sem internet.","Shorten the pendulum string and see what changes. Explore 89 experiences in SimLab, even offline.")}</p>
    <div class="hero-buttons"><a class="button" href="#download">${icon("download")} ${t("Obter o SimLab","Get SimLab")}</a><a class="text-link" href="#explorar">${t("Ver catálogo","View catalogue")} ${icon("arrow-right")}</a></div>
    <div class="hero-note">${icon("wifi-off")} ${t("Windows e Linux · Português e inglês","Windows and Linux · Portuguese and English")}</div>
  </div>
  <div class="hero-lab">
    <div class="lab-heading"><h2>${t("Pêndulo simples","Simple pendulum")}</h2><span>${t("Demonstração","Live demo")}</span></div>
    <svg class="orb" viewBox="0 0 630 405" aria-label="${t("Pêndulo simples em movimento", "Simple pendulum in motion")}" role="img">
<defs><pattern id="points" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r=".95" fill="#9bccff" opacity=".36"/></pattern>
<radialGradient id="gold" cx=".34" cy=".22" r=".79"><stop stop-color="#fffde3"/><stop offset=".15" stop-color="#ffe995"/><stop offset=".46" stop-color="#ffca3c"/><stop offset=".8" stop-color="#df7622"/><stop offset=".94" stop-color="#9a4420"/><stop offset="1" stop-color="#ffb95c"/></radialGradient><radialGradient id="glow"><stop stop-color="#ffb933" stop-opacity=".48"/><stop offset="1" stop-color="#ff9c0a" stop-opacity="0"/></radialGradient>
<linearGradient id="wire"><stop stop-color="#b7e1ff"/><stop offset="1" stop-color="#fff1b4"/></linearGradient></defs>
<rect width="630" height="405" fill="url(#points)"/>
<g id="ticks"></g><path d="M315 46V379" stroke="#a1c9ff" stroke-opacity=".68" stroke-dasharray="5 6"/><g id="swing"></g>
<rect x="254" y="28" width="122" height="5" rx="2" fill="#9fc5f0"/><path d="M298 33H332L323 52H307Z" fill="#89aacd"/><circle cx="315" cy="46" r="8" fill="#0e2036" stroke="#e4f1ff" stroke-width="2"/><circle cx="315" cy="46" r="2" fill="#fff"/></svg>
    <div class="controls">
      <button id="run" type="button"></button>
      <label>${t("Comprimento do fio","String length")} <b id="len"></b><input id="rope" aria-label="${t('Comprimento do fio','String length')}" type="range" min=".40" max="1.20" step=".05" value="1"></label>
      <div class="time">${t("Período","Period")}<strong id="period"></strong></div>
      <button id="reset" aria-label="${t('Repor pêndulo','Reset pendulum')}" type="button"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><path d="M4 4v6h6M4 10a8 8 0 1 1 1 7"/></svg></button>
    </div>
  </div>
</section>
<div class="subject-strip wrap">${Object.entries(cats).map(([key,c])=>`<button data-quick="${key}" class="${key}">${icon(c[2])} ${t(c[0],c[1])} <span>${catalogue.filter(x=>x.cat===key).length}</span></button>`).join("")}</div>
<section id="explorar" class="atlas section">
  <div class="wrap">
    <div class="atlas-head">
      <div class="eyebrow">01 &nbsp; / &nbsp; ${t("Catálogo","Catalogue")}</div>
      <h2>${t("O que queres <em>investigar?</em>","What will you <em>explore?</em>")}</h2>
      <p>${t("89 experiências em quatro disciplinas, incluindo o Estúdio de criação.","89 experiences across four subjects, including the creation Studio.")}</p>
      <form class="search">${icon("search")}<input id="search" type="search" placeholder="${t("Pesquisa por tema, como luz ou ADN","Search for a topic, like light or DNA")}" aria-label="${t("Pesquisar experiências","Search experiences")}"><button aria-label="${t("Ver resultados","Show results")}">${icon("arrow-right")}</button></form>
    </div>
    <div class="subject-grid">${Object.entries(cats).map(([key,c],i)=>
      `<button class="subject ${key}" data-subject="${key}">
        <span class="subject-top">0${i+1} ${icon("arrow-up-right")}</span>${art(i)}
        <strong>${t(c[0],c[1])}</strong>
        <span>${catalogue.filter(x=>x.cat===key).length} ${t("experiências","experiences")}</span>
      </button>`).join("")}
    </div>
    <div class="catalogue" id="catalogue" tabindex="-1">
      <div class="filters" role="group" aria-label="${t("Filtrar por área","Filter by area")}">
        <button data-filter="all" aria-pressed="true">${t("Todas","All")}</button>
        ${Object.entries(cats).map(([k,c])=>`<button data-filter="${k}" aria-pressed="false">${t(c[0],c[1])}</button>`).join("")}
      </div>
      <p id="result-count" aria-live="polite"></p><div id="results"></div>
      <button id="show-all" aria-controls="results" aria-expanded="false" class="text-link"></button>
      <p class="catalogue-note">${t("As experiências do catálogo abrem na aplicação para computador.","Catalogue experiences open in the desktop app.")}</p>
    </div>
  </div>
</section>
<section class="experience section" id="experiencia"><div class="wrap">
  <div class="eyebrow">02 &nbsp; / &nbsp; ${t("Dentro do SimLab","Inside SimLab")}</div>
  <div class="preview-grid">
    <div class="gallery-aside">
      <h2>${t("Vê a ciência <em>de perto.</em>","Take a <em>closer look.</em>")}</h2>
      <p>${t("Escolhe uma experiência. Clica na imagem para ampliar a captura real da aplicação.","Choose an experience. Click the image to enlarge the actual screenshot from the app.")}</p>
      <div class="gallery-controls" role="group" aria-label="${t("Imagens da aplicação","Application images")}">${[
   ["cell-3d", "Explorador da célula", "Cell explorer"],
   ["molecule-3d", "Moléculas em 3D", "Molecules in 3D"],
   ["projectile", "Lançamento de projécteis", "Projectile motion"],
   ["function-grapher", "Gráficos de funções", "Function graphs"],
   ["dna-3d", "Dupla hélice de ADN", "DNA double helix"],
      ].map(([id,pt,en],i)=>`<button data-preview="${id}" aria-pressed="${i===0}">${t(pt,en)}${icon("arrow-up-right")}</button>`).join("")}</div>
      <button id="gallery-motion" type="button"></button>
    </div>
    <figure class="preview-main lab-feature">
      <img data-capture="cell-3d" src="${captureSrc('cell-3d')}" width="2512" height="1774" loading="lazy" alt="${t('Explorador da célula em 3D','3D cell explorer')}">
      <figcaption><span>${t("Explorador da célula","Cell explorer")}</span><span>${t("Consegues localizar o núcleo e as mitocôndrias?","Can you locate the nucleus and mitochondria?")}</span></figcaption>
    </figure>
  </div>
  <details class="motion-demo"><summary>${t("Ver o ADN em movimento", "Watch DNA in motion")}</summary><video data-demo="dna-3d" controls playsinline preload="none" poster="${captureSrc("dna-3d")}" aria-label="${t("Rotação real da dupla hélice de ADN", "Actual rotation of the DNA double helix")}"></video><p>${t("Rotação por arrasto no renderizador oficial da aplicação. Sem som.", "Drag rotation in the official application renderer. No audio.")}</p></details>
</div></section>
<section class="studio section" id="estudio"><div class="wrap studio-layout">
  <div>
    <div class="eyebrow">03 &nbsp; / &nbsp; ${t("Estúdio de criação","Creation Studio")}</div>
    <h2>${t("E se a experiência <em>fosse tua?</em>","What if you <em>built it?</em>")}</h2>
    <p>${t("Monta um circuito, desenha uma parábola ou simula o movimento na Lua. Ajusta as variáveis e observa o que muda.","Build a circuit, draw a parabola or simulate motion on the Moon. Change the variables and observe the results.")}</p>
    <ul><li>${icon("play")} ${t("Pausa e avança passo a passo.","Pause and advance step by step.")}</li>
    <li>${icon("wifi-off")} ${t("Guarda o ficheiro .simlab e retoma a experiência sem internet.","Save a .simlab file and continue offline.")}</li></ul>
    <a class="button" href="#download">${t("Obter o SimLab","Get SimLab")} ${icon("arrow-right")}</a>
  </div>
  <figure><video data-demo="studio" muted loop controls playsinline preload="none" poster="${captureSrc("studio")}" aria-label="${t("Cinco exemplos reais do Estúdio: circuito, química, função quadrática, fotossíntese e movimento lunar", "Five real Studio examples: circuit, chemistry, quadratic function, photosynthesis and lunar motion")}"></video>
    <figcaption>${t("Cinco exemplos no Estúdio · Gravação da aplicação, sem som","Five Studio examples · Silent recording of the app")}</figcaption></figure>
</div></section>
<section id="download" class="download-section section">
  <div class="wrap download-hub">
    <div class="eyebrow">04 &nbsp; / &nbsp; ${t("Transferências","Downloads")}</div>
    <h2>${t("Leva o laboratório <em>contigo.</em>","Take your lab <em>with you.</em>")}</h2>
    <p>${t("Escolhe a versão para o teu computador. Depois da transferência, podes usar o SimLab sem internet.","Choose a version for your computer. Once downloaded, SimLab works offline.")}</p>
    <div class="download-platforms">${renderDownloads()}</div>
    <div class="download-footnote">${icon("shield-check")}<p>${t("Os ficheiros para Windows não estão assinados digitalmente. Se aparecer um aviso, verifica a origem e o ficheiro antes de o executar.","The Windows files are not digitally signed. If a warning appears, verify the source and file before running it.")}</p></div>
  </div>
</section>
${renderInstallerSafety()}

 <section class="section wrap faq" id="perguntas"><div><div class="eyebrow">05 / ${t("PERGUNTAS", "QUESTIONS")}</div><h2>${t("Antes de <em>começar.</em>", "Before you <em>begin.</em>")}</h2></div><div>${[
   [
     t("Preciso de internet?", "Do I need internet?"),
     t(
       "Só para transferir a aplicação. Depois, as simulações funcionam sem ligação à internet.",
       "Only to download the application. After that, the simulations work without an internet connection.",
     ),
   ],
   [
     t("Posso usar no telemóvel?", "Can I use it on my phone?"),
     t(
       "Este site adapta-se ao telemóvel, mas o SimLab é uma aplicação para computador. Estão disponíveis o instalador e a versão portátil para Windows, e o AppImage para Linux.",
       "This website works on phones, but SimLab is a desktop application. The Windows installer and portable version, and the Linux AppImage, are available.",
     ),
   ],
   [
     t(
       "Qual é a diferença entre as versões para Windows?",
       "How do the Windows versions differ?",
     ),
     t(
       "O instalador instala a aplicação no Windows. A versão portátil abre directamente, sem instalação. Ambas correspondem à versão 1.0.3.",
       "The installer installs the application on Windows. The portable version runs directly without installation. Both are version 1.0.3.",
     ),
   ],
   [
     t(
       "A aplicação também está em inglês?",
       "Is the application also available in English?",
     ),
     t(
       "Sim. A interface e o catálogo estão disponíveis em português e inglês. Podes mudar o idioma na aplicação.",
       "Yes. The interface and catalogue are available in Portuguese and English. You can change the language in the application.",
     ),
   ],
   [
     t("Como posso comunicar um problema?", "How can I report a problem?"),
     t(
       "Contacta o autor através do seu perfil público. Indica a versão, a simulação e os passos que levaram ao problema.",
       "Contact the author through his public profile. Include the version, simulation and steps that led to the problem.",
     ) + ` <a href="https://github.com/danielcodemoz">Danielpro ↗</a>`,
   ],
 ]
   .map(
     ([q, a]) =>
       `<details><summary>${q}<span aria-hidden="true">+</span></summary><p>${a}</p></details>`,
   )
   .join("")}</div></section></main>
<footer><div class="wrap footer-inner">
  <a class="brand" href="#"><img src="/assets/mark.svg" width="36" height="36" alt="">SimLab</a>
  <p>© 2026 <a href="https://danielpro.dev/">Daniel Marcos · DanielPro</a></p>
  <a href="#explorar">${t("Catálogo","Catalogue")}</a>
  <a href="#download">${t("Transferências","Downloads")}</a>
  <a href="#">${t("Topo","Top")} ↑</a>
</div></footer>`;
  mountPendulum();
  document.querySelectorAll("img[data-capture]").forEach((img) => {
    if (img.closest("a")) return;
    const link = document.createElement("a");
    link.className = "capture-link";
    link.target = "_blank";
    link.rel = "noopener";
    link.setAttribute(
      "aria-label",
      t("Abrir captura original: ", "Open original capture: ") + img.alt,
    );
    img.before(link);
    link.append(img);
  });
  document.querySelectorAll("video[data-demo]").forEach((video) => {
    const wrapper = document.createElement("div");
    wrapper.className = "video-player";
    video.before(wrapper);
    wrapper.append(video);
    const play = document.createElement("button");
    play.className = "demo-play";
    play.type = "button";
    play.innerHTML = `${icon("play")} ${t("Reproduzir demonstração", "Play demonstration")}`;
    play.onclick = async (event) => {
      if (!video.hasAttribute("src")) video.src = video.dataset.src;
      video.controls = true;
      if (event.isTrusted && document.activeElement === play) video.focus();
      play.hidden = true;
      try {
        await video.play();
      } catch {
        play.hidden = false;
        if (document.activeElement === video) play.focus();
      }
    };
    wrapper.append(play);
  });
  const dnaDemo = document.querySelector(".motion-demo");
  dnaDemo.addEventListener("toggle", () => {
    if (!dnaDemo.open) dnaDemo.querySelector("video").pause();
  });
  createIcons({ icons });
  applyTheme();
  document.querySelector("#theme").onclick = () => {
    theme = theme === "light" ? "dark" : "light";
    explicitTheme = true;
    try {
      localStorage.setItem("simlab-theme", theme);
    } catch {}
    applyTheme();
  };
  const safetyVideo = document.querySelector("#safety-video");
  const safetyReduced = matchMedia("(prefers-reduced-motion: reduce)");
  let safetyVisible = false;
  let safetyAutoAllowed = true;
  let safetyAutomaticPause = false;
  const safetyStop = () => {
    if (!safetyVideo.paused) {
      safetyAutomaticPause = true;
      safetyVideo.pause();
    }
  };
  const safetyPlayback = () => {
    if (!safetyVisible || document.hidden) safetyStop();
    else if (!safetyReduced.matches && safetyAutoAllowed) {
      safetyVideo.play().catch(() => {});
    }
  };
  const safetyMotionChanged = () => {
    if (safetyReduced.matches) safetyStop();
    else safetyPlayback();
  };
  safetyVideo.addEventListener("pause", () => {
    if (!safetyAutomaticPause) safetyAutoAllowed = false;
    safetyAutomaticPause = false;
  });
  const safetyObserver = new IntersectionObserver(
    ([entry]) => {
      safetyVisible = entry.isIntersecting && entry.intersectionRatio >= 0.4;
      safetyPlayback();
    },
    { threshold: 0.4 },
  );
  safetyObserver.observe(safetyVideo);
  document.addEventListener("visibilitychange", safetyPlayback);
  safetyReduced.addEventListener("change", safetyMotionChanged);
  safetyCleanup = () => {
    safetyObserver.disconnect();
    safetyVideo.pause();
    document.removeEventListener("visibilitychange", safetyPlayback);
    safetyReduced.removeEventListener("change", safetyMotionChanged);
  };
  document.querySelector("#language").onclick = () => {
    lang = lang === "pt" ? "en" : "pt";
    try {
      localStorage.setItem("simlab-language", lang);
    } catch {}
    render();
    document.querySelector("#language").focus({ preventScroll: true });
  };
  const header = document.querySelector("header");
  const nav = header.querySelector("nav");
  const menu = header.querySelector(".menu");
  const setMenuOpen = (open) => {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute(
      "aria-label",
      open ? t("Fechar menu", "Close menu") : t("Abrir menu", "Open menu"),
    );
    header.classList.toggle("nav-open", open);
  };
  menu.onclick = () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    setMenuOpen(open);
    if (open) nav.querySelector("a").focus();
  };
  header.onkeydown = (event) => {
    if (
      event.key === "Escape" &&
      menu.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      menu.focus();
    }
  };
  nav.onclick = (event) => {
    const link = event.target.closest("a");
    if (!link || menu.getAttribute("aria-expanded") !== "true") return;
    const target = document.getElementById(link.hash.slice(1));
    target.tabIndex = -1;
    setMenuOpen(false);
    target.focus({ preventScroll: true });
  };
  document.querySelector("#search").value = query;
  document.querySelector(".search").onsubmit = event => {
    event.preventDefault();
    document.querySelector("#catalogue").focus({preventScroll:true});
    document.querySelector("#catalogue").scrollIntoView();
  };
  document.querySelectorAll("[data-quick]").forEach(button=>{
    button.onclick = () => document.querySelector('[data-subject="'+button.dataset.quick+'"]').click();
  });
  document.querySelector("#search").oninput = (e) => {
    query = e.target.value;
    expanded = false;
    drawResults();
  };
  document.querySelectorAll("[data-filter]").forEach(
    (b) =>
      (b.onclick = () => {
        filter = b.dataset.filter;
        expanded = false;
        drawResults();
      }),
  );
  document.querySelectorAll("[data-subject]").forEach(
    (b) =>
      (b.onclick = () => {
        filter = b.dataset.subject;
        expanded = false;
        query = document.querySelector("#search").value = "";
        drawResults();
        const catalogueSection = document.querySelector("#catalogue");
        catalogueSection.focus({ preventScroll: true });
        catalogueSection.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
      }),
  );
  document.querySelector("#show-all").onclick = () => {
    expanded = !expanded;
    drawResults();
  };
  drawResults();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const cards = (cardObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-card");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.12 },
    ));
    document
      .querySelectorAll(".platform-card")
      .forEach((card) => cards.observe(card));
  }
  document.querySelectorAll("[data-preview]").forEach(
    (b) =>
      (b.onclick = (event) => {
        if (event) {
          galleryPaused = true;
          updateGalleryToggle();
        }
        document
          .querySelectorAll("[data-preview]")
          .forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        const img = document.querySelector(".preview-main img");
        img.dataset.capture = b.dataset.preview;
        img.src = captureSrc(b.dataset.preview);
        img.closest("a").href = img.src;
        img.alt = t("Captura real: ", "Actual capture: ") + b.textContent;
        img
          .closest("a")
          .setAttribute(
            "aria-label",
            t("Abrir captura original: ", "Open original capture: ") + img.alt,
          );
        document.querySelector(
          ".preview-main figcaption span:first-child",
        ).textContent = b.textContent;
        document.querySelector(
          ".preview-main figcaption span:last-child",
        ).textContent = ({
          "cell-3d": t("Consegues localizar o núcleo e as mitocôndrias?", "Can you locate the nucleus and mitochondria?"),
          "molecule-3d": t("Quantos átomos de hidrogénio se ligam ao oxigénio?", "How many hydrogen atoms bond to oxygen?"),
          "projectile": t("Que forma tem a trajectória da bola?", "What shape does the ball’s path make?"),
          "function-grapher": t("Onde é que a curva cruza os eixos?", "Where does the curve cross the axes?"),
          "dna-3d": t("Como se ligam as duas cadeias de ADN?", "How do the two DNA strands connect?")
        })[b.dataset.preview];
      }),
  );
}
let expanded = false;
function drawResults() {
  const term = normalizeSearch(query);
  document.querySelector(".subject-grid").hidden = !!term;
  document.querySelectorAll("[data-subject]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.subject===filter)));
  const items = searchIndex.filter(
    (entry) =>
      (filter === "all" || entry.cat === filter) &&
      entry.search[lang].includes(term),
  );
  document
    .querySelectorAll("[data-filter]")
    .forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.filter === filter)),
    );
  document.querySelector("#result-count").textContent =
    items.length === 1
      ? t("1 experiência encontrada", "1 experience found")
      : `${items.length} ${t("experiências encontradas", "experiences found")}`;
  document.querySelector("#results").innerHTML = items.length
    ? (expanded ? items : items.slice(0, 8))
        .map(
          (e) =>
            `<article class="result ${e.cat}"><span class="result-icon">${icon(cats[e.cat][2])}</span><div><h3>${escapeHtml(e[lang])}</h3><p>${t(cats[e.cat][0], cats[e.cat][1])} <span>· ${escapeHtml(e.dim)}</span></p></div></article>`,
        )
        .join("")
    : `<p class="empty">${t("Nenhuma experiência encontrada. Tenta outro termo ou outra área.", "No experiences found. Try another term or subject.")}</p>`;
  const b = document.querySelector("#show-all");
  b.hidden = items.length <= 8;
  b.setAttribute("aria-expanded", String(expanded && !b.hidden));
  b.innerHTML =
    (expanded
      ? t("Mostrar menos", "Show less")
      : t("Ver todo o catálogo", "View full catalogue")) + icon("arrow-right");
  createIcons({ icons, root: document.querySelector("#catalogue") });
}
render();
