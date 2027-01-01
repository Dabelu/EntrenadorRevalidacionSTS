{
const $=id=>document.getElementById(id), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const az=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), de=a=>a[az(0,a.length-1)];
const baraja=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=az(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const n=(x,d=1)=>(+x.toFixed(d)).toLocaleString('es-ES');

const TEMAS=[null,['Seguridad aérea','Seguridad'],['Restricciones del espacio aéreo','Espacio'],['Reglamentación de la aviación','Normativa'],['Limitaciones del rendimiento humano','Humanas'],['Procedimientos operacionales','Operación'],['Conocimientos generales del UAS','Sistemas'],['Meteorología','Meteo'],['Rendimiento de vuelo del UAS','Vuelo'],['Mitigación del riesgo en tierra','Tierra'],['Mitigación del riesgo en el aire','Aire']];
// Perfiles de examen: T = primeras materias que entran, n = preguntas, min = minutos
const PERFILES={EX:{T:10,n:52,min:52}};

// ── Preguntas que cambian de datos cada vez ──
const TABLA={30:[10,20],60:[15,30],90:[20,45],120:[25,60]};
const CALC=[
[2151,()=>{const f=de([100,150,200,300,500,1000]);return[`¿Cuántos metros son ${f} ft, aproximadamente?`,n(f*.3)+' m',[n(f*.5)+' m',n(f*.15)+' m',n(f*3)+' m'],`Un pie son unos 0,3 m: ${f} × 0,3 = ${n(f*.3)} m.`,'Temario A1/A3 de AESA, espacio aéreo']}],
[2152,()=>{const t=az(6,18)*50,h=de([30,40,50,60,80,100,120]);return[`El terreno está a ${t} m sobre el nivel del mar y tu dron vuela a ${h} m de altura. ¿Cuál es su altitud?`,t+h+' m',[t-h+' m',h+' m',t+' m'],`La altura se mide desde el terreno y la altitud desde el mar: ${t} + ${h} = ${t+h} m.`,'Temario A1/A3 de AESA, espacio aéreo']}],
[2153,()=>{const f=de([65,85,110,150,195,245]);return[`¿A cuántos pies corresponde el nivel de vuelo ${f}?`,`${f*100} ft`,[`${f*10} ft`,`${f*1000} ft`,`${f} ft`],`El nivel de vuelo se da en cientos de pies: ${f} × 100 = ${f*100} ft.`,'Temario A1/A3 de AESA, espacio aéreo']}],
[3152,()=>{const m=de([90,150,200,249,300,400,600]),cam=m<250&&Math.random()<.6,k=m>=250?0:cam?1:2,o=['Sí, por la masa del dron','Sí, porque puede captar datos personales','No, en este caso no hace falta','Solo si vuelas en ciudad'];
  return[`Vuelas en la categoría abierta un dron de ${m} g ${cam?'con cámara, que no es un juguete':'sin cámara ni micrófono'}. ¿Tienes que registrarte como operador?`,o[k],o.filter((_,i)=>i!=k),'Hay que registrarse con 250 g o más. Por debajo, si lleva un sensor que capta datos personales y no es un juguete.','Rgto. (UE) 2019/947, art. 14']}],
[3153,()=>{const c=az(0,4),a2=Math.random()<.5,s=c<2?0:c==2&&a2?1:2,o=['A1','A2','A3','Ninguna'];return[`Tienes ${a2?'el certificado A2':'solo la formación A1/A3'} y un dron de clase C${c}. ¿Qué subcategoría te deja volar más cerca de la gente?`,o[s],o.filter((_,i)=>i!=s),'C0 y C1 van en A1. El C2 va en A2 si tienes el certificado A2 y, si no, en A3. C3 y C4 van en A3.','UAS.OPEN.020, 030 y 040']}],
[5151,()=>{const t=de([20,24,30,40]),r=de([20,30]);return[`Con el tiempo de hoy la batería da para ${t} minutos y quieres aterrizar con un ${r} % de reserva. ¿En qué minuto debes estar en tierra?`,`Minuto ${n(t*(100-r)/100)}`,[`Minuto ${n(t*r/100)}`,`Minuto ${t}`,`Minuto ${n(t*(100-r)/200)}`],`Puedes gastar el ${100-r} %: ${t} × ${n((100-r)/100)} = ${n(t*(100-r)/100)} minutos.`,'Planificación del vuelo']}],
[6151,()=>{const M=az(88,89)*10,w=az(70,79)*10,r=M-w;return[`La MTOM de tu aeronave es de ${M} g y pesa ${w} g con la batería puesta. ¿Cuánto puede pesar como máximo un accesorio?`,r+' g',[r+50+' g',r-30+' g',w+' g'],`La MTOM incluye todo lo que despega: ${M} − ${w} = ${r} g.`,'Rgto. (UE) 2019/947, art. 2']}],
[7251,()=>{const k=az(6,30);return[`¿Cuántos m/s son ${k} nudos, aproximadamente?`,n(k*.514)+' m/s',[n(k*1.852)+' m/s',n(k*1.2)+' m/s',n(k*.3)+' m/s'],`1 nudo son 0,514 m/s: ${k} × 0,514 ≈ ${n(k*.514)} m/s. Truco: divide entre dos.`,'Temario A2 de AESA, viento']}],
[7253,()=>{const t=de([10,15,20,25,30]),h=de([1,2,3]);return[`Al nivel del mar hay ${t} °C. Con el gradiente estándar, ¿qué temperatura esperas a ${h}.000 m?`,n(t-6.5*h)+' °C',[n(t-2*h)+' °C',n(t-10*h)+' °C',n(t+6.5*h)+' °C'],`Baja 6,5 °C cada 1.000 m: ${t} − ${n(6.5*h)} = ${n(t-6.5*h)} °C.`,'Temario A2 de AESA, atmósfera estándar']}],
[7254,()=>{const p=az(1000,1025),h=de([80,160,240,400,800]);return[`Al nivel del mar hay ${p} hPa. ¿Qué presión esperas a ${h} m de altitud?`,p-h/8+' hPa',[p+h/8+' hPa',p-h/4+' hPa',p+' hPa'],`Cerca del nivel del mar baja 1 hPa cada 8 m: ${h} / 8 = ${h/8}, y ${p} − ${h/8} = ${p-h/8} hPa.`,'Temario A2 de AESA, presión']}],
[7255,()=>{const i=az(1,8),r=['noreste','este','sureste','sur','suroeste','oeste','noroeste','norte'],g=k=>String(((k-1)%8+1)*45).padStart(3,'0')+'°';return[`El viento viene del ${r[i-1]}. ¿Qué dirección lees en el parte?`,g(i),[g(i+4),g(i+2),g(i+6)],`Los grados se cuentan desde el norte en el sentido de las agujas del reloj, e indican de dónde viene el viento: ${r[i-1]}, ${g(i)}.`,'Temario A2 de AESA, viento']}],
[7256,()=>{const t=az(0,1),l=az(1,4),c=az(0,1),v=t*50+l*10+c*5,q=[t&&'un triángulo',l>1?l+' barbas largas':'una barba larga',c&&'una barba corta'].filter(Boolean),s=q.length>1?q.slice(0,-1).join(', ')+' y '+q[q.length-1]:q[0];return[`Una flecha de viento lleva ${s}. ¿Qué velocidad indica?`,v+' nudos',[v+5+' nudos',v+10+' nudos',v+20+' nudos'],`Triángulo 50, barba larga 10 y barba corta 5. En total, ${v} nudos.`,'Temario A2 de AESA, viento']}],
[7351,()=>{const k=az(6,30);return[`¿Cuántos km/h son ${k} nudos, aproximadamente?`,Math.round(k*1.852)+' km/h',[Math.round(k*1.2)+' km/h',Math.round(k*.54)+' km/h',Math.round(k*3.6)+' km/h'],`1 nudo = 1,852 km/h, así que ${k} × 1,852 ≈ ${Math.round(k*1.852)} km/h. Truco: dobla y resta un poco menos del 10 %.`,'Temario STS de AESA, materia 6']}],
[7352,()=>{const v=az(5,16);return[`El anemómetro marca ${v} m/s. ¿Cuántos km/h son?`,n(v*3.6)+' km/h',[n(v*1.852)+' km/h',n(v*2)+' km/h',n(v*6)+' km/h'],`Para pasar de m/s a km/h se multiplica por 3,6: ${v} × 3,6 = ${n(v*3.6)} km/h.`,'Temario STS de AESA, materia 6']}],
[7353,()=>{const c=de([-10,-5,5,10,15,20,25,30,35]),f=c*1.8+32;return[`¿Cuántos grados Fahrenheit son ${c} °C?`,n(f)+' °F',[n(c+32)+' °F',n(c*1.8)+' °F',n(f+9)+' °F'],`°F = °C × 1,8 + 32. Aquí: ${c} × 1,8 + 32 = ${n(f)} °F.`,'Temario STS de AESA, materia 6']}],
[7354,()=>{const c=de([-20,-10,-5,5,10,15,20,25,30]);return[`¿Cuántos kelvin son ${c} °C, redondeando?`,c+273+' K',[273-c+' K',c+237+' K',c+300+' K'],`K = °C + 273 (273,15 exactos): ${c} + 273 = ${c+273} K.`,'Temario STS de AESA, materia 6']}],
[7356,()=>{const h=az(8,18),v=Math.random()<.5,d=v?2:1,f=x=>String(x).padStart(2,'0')+':00';return[`Un TAF empieza a ser válido a las ${f(h)} UTC. ¿Qué hora es en la península en ${v?'julio':'enero'}?`,f(h+d),[f(h),f(h-d),f(h+3-d)],`La península va una hora por delante de UTC en invierno y dos en verano: ${h} + ${d} = ${h+d}.`,'Temario STS de AESA, materia 6']}],
[8251,()=>{const s=de([3,4,6]),ll=Math.random()<.5,u=ll?4.2:3.7,o=ll?3.7:4.2;return[`¿Qué tensión ${ll?'tiene una LiPo de '+s+' celdas en serie cargada del todo':'nominal tiene una LiPo de '+s+' celdas en serie'}?`,n(s*u)+' V',[n(s*o)+' V',n((s+1)*u)+' V',n(s*1.2)+' V'],`En serie se suman las tensiones: ${s} × ${n(u)} = ${n(s*u)} V. La celda da 3,7 V nominales y 4,2 V cargada del todo.`,'Temario A2 de AESA, baterías']}],
[8252,()=>{const q=de([1500,2000,2500,5000]),c=de([10,15,20,30]),a=q*c/1000;return[`Batería de ${q} mAh con una tasa de descarga de ${c}C. ¿Qué corriente máxima puede entregar?`,n(a)+' A',[c+' A',n(a/10,2)+' A',n(a*2)+' A'],`Capacidad en Ah por la tasa C: ${n(q/1000)} × ${c} = ${n(a)} A.`,'Temario A2 de AESA, baterías']}],
[8253,()=>{const s=de([4,6]),p=de([2,3]),q=de([4,5]);return[`Un paquete ${s}S${p}P usa celdas de ${q} Ah. ¿Qué capacidad total tiene?`,p*q+' Ah',[s*q+' Ah',s*p*q+' Ah',q+' Ah'],`La capacidad solo se suma en paralelo: ${p} × ${q} = ${p*q} Ah. Las ${s} en serie suman tensión.`,'Temario A2 de AESA, baterías']}],
[8254,()=>{const q=de([1300,2200,3000,4500,5200]),a=q/1000;return[`Vas a cargar a 1C una LiPo de ${q} mAh. ¿Qué corriente eliges en el cargador?`,n(a)+' A',[n(a*10)+' A',n(a*2)+' A',n(a/2,2)+' A'],`1C es la corriente igual a la capacidad: ${q} mAh = ${n(a)} Ah, así que ${n(a)} A.`,'Temario A2 de AESA, baterías']}],
[8255,()=>{let a,w;do{a=az(10,18);w=az(3,8)}while(a==2*w);const c=Math.random()<.5;return[`Un dron vuela a ${a} m/s respecto al aire, con ${w} m/s de viento ${c?'en contra':'a favor'}. ¿Cuál es su velocidad respecto al suelo?`,(c?a-w:a+w)+' m/s',[(c?a+w:a-w)+' m/s',a+' m/s',w+' m/s'],`Con viento ${c?'en contra se resta':'a favor se suma'}: ${a} ${c?'−':'+'} ${w} = ${c?a-w:a+w} m/s.`,'Conocimientos generales del UAS']}],
[8256,()=>{let m,v,b,o;do{m=az(33,39);v=az(15,22);b=az(4,8);o=[m-v-b,m-v,m-b,v+b]}while(new Set(o).size<4||o[0]<3);const k=x=>n(x/10)+' kg';return[`C2 con una MTOM de ${k(m)}. Pesa ${k(v)} sin batería y la batería ${k(b)}. ¿Cuánta carga útil admite como máximo?`,k(o[0]),o.slice(1).map(k),`La MTOM lo incluye todo: ${n(m/10)} − ${n(v/10)} − ${n(b/10)} = ${k(o[0])}.`,'Temario A2 de AESA, carga útil']}],
[9251,()=>{const h=de([10,15,20,25,40,50,60,80,100]),l=Math.random()<.5,r=Math.max(l?5:30,h);return[`Vuelas en A2 a ${h} m de altura con la baja velocidad ${l?'activada':'desactivada'}. Según la regla 1:1, ¿qué distancia horizontal mantienes con la gente ajena?`,r+' m',[...new Set([h,30,5,h*2,150])].filter(x=>x!=r).slice(0,3).map(x=>x+' m'),`Distancia igual a la altura, con un mínimo de ${l?'5 m con la baja velocidad activada':'30 m sin la baja velocidad'}: ${r} m.`,'Temario A2 de AESA, regla 1:1']}],
[9252,()=>{const d=az(7,20)*5;return[`En A2 solo puedes separarte ${d} m de la gente ajena. Según la regla 1:1, ¿hasta qué altura vuelas?`,d+' m',['120 m',n(d/2)+' m',d+15+' m'],`La altura no debe superar la distancia horizontal: ${d} m.`,'Temario A2 de AESA, regla 1:1']}],
[9351,()=>{const h=de([30,60,90,120]),g=az(0,1),k=g?az(11,24):az(3,10),r=TABLA[h][g];const d=baraja([...new Set(Object.values(TABLA).flat())].filter(x=>x!=r&&x!=TABLA[h][1-g])).slice(0,2);
  return[`STS-01, dron no anclado de ${k} kg con altura máxima de ${h} m. ¿Margen mínimo de riesgo en tierra?`,r+' m',[TABLA[h][1-g]+' m',...d.map(x=>x+' m')],'Alturas de 30, 60, 90 y 120 m. Hasta 10 kg: 10, 15, 20 y 25 m. Más de 10 kg: 20, 30, 45 y 60 m.','UAS.STS-01.020, tabla']}],
[9352,()=>{const l=az(3,12)*5;return[`STS-01 con dron anclado mediante un cable de ${l} m. ¿Qué radio debe tener la zona terrestre controlada?`,l+5+' m',[l+' m',l+10+' m',l*2+' m'],`Longitud del cable más 5 m: ${l} + 5 = ${l+5} m, con centro en el punto de fijación.`,'UAS.STS-01.020']}],
[9353,()=>{const h=de([30,60,90,120]),g=az(0,1),k=g?az(11,24):az(3,10),r=TABLA[h][g];return[`STS-01, dron de ${k} kg con altura máxima de ${h} m. ¿Cuánto mide como mínimo, desde la geografía de vuelo hasta el borde exterior de la zona terrestre controlada?`,r+10+' m',[r+' m',r+5+' m',r+30+' m'],`Zona de contingencia (10 m) más margen de riesgo en tierra (${r} m) = ${r+10} m.`,'UAS.STS-01.020']}],
[9354,()=>{const h=az(108,180);return[`Hay una chimenea de ${h} m y vuelas a menos de 50 m de ella, a petición de su responsable. ¿Altura máxima de vuelo?`,h+15+' m',['120 m',h+30+' m',h+50+' m'],`Obstáculo artificial de más de 105 m: hasta 15 m por encima, ${h} + 15 = ${h+15} m.`,'UAS.STS-01.010']}],
[10351,()=>{const mal=de(['','','o','p']),z=mal=='p'?az(11,14)*100:az(5,9)*100,y=mal=='o'?az(11,14)*100:az(5,9)*100,x=Math.min(z+y-az(1,3)*100,1900);
  const o=['Sí, cumple los tres límites','No, el observador está demasiado lejos del piloto','No, el dron está demasiado lejos del observador','No, el dron está demasiado lejos del piloto'],k=mal=='p'?1:mal=='o'?2:0;
  return[`STS-02 con un observador. El dron está a ${x} m del piloto y a ${y} m del observador, y el observador a ${z} m del piloto. ¿Cumple las distancias?`,o[k],o.filter((_,i)=>i!=k),'Límites: dron-piloto 2 km, dron-observador más próximo 1 km y observador-piloto 1 km. Hay que cumplir los tres a la vez.','UAS.STS-02.020']}],
];
const BANCO=[...BANK_A,...BANK_B].map(q=>({id:q[0],t:q[0]/1000|0,f:()=>[q[1],q[2],[q[3],q[4],q[5]],q[6],q[7]]})).concat(CALC.map(([id,f])=>({id,t:id/1000|0,f})));
const POR=new Map(BANCO.map(q=>[q.id,q]));
const saca=q=>{const[t,ok,d,exp,ref]=q.f(),ops=baraja([ok,...d]);return{id:q.id,t:q.t,q:t,ops,ok:ops.indexOf(ok),exp,ref,r:null,m:false}};

// ── Progreso: q[id]=[aciertos, fallos, racha, hora]; sims=[{t,n,a,p,m}] ──
const K='revsts-entrenador-v1',KS='revsts-entrenador-sesion';
const lee=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}, pon=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const num=x=>Number.isFinite(+x)?+x:0;
const limpia=d=>{const o={v:1,reset:num(d?.reset),q:{},sims:[]};
  for(const[k,r]of Object.entries(d?.q||{}))if(POR.has(+k)&&Array.isArray(r)&&num(r[3])>o.reset)o.q[+k]=r.slice(0,4).map(num);
  for(const s of d?.sims||[])if(num(s?.t)>o.reset)o.sims.push({t:num(s.t),n:num(s.n)||PERFILES.EX.n,a:num(s.a),p:PERFILES[s.p]?s.p:'EX'});
  return o};
