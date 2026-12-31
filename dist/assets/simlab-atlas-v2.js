const {createIcons,icons}=(()=>{(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},t=([e,n,r])=>{let i=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(n).forEach(e=>{i.setAttribute(e,String(n[e]))}),r?.length&&r.forEach(e=>{let n=t(e);i.appendChild(n)}),i},n=(n,r={})=>t([`svg`,{...e,...r},n]),r=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),i=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0;return!1},a=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},o=e=>{let t=a(e);return t.charAt(0).toUpperCase()+t.slice(1)},s=e=>Array.from(e.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),c=e=>typeof e==`string`?e:!e||!e.class?``:e.class&&typeof e.class==`string`?e.class.split(` `):e.class&&Array.isArray(e.class)?e.class:``,l=(t,{nameAttr:a,icons:l,attrs:u})=>{let d=t.getAttribute(a);if(d==null)return;let f=l[o(d)];if(!f)return console.warn(`${t.outerHTML} icon name was not found in the provided icons object.`);let p=s(t),m=i(p)?{}:{"aria-hidden":`true`},h={...e,"data-lucide":d,...m,...u,...p},g=c(p),_=c(u),v=r(`lucide`,`lucide-${d}`,...g,..._);v&&Object.assign(h,{class:v});let y=n(f,h);return t.parentNode?.replaceChild(y,t)},u=[[`path`,{d:`M5 12h14`}],[`path`,{d:`m12 5 7 7-7 7`}]],d=[[`path`,{d:`M7 7h10v10`}],[`path`,{d:`M7 17 17 7`}]],f=[[`circle`,{cx:`12`,cy:`12`,r:`1`}],[`path`,{d:`M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z`}],[`path`,{d:`M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z`}]],p=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 6v6l4 2`}]],m=[[`path`,{d:`m10 16 1.5 1.5`}],[`path`,{d:`m14 8-1.5-1.5`}],[`path`,{d:`M15 2c-1.798 1.998-2.518 3.995-2.807 5.993`}],[`path`,{d:`m16.5 10.5 1 1`}],[`path`,{d:`m17 6-2.891-2.891`}],[`path`,{d:`M2 15c6.667-6 13.333 0 20-6`}],[`path`,{d:`m20 9 .891.891`}],[`path`,{d:`M3.109 14.109 4 15`}],[`path`,{d:`m6.5 12.5 1 1`}],[`path`,{d:`m7 18 2.891 2.891`}],[`path`,{d:`M9 22c1.798-1.998 2.518-3.995 2.807-5.993`}]],h=[[`path`,{d:`M12 15V3`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`}],[`path`,{d:`m7 10 5 5 5-5`}]],g=[[`path`,{d:`M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2`}],[`path`,{d:`M6.453 15h11.094`}],[`path`,{d:`M8.5 2h7`}]],_=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`}],[`path`,{d:`M2 12h20`}]],v=[[`path`,{d:`M4 5h16`}],[`path`,{d:`M4 12h16`}],[`path`,{d:`M4 19h16`}]],y=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],ee=[[`path`,{d:`M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z`}]],b=[[`path`,{d:`m21 21-4.34-4.34`}],[`circle`,{cx:`11`,cy:`11`,r:`8`}]],x=[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`}],[`path`,{d:`m9 12 2 2 4-4`}]],S=[[`path`,{d:`M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2`}]],te=[[`path`,{d:`M10 5H3`}],[`path`,{d:`M12 19H3`}],[`path`,{d:`M14 3v4`}],[`path`,{d:`M16 17v4`}],[`path`,{d:`M21 12h-9`}],[`path`,{d:`M21 19h-5`}],[`path`,{d:`M21 5h-7`}],[`path`,{d:`M8 10v4`}],[`path`,{d:`M8 12H3`}]],C=[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]],ne=[[`path`,{d:`M12 20h.01`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`}],[`path`,{d:`M5 12.859a10 10 0 0 1 5.17-2.69`}],[`path`,{d:`M19 12.859a10 10 0 0 0-2.007-1.523`}],[`path`,{d:`M2 8.82a15 15 0 0 1 4.177-2.643`}],[`path`,{d:`M22 8.82a15 15 0 0 0-11.288-3.764`}],[`path`,{d:`m2 2 20 20`}]],w=({icons:e={},nameAttr:t=`data-lucide`,attrs:n={},root:r=document,inTemplates:i}={})=>{if(!Object.values(e).length)throw Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(r===void 0)throw Error("`createIcons()` only works in a browser environment.");if(Array.from(r.querySelectorAll(`[${t}]`)).forEach(r=>l(r,{nameAttr:t,icons:e,attrs:n})),i&&Array.from(r.querySelectorAll(`template`)).forEach(r=>w({icons:e,nameAttr:t,attrs:n,root:r.content,inTemplates:i})),t===`data-lucide`){let t=r.querySelectorAll(`[icon-name]`);t.length>0&&(console.warn(`[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide`),Array.from(t).forEach(t=>l(t,{nameAttr:`icon-name`,icons:e,attrs:n})))}};return {createIcons:w,icons:{ShieldCheck:x,Clock:p,Atom:f,FlaskConical:g,Sigma:S,Dna:m,ArrowUpRight:d,ArrowRight:u,Download:h,WifiOff:ne,SlidersHorizontal:te,Globe:_,Menu:v,Play:ee,Search:b,Sun:C,Moon:y}};})();
const catalogue = [{"id":"projectile","pt":"Lançamento de projécteis","en":"Projectile motion","cat":"physics","dim":"2D"},{"id":"pendulum","pt":"Pêndulo simples","en":"Simple pendulum","cat":"physics","dim":"2D"},{"id":"spring-mass","pt":"Oscilador massa-mola","en":"Mass on a spring","cat":"physics","dim":"2D"},{"id":"inclined-plane","pt":"Plano inclinado","en":"Inclined plane","cat":"physics","dim":"2D"},{"id":"collisions","pt":"Colisões a uma dimensão","en":"Collisions in one dimension","cat":"physics","dim":"2D"},{"id":"circular-motion","pt":"Movimento circular uniforme","en":"Uniform circular motion","cat":"physics","dim":"2D"},{"id":"atwood","pt":"Máquina de Atwood","en":"Atwood machine","cat":"physics","dim":"2D"},{"id":"buoyancy","pt":"Impulsão e densidade","en":"Buoyancy and density","cat":"physics","dim":"2D"},{"id":"heating-curve","pt":"Calor e mudanças de estado","en":"Heat and changes of state","cat":"physics","dim":"2D"},{"id":"ideal-gas","pt":"Gás ideal","en":"Ideal gas","cat":"physics","dim":"2D"},{"id":"waves","pt":"Ondas numa corda","en":"Waves on a string","cat":"physics","dim":"2D"},{"id":"doppler","pt":"Efeito Doppler","en":"Doppler effect","cat":"physics","dim":"2D"},{"id":"refraction","pt":"Refracção e lei de Snell","en":"Refraction and Snell’s law","cat":"physics","dim":"2D"},{"id":"lens","pt":"Lentes delgadas","en":"Thin lenses","cat":"physics","dim":"2D"},{"id":"orbits-3d","pt":"Gravitação e órbitas","en":"Gravity and orbits","cat":"physics","dim":"3D"},{"id":"circuit-builder","pt":"Construtor de circuitos","en":"Circuit builder","cat":"physics","dim":"2D"},{"id":"ohms-law","pt":"Lei de Ohm","en":"Ohm’s law","cat":"physics","dim":"2D"},{"id":"series-circuit","pt":"Circuito em série","en":"Series circuit","cat":"physics","dim":"2D"},{"id":"parallel-circuit","pt":"Circuito em paralelo","en":"Parallel circuit","cat":"physics","dim":"2D"},{"id":"series-parallel","pt":"Associação mista de resistências","en":"Series-parallel resistors","cat":"physics","dim":"2D"},{"id":"switch-lamps","pt":"Interruptores e lâmpadas","en":"Switches and lamps","cat":"physics","dim":"2D"},{"id":"voltage-divider","pt":"Divisor de tensão","en":"Voltage divider","cat":"physics","dim":"2D"},{"id":"potentiometer","pt":"Potenciómetro","en":"Potentiometer","cat":"physics","dim":"2D"},{"id":"wheatstone","pt":"Ponte de Wheatstone","en":"Wheatstone bridge","cat":"physics","dim":"2D"},{"id":"kirchhoff","pt":"Leis de Kirchhoff","en":"Kirchhoff’s laws","cat":"physics","dim":"2D"},{"id":"thevenin","pt":"Equivalente de Thévenin","en":"Thévenin equivalent","cat":"physics","dim":"2D"},{"id":"max-power","pt":"Máxima transferência de potência","en":"Maximum power transfer","cat":"physics","dim":"2D"},{"id":"diode","pt":"Díodo de silício","en":"Silicon diode","cat":"physics","dim":"2D"},{"id":"led","pt":"LED e resistência de proteção","en":"LED and series resistor","cat":"physics","dim":"2D"},{"id":"rc-circuit","pt":"Circuito RC","en":"RC circuit","cat":"physics","dim":"2D"},{"id":"rl-circuit","pt":"Circuito RL","en":"RL circuit","cat":"physics","dim":"2D"},{"id":"rlc-circuit","pt":"Circuito RLC em série","en":"Series RLC circuit","cat":"physics","dim":"2D"},{"id":"capacitor-field","pt":"Campo eléctrico num condensador","en":"Electric field in a capacitor","cat":"physics","dim":"2D"},{"id":"magnetic-field-3d","pt":"Carga num campo magnético","en":"Charge in a magnetic field","cat":"physics","dim":"3D"},{"id":"fractions","pt":"Frações","en":"Fractions","cat":"maths","dim":"2D"},{"id":"function-grapher","pt":"Gráficos de funções","en":"Function grapher","cat":"maths","dim":"2D"},{"id":"linear-function","pt":"Função afim","en":"Linear function","cat":"maths","dim":"2D"},{"id":"quadratic","pt":"Função quadrática","en":"Quadratic function","cat":"maths","dim":"2D"},{"id":"exponential","pt":"Função exponencial e logaritmo","en":"Exponential function and logarithm","cat":"maths","dim":"2D"},{"id":"derivative","pt":"Derivada: da secante à tangente","en":"Derivative: from secant to tangent","cat":"maths","dim":"2D"},{"id":"integral","pt":"Integral e somas de Riemann","en":"Integral and Riemann sums","cat":"maths","dim":"2D"},{"id":"pythagoras","pt":"Teorema de Pitágoras e trigonometria","en":"Pythagoras’ theorem and trigonometry","cat":"maths","dim":"2D"},{"id":"unit-circle","pt":"Círculo trigonométrico","en":"Unit circle","cat":"maths","dim":"2D"},{"id":"vectors","pt":"Vectores no plano","en":"Vectors in the plane","cat":"maths","dim":"2D"},{"id":"transformations","pt":"Transformações geométricas","en":"Geometric transformations","cat":"maths","dim":"2D"},{"id":"polar","pt":"Coordenadas polares","en":"Polar coordinates","cat":"maths","dim":"2D"},{"id":"surface-3d","pt":"Superfícies em 3D","en":"Surfaces in 3D","cat":"maths","dim":"3D"},{"id":"dice","pt":"Probabilidades com moedas e dados","en":"Probability with coins and dice","cat":"maths","dim":"2D"},{"id":"normal-distribution","pt":"Distribuição normal","en":"Normal distribution","cat":"maths","dim":"2D"},{"id":"states-of-matter","pt":"Estados da matéria","en":"States of matter","cat":"chemistry","dim":"2D"},{"id":"boyle","pt":"Lei de Boyle-Mariotte","en":"Boyle’s law","cat":"chemistry","dim":"2D"},{"id":"build-atom","pt":"Construir um átomo","en":"Build an atom","cat":"chemistry","dim":"2D"},{"id":"periodic-table","pt":"Tabela periódica","en":"Periodic table","cat":"chemistry","dim":"2D"},{"id":"molecule-3d","pt":"Moléculas em 3D","en":"Molecules in 3D","cat":"chemistry","dim":"3D"},{"id":"flame-test","pt":"Teste de chama","en":"Flame test","cat":"chemistry","dim":"2D"},{"id":"balancing","pt":"Acertar equações químicas","en":"Balancing chemical equations","cat":"chemistry","dim":"2D"},{"id":"stoichiometry","pt":"Estequiometria e reagente limitante","en":"Stoichiometry and limiting reactant","cat":"chemistry","dim":"2D"},{"id":"reaction-rates","pt":"Velocidade das reacções","en":"Reaction rates","cat":"chemistry","dim":"2D"},{"id":"equilibrium","pt":"Equilíbrio químico","en":"Chemical equilibrium","cat":"chemistry","dim":"2D"},{"id":"precipitation","pt":"Reacções de precipitação","en":"Precipitation reactions","cat":"chemistry","dim":"2D"},{"id":"calorimetry","pt":"Termoquímica e calorimetria","en":"Thermochemistry and calorimetry","cat":"chemistry","dim":"2D"},{"id":"electrochemical-cell","pt":"Pilha electroquímica","en":"Electrochemical cell","cat":"chemistry","dim":"2D"},{"id":"electrolysis","pt":"Eletrólise da água","en":"Electrolysis of water","cat":"chemistry","dim":"2D"},{"id":"ph-scale","pt":"Escala de pH","en":"pH scale","cat":"chemistry","dim":"2D"},{"id":"titration","pt":"Titulação ácido-base","en":"Acid-base titration","cat":"chemistry","dim":"2D"},{"id":"molarity","pt":"Concentração de soluções","en":"Concentration of solutions","cat":"chemistry","dim":"2D"},{"id":"dilution","pt":"Diluição de soluções","en":"Diluting solutions","cat":"chemistry","dim":"2D"},{"id":"cell-3d","pt":"Explorador da célula","en":"Cell explorer","cat":"biology","dim":"3D"},{"id":"osmosis","pt":"Difusão e osmose","en":"Diffusion and osmosis","cat":"biology","dim":"2D"},{"id":"mitosis","pt":"Mitose","en":"Mitosis","cat":"biology","dim":"2D"},{"id":"photosynthesis","pt":"Fotossíntese","en":"Photosynthesis","cat":"biology","dim":"2D"},{"id":"respiration","pt":"Respiração celular","en":"Cellular respiration","cat":"biology","dim":"2D"},{"id":"dna-3d","pt":"Dupla hélice de ADN","en":"DNA double helix","cat":"biology","dim":"3D"},{"id":"punnett","pt":"Hereditariedade: quadro de Punnett","en":"Heredity: Punnett square","cat":"biology","dim":"2D"},{"id":"heart","pt":"Coração e circulação","en":"Heart and circulation","cat":"biology","dim":"2D"},{"id":"predator-prey","pt":"Ecossistema: predador e presa","en":"Ecosystem: predator and prey","cat":"biology","dim":"2D"},{"id":"sandbox","pt":"Caixa de bolas","en":"Ball sandbox","cat":"physics","dim":"2D"},{"id":"inclined-plane-3d","pt":"Plano inclinado em 3D","en":"Inclined plane in 3D","cat":"physics","dim":"3D"},{"id":"geometry-bench","pt":"Bancada de geometria","en":"Geometry bench","cat":"maths","dim":"2D"},{"id":"chemistry-bench","pt":"Bancada de química: ácidos e bases","en":"Chemistry bench: acids and bases","cat":"chemistry","dim":"2D"},{"id":"microscope","pt":"Microscópio","en":"Microscope","cat":"biology","dim":"2D"},{"id":"galton-board","pt":"Tabuleiro de Galton","en":"Galton board","cat":"maths","dim":"2D"},{"id":"data-lab","pt":"Laboratório de dados","en":"Data lab","cat":"maths","dim":"2D"},{"id":"studio","pt":"Estúdio de criação","en":"Creation studio","cat":"physics","dim":"2D"},{"id":"gravity-force","pt":"Força gravítica","en":"Gravitational force","cat":"physics","dim":"2D"},{"id":"wave-interference","pt":"Interferência de ondas","en":"Wave interference","cat":"physics","dim":"2D"},{"id":"radioactive-decay","pt":"Decaimento radioactivo","en":"Radioactive decay","cat":"physics","dim":"2D"},{"id":"skate-park","pt":"Energia no parque de skate","en":"Energy skate park","cat":"physics","dim":"2D"},{"id":"natural-selection","pt":"Selecção natural","en":"Natural selection","cat":"biology","dim":"2D"}];
const downloads = {"version":"1.1.1","status":"available","setup":{"filename":"SimLab-1.1.1-setup.exe","sha256":"26c75d207bd2bcd65d125c68df9efac0570ecf6eb4748dc8fdf2396768724f09","bytes":86588070,"version":"1.1.1","status":"available","url":"https://simlab.danielpro.dev/packages/SimLab-1.1.1-setup.exe","verification":{"source":"windows-linux-build","date":"2026-12-31","size_and_sha256_match":true}},"portable":{"filename":"SimLab-1.1.1-portable.exe","sha256":"60c54ebb895c7c7de52ec4c11d696aa3861a279c8cd827d8f3179487634f6b77","bytes":86384311,"version":"1.1.1","status":"available","url":"https://github.com/danielcodemoz/simlab-site/releases/download/v1.1.1/SimLab-1.1.1-portable.exe","verification":{"source":"windows-linux-build","date":"2026-12-31","size_and_sha256_match":true}},"appimage":{"filename":"SimLab-1.1.1.AppImage","sha256":"befb1194b11bcdc05233e200b4ec6807b5fc820d8c466eccca6189bb5caaee06","bytes":91568769,"version":"1.1.1","status":"available","url":"https://github.com/danielcodemoz/simlab-site/releases/download/v1.1.1/SimLab-1.1.1.AppImage","verification":{"source":"windows-linux-build","date":"2026-12-31","size_and_sha256_match":true}}};
const challenges = {"projectile":{"pt":["Que forma tem a trajectória de uma bola lançada obliquamente?","Sem resistência do ar e com gravidade constante, é uma parábola."],"en":["What path does a ball follow when thrown at an angle?","With constant gravity and no air resistance, it follows a parabola."]},"pendulum":{"pt":["Se o fio ficar quatro vezes mais comprido, o período também quadruplica?","O período duplica. Mantendo o ângulo inicial, é proporcional à raiz quadrada do comprimento."],"en":["If the string is four times longer, does the period quadruple?","It doubles. At the same release angle, the period scales with the square root of the length."]},"spring-mass":{"pt":["O que muda ao prender uma massa maior à mesma mola?","A oscilação fica mais lenta. Uma massa quatro vezes maior duplica o período ideal."],"en":["What changes when a heavier mass is attached to the same spring?","It oscillates more slowly. Four times the mass doubles the ideal period."]},"inclined-plane":{"pt":["Em que rampa ganha mais velocidade por segundo um bloco sem atrito?","Na mais inclinada. Uma parte maior da força gravítica actua ao longo da rampa."],"en":["On which frictionless ramp does a block gain speed faster?","On the steeper one. More of the gravitational force acts along the slope."]},"collisions":{"pt":["Duas bolas iguais colidem de frente. Uma estava parada. E depois?","Numa colisão perfeitamente elástica, trocam de velocidades. A primeira pára e a segunda avança."],"en":["Two identical balls collide head-on. One was at rest. What happens next?","In a perfectly elastic collision they exchange velocities. The first stops and the second moves off."]},"circular-motion":{"pt":["Há aceleração se a rapidez for constante numa circunferência?","Sim. A direcção da velocidade muda e a aceleração aponta para o centro."],"en":["Is there acceleration at constant speed around a circle?","Yes. The direction of motion changes and the acceleration points towards the centre."]},"atwood":{"pt":["Duas massas iguais pendem de uma roldana ideal. Qual desce ao largá-las do repouso?","Nenhuma. Os pesos equilibram-se e a aceleração é nula."],"en":["Two equal masses hang from an ideal pulley. Which falls when released from rest?","Neither. Their weights balance and the acceleration is zero."]},"buoyancy":{"pt":["Porque flutua o gelo na água?","O gelo é menos denso do que a água líquida. A impulsão equilibra o seu peso antes de ficar submerso por completo."],"en":["Why does ice float in water?","Ice is less dense than liquid water. Buoyancy balances its weight before it is fully submerged."]},"heating-curve":{"pt":["Porque fica horizontal parte da curva de aquecimento do gelo puro?","Durante a fusão, a pressão constante, a energia transforma gelo em água sem elevar a temperatura."],"en":["Why is part of the heating curve of pure ice flat?","During melting at constant pressure, energy turns ice into water without raising the temperature."]},"ideal-gas":{"pt":["O que acontece à pressão se a temperatura absoluta duplicar num recipiente rígido e fechado?","Num gás ideal, a pressão duplica porque o volume e a quantidade de gás se mantêm."],"en":["What happens if absolute temperature doubles in a sealed rigid container?","For an ideal gas, pressure doubles because volume and the amount of gas stay fixed."]},"waves":{"pt":["Duplicas a frequência sem alterar a velocidade da onda. E a distância entre cristas?","Fica reduzida a metade. Essa distância é o comprimento de onda."],"en":["Double the frequency without changing wave speed. What happens to the distance between crests?","It halves. This distance is the wavelength."]},"doppler":{"pt":["Quando uma ambulância se aproxima, ouves um som mais agudo ou mais grave?","Mais agudo. As frentes de onda chegam com intervalos menores."],"en":["Does an approaching ambulance sound higher or lower in pitch?","Higher. The wavefronts reach you at shorter intervals."]},"refraction":{"pt":["Para que lado se desvia um raio oblíquo ao entrar do ar na água?","Aproxima-se da normal, a linha perpendicular à superfície."],"en":["Which way does an oblique ray bend as it travels from air into water?","Towards the normal, the line perpendicular to the surface."]},"lens":{"pt":["Onde se encontram os raios paralelos ao eixo de uma lente convergente ideal?","No foco, do outro lado da lente."],"en":["Where do rays parallel to the axis of an ideal converging lens meet?","At the focal point on the other side of the lens."]},"orbits-3d":{"pt":["Qual dos dois satélites em órbita circular do mesmo planeta demora mais a dar uma volta?","O mais distante. Percorre uma órbita maior e move-se mais devagar."],"en":["Which of two satellites in circular orbits around the same planet takes longer to complete one orbit?","The more distant one. Its orbit is larger and its speed is lower."]},"circuit-builder":{"pt":["Uma lâmpada acende se estiver ligada a um só pólo da pilha?","Não. A corrente precisa de um caminho fechado entre os dois pólos."],"en":["Will a bulb light if connected to only one terminal of a battery?","No. Current needs a complete path between both terminals."]},"ohms-law":{"pt":["Que corrente atravessa uma resistência de 3 Ω com uma tensão de 6 V?","2 A. Pela lei de Ohm, divide-se a tensão pela resistência."],"en":["What current flows through a 3 Ω resistor with 6 V across it?","2 A. By Ohm’s law, divide voltage by resistance."]},"series-circuit":{"pt":["Duas resistências em série têm a mesma corrente?","Sim. Há um único caminho para a corrente."],"en":["Do two resistors in series carry the same current?","Yes. There is only one path for current."]},"parallel-circuit":{"pt":["O que têm em comum dois ramos em paralelo?","A tensão é igual nos dois ramos porque estão ligados aos mesmos dois pontos."],"en":["What do two parallel branches have in common?","Both have the same voltage because they connect to the same two points."]},"series-parallel":{"pt":["Dois resistores de 4 Ω em paralelo estão em série com um de 3 Ω. Qual é o total?","5 Ω. O par em paralelo equivale a 2 Ω, aos quais se somam 3 Ω."],"en":["Two 4 Ω resistors in parallel are in series with a 3 Ω resistor. What is the total?","5 Ω. The parallel pair gives 2 Ω, then add 3 Ω."]},"switch-lamps":{"pt":["Se abrires o interruptor de um ramo, a lâmpada do outro ramo em paralelo apaga-se?","Continua acesa se o seu caminho até à fonte permanecer fechado."],"en":["If you open one branch switch, does the bulb in a parallel branch go out?","It stays on if its path to the source is still complete."]},"voltage-divider":{"pt":["Duas resistências iguais dividem 10 V em série. Quanto recebe cada uma?","5 V, sem outra carga ligada ao ponto médio."],"en":["Two identical series resistors divide 10 V. What is the voltage across each?","5 V each, with no additional load connected to the midpoint."]},"potentiometer":{"pt":["O que varia quando deslocas o cursor de um potenciómetro?","Muda a divisão da resistência entre os dois lados do cursor."],"en":["What varies when you move a potentiometer’s wiper?","The way the total resistance is split between the two sides of the wiper."]},"wheatstone":{"pt":["Como reconhecer uma ponte de Wheatstone equilibrada?","A diferença de potencial entre os pontos médios é zero."],"en":["How can you tell a Wheatstone bridge is balanced?","The voltage between its two midpoints is zero."]},"kirchhoff":{"pt":["Entram 3 A num nó e saem 2 A por um ramo. Quanto sai pelo único outro ramo?","1 A. A corrente total que entra é igual à que sai."],"en":["3 A enters a junction and 2 A leaves through one branch. How much leaves through the only other branch?","1 A. Total current entering equals total current leaving."]},"thevenin":{"pt":["Como representar uma rede linear resistiva vista de dois terminais?","Com uma fonte de tensão ideal em série com uma resistência equivalente."],"en":["How can a linear resistive network be represented at two terminals?","By an ideal voltage source in series with an equivalent resistance."]},"max-power":{"pt":["Quando é máxima a potência numa carga resistiva alimentada por uma fonte com resistência interna?","Quando a resistência da carga é igual à resistência interna da fonte."],"en":["When does a resistive load receive maximum power from a source with internal resistance?","When the load resistance equals the internal resistance of the source."]},"diode":{"pt":["O que acontece à corrente num díodo comum ao inverter a polaridade?","Em polarização inversa, antes da ruptura, passa apenas uma pequena corrente de fuga."],"en":["What happens to current when an ordinary diode is reverse-biased?","Below breakdown, only a small leakage current flows."]},"led":{"pt":["Para que serve a resistência em série com um LED?","Limita a corrente que passa pelo LED."],"en":["Why put a resistor in series with an LED?","It limits the current through the LED."]},"rc-circuit":{"pt":["Após uma constante de tempo, até onde carregou um condensador inicialmente vazio?","Atingiu cerca de 63% da tensão final num circuito RC ideal."],"en":["How far has an initially empty capacitor charged after one time constant?","It has reached about 63% of its final voltage in an ideal RC circuit."]},"rl-circuit":{"pt":["Porque não sobe instantaneamente a corrente numa bobina ao aplicar uma tensão constante?","A bobina opõe-se à variação da corrente por indução."],"en":["Why does current through an inductor not rise instantly under a constant applied voltage?","The inductor opposes changes in current through induction."]},"rlc-circuit":{"pt":["O que acontece à corrente na ressonância de um circuito RLC em série?","Para uma tensão de amplitude fixa, a corrente é máxima porque as reactâncias se anulam."],"en":["What happens to current at resonance in a series RLC circuit?","For a fixed voltage amplitude, current peaks because the reactances cancel."]},"capacitor-field":{"pt":["Em que sentido aponta o campo eléctrico entre as placas?","Da placa positiva para a negativa."],"en":["Which way does the electric field point between the plates?","From the positive plate to the negative plate."]},"magnetic-field-3d":{"pt":["Uma carga em movimento paralelo ao campo magnético sofre desvio magnético?","Não. A força magnética é nula nessa direcção."],"en":["Does a charge moving parallel to a magnetic field experience magnetic deflection?","No. The magnetic force is zero in that direction."]},"fractions":{"pt":["Que fracção é maior, 2/3 ou 3/5?","2/3. Com o mesmo denominador, comparamos 10/15 com 9/15."],"en":["Which fraction is greater, 2/3 or 3/5?","2/3. With a common denominator we compare 10/15 and 9/15."]},"function-grapher":{"pt":["Onde cruza o eixo horizontal o gráfico de y = 2x − 6?","Em (3, 0). No eixo horizontal, y é zero."],"en":["Where does the graph of y = 2x − 6 cross the horizontal axis?","At (3, 0). On the horizontal axis, y is zero."]},"linear-function":{"pt":["Se x aumentar uma unidade em y = 3x + 2, quanto aumenta y?","Três unidades. O declive da recta é 3."],"en":["When x increases by one unit in y = 3x + 2, how much does y increase?","Three units. The slope of the line is 3."]},"quadratic":{"pt":["Qual é o ponto mais baixo de y = (x − 2)² + 1?","O vértice (2, 1), onde o termo ao quadrado vale zero."],"en":["What is the lowest point of y = (x − 2)² + 1?","The vertex (2, 1), where the squared term is zero."]},"exponential":{"pt":["Se 2³ = 8, quanto vale o logaritmo de 8 na base 2?","3. O logaritmo indica o expoente necessário para obter 8."],"en":["If 2³ = 8, what is the base-2 logarithm of 8?","3. The logarithm gives the exponent needed to obtain 8."]},"derivative":{"pt":["Qual é o declive da tangente a y = x² em x = 3?","6. A derivada é 2x, que vale 6 nesse ponto."],"en":["What is the slope of the tangent to y = x² at x = 3?","6. The derivative is 2x, which equals 6 at that point."]},"integral":{"pt":["Qual é a área sob y = x entre 0 e 4?","8 unidades quadradas. Forma-se um triângulo com base e altura iguais a 4."],"en":["What is the area under y = x from 0 to 4?","8 square units. It forms a triangle with base and height both equal to 4."]},"pythagoras":{"pt":["Num triângulo rectângulo com catetos de 3 e 4 cm, quanto mede a hipotenusa?","5 cm. A soma dos quadrados dos catetos é 25."],"en":["A right triangle has legs of 3 and 4 cm. How long is its hypotenuse?","5 cm. The sum of the squares of the legs is 25."]},"unit-circle":{"pt":["A que ponto do círculo trigonométrico corresponde um ângulo de 90°?","(0, 1). O cosseno é zero e o seno é um."],"en":["Which point on the unit circle corresponds to an angle of 90°?","(0, 1). The cosine is zero and the sine is one."]},"vectors":{"pt":["Qual é a soma de (2, 3) com (−2, 1)?","(0, 4). Somam-se as componentes de cada eixo."],"en":["What is the sum of (2, 3) and (−2, 1)?","(0, 4). Add the components along each axis."]},"transformations":{"pt":["Onde fica o ponto (3, 2) após reflexão no eixo vertical?","Em (−3, 2). Só muda o sinal da primeira coordenada."],"en":["Where does (3, 2) move after reflection across the vertical axis?","To (−3, 2). Only the sign of the first coordinate changes."]},"polar":{"pt":["Um ponto está a 2 unidades da origem num ângulo de 180°. Quais são as suas coordenadas cartesianas?","(−2, 0). Fica sobre o semieixo negativo de x."],"en":["A point lies 2 units from the origin at 180°. What are its Cartesian coordinates?","(−2, 0). It lies on the negative x-axis."]},"surface-3d":{"pt":["Que curva aparece ao cortar a superfície z = x² + y² pelo plano z = 4?","Uma circunferência de raio 2, pois x² + y² = 4."],"en":["What curve appears when the plane z = 4 cuts the surface z = x² + y²?","A circle of radius 2, since x² + y² = 4."]},"dice":{"pt":["Qual é a probabilidade de sair um número par num dado equilibrado de seis faces?","1/2. Três das seis faces têm números pares."],"en":["What is the chance of rolling an even number on a fair six-sided die?","1/2. Three of its six faces have even numbers."]},"normal-distribution":{"pt":["O que acontece à curva normal quando aumenta o desvio padrão e a média se mantém?","Fica mais larga e mais baixa, com o centro no mesmo lugar."],"en":["What happens to a normal curve when the standard deviation increases but the mean stays fixed?","It becomes wider and lower with the same centre."]},"states-of-matter":{"pt":["Qual dos três estados comuns ocupa todo o volume disponível num recipiente fechado?","O gasoso. As partículas espalham-se por todo o recipiente."],"en":["Which of the three common states fills the available volume of a closed container?","Gas. Its particles spread throughout the container."]},"boyle":{"pt":["Se o volume de uma quantidade fixa de gás ideal cair para metade a temperatura constante, o que ocorre à pressão?","Duplica. O produto da pressão pelo volume mantém-se constante."],"en":["If the volume of a fixed amount of ideal gas halves at constant temperature, what happens to pressure?","It doubles. The product of pressure and volume stays constant."]},"build-atom":{"pt":["Um átomo neutro tem seis protões. Quantos electrões possui?","Seis. As cargas positivas e negativas equilibram-se."],"en":["A neutral atom has six protons. How many electrons does it have?","Six. Positive and negative charges balance."]},"periodic-table":{"pt":["O que indica o número atómico de um elemento?","O número de protões no núcleo de cada átomo desse elemento."],"en":["What does an element’s atomic number tell you?","The number of protons in the nucleus of each atom of that element."]},"molecule-3d":{"pt":["A molécula de água é linear ou angular?","Angular. Os dois átomos de hidrogénio formam um ângulo de cerca de 104,5° com o oxigénio no vértice."],"en":["Is a water molecule straight or bent?","Bent. The two hydrogen atoms form an angle of about 104.5° with oxygen at the vertex."]},"flame-test":{"pt":["Por que razão alguns elementos emitem cores diferentes quando aquecidos?","Cada elemento tem níveis de energia próprios. As transições entre níveis emitem luz de comprimentos de onda característicos."],"en":["Why do some elements emit different colours when heated?","Each element has its own energy levels. Transitions between levels emit light at characteristic wavelengths."]},"balancing":{"pt":["O que deve ser igual nos dois membros de uma equação química acertada?","O número de átomos de cada elemento. Os coeficientes mudam, as fórmulas mantêm-se."],"en":["What must match on both sides of a balanced chemical equation?","The number of atoms of each element. Coefficients change while formulas stay the same."]},"stoichiometry":{"pt":["Como identificas o reagente limitante numa reacção completa?","É o reagente que permite formar a menor quantidade de produto segundo a equação acertada."],"en":["How do you identify the limiting reactant in a complete reaction?","It is the reactant that can form the smallest amount of product according to the balanced equation."]},"reaction-rates":{"pt":["Como se reconhece no gráfico a fase de formação mais rápida de um produto?","Na curva da quantidade de produto em função do tempo, é o trecho de maior declive positivo."],"en":["How do you identify the fastest product formation on a graph?","On a product amount versus time graph, find the steepest positive slope."]},"equilibrium":{"pt":["No equilíbrio químico, as reacções param?","Continuam nos dois sentidos à mesma velocidade. As concentrações permanecem constantes."],"en":["Do reactions stop at chemical equilibrium?","They continue at the same rate in both directions. Concentrations remain constant."]},"precipitation":{"pt":["Que sinal visual pode indicar uma reacção de precipitação?","O aparecimento de um sólido pouco solúvel que pode tornar a mistura turva."],"en":["What visible sign may indicate a precipitation reaction?","A poorly soluble solid appears and can make the mixture cloudy."]},"calorimetry":{"pt":["Com a mesma energia recebida, qual aquece mais, um ou dois litros de água?","Um litro. Sem perdas ou mudanças de estado, a subida de temperatura é o dobro."],"en":["Given the same energy, which warms more, one or two litres of water?","One litre. With no losses or changes of state, its temperature rises twice as much."]},"electrochemical-cell":{"pt":["Em que sentido circulam os electrões no circuito externo de uma pilha?","Do ânodo, onde ocorre oxidação, para o cátodo, onde ocorre redução."],"en":["Which way do electrons travel in the external circuit of a galvanic cell?","From the anode, where oxidation occurs, to the cathode, where reduction occurs."]},"electrolysis":{"pt":["Que transformação de energia ocorre na electrólise?","A energia eléctrica permite uma transformação química que não ocorreria espontaneamente nessas condições."],"en":["What energy conversion occurs in electrolysis?","Electrical energy drives a chemical change that would not occur spontaneously under those conditions."]},"ph-scale":{"pt":["Qual é mais ácida, uma solução de pH 3 ou de pH 5?","A de pH 3. A actividade dos iões de hidrogénio é 100 vezes maior."],"en":["Which is more acidic, a solution at pH 3 or pH 5?","The one at pH 3. Its hydrogen ion activity is 100 times greater."]},"titration":{"pt":["O ponto de equivalência corresponde sempre a pH 7?","Não. Depende da força do ácido e da base envolvidos."],"en":["Is the equivalence point always at pH 7?","No. It depends on the strengths of the acid and base involved."]},"molarity":{"pt":["Que concentração corresponde a 0,5 mol de soluto em 2 L de solução?","0,25 mol/L. Divide-se a quantidade de soluto pelo volume de solução."],"en":["What is the concentration of 0.5 mol of solute in 2 L of solution?","0.25 mol/L. Divide the amount of solute by the volume of solution."]},"dilution":{"pt":["O volume de uma solução triplica sem alterar a quantidade de soluto. E a concentração?","Fica igual a um terço da concentração inicial."],"en":["A solution’s volume triples with the same amount of solute. What happens to concentration?","It falls to one third of its original value."]},"cell-3d":{"pt":["Em que estrutura da célula animal se encontra a maior parte do ADN?","No núcleo. As mitocôndrias também possuem uma pequena quantidade de ADN."],"en":["Where is most of the DNA in an animal cell found?","In the nucleus. Mitochondria also contain a small amount of DNA."]},"osmosis":{"pt":["A água atravessa uma membrana que retém o soluto. Para que lado é o fluxo líquido inicial, a igual pressão?","Para o lado com maior concentração do mesmo soluto."],"en":["Water crosses a membrane that blocks a solute. At equal pressure, which way is the initial net flow?","Towards the side with a higher concentration of the same solute."]},"mitosis":{"pt":["Em que fase da mitose os cromossomas se alinham no centro da célula?","Na metáfase. Na anáfase, as cromátides irmãs separam-se."],"en":["In which phase of mitosis do chromosomes align at the centre of the cell?","Metaphase. Sister chromatids separate in anaphase."]},"photosynthesis":{"pt":["De onde vem o carbono usado pelas plantas para formar açúcares?","Do dióxido de carbono que a planta absorve durante a fotossíntese."],"en":["Where does the carbon in plant sugars come from?","From carbon dioxide taken in during photosynthesis."]},"respiration":{"pt":["As plantas também realizam respiração celular durante o dia?","Sim. As células vivas precisam de energia tanto de dia como de noite."],"en":["Do plants also carry out cellular respiration during the day?","Yes. Living cells need energy both day and night."]},"dna-3d":{"pt":["Que base se liga à adenina na dupla hélice do ADN?","A timina. O outro par habitual é formado por citosina e guanina."],"en":["Which base pairs with adenine in the DNA double helix?","Thymine. The other usual pair is cytosine and guanine."]},"punnett":{"pt":["Num cruzamento Aa × Aa, qual é a probabilidade de obter aa?","1/4. Uma das quatro combinações igualmente prováveis é aa."],"en":["In an Aa × Aa cross, what is the probability of aa?","1/4. One of the four equally likely combinations is aa."]},"heart":{"pt":["Que cavidade do coração envia o sangue para os pulmões?","O ventrículo direito, através da artéria pulmonar."],"en":["Which chamber of the heart sends blood to the lungs?","The right ventricle, through the pulmonary artery."]},"predator-prey":{"pt":["Porque pode o pico de predadores surgir depois do pico de presas?","Há mais alimento disponível, mas o aumento do número de predadores leva tempo."],"en":["Why might predator numbers peak after prey numbers?","More food is available, but the predator population takes time to grow."]},"sandbox":{"pt":["O que muda quando uma bola bate de frente numa parede fixa e ressalta sem perder energia?","A velocidade inverte o sentido e a rapidez mantém-se."],"en":["What changes when a ball hits a fixed wall head-on and bounces without losing energy?","Its direction reverses while its speed stays the same."]},"inclined-plane-3d":{"pt":["Ao rodar apenas o ponto de vista, muda a inclinação real da rampa?","Não. Muda a perspectiva, mas a rampa mantém o ângulo com a horizontal."],"en":["Does moving just the viewpoint change the actual slope of the ramp?","No. The perspective changes, but the angle to the horizontal stays the same."]},"geometry-bench":{"pt":["Se duplicares os lados de um quadrado, o que acontece à área?","Quadruplica. A área é o quadrado da medida do lado."],"en":["What happens to the area of a square if you double its side length?","It quadruples. Area is the square of the side length."]},"chemistry-bench":{"pt":["A 25 °C, como distingues uma solução aquosa ácida de uma básica pelo pH?","A ácida tem pH inferior a 7 e a básica tem pH superior a 7."],"en":["At 25 °C, how can pH distinguish an acidic aqueous solution from a basic one?","An acidic solution has a pH below 7 and a basic one has a pH above 7."]},"microscope":{"pt":["O que acontece ao campo de visão quando aumentas a ampliação da objectiva?","Vês uma área menor da amostra, com os detalhes ampliados."],"en":["What happens to the field of view as objective magnification increases?","You see a smaller area of the specimen with larger details."]},"galton-board":{"pt":["Porque acabam mais bolas no centro de um tabuleiro de Galton simétrico?","Há mais caminhos que levam ao centro do que aos extremos."],"en":["Why do more balls land near the middle of a symmetric Galton board?","More paths lead to the middle than to the edges."]},"data-lab":{"pt":["Qual é a mediana de 2, 4, 6, 8 e 100?","6. É o valor central dos dados ordenados, mesmo com o valor extremo de 100."],"en":["What is the median of 2, 4, 6, 8 and 100?","6. It is the middle value of the ordered data, even with the extreme value of 100."]},"studio":{"pt":["Como podes descobrir qual das variáveis alterou o resultado da tua experiência?","Compara duas versões em que apenas uma variável muda e regista a diferença."],"en":["How can you tell which variable changed your experiment’s outcome?","Compare two versions where only one variable changes and record the difference."]},"gravity-force":{"pt":["E se a distância entre os centros de duas esferas uniformes duplicar?","A força gravítica passa para um quarto, mantendo as mesmas massas."],"en":["What if the distance between the centres of two uniform spheres doubles?","Gravitational force falls to a quarter if their masses stay the same."]},"wave-interference":{"pt":["O que acontece quando duas cristas iguais coincidem numa corda ideal?","Os deslocamentos somam-se. Nesse instante, a altura da crista duplica."],"en":["What happens when two equal crests meet on an ideal string?","Their displacements add. At that instant the crest is twice as high."]},"radioactive-decay":{"pt":["Que fracção de uma população inicial de núcleos instáveis resta, em média, após duas meias-vidas?","Um quarto. Após a primeira resta metade e após a segunda resta metade dessa metade."],"en":["What fraction of unstable nuclei remains on average after two half-lives?","One quarter. Half remains after the first interval and half of that after the second."]},"skate-park":{"pt":["Em que ponto da pista é maior a rapidez de um patinador sem atrito?","No ponto mais baixo, onde a energia potencial gravítica é mínima."],"en":["Where on a frictionless track is a skater moving fastest?","At the lowest point, where gravitational potential energy is lowest."]},"natural-selection":{"pt":["Quando pode uma característica hereditária tornar-se mais comum numa população?","Quando, nesse ambiente, os indivíduos que a possuem deixam em média mais descendentes que a herdam."],"en":["When can an inherited trait become more common in a population?","When individuals with that trait leave more offspring on average that inherit it in that environment."]}};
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
