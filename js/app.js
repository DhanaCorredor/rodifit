// Lógica de la app: navegación, plan de 30 días y sesiones
let wl=null;const lock=async()=>{try{wl=await navigator.wakeLock?.request("screen")}catch(e){}};
let st={};try{st=JSON.parse(localStorage.getItem('rodifit')||'{}')}catch(e){}
if(st.inj)st.started=1;if(!st.started||typeof st.done!=='object')st={};
history.replaceState({id:'s1'},'');addEventListener('popstate',e=>go(e.state?.id||'s1',false));
const save=()=>{try{localStorage.setItem('rodifit',JSON.stringify(st))}catch(e){}};
function go(id,push){if(push!==false&&history.state?.id!==id)history.pushState({id},'');document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));scrollTo(0,0)}
function start(){if(!st.started)st={started:1,done:{}};save();plan()}
function plan(){try{wl?.release()}catch(e){}wl=null;
  const done=st.done||{},n=Object.values(done).filter(Boolean).length,next=[...Array(30)].map((_,i)=>i+1).find(d=>!done[d]);
  const em=d=>DAYS[WEEK[(d-1)%7]].n.split(" ").pop(),nm=d=>DAYS[WEEK[(d-1)%7]].n.split(" ").slice(0,-1).join(" ");
  document.getElementById("today").innerHTML=next?`<div class="today"><span class="eyebrow">Mes ${(st.months||0)+1} · Hoy toca</span><h2>Día ${next} · ${nm(next)} ${em(next)}</h2>
    <p>${dayEx(next).length?dayEx(next).length+" ejercicios · unos 45-60 min":"Día de descanso. ¡También cuenta!"}</p>
    <button class="btn" onclick="openDay(${next})">${dayEx(next).length?"Empezar sesión →":"Ver descanso →"}</button></div>`
    :`<div class="today"><span class="eyebrow">¡Mes ${(st.months||0)+1} completado!</span><h2>Lo lograste 🏆</h2><p>30 días cuidando tus rodillas. El próximo mes sube un poco la intensidad.</p><button class="btn" onclick="newMonth()">Empezar el mes ${(st.months||0)+2} →</button></div>`;
  document.getElementById("pstats").innerHTML=`<div><b>${n}</b><span>días hechos</span></div><div><b>${Math.ceil((next||30)/7)}<small>/5</small></b><span>semana</span></div><div><b>${Math.round(n/30*100)}%</b><span>completado</span></div>`;
  let h="";for(let w=1;w<=5;w++){h+=`<h3 class="wk">Semana ${w}</h3><div class="cal">`;
    for(let d=(w-1)*7+1;d<=Math.min(w*7,30);d++){const r=!dayEx(d).length;
      h+=`<button class="chip${done[d]?" ok":""}${d===next?" next":""}${r?" rest":""}" onclick="openDay(${d})" aria-label="Día ${d}, ${nm(d)}${done[d]?", hecho":""}"><b>${d}</b><span>${done[d]?"✓":em(d)}</span></button>`}
    h+="</div>"}
  document.getElementById("days").innerHTML=h;go("s4");
}
function dayEx(d){const type=WEEK[(d-1)%7],w=Math.ceil(d/7)+(st.months||0),sets=w===1?2:w<4?3:4;
  return DAYS[type].e.map(id=>{const e=EX[id];
    return {id,...e,dose:!e.r?(type==='cardio'?Math.min(45,15+w*5):15)+' min':(e.r.includes('×')?e.r:sets+' × '+e.r)}})}