const junta=(a,b)=>{const r=Math.max(num(a?.reset),num(b?.reset)),o=limpia({...a,reset:r}),p=limpia({...b,reset:r});
  for(const[k,x]of Object.entries(p.q))if(!o.q[k]||x[3]>o.q[k][3])o.q[k]=x;
  const v=new Map([...o.sims,...p.sims].map(s=>[s.t,s]));o.sims=[...v.values()].sort((x,y)=>x.t-y.t).slice(-60);return o};
if(/Electron/.test(navigator.userAgent))$('guardado').textContent='Tu progreso se guarda en este equipo.';
let P=limpia(lee(K)), ses=lee(KS), nube=null, pend=0;
const guarda=()=>{const ok=pon(K,P);if(!ok&&!nube)$('guardado').textContent='Este navegador no deja guardar: el progreso se perderá al cerrar.';if(nube){clearTimeout(pend);pend=setTimeout(sube,1500)}};
const guardaSes=()=>pon(KS,ses);
let subiendo=false,otra=false;
const sube=async()=>{if(subiendo){otra=true;return}subiendo=true;try{await nube.set(JSON.parse(JSON.stringify(P)))}catch{}subiendo=false;if(otra){otra=false;sube()}};
const anota=(id,bien)=>{const r=P.q[id]||[0,0,0,0];P.q[id]=bien?[r[0]+1,r[1],r[2]+1,Date.now()]:[r[0],r[1]+1,0,Date.now()]};
const repaso=id=>{const r=P.q[id];return!!r&&r[1]>0&&r[2]<2}, domina=id=>{const r=P.q[id];return!!r&&r[2]>0&&!repaso(id)};
const cuenta=t=>{const l=BANCO.filter(q=>q.t==t);return{n:l.length,d:l.filter(q=>domina(q.id)).length,f:l.filter(q=>repaso(q.id)).length}};

