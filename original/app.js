{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches||!window.gsap;
if(window.gsap)gsap.registerPlugin(ScrollTrigger);

/* Contenido */
const AREAS=[
 ['Desarrollo','Webs, sistemas internos y conexiones entre programas.','#FFC21A','x...x...x...x...'],
 ['Datos','Inventario, ventas e informes que cuadran.','#FFFFFF','..x...x...x...x.'],
 ['IA aplicada','Solo donde de verdad ahorre trabajo.','#2A3BE8','x..x..x...x..x..'],
 ['Ciberseguridad','Accesos, copias y buenas prácticas en lo que construyo.','#FF7EB0','....x.......x..x']];
const TEMAS=[
 ['Cueros Vélez','2019 a 2022','Desarrollador. Módulos de inventario, facturación, ventas y reportes.','#FFC21A'],
 ['Aulas Amigas','2022 a 2023','Programador full stack. Sitio web, CRM, ERP, app móvil y tienda en línea.','#FF7EB0'],
 ['Cymetria','2025 a 2026','Ingeniero de datos. Disponibilidad y calidad de los datos de la compañía.','#8FD6FF'],
 ['Docencia','2024 y 2026','Programación en la Alianza Francesa e ingeniería de datos en Nodo EAFIT.','#FFFFFF']];

/* 1. El hilo: una sola línea que recorre todo el sitio */
const hilo=$('#hilo'),est={len:0};let L=0,LH=0,tabla=[],trazos=[],listo=false;
function medir(){
 const W=document.documentElement.clientWidth,H=$('main').offsetHeight,g=parseFloat(getComputedStyle($('#sobre-mi')).paddingLeft);
 const top=$('main').getBoundingClientRect().top,m=$('#mono').getBoundingClientRect(),s=m.width/828,gr=Math.max(9,Math.min(30,W*.021));
 const X=u=>(m.left+(u-17)*s).toFixed(1),Y=v=>(m.top-top+(v-37)*s).toFixed(1),A=(r,f,u,v)=>`A${r*s} ${r*s} 0 0 ${f} ${X(u)} ${Y(v)}`;
 const caja=id=>{const r=$(id).getBoundingClientRect();return{a:r.top-top,b:r.bottom-top}};
 const iz=g/2,de=W-g/2,r=Math.min(g/2,46),S=caja('#sobre-mi'),V=caja('#servicios'),T=caja('#trayectoria'),c=$('#correo').getBoundingClientRect();
 const ini=`M${X(40)} ${Y(300)}${A(80,0,200,300)}V${Y(60)}H${X(325)}${A(75,1,325,210)}H${X(200)}H${X(340)}${A(85,1,340,380)}H${X(685)}${A(160,1,685,60)}${A(160,1,798,333)}L${X(735)} ${Y(270)}L${X(845)} ${Y(380)}`;
 const y0=+Y(380),cruce=b=>b-Math.max(44,g*.5);
 const izq=y=>`V${y-r}A${r} ${r} 0 0 1 ${de-r} ${y}H${iz+r}A${r} ${r} 0 0 0 ${iz} ${y+r}`,der=y=>`V${y-r}A${r} ${r} 0 0 0 ${iz+r} ${y}H${de-r}A${r} ${r} 0 0 1 ${de} ${y+r}`;
 const yc=c.top-top+c.height/2,fin=c.left-gr*1.4;
 const d=`${ini}H${de-r}A${r} ${r} 0 0 1 ${de} ${y0+r}${izq(cruce(S.b))}${der(cruce(V.b))}${izq(cruce(T.b))}V${yc-r}A${r} ${r} 0 0 0 ${iz+r} ${yc}H${Math.max(iz+r+1,fin)}`;
 hilo.setAttribute('width',W);hilo.setAttribute('height',H);
 hilo.innerHTML=`<defs><clipPath id="cv"><rect x="0" y="${V.a}" width="${W}" height="${V.b-V.a}"/></clipPath><clipPath id="cr"><path d="M0 0H${W}V${V.a}H0ZM0 ${V.b}H${W}V${H}H0Z"/></clipPath></defs><g clip-path="url(#cr)"><path d="${d}" stroke="#E8361D" stroke-width="${gr}"/></g><g clip-path="url(#cv)"><path d="${d}" stroke="#1B1026" stroke-width="${gr}"/></g>`;
 trazos=$$('g path',hilo);const p=trazos[0];L=p.getTotalLength();
 const aux=document.createElementNS('http://www.w3.org/2000/svg','path');aux.setAttribute('d',ini);LH=aux.getTotalLength();
 tabla=[];let my=0;for(let i=0;i<=700;i++){const l=L*i/700;my=l<LH?0:Math.max(my,p.getPointAtLength(l).y);tabla.push(my)}
 trazos.forEach(t=>t.style.strokeDasharray=L+' '+L);pintar();
}
const pintar=()=>trazos.forEach(t=>t.style.strokeDashoffset=quieto?0:L-est.len);
function meta(){const y=scrollY-$('main').offsetTop+innerHeight*.72;let i=tabla.findIndex(v=>v>y);if(i<0||scrollY+innerHeight>=document.documentElement.scrollHeight-4)i=700;return Math.max(LH,L*i/700)}
const seguir=()=>{if(!quieto&&listo)gsap.to(est,{len:meta(),duration:.55,ease:'power2.out',overwrite:true,onUpdate:pintar})};
medir();
if(!quieto){gsap.to(est,{len:LH,duration:2.2,ease:'power1.inOut',onUpdate:pintar,onComplete(){listo=true;seguir()}});addEventListener('scroll',()=>{if(!listo&&scrollY>80){listo=true}seguir()},{passive:true})}
let ancho=0,alto=0;const ro=new ResizeObserver(()=>{const w=document.documentElement.clientWidth,h=$('main').offsetHeight;if(w===ancho&&h===alto)return;ancho=w;alto=h;medir();if(listo){est.len=meta();pintar()}if(window.ScrollTrigger)ScrollTrigger.refresh()});ro.observe($('main'));

/* 2. Retrato que se arma */
$('#puntos').innerHTML=[0,1,2,3,4].flatMap(f=>[0,1,2,3,4].filter(c=>!(f>2&&c<f-2)).map(c=>`<path d="M${194+c*40} ${404+f*40}h24v24h-24z"/>`)).join('');
$('#areas').innerHTML=AREAS.map((a,i)=>`<li><button data-i="${i}" aria-pressed="false"><i style="background:${a[2]}"></i><b>${a[0]}</b><span>${a[1]}</span></button></li>`).join('');
const pieza=i=>$(`[data-p="${i}"]`),sale=[[-46,-40],[-46,46],[46,-40],[46,46]];
const elegir=n=>$$('#areas button').forEach((b,i)=>{const s=i===n&&b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',s);if(window.gsap)gsap.to(pieza(i).firstElementChild.parentNode,{x:s?sale[i][0]:0,y:s?sale[i][1]:0,duration:quieto?0:.45,ease:'back.out(2.2)',overwrite:'auto'})});
$('#areas').onclick=e=>{const b=e.target.closest('button');if(b){if(arma)arma.progress(1);elegir(+b.dataset.i)}};
let arma=null;
if(!quieto){
 const de={0:[-150,-120,-25],1:[-170,150,20],2:[150,-130,22],3:[160,150,-24],pelo:[40,-190,14],nariz:[0,-60,90],cuerpo:[0,150,0]};
 arma=gsap.timeline({paused:true});const f=innerWidth<820?.3:1;
 for(const k in de)arma.fromTo(pieza(k),{x:de[k][0]*f,y:de[k][1]*f,rotation:de[k][2],transformOrigin:'50% 50%'},{x:0,y:0,rotation:0,duration:1,ease:'power2.inOut'},k==='cuerpo'?0:.08);
 ScrollTrigger.create({trigger:'#cara',start:'top 95%',end:'center 58%',onUpdate:s=>gsap.to(arma,{progress:s.progress,duration:.35,overwrite:true})});
 addEventListener('pointermove',e=>{const r=$('#cara').getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const x=(e.clientX-r.left-r.width/2)/innerWidth*26,y=(e.clientY-r.top-r.height*.33)/innerHeight*26;gsap.to('.ojo',{x,y,duration:.4,overwrite:true})},{passive:true});
}

/* 3. Secuencia */
const pat=AREAS.map(a=>[...a[3]].map(c=>c==='x'));
$('#sec').innerHTML=AREAS.map((a,i)=>`<div class="pista"><span>${a[0]}</span><div class="pasos" role="group" aria-label="${a[0]}">${pat[i].map((v,k)=>`<button data-i="${i}" data-k="${k}" aria-pressed="${v}" aria-label="Paso ${k+1}"></button>`).join('')}</div></div>`).join('');
const celdas=AREAS.map((_,i)=>$$(`#sec [data-i="${i}"]`));
$('#sec').onclick=e=>{const b=e.target.closest('button');if(!b)return;const{i,k}=b.dataset;pat[i][k]=!pat[i][k];b.setAttribute('aria-pressed',pat[i][k])};
let ac=null,sal,ruido,reloj=0,n=0,sig=0,cola=[];
function tono(i,t){
 const g=ac.createGain();g.connect(sal);const cae=(v,s)=>{g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+s)};
 if(i===0){const o=ac.createOscillator();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(46,t+.12);cae(1,.32);o.connect(g);o.start(t);o.stop(t+.34);return}
 const f=ac.createBiquadFilter();f.connect(g);
 if(i===2){f.type='lowpass';f.frequency.setValueAtTime(1800,t);f.frequency.exponentialRampToValueAtTime(300,t+.2);cae(.13,.24);for(const h of[220,261.6,329.6,392]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=h;o.connect(f);o.start(t);o.stop(t+.26)}return}
 const r=ac.createBufferSource();r.buffer=ruido;r.connect(f);
 if(i===1){f.type='highpass';f.frequency.value=8000;cae(.3,.09)}else{f.type='bandpass';f.frequency.value=1500;cae(.7,.17)}
 r.start(t);r.stop(t+.25);
}
const marca=k=>celdas.forEach(c=>c.forEach((b,j)=>b.classList.toggle('ya',j===k)));
function tic(){
 while(sig<ac.currentTime+.14){pat.forEach((p,i)=>p[n]&&tono(i,sig));cola.push([sig,n]);sig+=60/124/4;n=(n+1)%16}
 let u=null;while(cola.length&&cola[0][0]<=ac.currentTime)u=cola.shift();if(u){marca(u[1]);if(u[1]%4===0&&pat[0][u[1]])golpe=1}
}
let golpe=0;
$('#suena').onclick=async()=>{
 const b=$('#suena');
 if(reloj){clearInterval(reloj);reloj=0;cola=[];marca(-1);b.textContent='Que suene';b.setAttribute('aria-pressed','false');return}
 try{
  if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();sal=ac.createGain();sal.gain.value=.5;sal.connect(ac.destination);ruido=ac.createBuffer(1,ac.sampleRate*.3,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  await ac.resume();n=0;sig=ac.currentTime+.05;reloj=setInterval(tic,25);b.textContent='Parar';b.setAttribute('aria-pressed','true');
 }catch(e){b.textContent='Sin sonido aquí'}
};

/* 4. Vinilo en 3D */
$('#temas').innerHTML=TEMAS.map((t,i)=>`<li><button data-i="${i}" aria-pressed="${!i}"><i>A${i+1}</i><b>${t[0]}</b><time>${t[1]}</time><span>${t[2]}</span></button></li>`).join('');
let tema=0;
const poner=i=>{tema=i;$$('#temas button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));dibujarDisco()};
const tex=document.createElement('canvas');tex.width=tex.height=1400;let textura=null;
function dibujarDisco(){
 const c=tex.getContext('2d'),R=700;c.setTransform(1,0,0,1,R,R);c.fillStyle='#1B1026';c.fillRect(-R,-R,2*R,2*R);c.lineJoin='round';
 let r=664;
 TEMAS.forEach((t,b)=>{for(let k=0;k<8;k++){c.beginPath();for(let i=0;i<=720;i++){const a=i/720*2*Math.PI,f=(i/720*16+b*.25)%1,q=r+7*Math.exp(-f*5)*Math.sin(i*1.9);c.lineTo(q*Math.cos(a),q*Math.sin(a))}c.globalAlpha=b===tema?1:.42;c.lineWidth=b===tema?5:3;c.strokeStyle=t[3];c.stroke();r-=12}r-=14});
 c.globalAlpha=1;c.fillStyle='#FF6038';c.beginPath();c.arc(0,0,222,0,7);c.fill();
 c.fillStyle='#1B1026';c.font='900 50px Archivo, Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';
 const s='JHON BYRON QUIROZ, LADO A, 124 BPM, ';[...s].forEach((h,i)=>{c.save();c.rotate(i/s.length*2*Math.PI);c.fillText(h,0,-172);c.restore()});
 c.beginPath();c.arc(0,0,92,0,7);c.fill();c.fillStyle='#B9A5FF';c.beginPath();c.arc(0,0,20,0,7);c.fill();
 if(textura)textura.needsUpdate=true;
}
dibujarDisco();if(document.fonts)document.fonts.ready.then(dibujarDisco);
const vin=$('#vinilo');let visto=false,cuadro=()=>{};
try{
 const T=THREE,ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.outputEncoding=T.sRGBEncoding;vin.append(ren.domElement);
 const esc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,60);cam.position.set(0,8.6,7.6);cam.lookAt(0,-.15,.1);
 esc.add(new T.AmbientLight(0xffffff,.82));const luz=new T.DirectionalLight(0xffffff,.55);luz.position.set(-4,7,2);esc.add(luz);
 textura=new T.CanvasTexture(tex);textura.encoding=T.sRGBEncoding;textura.anisotropy=ren.capabilities.getMaxAnisotropy();
 const lado=new T.MeshStandardMaterial({color:0x0f0817,roughness:.5}),cara=new T.MeshStandardMaterial({map:textura,roughness:.42,metalness:.05});
 const plato=new T.Mesh(new T.CylinderGeometry(3.12,3.12,.2,96),new T.MeshStandardMaterial({color:0xC92A12,roughness:.7}));plato.position.y=-.2;
 const disco=new T.Mesh(new T.CylinderGeometry(3,3,.1,128),[lado,cara,lado]);const grupo=new T.Group();grupo.add(plato,disco);esc.add(grupo);
 const brazo=new T.Group(),mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.35}),neg=new T.MeshStandardMaterial({color:0x1B1026,roughness:.5});
 const base=new T.Mesh(new T.CylinderGeometry(.34,.34,.6,40),neg),tubo=new T.Mesh(new T.CylinderGeometry(.065,.065,3.7,16),mat),cab=new T.Mesh(new T.BoxGeometry(.3,.16,.55),neg);
 tubo.rotation.x=Math.PI/2;tubo.position.set(0,.34,1.85);cab.position.set(0,.24,3.75);brazo.add(base,tubo,cab);brazo.position.set(3.15,.02,-2.35);esc.add(brazo);
 const radio=i=>2.72-i*.47,ang=i=>{const px=3.15,pz=-2.35,D=Math.hypot(px,pz),l=3.8,c=(D*D+l*l-radio(i)**2)/(2*D*l);return Math.atan2(-px,-pz)+Math.acos(Math.max(-1,Math.min(1,c)))};
 brazo.rotation.y=ang(0);let vel=.012,arr=null,antes=scrollY,ult=0;
 const med=()=>{const w=vin.clientWidth;ren.setSize(w,w,false);ren.render(esc,cam)};const rv=new ResizeObserver(med);rv.observe(vin);
 vin.onpointerdown=e=>{arr=e.clientX;vin.setPointerCapture(e.pointerId);vin.style.cursor='grabbing'};
 vin.onpointermove=e=>{if(arr!==null){vel=(e.clientX-arr)*-.006;arr=e.clientX;if(quieto){disco.rotation.y-=vel;ren.render(esc,cam)}}};
 vin.onpointerup=vin.onpointercancel=()=>{arr=null;vin.style.cursor=''};
 cuadro=t=>{const k=Math.min(3,(t-ult)/16.7||1);ult=t;const ds=scrollY-antes;antes=scrollY;if(arr===null)vel+=(.012+Math.min(.09,Math.abs(ds)*.0012)-vel)*.06*k;disco.rotation.y-=vel*k;brazo.rotation.y+=(ang(tema)-brazo.rotation.y)*.08*k;golpe*=.86;grupo.position.y=golpe*.12;ren.render(esc,cam)};
 $('#temas').addEventListener('click',()=>{if(quieto){brazo.rotation.y=ang(tema);ren.render(esc,cam)}});
}catch(e){vin.replaceChildren(tex);vin.classList.add('plano')}
const io=new IntersectionObserver(([e])=>{visto=e.isIntersecting});io.observe(vin);
if(!quieto){const bucle=t=>{requestAnimationFrame(bucle);if(visto)cuadro(t)};requestAnimationFrame(bucle)}
$('#temas').onclick=e=>{const b=e.target.closest('button');if(b)poner(+b.dataset.i)};

/* 5. Contacto */
$('#copiar').onclick=async()=>{const b=$('#copiar');try{await navigator.clipboard.writeText($('#correo').textContent);b.textContent='Copiado'}catch(e){getSelection().selectAllChildren($('#correo'));b.textContent='Correo seleccionado'}setTimeout(()=>b.textContent='Copiar correo',2000)};
}
