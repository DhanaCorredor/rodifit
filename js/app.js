// Lógica de la app: navegación, plan de 30 días y sesiones
function lday(x=new Date()){return new Date(x-x.getTimezoneOffset()*60000).toISOString().slice(0,10)}
let wl=null;const lock=async()=>{try{wl=await navigator.wakeLock?.request("screen")}catch(e){}};
let st={};try{st=JSON.parse(localStorage.getItem('rodifit')||'{}')}catch(e){}
if(st.inj)st.started=1;if(!st.started||typeof st.done!=='object')st={};if(st.started&&!st.start)st.start=lday();
const home=()=>st.started?'s4':'s2';// s0 (bienvenida) no se vuelve a mostrar al ir atrás
history.replaceState({id:home()},'');addEventListener('popstate',e=>{
  // Tarjetas: "atrás" solo cierra la tarjeta abierta, sin cambiar de pantalla
  if(mSkip){mSkip=false;const f=mThen;mThen=null;f?.();return}
  const m=document.getElementById('modal');if(!m.hidden){m.hidden=true;const f=mBack;mBack=null;f?.();return}
  if(e.state?.modal){history.back();return}
  let id=e.state?.id||home();if(id==='s0'||id==='s3'||(!st.started&&id!=='s2'))id=home();if(id==='s4'&&st.started)plan();else go(id,false)});