// ── Vistas ──
const ir=v=>{for(const x of['inicio','previa','preg','res'])$('v-'+x).hidden=x!=v;scrollTo(0,0);if(v=='inicio')inicio()};
const DRON='<svg viewBox="0 0 60 26" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M3 5h20M37 5h20"/><path d="M13 5v7h34V5M22 18l-4 6M38 18l4 6"/></g><rect x="20" y="9" width="20" height="10" rx="4" fill="#fff"/><circle cx="30" cy="19" r="4" fill="#b8126f"/></svg>';
const TIERRA='<svg class="tierra" viewBox="0 0 1000 96" preserveAspectRatio="none" aria-hidden="true"><path fill="var(--hill2)" d="M0 50 70 30 150 46 250 12 330 38 430 22 520 44 640 8 730 36 820 20 910 42 1000 24V96H0z"/><path fill="var(--hill1)" d="M0 56Q120 36 260 48T540 44T800 50T1000 40V96H0z"/></svg>';
const cielo=(el,vals,boton)=>{el.innerHTML=TIERRA+'<span class="ley">75 % para aprobar</span><div class="plot"><div class="raya" style="bottom:25%"></div><div class="raya" style="bottom:50%"></div><div class="raya" style="bottom:100%"></div><div class="raya meta" style="bottom:75%"></div><div class="cols">'
  +vals.map(([t,h,txt])=>`<${boton?'button':'div role="img"'} class="col" style="--h:0" data-h="${h}" ${boton?`data-t="${t}"`:''} aria-label="${esc(`Materia ${t}, ${TEMAS[t][0]}: ${txt}`)}"><i></i>${DRON}<b>${t}<small>${TEMAS[t][1]}</small></b></${boton?'button':'div'}>`).join('')+'</div></div>';
  el.querySelector('.cols').style.gridTemplateColumns=`repeat(${vals.length},minmax(0,1fr))`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.querySelectorAll('.col').forEach(c=>c.style.setProperty('--h',c.dataset.h))))};