let cur={d:1,i:0};
function openDay(d){cur={d,i:0};show();go("s5");lock()}
function show(){const {d,i}=cur,L=dayEx(d),D=DAYS[WEEK[(d-1)%7]],el=document.getElementById('ses');
  let h=`<button class="btn sec" style="margin:0 0 16px" onclick="plan()">‹ Volver al plan</button><h2 style="margin-bottom:4px">Día ${d} · ${D.n}</h2>`;
  if(!L.length){h+=`<p>Hoy toca descansar. Si quieres, camina 20 min en llano.</p><button class="btn" onclick="finish()">Descanso hecho ✔</button>`}
  else{const e=L[i];
    h+=`<p>${i===0?'Calienta 5-10 min en bici. ':''}Descansa 60-90 s entre series.</p><div class="bar"><div style="width:${(i+1)/L.length*100}%"></div></div>
    <p><b style="color:var(--acc)">Ejercicio ${i+1} de ${L.length}</b></p><h2 style="margin:8px 0">${e.n}</h2>
    <img class="fig" data-p="${PH[e.id]}" src="${IMG}${PH[e.id]}/0.jpg" alt="Persona haciendo ${e.n}">
    <div class="day" style="padding:16px;margin-top:12px"><p>🏋️ <b style="color:var(--txt)">Máquina:</b> ${e.m}</p><p>💪 <b style="color:var(--txt)">Trabaja:</b> ${e.mu}</p><p>🔁 <b style="color:var(--txt)">Hacer:</b> ${e.dose}</p><p>💡 ${e.t}</p></div>
    <div class="nav">${i?'<button class="btn sec" onclick="cur.i--;show()">‹ Anterior</button>':''}
    ${i<L.length-1?'<button class="btn" onclick="cur.i++;show()">Siguiente ›</button>':'<button class="btn" onclick="finish()">Terminar sesión ✔</button>'}</div>`}
  el.innerHTML=h;scrollTo(0,0);pre(L,i)}
function pre(L,i){[L[i],L[i+1]].forEach((e,k)=>{if(e)[0,1].slice(0,k?1:2).forEach(f=>{new Image().src=IMG+PH[e.id]+"/"+f+".jpg"})})}
function finish(){st.done[cur.d]=true;save();plan()}
let fr=0;setInterval(()=>{fr^=1;document.querySelectorAll('#s5 img[data-p]').forEach(i=>i.src=IMG+i.dataset.p+'/'+fr+'.jpg')},1200);
if(st.started)plan();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&document.getElementById('s5').classList.contains('on'))lock()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
function openGift(){const b=document.getElementById('box');if(b.dataset.o)return;b.dataset.o=1;surprise();b.classList.add('shake');
  setTimeout(()=>{b.classList.add('open');confetti();setTimeout(()=>{document.getElementById('closed').hidden=true;const o=document.getElementById('opened');o.hidden=false;o.classList.add('pop')},700)},500)}
function confetti(){const c=document.getElementById('confetti');for(let k=0;k<90;k++){const i=document.createElement('i');i.style.left=Math.random()*100+'%';i.style.background=k%3?'#f97316':'#fff';i.style.animationDuration=(1.8+Math.random()*1.6)+'s';i.style.animationDelay=Math.random()*.4+'s';c.appendChild(i)}setTimeout(()=>{c.innerHTML=''},4500)}
// Música sorpresa generada con Web Audio (sin archivos): redoble + fanfarria
function surprise(){try{const A=new (window.AudioContext||window.webkitAudioContext)(),t=A.currentTime,out=A.createGain();out.gain.value=.35;out.connect(A.destination);
  const tone=(f,s,d,type='triangle',v=.5)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(v,t+s+.02);g.gain.exponentialRampToValueAtTime(.001,t+s+d);o.connect(g).connect(out);o.start(t+s);o.stop(t+s+d+.05)};
  const buf=A.createBuffer(1,A.sampleRate*.05,A.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=(Math.random()*2-1)*(1-i/ch.length);
  for(let k=0;k<12;k++){const n=A.createBufferSource(),g=A.createGain();n.buffer=buf;g.gain.value=.15+k*.04;n.connect(g).connect(out);n.start(t+k*.045)}
  [[523,.6],[659,.68],[784,.76],[1047,.84]].forEach(([f,s])=>tone(f,s,.25,'square',.18));
  [523,659,784,1047].forEach(f=>tone(f,1.0,1.2,'triangle',.3));
  [1568,2093,2637,3136].forEach((f,k)=>tone(f,1.1+k*.08,.3,'sine',.12));
}catch(e){}}
function replayGift(){const b=document.getElementById('box');delete b.dataset.o;b.classList.remove('shake','open');
  document.getElementById('closed').hidden=false;const o=document.getElementById('opened');o.hidden=true;o.classList.remove('pop');go('s1')}
function newMonth(){st.months=(st.months||0)+1;st.done={};save();plan()}
function restartAsk(b){if(b.dataset.ok){st.done={};save();b.dataset.ok="";b.textContent="Reiniciar el mes";plan();return}
  b.dataset.ok=1;b.textContent="¿Seguro? Se borra el progreso de este mes. Toca otra vez";setTimeout(()=>{b.dataset.ok="";b.textContent="Reiniciar el mes"},4000)}