// Pide al navegador que no borre los datos guardados (progreso, peso, kg)
try{navigator.storage?.persist?.()}catch(e){}
const save=()=>{try{localStorage.setItem('rodifit',JSON.stringify(st))}catch(e){}};
function go(id,push){if(push!==false&&history.state?.id!==id)history.pushState({id},'');document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));scrollTo(0,0)}
function start(){const v=id=>document.getElementById(id).value;if(st.started){st.start=v("f-start")||st.start;st.peso0=+v("f-peso")||null;st.meta=+v("f-meta")||null;save();return plan()}st={started:1,done:{},start:v("f-start")||lday(),peso0:+v("f-peso")||null,meta:+v("f-meta")||null};save();plan()}
function plan(){try{wl?.release()}catch(e){}wl=null;
  const fd=(n)=>{const x=new Date(st.start+"T12:00");x.setDate(x.getDate()+n);return x.toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"})},fut=st.start>lday();
  const done=st.done||{},n=Object.values(done).filter(Boolean).length,next=[...Array(30)].map((_,i)=>i+1).find(d=>!done[d]);
  const em=d=>DAYS[WEEK[(d-1)%7]].n.split(" ").pop(),nm=d=>DAYS[WEEK[(d-1)%7]].n.split(" ").slice(0,-1).join(" ");
  const wp=wpill(),kl=(st.kneeLog||[]).slice(-2),kw=kl[kl.length-1]?.flag?`<div class="kalert red">🛑 La última sesión la rodilla se hinchó, se bloqueó o falló. Consulta a un médico antes de entrenar pierna.</div>`:kl.length===2&&kl.every(k=>k.v==='dolor')?`<div class="kalert">⚠️ Llevas 2 sesiones seguidas con dolor de rodilla. Consulta con tu médico o fisioterapeuta antes de seguir.</div>`:"";document.getElementById("today").innerHTML=kw+(next?`<div class="today">${wp}<span class="eyebrow">${fut?"Empiezas el "+fd(0):"Mes "+((st.months||0)+1)+" · Hoy toca"}</span><h2>Día ${next} · ${nm(next)} ${em(next)}</h2>
    <p>${dayEx(next).length?dayEx(next).length+" ejercicios · "+durTxt(durOf(next)):"Día de descanso. ¡También cuenta!"}</p>${dayEx(next).length?durBar(next):""}
    <button class="btn" onclick="openDay(${next})">${st.ses?.[next]&&dayEx(next).length?"Continuar sesión · ejercicio "+(st.ses[next].i+1)+" →":dayEx(next).length?"Empezar sesión →":"Ver descanso →"}</button></div>`
    :`<div class="today">${wp}<span class="eyebrow">¡Mes ${(st.months||0)+1} completado!</span><h2>Lo lograste 🏆</h2><p>30 días cuidando tus rodillas. El próximo mes sube un poco la intensidad.</p><button class="btn" onclick="newMonth()">Empezar el mes ${(st.months||0)+2} →</button></div>`);
  let rk=0;for(let k=(next||31)-1;k>=1&&done[k];k--)rk++;const wk=Math.ceil((next||30)/7),dt=d=>{const x=new Date(st.start+"T12:00");x.setDate(x.getDate()+d-1);return x},td=hoy();
  document.getElementById("pstats").innerHTML=`<div class="mprog"><div class="mbar"><div style="width:${n/30*100}%"></div></div><div class="mrow"><span><b>${n}</b>/30 días</span><span>🔥 Racha <b>${rk}</b></span><span>Semana <b>${wk}</b>/5</span></div></div>`;
  let h="";for(let w=1;w<=5;w++){const D0=(w-1)*7+1,D1=Math.min(w*7,30),T=[];for(let d=D0;d<=D1;d++)if(dayEx(d).length)T.push(d);const hd=T.filter(d=>done[d]).length;
    h+=`<div class="wkh${w===wk?" cur":""}"><h3 class="wk">Semana ${w}</h3><span>${hd}/${T.length} sesiones</span></div><div class="cal">`;
    for(let d=D0;d<=D1;d++){const r=!dayEx(d).length,x=dt(d),now=lday(x)===td;
      h+=`<button class="chip${done[d]?" ok":""}${d===next?" next":""}${r?" rest":""}${now?" now":""}" onclick="openDay(${d})" aria-label="Día ${d}, ${x.toLocaleDateString("es-ES",{weekday:"long",day:"numeric"})}, ${nm(d)}${done[d]?", hecho":""}"><small>${"DLMXJVS"[x.getDay()]} ${x.getDate()}</small><b>${d}</b><span>${done[d]?"✓":em(d)}</span></button>`}
    h+="</div>"}
  document.getElementById("days").innerHTML=h;go("s4");if(pesoDue()&&st.wdismiss!==hoy())showWeighModal();
}
// Duración de la sesión: ajusta series y minutos de cardio
const DUR=[[45,'45 min'],[60,'1 h'],[80,'1 h 20']];
const durOf=d=>st.ses?.[d]?.dur||st.dur||60,durTxt=v=>DUR.find(x=>x[0]===v)?.[1]||'1 h';
function durBar(d){return `<div class="durs" role="group" aria-label="Duración de la sesión"><span>⏱</span>${DUR.map(([v,t])=>`<button class="${durOf(d)===v?'on':''}" aria-pressed="${durOf(d)===v}" onclick="setDur(${d},${v})">${t}</button>`).join('')}</div>`}
function setDur(d,v){st.dur=v;if(st.ses?.[d])st.ses[d].dur=v;save();document.getElementById('s5').classList.contains('on')?show():plan()}
function dayEx(d,dur=durOf(d)){const type=WEEK[(d-1)%7],w=Math.ceil(d/7)+(st.months||0),b=w===1?2:w<4?3:4,
  sets=dur<60?Math.max(2,b-1):dur>60?Math.min(5,b+1):b,f=dur<60?.75:dur>60?1.3:1;
  return DAYS[type].e.map(o=>{const id=st.sw?.[o]||o,e=EX[id];let dose;
    if(!e.r)dose=Math.max(10,Math.round((type==='cardio'?Math.min(45,15+w*5):15)*f/5)*5)+' min';
    else if(e.r.includes('×')){const [n,r]=e.r.split('×').map(x=>x.trim());dose=Math.max(2,Math.round(+n*f))+' × '+r}
    else dose=sets+' × '+e.r;
    return {id,orig:o,...e,dose}})}
const nSets=e=>e.dose.includes('×')?parseInt(e.dose):1;
// Cada día entrenado guarda su registro en st.ses[día]: ejercicio actual, series hechas y duración.
// st.act = día en curso (para retomarlo al reabrir la app). Los días terminados conservan su registro.
let cur={d:1};
const S=()=>st.ses[cur.d];
function openDay(d){const L=dayEx(d);cur={d};
  if(L.length){st.ses=st.ses||{};const had=st.ses[d];const x=st.ses[d]=had||{i:0,t0:Date.now(),sets:{},dur:st.dur||60};
    if(!had&&st.done[d])L.forEach((e,k)=>{if(nSets(e)>1)x.sets[k]=Array(nSets(e)).fill(true)});
    if(st.done[d])x.i=0;else st.act=d;x.i=Math.min(x.i||0,L.length-1);save()}
  show();go("s5");lock()}
function step(k){S().i+=k;save();show()}
function show(){stopRest();const d=cur.d,L=dayEx(d),i=L.length?S().i:0,D=DAYS[WEEK[(d-1)%7]],el=document.getElementById('ses'),fin=!!st.done[d];
  let h=`<div class="stop"><button class="icon" onclick="plan()" aria-label="Volver al plan">‹</button><div><small>Mes ${(st.months||0)+1} · Día ${d}</small><b>${D.n}</b></div>${L.length?'<button class="swap" onclick="openSwap()" aria-label="Cambiar este ejercicio por otro">🔄 Cambiar</button>':''}</div>`;
  if(L.length)h+=durBar(d)+(fin?'<div class="donebar">✓ Día completado · lo que hiciste está guardado</div>':'');
  if(!L.length){const w=Math.ceil(d/7),T=[];for(let k=(w-1)*7+1;k<=Math.min(w*7,30);k++)if(dayEx(k).length)T.push(k);const hd=T.filter(k=>st.done[k]).length;
    const R=[["🚶","Camina 20-30 min en llano","Activa la circulación sin cargar la rodilla"],["🧘","Estira 10 min","Glúteo, femoral, gemelo y espalda, sin rebotes"],["💧","Bebe 2 litros de agua","Ayuda a recuperar y a quitar el hambre"],["🍗","Proteína en cada comida","Huevos, pollo, pescado, legumbres o yogur"],["😴","Duerme 7-8 horas","Mientras duermes, el músculo se repara"]];
    h+=`<div class="rest-hero"><div class="moon">😴</div><h2>Hoy toca descansar</h2><p>El músculo no crece en el gimnasio: crece cuando descansas.</p></div>
    <div class="wkcard"><b>${hd} de ${T.length}</b><span>sesiones hechas en la semana ${w}</span><div class="segs">${T.map(k=>`<i class="${st.done[k]?"ok":""}"></i>`).join("")}</div></div>
    <h3 class="wk">Descanso activo (opcional)</h3><div class="rlist">${R.map(([e,t,s])=>`<button class="ritem" onclick="this.classList.toggle('ok')"><span>${e}</span><div><b>${t}</b><small>${s}</small></div><i>✓</i></button>`).join("")}</div>
    <div class="nav"><button class="btn" onclick="finish()">Descanso hecho ✔</button></div>`}
  else{const e=L[i],x=e.dose.split('×').map(s=>s.trim()),n=x.length>1?parseInt(x[0]):1,rest=/s$/.test(e.dose)?30:75;
    h+=`<div class="segs">${L.map((_,k)=>`<i class="${k<i?'ok':k===i?'cur':''}"></i>`).join('')}</div>
    ${st.painSw?.[e.orig]&&e.id!==e.orig?`<div class="kalert ok">🔄 Cambiado por <b>${e.n}</b> porque <b>${st.painSw[e.orig]}</b> te dolió la última vez.</div>`:''}<p class="eyebrow acc">Ejercicio ${i+1} de ${L.length}</p><h2 class="exn">${e.n}</h2>
    <div class="chips">${e.mu.replace(/^Cardio: /,'Cardio, ').split(', ').map(m=>`<span>${m}</span>`).join('')}</div>
    ${PH[e.id]?`<img class="fig" data-p="${PH[e.id]}" src="${IMG}${PH[e.id]}/0.jpg" alt="Persona haciendo ${e.n}">`:`<div class="fig nofig" role="img" aria-label="Sin foto: busca ${e.m}"><span>🏋️</span><b>${e.m}</b><small>Ejercicio alternativo · busca esta máquina o material</small></div>`}
    <div class="dose">${x.length>1?`<div><b>${n}</b><span>series</span></div><div><b>${x[1]}</b><span>${/s$/.test(x[1])?'por serie':'repeticiones'}</span></div>`:`<div style="grid-column:span 2"><b>${e.dose}</b><span>a ritmo cómodo</span></div>`}</div>
    <div class="machine">🏋️ <b>Máquina:</b> ${e.m}</div>
    ${NOKG.includes(e.id)?'':kgRow(e.id)}
    ${n>1?`<p class="lbl">Toca cada serie al terminarla y empieza el descanso:</p><div class="sets">${[...Array(n)].map((_,k)=>`<button class="set${S().sets[i]?.[k]?' ok':''}" onclick="doSet(this,${rest},${k})" aria-label="Serie ${k+1}" aria-pressed="${!!S().sets[i]?.[k]}">${k+1}</button>`).join('')}</div>`:''}
    <div class="tip">💡 ${i===0?'Calienta 5-10 min en bici antes de empezar. ':''}${e.t}</div>
    <div class="nav">${i?'<button class="btn sec" onclick="step(-1)">‹ Anterior</button>':''}
    ${i<L.length-1?'<button class="btn" onclick="step(1)">Siguiente ›</button>':(fin?'<button class="btn" onclick="plan()">Guardar y volver ✔</button>':'<button class="btn" onclick="finish()">Terminar sesión ✔</button>')}</div>
    <div id="rest" hidden><i id="rbar"></i><span>Descanso</span><b id="rt"></b><button onclick="stopRest()">Saltar</button></div>`}
  el.innerHTML=h;scrollTo(0,0);pre(L,i)}
let rti=null;
function stopRest(){clearInterval(rti);rti=null;const r=document.getElementById('rest');if(r)r.hidden=true}
function doSet(b,s,k){const x=S(),a=x.sets[x.i]=x.sets[x.i]||[];a[k]=!a[k];b.classList.toggle('ok',a[k]);b.setAttribute('aria-pressed',a[k]);save();if(!a[k])return;
  if([...document.querySelectorAll('.set')].every(x=>x.classList.contains('ok'))){stopRest();document.querySelector('#ses .nav .btn:last-child')?.classList.add('ready');return}
  stopRest();let t=s;const r=document.getElementById('rest'),o=document.getElementById('rt'),f=()=>{o.textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');document.getElementById('rbar').style.width=(t/s*100)+'%'};f();r.hidden=false;
  rti=setInterval(()=>{t--;f();if(t<=0){stopRest();try{navigator.vibrate?.([200,100,200])}catch(e){}beep()}},1000)}
function beep(){try{const A=new (window.AudioContext||window.webkitAudioContext)(),o=A.createOscillator(),g=A.createGain();o.frequency.value=880;g.gain.setValueAtTime(.3,A.currentTime);g.gain.exponentialRampToValueAtTime(.001,A.currentTime+.6);o.connect(g).connect(A.destination);o.start();o.stop(A.currentTime+.6)}catch(e){}}
function pre(L,i){[L[i],L[i+1]].forEach((e,k)=>{if(e&&PH[e.id])[0,1].slice(0,k?1:2).forEach(f=>{new Image().src=IMG+PH[e.id]+"/"+f+".jpg"})})}
function finish(){stopRest();st.done[cur.d]=true;if(st.act===cur.d)delete st.act;save();if(!dayEx(cur.d).length)return plan();openKnee()}
// Regla del dolor (al terminar la sesión del día):
// - "dolor" en un ejercicio → se cambia por una alternativa para la próxima vez.
// - dolor 2 sesiones seguidas → recomendar consultar a un profesional.
// - hinchazón de golpe, bloqueo o fallo → parar y consultar a un médico.
function openKnee(){openModal(`<div class="mcard" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="big">🦵</div><h2 id="mt">¿Cómo se sintió la rodilla hoy?</h2>
  <div class="knee3"><button onclick="kneeAns('bien')"><span>😊</span>Bien</button><button onclick="kneeAns('molestia')"><span>😐</span>Molestia</button><button onclick="kneeAns('dolor')"><span>😣</span>Dolor</button></div>
  <button class="link dim" onclick="closeModal(0,celebrate)">Saltar</button></div>`,()=>celebrate())}
function kneeAns(v){if(v!=='dolor'){saveKnee(v,[],false);return}
  const L=dayEx(cur.d);
  openModal(`<div class="mcard" role="dialog" aria-modal="true" aria-labelledby="mt"><h2 id="mt">¿Qué ejercicio te dolió?</h2><p>Lo cambiamos por otro que trabaja lo mismo. Si no lo sabes, deja todo sin marcar.</p>
  <div class="alts">${L.map((e,k)=>`<button class="opt" aria-pressed="false" data-o="${e.orig}" onclick="this.classList.toggle('cur');this.setAttribute('aria-pressed',this.classList.contains('cur'))"><b>${e.n}</b><span>${e.m}</span></button>`).join('')}</div>
  <button class="opt flag" aria-pressed="false" onclick="this.classList.toggle('cur');this.setAttribute('aria-pressed',this.classList.contains('cur'))"><b>⚠️ Se hinchó de golpe, se bloqueó o falló</b><span>Márcalo si te ha pasado hoy</span></button>
  <button class="btn" onclick="saveKnee('dolor',[...document.querySelectorAll('.alts .opt.cur')].map(b=>b.dataset.o),!!document.querySelector('.opt.flag.cur'))">Guardar</button></div>`,()=>saveKnee('dolor',[],false))}
function saveKnee(v,pain,flag){const L=dayEx(cur.d),x=st.ses[cur.d];x.knee=v;x.pain=pain;
  st.painSw=st.painSw||{};L.forEach(e=>delete st.painSw[e.orig]);   // el aviso de cambio ya se vio en esta sesión
  st.hurt=st.hurt||[];const sw=[];
  pain.forEach(o=>{const was=st.sw?.[o]||o;if(!st.hurt.includes(was))st.hurt.push(was);
    const alt=[o,...(ALT[o]||[])].find(id=>id!==was&&!st.hurt.includes(id));
    if(alt){st.sw=st.sw||{};if(alt===o)delete st.sw[o];else st.sw[o]=alt;st.painSw[o]=EX[was].n;sw.push([EX[was].n,EX[alt].n])}});
  st.kneeLog=[...(st.kneeLog||[]).filter(k=>k.d!==cur.d||k.m!==(st.months||0)),{f:hoy(),d:cur.d,m:st.months||0,v,flag}].slice(-60);
  save();closeModal();
  const two=st.kneeLog.length>1&&st.kneeLog.slice(-2).every(k=>k.v==='dolor');
  let note='';
  if(flag)note+=`<div class="kalert red">🛑 <b>Para de entrenar la pierna y consulta a un médico.</b> Hinchazón de golpe, bloqueo o que la rodilla falle no es normal.</div>`;
  else if(two)note+=`<div class="kalert">⚠️ <b>Llevas 2 sesiones seguidas con dolor.</b> Antes de seguir, consulta con tu médico o fisioterapeuta.</div>`;
  if(sw.length)note+=`<div class="kalert ok">🔄 Para la próxima vez: ${sw.map(([a,b])=>`<b>${a}</b> → <b>${b}</b>`).join(', ')}.</div>`;
  else if(v==='dolor'&&!pain.length&&!flag&&!two)note+=`<div class="kalert">Apuntado. Si te vuelve a doler, marca qué ejercicio fue y lo cambiamos.</div>`;
  if(v==='molestia')note+=`<div class="kalert">Apuntado. Si se repite, baja un poco el peso o usa 🔄 Cambiar en ese ejercicio.</div>`;
  celebrate(note)}
function celebrate(note=''){const L=dayEx(cur.d);
  const n=Object.values(st.done).filter(Boolean).length,series=L.reduce((s,e)=>s+(e.dose.includes('×')?parseInt(e.dose):1),0),t0=st.ses?.[cur.d]?.t0||Date.now(),min=Math.min(180,Math.max(1,Math.round((Date.now()-t0)/60000)));
  const frase=FRASES[(cur.d-1+(st.months||0)*7)%FRASES.length];
  confetti();
  const pc=Math.round(n/30*100),off=(603*(1-n/30)).toFixed(1);
  document.getElementById("ses").innerHTML=`<div class="win3">
    <div class="ringwrap"><svg class="ring" viewBox="0 0 220 220" aria-hidden="true"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fdba74"/><stop offset="1" stop-color="#ea580c"/></linearGradient></defs>
      <circle cx="110" cy="110" r="96" class="rbg"/><circle cx="110" cy="110" r="96" class="rfg" style="--off:${off}"/></svg><div id="winav" class="winav"></div></div>
    <p class="eyebrow acc">Día ${cur.d} completado</p>
    <h2 class="quote2" id="tw" aria-label="${frase.replace(/"/g,"&quot;")}"></h2>
    <div class="kpis"><div><b data-c="${L.length}">0</b><span>ejercicios</span></div><div><b data-c="${series}">0</b><span>series</span></div><div><b data-c="${min}">0</b><span>minutos</span></div><div><b data-c="${pc}" data-s="%">0</b><span>del mes</span></div></div>
    ${note}<button class="btn shine" onclick="plan()">Volver al plan</button></div>`;
  const sv=document.getElementById("esd-tpl")?.content.querySelector(".esd");if(sv){const c=sv.cloneNode(true);c.querySelectorAll(".old,.cane,.head>defs,.head>circle[fill^='url']").forEach(x=>x.remove());c.classList.add("esd-win");c.removeAttribute("width");document.getElementById("winav").appendChild(c)}
  const rm=matchMedia("(prefers-reduced-motion: reduce)").matches,tw=document.getElementById("tw");
  tw.textContent=frase;
  document.querySelectorAll(".kpis b").forEach(b=>{const to=+b.dataset.c,s=b.dataset.s||"";if(rm){b.textContent=to+s;return}const t0=performance.now();
    const step=t=>{const p=Math.min(1,(t-t0)/1200),e=1-Math.pow(1-p,3);b.textContent=Math.round(to*e)+s;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
  scrollTo(0,0)}
let fr=0;setInterval(()=>{fr^=1;document.querySelectorAll('#s5 img[data-p]').forEach(i=>i.src=IMG+i.dataset.p+'/'+fr+'.jpg')},1200);
document.getElementById("f-start").value=lday();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&document.getElementById('s5').classList.contains('on'))lock()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
function confetti(){const c=document.getElementById('confetti');for(let k=0;k<90;k++){const i=document.createElement('i');i.style.left=Math.random()*100+'%';i.style.background=k%3?'#f97316':'#fff';i.style.animationDuration=(1.8+Math.random()*1.6)+'s';i.style.animationDelay=Math.random()*.4+'s';c.appendChild(i)}setTimeout(()=>{c.innerHTML=''},4500)}
function newMonth(){st.months=(st.months||0)+1;st.done={};delete st.ses;delete st.act;st.start=lday();save();plan()}
// Menú de configuración (rueda ⚙️)
function openMenu(){openModal(`<div class="mcard" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="big">⚙️</div><h2 id="mt">Configuración</h2>
  <p>Tu progreso, tu peso y los kg de cada máquina se guardan solos en este móvil.</p>
  <button class="btn" onclick="closeModal(0,openSettings)">✏️ Cambiar fecha o peso</button>
  <button class="btn sec" onclick="closeModal(0,showIntro)">📖 Cómo funciona</button>
  <button class="btn sec" onclick="confirmAsk(this,'¿Seguro? Se borran los días hechos de este mes. Toca otra vez',restartMonth)">🔁 Reiniciar el mes</button>
  <button class="btn sec" onclick="confirmAsk(this,'¿Seguro? Se borra TODO: plan, pesos y kg. Toca otra vez',resetAll)">🗑️ Empezar desde cero</button>
  <button class="link dim" onclick="closeModal()">Cerrar</button></div>`)}
function confirmAsk(b,msg,fn){if(b.dataset.ok)return fn();const t=b.textContent;b.dataset.ok=1;b.textContent=msg;setTimeout(()=>{b.dataset.ok='';b.textContent=t},4000)}
function restartMonth(){st.done={};delete st.ses;delete st.act;st.start=lday();save();closeModal(0,plan)}
function resetAll(){try{localStorage.removeItem('rodifit');localStorage.removeItem('rodifit-intro')}catch(e){}st={};closeModal(0,resetForm)}
function resetForm(){
  ['f-peso','f-meta'].forEach(id=>document.getElementById(id).value='');document.getElementById('f-start').value=lday();
  document.getElementById('go').textContent='Empezar mi plan →';document.querySelector('label[for=f-peso]').textContent='Peso actual (kg)';upd();renderPeso();go('s2')}
// Peso semanal
const fmt=n=>n.toLocaleString('es-ES',{maximumFractionDigits:1}),hoy=()=>lday();
function renderPeso(id='peso',input=true){const el=document.getElementById(id);if(!el)return;if(!st.started){el.innerHTML='';return}
  const S=[...(st.peso0?[{f:st.start,kg:st.peso0}]:[]),...(st.pesos||[])].sort((a,b)=>a.f<b.f?-1:1),last=S[S.length-1],first=S[0];
  const lost=last?+(first.kg-last.kg).toFixed(1):0,left=st.meta&&last?+(last.kg-st.meta).toFixed(1):null;
  if(!input&&!last){el.innerHTML='';return}
  const due=!last||(new Date(hoy())-new Date(last.f))/864e5>=7;let svg='';
  if(S.length>1){const ks=S.map(p=>p.kg),mx=Math.max(...ks),mn=Math.min(...ks),r=mx-mn||1,P=S.map((p,k)=>[12+k*276/(S.length-1),12+(mx-p.kg)/r*56]);
    svg=`<svg class="wchart" viewBox="0 0 300 92" role="img" aria-label="Evolución del peso"><polyline points="${P.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#f97316" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${P.map((p,k)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${k===P.length-1?5:3}" fill="${k===P.length-1?'#fff':'#f97316'}"/>`).join('')}<text x="12" y="88" fill="#a3a3a3" font-size="11">${fmt(first.kg)} kg</text><text x="288" y="88" fill="#fafafa" font-size="11" text-anchor="end">${fmt(last.kg)} kg</text></svg>`}
  el.innerHTML=`<div class="wcard"><div class="whead"><h3>⚖️ ${input?'Tu peso':'Tu evolución'}</h3>${due&&input?'<span class="pill">Toca pesarte</span>':''}</div>
  ${last?`<div class="wnums"><div><b>${fmt(last.kg)}</b><span>kg ahora</span></div><div><b>${lost>0?'−'+fmt(lost):lost<0?'+'+fmt(-lost):'0'}</b><span>kg perdidos</span></div>${left!==null?`<div><b>${left>0?fmt(left):'🎯'}</b><span>${left>0?'kg para tu meta':'¡meta lograda!'}</span></div>`:''}</div>`:'<p>Apunta tu peso una vez por semana, siempre a la misma hora, y mira cómo baja.</p>'}
  ${svg}${input?`<div class="wadd"><input type="number" id="f-kg" inputmode="decimal" step="0.1" min="30" max="300" placeholder="Peso de hoy (kg)" aria-label="Peso de hoy en kg"><button class="btn" onclick="addPeso()">Guardar</button></div><p id="wmsg" class="wmsg"></p>`:'<button class="link" style="margin:0;padding:4px" onclick="openSettings()">Apuntar peso o personalizar ›</button>'}</div>`}
function openSettings(){const s=(id,v)=>document.getElementById(id).value=v??'';s('f-start',st.start);s('f-peso',st.peso0);s('f-meta',st.meta);document.getElementById('go').textContent='Guardar y volver al plan →';document.querySelector('label[for=f-peso]').textContent='Peso inicial (kg)';upd();renderPeso();go('s2')}
function addPeso(){const v=+document.getElementById('f-kg').value;
  if(!v||v<30||v>300){document.getElementById('wmsg').textContent='Escribe un peso entre 30 y 300 kg.';return}
  st.pesos=(st.pesos||[]).filter(p=>p.f!==hoy());st.pesos.push({f:hoy(),kg:v});save();renderPeso();document.getElementById('wmsg').textContent='Guardado ✔'}
function pesoDue(){const S=[{f:st.start},...(st.pesos||[])].map(p=>p.f).sort(),l=S[S.length-1];return st.started&&(!l||(new Date(hoy())-new Date(l))/864e5>=7)&&!(st.start>hoy())}
function showWeighModal(){openModal(`<div class="mcard" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="big">⚖️</div><h2 id="mt">¡Semana completada!</h2><p>Toca pesarte. Apunta tu peso de hoy y mira tu evolución.</p>
  <input type="number" id="m-kg" inputmode="decimal" step="0.1" min="30" max="300" placeholder="Peso de hoy (kg)" aria-label="Peso de hoy en kg"><p id="m-msg" class="wmsg"></p>
  <button class="btn" onclick="saveModal()">Guardar peso</button><button class="link dim" onclick="closeModal(true)">Ahora no</button></div>`,()=>{st.wdismiss=hoy();save()});setTimeout(()=>document.getElementById('m-kg').focus(),300)}
function saveModal(){const v=+document.getElementById('m-kg').value;if(!v||v<30||v>300){document.getElementById('m-msg').textContent='Escribe un peso entre 30 y 300 kg.';return}
  st.pesos=(st.pesos||[]).filter(p=>p.f!==hoy());st.pesos.push({f:hoy(),kg:v});save();closeModal(0,plan)}
// Cada tarjeta abierta tiene su propia entrada en el historial. Cerrarla con un botón la quita (history.back);
// "then" se ejecuta después, para no mezclar la navegación siguiente con esa vuelta atrás.
let mBack=null,mSkip=false,mThen=null;
function openModal(html,onBack){const m=document.getElementById('modal');m.innerHTML=html;mBack=onBack||null;
  if(m.hidden){m.hidden=false;history.pushState({...history.state,modal:1},'')}}
function closeModal(later,then){if(later){st.wdismiss=hoy();save()}const m=document.getElementById('modal');mBack=null;
  if(m.hidden){then?.();return}m.hidden=true;
  if(history.state?.modal){mSkip=true;mThen=then||null;history.back()}else then?.()}
document.getElementById('modal').addEventListener('click',e=>{if(e.target===e.currentTarget){if(history.state?.modal)history.back();else closeModal()}});
function wpill(){const S=[...(st.peso0?[{f:st.start,kg:st.peso0}]:[]),...(st.pesos||[])].sort((a,b)=>a.f<b.f?-1:1);if(!S.length)return "";
  const l=S[S.length-1].kg,d=+(S[0].kg-l).toFixed(1);return `<button class="wpill" onclick="openSettings()" aria-label="Ver peso">⚖️ ${fmt(l)} kg${d>0?" · −"+fmt(d):""}</button>`}
function qd(n){const x=new Date();if(n==='lun')x.setDate(x.getDate()+((8-x.getDay())%7||7));else x.setDate(x.getDate()+n);document.getElementById('f-start').value=lday(x);upd()}
function upd(){const s=document.getElementById('f-start').value,p=+document.getElementById('f-peso').value,m=+document.getElementById('f-meta').value;
  if(s){const x=new Date(s+'T12:00');x.setDate(x.getDate()+29);document.getElementById('f-end').innerHTML='🏁 Terminas el <b>'+x.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})+'</b>'}
  document.getElementById('f-diff').innerHTML=p&&m&&p>m?'🎯 Objetivo: perder <b>'+fmt(+(p-m).toFixed(1))+' kg</b>. ¡A por ello!':''}
upd();
const NOKG=['puente','plancha','bici','cuerdas','circulos','deadbug','crunchsuelo','eliptica','ergobrazos','addbalon','abdbanda'];
// Peso por ejercicio: st.kgh[id] = [{f:fecha,kg}] (uno por día). Se muestra el de la última vez.
function kgRow(id){const H=st.kgh?.[id]||[],t=hoy(),prev=[...H].reverse().find(x=>x.f!==t),now=H.find(x=>x.f===t),v=now?.kg??prev?.kg??'';
  const when=prev?.f?' · '+new Date(prev.f+'T12:00').toLocaleDateString('es-ES',{day:'numeric',month:'short'}):'';
  return `<div class="kgrow"><label for="kg">Peso de hoy <small>${prev?`Última vez: <b class="kglast">${fmt(prev.kg)} kg</b>${when}`:'Primera vez: apúntalo para recordarlo'}</small></label><div class="kgctl"><button onclick="kgStep('${id}',-2.5)" aria-label="Menos peso">−</button><input id="kg" type="number" inputmode="decimal" step="0.5" min="0" value="${v}" placeholder="kg" aria-label="Peso de hoy en kg" onchange="kgSet('${id}',this.value)"><span>kg</span><button onclick="kgStep('${id}',2.5)" aria-label="Más peso">+</button></div></div>`}
function kgSet(id,v){v=+v;st.kgh=st.kgh||{};const H=(st.kgh[id]||[]).filter(x=>x.f!==hoy());if(v>0)H.push({f:hoy(),kg:v});st.kgh[id]=H.slice(-30);save()}
function kgStep(id,d){const i=document.getElementById('kg'),v=Math.max(0,(+i.value||0)+d);i.value=v;kgSet(id,v)}
// Cambiar ejercicio por una alternativa (se recuerda para los próximos días)
function openSwap(){const L=dayEx(cur.d),e=L[S().i],o=e.orig,opts=[o,...(ALT[o]||[])];
  openModal(`<div class="mcard" role="dialog" aria-modal="true" aria-labelledby="mt"><h2 id="mt">Cambiar ejercicio</h2><p>¿No está libre o no hay esa máquina? Elige otro que trabaja lo mismo y cuida la rodilla.</p>
  <div class="alts">${opts.map(id=>`<button class="opt${id===e.id?' cur':''}" onclick="doSwap('${o}','${id}')"><b>${id===e.id?'✓ ':''}${EX[id].n}${id===o?' (original)':''}</b><span>${EX[id].m}</span></button>`).join('')}</div>
  <p class="fhint">Se usará también los próximos días. Puedes volver al original cuando quieras.</p><button class="link dim" onclick="closeModal()">Cancelar</button></div>`)}
function doSwap(o,id){st.sw=st.sw||{};if(id===o)delete st.sw[o];else st.sw[o]=id;const x=S();x.sets[x.i]=[];save();closeModal(0,show)}
// Migración de datos de versiones anteriores
if(st.cur){const c=st.cur,L=dayEx(c.d);st.ses=st.ses||{};const x=st.ses[c.d]={i:c.i||0,t0:c.t0||Date.now(),sets:{},dur:60};
  L.forEach((e,k)=>{const n=c.sets?.[e.id];if(n)x.sets[k]=Array(n).fill(true)});if(!st.done[c.d])st.act=c.d;delete st.cur;save()}
if(st.kg){st.kgh=st.kgh||{};for(const id in st.kg)if(!st.kgh[id])st.kgh[id]=[{f:'',kg:st.kg[id]}];delete st.kg;save()}
// Arranque: al final, cuando todo está definido
// Bienvenida: sale cada vez que se abre la app y pasa sola en unos segundos (o con un toque)
// El muñeco de Esdras (versión en forma, sin bastón) en la bienvenida
function avatar(box,glow){const sv=document.getElementById('esd-tpl')?.content.querySelector('.esd'),b=document.getElementById(box);if(!sv||!b)return;const c=sv.cloneNode(true);
  c.querySelectorAll(glow?'.old,.cane':".old,.cane,.head>defs,.head>circle[fill^='url']").forEach(x=>x.remove());c.classList.add('esd-win');c.removeAttribute('width');c.setAttribute('aria-label','Esdras en forma');b.replaceChildren(c)}
function welcome(){avatar('wav',true);const el=document.getElementById('wtoday');
  if(!st.started)el.innerHTML='<span>Tu plan de 30 días sin impacto en la rodilla</span>';
  else{const a=st.act,x=st.ses?.[a],next=[...Array(30)].map((_,i)=>i+1).find(d=>!st.done[d]);
    el.innerHTML=a&&x&&!st.done[a]?`<small>Sigues donde lo dejaste</small><b>Día ${a} · ${DAYS[WEEK[(a-1)%7]].n}</b><span>Ejercicio ${x.i+1} de ${dayEx(a).length}</span>`
      :!next?'<small>Mes completado</small><b>🏆 ¡Lo lograste!</b>'
      :st.start>hoy()?`<small>Empiezas pronto</small><b>Día 1 · ${DAYS[WEEK[0]].n}</b>`
      :dayEx(next).length?`<small>Hoy toca</small><b>Día ${next} · ${DAYS[WEEK[(next-1)%7]].n}</b><span>${dayEx(next).length} ejercicios · ${durTxt(durOf(next))}</span>`
      :`<small>Hoy toca</small><b>Descanso 😴</b><span>También cuenta</span>`}
  history.replaceState({id:'s0'},'');wt=setTimeout(enter,4000)}
let wt=null;
function enter(){clearTimeout(wt);if(!document.getElementById('s0').classList.contains('on'))return;
  if(!localStorage.getItem('rodifit-intro'))return showIntro();route()}
function route(){history.replaceState({id:home()},'');
  if(!st.started)return go('s2',false);const a=st.act,x=st.ses?.[a];
  if(a&&x&&!st.done[a]&&Date.now()-x.t0<12*36e5)openDay(a);else plan()}
// Cómo funciona: la primera vez y desde ⚙️
function showIntro(){const sl=document.getElementById('slides');go('s3',false);sl.scrollLeft=0;introSync()}
function introNext(){const sl=document.getElementById('slides'),k=Math.round(sl.scrollLeft/sl.clientWidth);
  if(k>=sl.children.length-1)return introDone();sl.scrollTo({left:(k+1)*sl.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function introSync(){const sl=document.getElementById('slides'),k=Math.round(sl.scrollLeft/sl.clientWidth),last=k>=sl.children.length-1;
  document.querySelectorAll('#dots i').forEach((d,j)=>d.classList.toggle('on',j===k));
  document.getElementById('inext').textContent=last?'¡Entendido, a entrenar! →':'Siguiente →'}
['scroll','scrollend'].forEach(ev=>document.getElementById('slides').addEventListener(ev,introSync,{passive:true}));
function introDone(){try{localStorage.setItem('rodifit-intro','1')}catch(e){}route()}
welcome();