const inicio=()=>{
  const c=TEMAS.map((_,t)=>t&&cuenta(t)),vistas=Object.keys(P.q).length,f=c.slice(1).reduce((s,x)=>s+x.f,0),alto=c.slice(1).filter(x=>x.d/x.n>=.75).length;
  $('estado').textContent=!vistas?'Cada dron es una materia del temario. Sube cuando dominas sus preguntas.':alto==TEMAS.length-1?'Las diez materias están por encima del 75 %. Confírmalo con otro simulacro.':`${alto} de ${TEMAS.length-1} materias por encima del 75 %. Cada dron sube con las preguntas que dominas; las falladas vuelven a contar tras dos aciertos seguidos.`;
  $('b-fallos').textContent=f?`Repasar fallos (${f})`:'Repasar fallos';$('b-fallos').disabled=!f;
  cielo($('cielo'),c.slice(1).map((x,i)=>[i+1,x.d/x.n,`${x.d} de ${x.n} dominadas. Practicar`]),true);
  $('mats').innerHTML=c.slice(1).map((x,i)=>`<div class="mat"><b>${i+1}</b><div><h3>${TEMAS[i+1][0]}</h3><p>${x.d} de ${x.n} dominadas${x.f?`, ${x.f} en repaso`:''}</p></div><button class="b" data-t="${i+1}" aria-label="Practicar ${TEMAS[i+1][0]}">Practicar</button></div>`).join('');
  $('s-hist').hidden=!P.sims.length;
  $('hist').innerHTML=P.sims.slice(-12).reverse().map(s=>{const p=s.a/s.n,ok=p>=.75;return`<div class="sm"><span>${new Date(s.t).toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'})}</span><span class="pista"><i class="${ok?'':'no'}" style="width:${Math.min(100,p*100)}%"></i></span><b>${s.a}/${s.n} ${ok?'Apto':'No apto'}</b></div>`}).join('')};

