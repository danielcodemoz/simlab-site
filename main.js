import "./style.css";
import {
  Clock,
  ShieldCheck,
  createIcons,
  Atom,
  FlaskConical,
  Sigma,
  Dna,
  ArrowUpRight,
  ArrowRight,
  Download,
  WifiOff,
  SlidersHorizontal,
  Globe,
  Menu,
  Play,
  Search,
  Sun,
  Moon,
} from "lucide";
import challenges from "./challenges.json";
import catalogue from "./catalogue.json";
import downloads from "./downloads.json";
const icons = {
  ShieldCheck,
  Clock,
  Atom,
  FlaskConical,
  Sigma,
  Dna,
  ArrowUpRight,
  ArrowRight,
  Download,
  WifiOff,
  SlidersHorizontal,
  Globe,
  Menu,
  Play,
  Search,
  Sun,
  Moon,
};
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
let restartGallery = () => {};
const manuallyPausedVideos = new WeakSet();
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
motionPreference.addEventListener("change", () => setupMotion());
function platformIcon(key) {
  return key === "appimage"
    ? '<svg viewBox="0 0 32 32" aria-hidden="true" class="os-icon"><path fill="currentColor" fill-rule="evenodd" d="M16 1C11 1 9 4 9 9c0 4-5 8-6 13l3 1c-2 1-3 3-5 6l10 2 2-2h6l2 2 10-2c-2-3-3-5-5-6l3-1c-1-5-6-9-6-13 0-5-2-8-7-8Zm-3 5a1.5 2 0 1 0 .01 0Zm6 0a1.5 2 0 1 0 .01 0ZM12 11l4-2 4 2-4 3Zm-1 3c-1 2-3 5-3 9 3 0 4 2 5 4h6c1-2 2-4 5-4 0-4-2-7-3-9l-5 3Z"/></svg>'
    : '<svg viewBox="0 0 32 32" aria-hidden="true" class="os-icon"><path fill="currentColor" d="M2 5 14 3v12H2Zm14-2 14-2v14H16ZM2 17h12v12L2 27Zm14 0h14v14l-14-2Z"/></svg>';
}
function setupMotion() {
  motionCleanup();
  const gallery = document.querySelector(".preview-main");
  const toggle = document.querySelector("#gallery-motion");
  if (!gallery || !toggle) return;
  let visible = false;
  let timer;
  const reduced = motionPreference.matches;
  const buttons = [...document.querySelectorAll("[data-preview]")];
  const updateGalleryToggle = () => {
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
  const advance = () => {
    const index = buttons.findIndex(b => b.getAttribute("aria-pressed") === "true");
    buttons[(index + 1) % buttons.length].onclick();
  };
  // Give each slide a full two seconds, even on entry or manual selection.
  restartGallery = () => {
    clearInterval(timer);
    if (visible && !reduced && !galleryPaused && !document.hidden) {
      timer = setInterval(advance, 2000);
    }
  };
  updateGalleryToggle();
  toggle.onclick = () => {
    galleryPaused = !galleryPaused;
    updateGalleryToggle();
    restartGallery();
  };
  const galleryObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting && entry.intersectionRatio >= 0.3;
    restartGallery();
  }, { threshold: 0.3 });
  galleryObserver.observe(gallery);
  document.addEventListener("visibilitychange", restartGallery);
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
    document.removeEventListener("visibilitychange", restartGallery);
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
  let length, period, frame, previous, phase = 0, playing = false, visible = false;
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
    syncReel();
    if(playing && clip < 0 && visibleNow()){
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
  // Count only visible pendulum time. Direct manipulation pins the experiment.
  const lab = el("#pendulo"), switcher = el("#reel-mode"), title = lab.querySelector("h2");
  const pendulumTitle = title.textContent, controls = lab.querySelector(".controls");
  const reel = el("#reel"), film = reel.querySelector("video");
  const clips = [["dna-3d", t("ADN em 3D", "3D DNA")], ["studio", t("Estúdio", "Studio")]];
  let timer, started = 0, remaining = 3000, clip = -1, disposed = false;
  let auto = !motionPreference.matches && location.hash !== "#pendulo";
  const visibleNow = () => !disposed && visible && !document.hidden;
  function cancelTimer() {
    if (!timer) return;
    remaining = Math.max(0, remaining - (performance.now() - started));
    clearTimeout(timer);
    timer = null;
  }
  function show(next) {
    cancelTimer();
    film.pause();
    clip = next;
    const watching = clip >= 0;
    lab.classList.toggle("watching", watching);
    controls.inert = watching;
    swing.ownerSVGElement.setAttribute("aria-hidden", String(watching));
    reel.hidden = !watching;
    title.textContent = watching ? clips[clip][1] : pendulumTitle;
    if (watching) {
      const id = clips[clip][0];
      film.poster = captureSrc(id);
      film.src = "/assets/video/" + id + "-" + lang + "-" + theme + ".mp4";
      film.muted = true;
      film.setAttribute("aria-label", title.textContent);
    } else remaining = 3000;
    switcher.textContent = auto ? t("Só pêndulo","Pendulum only") : t("Ver sequência","Play sequence");
    switcher.setAttribute("aria-pressed", String(!auto));
    sync();
  }
  function manual() {
    if (!auto) return;
    auto = false;
    show(-1);
  }
  function syncReel() {
    cancelTimer();
    if (!visibleNow() || !auto) { film.pause(); return; }
    if (clip < 0) {
      started = performance.now();
      timer = setTimeout(() => show(0), remaining);
    } else {
      const source = film.src;
      film.play().catch(err => {
        if (err.name !== "AbortError" && visibleNow() && film.src === source && clip >= 0) manual();
      });
    }
  }
  film.onended = () => show(clip + 1 < clips.length ? clip + 1 : -1);
  film.onerror = () => { if (!disposed && clip >= 0) manual(); };
  switcher.onclick = () => {
    if (auto) { manual(); return; }
    auto = true;
    setPlaying(true);
    show(-1);
  };
  const onAnchor = event => { if (event.target.closest('a[href="#pendulo"]')) manual(); };
  document.addEventListener("click", onAnchor);
  controls.addEventListener("focusin", manual);
  controls.addEventListener("pointerdown", manual);
  run.onclick = () => { manual(); setPlaying(!playing); };
  range.oninput = () => { manual(); update(); };
  el("#reset").onclick = () => {manual(); phase=0; range.value="1"; update(); setPlaying(false)};
  update();
  const followMotion = () => {
    auto = !motionPreference.matches && location.hash !== "#pendulo";
    show(-1);
    setPlaying(!motionPreference.matches);
  };
  followMotion();
  motionPreference.addEventListener("change", followMotion);
  const observer = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
  observer.observe(lab);
  document.addEventListener("visibilitychange",sync);
  disposePendulum = () => {
    disposed = true;
    cancelTimer();
    document.removeEventListener("click", onAnchor);
    film.onended = film.onerror = null;
    film.pause();
    motionPreference.removeEventListener("change", followMotion);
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
  <div class="hero-lab" id="pendulo">
    <div class="lab-heading"><h2>${t("Pêndulo simples","Simple pendulum")}</h2><button id="reel-mode" type="button"></button></div>
    <div class="lab-stage">
    <div id="reel" hidden><video muted playsinline preload="none"></video></div>
    <svg class="orb" viewBox="0 0 630 405" aria-label="${t("Pêndulo simples em movimento", "Simple pendulum in motion")}" role="img">
<defs><pattern id="points" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r=".95" fill="#9bccff" opacity=".36"/></pattern>
<radialGradient id="gold" cx=".34" cy=".22" r=".79"><stop stop-color="#fffde3"/><stop offset=".15" stop-color="#ffe995"/><stop offset=".46" stop-color="#ffca3c"/><stop offset=".8" stop-color="#df7622"/><stop offset=".94" stop-color="#9a4420"/><stop offset="1" stop-color="#ffb95c"/></radialGradient><radialGradient id="glow"><stop stop-color="#ffb933" stop-opacity=".48"/><stop offset="1" stop-color="#ff9c0a" stop-opacity="0"/></radialGradient>
<linearGradient id="wire"><stop stop-color="#b7e1ff"/><stop offset="1" stop-color="#fff1b4"/></linearGradient></defs>
<rect width="630" height="405" fill="url(#points)"/>
<g id="ticks"></g><path d="M315 46V379" stroke="#a1c9ff" stroke-opacity=".68" stroke-dasharray="5 6"/><g id="swing"></g>
<rect x="254" y="28" width="122" height="5" rx="2" fill="#9fc5f0"/><path d="M298 33H332L323 52H307Z" fill="#89aacd"/><circle cx="315" cy="46" r="8" fill="#0e2036" stroke="#e4f1ff" stroke-width="2"/><circle cx="315" cy="46" r="2" fill="#fff"/></svg>
    </div>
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
      <p class="catalogue-note">${t("Escolhe uma experiência para resolver um desafio. As simulações completas estão na aplicação.","Choose an experiment for a quick challenge. Full simulations are in the desktop app.")}</p>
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
       "O instalador instala a aplicação no Windows. A versão portátil abre directamente, sem instalação. Ambas correspondem à versão 1.1.1. Nas 82 simulações 2D, usa «Capturar A», altera a experiência e selecciona «Comparar com B» para ver as imagens e medições lado a lado.",
       "The installer installs the application on Windows. The portable version runs directly without installation. Both are version 1.1.1. In all 82 2D simulations, choose “Capture A”, change the experiment and select “Compare with B” to view both images and measurements side by side.",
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
</div></footer>
<dialog id="challenge" aria-labelledby="challenge-title"></dialog>`;
  mountPendulum();
  bindChallenges();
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
        if (event) restartGallery();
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
function bindChallenges() {
  const dialog = document.querySelector("#challenge");
  const results = document.querySelector("#results");
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-dismiss], a[href^='#']")) {
      dialog.close();
    }
  });
  results.addEventListener("click", (event) => {
    const item = event.target.closest("[data-experiment]");
    if (!item) return;
    const entry = searchIndex.find(e => e.id === item.dataset.experiment);
    const { id, cat, dim } = entry;
    const [question, answer] = challenges[id][lang];
    const subject = cats[cat];
    const hasImage = id === "studio" || Array.from(document.querySelectorAll("[data-preview]"))
      .some(b => b.dataset.preview === id);
    const title = escapeHtml(entry[lang]);
    const demo = id === "pendulum"
      ? ["#pendulo", t("Experimentar o pêndulo", "Try the pendulum")]
      : id === "studio" ? ["#estudio", t("Ver o Estúdio", "Watch the studio demo")] : null;
    dialog.className = cat;
    dialog.innerHTML = `<div class="challenge-inner">
      <div class="challenge-top">
        <span>${icon(subject[2])} ${t(subject[0], subject[1])} · ${escapeHtml(dim)}</span>
        <button type="button" data-dismiss autofocus aria-label="${t("Fechar","Close")}">×</button>
      </div>
      <h2 id="challenge-title">${title}</h2>
      ${hasImage ? `<a class="challenge-image" href="${captureSrc(id)}" target="_blank" rel="noopener" aria-label="${t("Ampliar imagem","Enlarge image")}">
        <img data-capture="${id}" src="${captureSrc(id)}" alt="${title}">${icon("arrow-up-right")}</a>` : ""}
      <div class="challenge-question">
        <span>${t("Desafio","Challenge")}</span>
        <p>${escapeHtml(question)}</p>
        <details><summary><span>${t("Ver resposta","Show answer")}</span><span>${t("Ocultar resposta","Hide answer")}</span></summary>
          <p>${escapeHtml(answer)}</p>
        </details>
      </div>
      <div class="challenge-actions">
        ${demo ? `<a class="button" href="${demo[0]}">${demo[1]} ${icon("arrow-right")}</a>` : ""}
        <a class="${demo ? "text-link" : "button"}" href="#download">${t("Obter o SimLab","Get SimLab")} ${icon("download")}</a>
      </div>
    </div>`;
    createIcons({ icons, root: dialog });
    dialog.showModal();
    dialog.scrollTop = 0;
  });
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
            `<button type="button" class="result ${e.cat}" data-experiment="${escapeHtml(e.id)}" aria-haspopup="dialog"><span class="result-icon">${icon(cats[e.cat][2])}</span><span class="result-copy"><strong>${escapeHtml(e[lang])}</strong><small>${t(cats[e.cat][0], cats[e.cat][1])} · ${escapeHtml(e.dim)}</small></span>${icon("arrow-up-right")}</button>`,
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