// ── Elegir preguntas ──
const peso=q=>{const r=P.q[q.id];return(repaso(q.id)?0:!r?1:domina(q.id)&&r[1]==0&&r[0]>2?3:2)+Math.random()*.9};
const practica=(lista,tit)=>{const l=lista.map(q=>[peso(q),q]).sort((a,b)=>a[0]-b[0]).slice(0,20).map(x=>x[1]);ses={tipo:'prac',tit,ids:lista.map(q=>q.id),items:baraja(l).map(saca),i:0};guardaSes();pinta()};
// Reparto por igual; las preguntas que sobran van a materias al azar.
const simulacro=p=>{const{T,n:N,min}=PERFILES[p],mas=new Set(baraja([...Array(T).keys()]).slice(0,N%T)),it=[];
  for(let t=1;t<=T;t++)it.push(...BANCO.filter(q=>q.t==t).map(q=>[(P.q[q.id]?.[3]||0)/Date.now()*.6+Math.random(),q]).sort((a,b)=>a[0]-b[0]).slice(0,(N/T|0)+mas.has(t-1)).map(x=>saca(x[1])));
  ses={tipo:'sim',p,items:baraja(it),i:0,fin:Date.now()+min*6e4};guardaSes();pinta()};

// ── Pregunta ──
const L='ABCD';
const pinta=(foco=true)=>{ir('preg');const s=ses,x=s.items[s.i],sim=s.tipo=='sim',vista=!sim&&x.r!==null,N=s.items.length;
  $('p-num').textContent=`Pregunta ${s.i+1} de ${N}`;$('p-av').style.width=(sim?s.items.filter(y=>y.r!==null).length:s.i+(vista?1:0))/N*100+'%';
  $('p-tema').textContent=`Materia ${x.t}: ${TEMAS[x.t][0]}`;$('p-tema').hidden=sim;$('p-q').textContent=x.q;
  $('p-ops').innerHTML=x.ops.map((o,k)=>{const b=vista&&k==x.ok,m=vista&&k==x.r&&k!=x.ok;return`<button class="op ${b?'bien':m?'mal':sim&&k==x.r?'sel':''}" data-k="${k}" ${vista?'disabled':''} ${sim?`aria-pressed="${k==x.r}"`:''}><b>${L[k]}</b><span>${b||m?`<em>${b?(x.r==k?'Correcta, bien':'Correcta'):'Tu respuesta'}</em>`:''}${esc(o)}</span></button>`}).join('');
  $('p-exp').hidden=!vista;$('p-exp').innerHTML=vista?`<p>${esc(x.exp)}</p><p>${esc(x.ref)}</p>`:'';
  $('b-ant').hidden=$('b-marca').hidden=!sim;$('b-ant').disabled=!s.i;$('b-marca').textContent=x.m?'Quitar marca':'Marcar para revisar';
  $('b-sig').hidden=!sim&&!vista;$('b-sig').disabled=sim&&s.i==N-1;$('b-sig').textContent=!sim&&s.i==N-1?'Ver resultado':'Siguiente';
  $('p-lado').hidden=!sim;$('lienzo').classList.toggle('sim',sim);$('reloj').hidden=!sim;
  if(sim){$('mapa').innerHTML=s.items.map((y,k)=>`<button data-i="${k}" class="${y.r!==null?'r ':''}${y.m?'m ':''}${k==s.i?'aqui':''}" aria-label="Pregunta ${k+1}${y.r!==null?', respondida':', sin responder'}${y.m?', marcada':''}">${k+1}</button>`).join('');late()}
  if(vista)$('b-sig').focus({preventScroll:true});else if(foco)$('p-q').focus({preventScroll:true})};
const responde=k=>{const x=ses.items[ses.i];if(ses.tipo=='sim'){const y=scrollY;x.r=x.r==k?null:k;guardaSes();pinta(false);scrollTo(0,y);$('p-ops').children[k].focus({preventScroll:true});return}
  if(x.r!==null)return;x.r=k;anota(x.id,k==x.ok);guarda();guardaSes();const y=scrollY;pinta();scrollTo(0,y);$('b-sig').scrollIntoView({block:'nearest'})};
const mueve=d=>{const j=ses.i+d;if(j<0)return;if(j>=ses.items.length){if(ses.tipo=='prac')finPrac();return}ses.i=j;guardaSes();pinta()};
const late=()=>{if(ses?.tipo!='sim')return;const q=Math.max(0,Math.ceil((ses.fin-Date.now())/1000));$('reloj').textContent=`${q/60|0}:${String(q%60).padStart(2,'0')}`;$('reloj').classList.toggle('poco',q<300);if(!q)entrega(true)};
setInterval(late,500);

// ── Resultados ──
const lista=(it)=>it.map(x=>`<article class="rev"><h3>${esc(x.q)}</h3><p><span class="k">${x.r===null?'Sin responder':'Tu respuesta:'}</span> ${x.r===null?'':esc(x.ops[x.r])}</p><p><span class="o">Correcta:</span> ${esc(x.ops[x.ok])}</p><p>${esc(x.exp)}</p><small>${esc(x.ref)}</small></article>`).join('');
let otraVez=null;
const muestra=(it,tit,txt,btn,fn)=>{const t=[...new Set(it.map(x=>x.t))].sort((a,b)=>a-b);ir('res');$('r-tit').textContent=tit;$('r-txt').textContent=txt;$('r-1').textContent=btn;otraVez=fn;
  cielo($('r-cielo'),t.map(k=>{const l=it.filter(x=>x.t==k),a=l.filter(x=>x.r==x.ok).length;return[k,a/l.length,`${a} de ${l.length} aciertos`]}),false);
  const f=it.filter(x=>x.r!==x.ok);$('r-h').textContent=f.length?`Repasa ${f.length==1?'este fallo':`estos ${f.length} fallos`}`:'Ni un solo fallo';$('r-lista').innerHTML=lista(f);$('r-tit').focus({preventScroll:true})};
const entrega=auto=>{if($('dlg').open)$('dlg').close();const s=ses,it=s.items;ses=null;guardaSes();
  if(it.every(x=>x.r===null)){ir('inicio');return}
  const a=it.filter(x=>x.r===x.ok).length,N=it.length,min=Math.ceil(N*.75),ok=a>=min;
  it.forEach(x=>anota(x.id,x.r===x.ok));P.sims.push({t:Date.now(),n:N,a,p:s.p});guarda();
  const f=it.filter(x=>x.r!==x.ok).map(x=>POR.get(x.id)).filter(Boolean);
  muestra(it,`${ok?'Apto':'No apto'}: ${a} de ${N}`,`${auto?'Se acabó el tiempo. ':''}${ok?`Hacían falta ${min}, vas con ${a-min} de margen.`:`Hacían falta ${min}, te ${min-a==1?'ha':'han'} faltado ${min-a}.`} Cada dron muestra tus aciertos en una materia.`,f.length?'Practicar estos fallos':'Hacer otro simulacro',()=>f.length?practica(f,'fallos'):ir('previa'))};
const finPrac=()=>{const s=ses,it=s.items.filter(x=>x.r!==null);ses=null;guardaSes();if(!it.length){ir('inicio');return}
  const a=it.filter(x=>x.r===x.ok).length,l=(s.ids||[]).map(i=>POR.get(i)).filter(Boolean),re=s.tit=='fallos'?l.filter(q=>repaso(q.id)):l;
  muestra(it,`${a} de ${it.length} aciertos`,'Lo que has fallado queda en repaso hasta que lo aciertes dos veces seguidas.',re.length?'Hacer otra tanda':'Hacer un simulacro',()=>re.length?practica(re,s.tit):ir('previa'))};

// ── Diálogo ──
const pide=(t,p,si,fn)=>{$('d-t').textContent=t;$('d-p').textContent=p;$('d-si').textContent=si;$('d-si').onclick=()=>{$('dlg').close();fn()};$('dlg').showModal()};
$('d-no').onclick=()=>$('dlg').close();

// ── Eventos ──
const porTema=e=>{const b=e.target.closest('[data-t]');if(b)practica(BANCO.filter(q=>q.t==b.dataset.t),'tema')};
$('cielo').onclick=$('mats').onclick=porTema;
$('b-sim').onclick=()=>{ir('previa');$('v-previa').querySelector('h2').focus()};
$('b-todo').onclick=()=>practica(BANCO,'todo');
$('b-fallos').onclick=()=>practica(BANCO.filter(q=>repaso(q.id)),'fallos');
$('b-arranca').onclick=()=>simulacro('EX');
document.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>ir(b.dataset.ir));
$('p-ops').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&!b.disabled)responde(+b.dataset.k)};
$('b-sig').onclick=()=>mueve(1);$('b-ant').onclick=()=>mueve(-1);
$('b-marca').onclick=()=>{const x=ses.items[ses.i];x.m=!x.m;guardaSes();pinta(false);$('b-marca').focus()};
$('mapa').onclick=e=>{const b=e.target.closest('[data-i]');if(b){ses.i=+b.dataset.i;guardaSes();pinta()}};
$('b-entrega').onclick=()=>{const v=ses.items.filter(x=>x.r===null).length;pide('¿Entregar el examen?',v?`Te ${v==1?'queda 1 pregunta':`quedan ${v} preguntas`} sin responder. ${v==1?'Contará':'Contarán'} como fallo.`:'Has respondido todas las preguntas.','Entregar',()=>entrega(false))};
$('b-salir').onclick=()=>{if(ses.tipo=='prac'){finPrac();return}pide('¿Abandonar el simulacro?','Se descartan las respuestas y no quedará en tu historial.','Abandonar',()=>{ses=null;guardaSes();ir('inicio')})};
$('r-1').onclick=()=>otraVez?.();
$('b-borrar').onclick=()=>pide('¿Borrar todo el progreso?','Se eliminan las preguntas dominadas, los fallos en repaso y los simulacros. No se puede deshacer.','Borrar',()=>{P=limpia({reset:Date.now()});guarda();inicio()});
addEventListener('keydown',e=>{if($('v-preg').hidden||!ses||$('dlg').open||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),i='abcd'.indexOf(k)>=0&&k.length==1?'abcd'.indexOf(k):'1234'.indexOf(k)>=0&&k.length==1?'1234'.indexOf(k):-1;
  if(i>=0){e.preventDefault();responde(i)}else if(k=='arrowright'&&!$('b-sig').hidden&&!$('b-sig').disabled)mueve(1);else if(k=='arrowleft'&&ses.tipo=='sim')mueve(-1)});

// ── Arranque: retoma lo que quedó a medias ──
const valida=s=>s&&Array.isArray(s.items)&&s.items.length&&s.items.every(x=>POR.has(x.id)&&Array.isArray(x.ops))&&s.i<s.items.length;
if(valida(ses)){if(ses.tipo=='sim'&&ses.fin<=Date.now())entrega(true);else pinta(false)}else{ses=null;ir('inicio')}

// Publicada en claude.ai, sincroniza el progreso entre dispositivos. En el archivo suelto no hace nada.
(async()=>{try{const u=window.claude?.use;if(!u)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;
  const doc=db.doc(`data/users/${id}/progreso`),s=await doc.get();if(s.metadata?.fromCache&&!s.exists)return;
  P=junta(P,s.exists?s.data():null);nube=doc;guarda();$('guardado').textContent='Tu progreso se guarda en tu cuenta y lo ves en todos tus dispositivos.';if(!$('v-inicio').hidden)inicio()}catch{}})();
window.__app={BANCO,saca,junta,limpia};
}
