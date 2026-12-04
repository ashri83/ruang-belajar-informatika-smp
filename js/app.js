(()=>{
const $=s=>document.querySelector(s),app=$("#app"),KEY="rbi_v1";
const def=()=>({read:{},hist:[],stat:{},wrong:[]});
let S;try{S=Object.assign(def(),JSON.parse(localStorage.getItem(KEY)))}catch(e){S=def()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const tn=id=>TOPIK.find(t=>t.id===id).judul;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let sesi=null;

function route(){
  const [v,p]=(location.hash.slice(1)||"beranda").split("/");
  document.querySelectorAll("#nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+(v==="beranda"?"beranda":v)));
  ({beranda,materi,contoh,latihan,progres}[v]||beranda)(p);
  window.scrollTo(0,0);
}

function beranda(){
  const done=Object.keys(S.read).length,last=S.hist[S.hist.length-1];
  app.innerHTML=`<section class="hero"><h1>Belajar Informatika, kapan saja dan di mana saja.</h1>
  <p>Baca materi, pelajari contoh soal langkah demi langkah, lalu uji kemampuanmu dengan latihan acak. Semua tersimpan di perangkatmu.</p>
  <div class="row"><a class="btn" href="#materi">Mulai belajar</a><a class="btn alt" href="#latihan">Langsung latihan</a></div></section>
  <div class="grid">
  <a class="card" href="#materi"><h3>📘 Materi</h3><p>${TOPIK.length} topik. Selesai dibaca: <b>${done}/${TOPIK.length}</b></p></a>
  <a class="card" href="#contoh"><h3>✍️ Contoh Soal</h3><p>${CONTOH.length} contoh dengan pembahasan bertahap.</p></a>
  <a class="card" href="#latihan"><h3>🎯 Latihan</h3><p>Bank soal ${SOAL.length} nomor. Pilih 10, 20, atau 30 soal.</p></a>
  <a class="card" href="#progres"><h3>📈 Progres</h3><p>${last?`Nilai terakhir: <b>${last.n}</b>`:"Belum ada latihan."} Soal perlu diulang: <b>${S.wrong.length}</b></p></a></div>`;
}

function materi(id){
  if(id){const t=TOPIK.find(x=>x.id===id);if(!t)return location.hash="#materi";
    const i=TOPIK.indexOf(t),nx=TOPIK[i+1];
    app.innerHTML=`<a href="#materi">← Semua materi</a><article class="card mat"><h2>${t.ikon} ${t.judul}</h2>${t.isi}
    <div class="row"><button class="btn" id="tt">${S.read[id]?"✓ Sudah selesai dibaca":"Tandai selesai dibaca"}</button>
    <a class="btn alt" href="#latihan/${id}">Latihan topik ini</a>${nx?`<a class="btn alt" href="#materi/${nx.id}">Berikutnya: ${nx.judul}</a>`:""}</div></article>`;
    $("#tt").onclick=e=>{S.read[id]=!S.read[id];if(!S.read[id])delete S.read[id];save();e.target.textContent=S.read[id]?"✓ Sudah selesai dibaca":"Tandai selesai dibaca"};
    return}
  app.innerHTML=`<h2>Materi</h2><div class="grid">${TOPIK.map(t=>`<a class="card" href="#materi/${t.id}"><h3>${t.ikon} ${t.judul}${S.read[t.id]?'<span class="tag">selesai</span>':""}</h3><p>${t.ringkas}</p></a>`).join("")}</div>`;
}

function contoh(){
  app.innerHTML=`<h2>Contoh Soal dan Pembahasan</h2><p>Coba selesaikan sendiri dulu, lalu buka langkah satu per satu.</p>`+CONTOH.map((c,i)=>`
  <div class="card ex" style="margin:1rem 0" data-i="${i}"><h3>${c.judul}<span class="tag">${tn(c.topik)}</span></h3><p>${esc(c.soal)}</p>
  <ol class="steps">${c.langkah.map(l=>`<li class="hid">${esc(l)}</li>`).join("")}</ol>
  <div class="key hid"><b>Jawaban:</b> ${esc(c.jawab)}</div>
  <div class="row"><button class="btn nx">Tampilkan langkah 1</button><button class="btn alt rs">Sembunyikan</button></div></div>`).join("");
  app.querySelectorAll(".ex").forEach(el=>{
    const li=[...el.querySelectorAll("li")],k=el.querySelector(".key"),b=el.querySelector(".nx");let n=0;
    const up=()=>{li.forEach((x,i)=>x.classList.toggle("hid",i>=n));k.classList.toggle("hid",n<li.length);
      b.disabled=n>=li.length;b.textContent=n>=li.length?"Selesai":`Tampilkan langkah ${n+1}`};
    b.onclick=()=>{n++;up()};el.querySelector(".rs").onclick=()=>{n=0;up()};
  });
}

function latihan(pre){
  if(sesi&&!sesi.done)return kerja();
  const opts=[10,20,30].map((n,i)=>`<label><input type="radio" name="n" value="${n}" ${i==0?"checked":""}>${n} soal</label>`).join("");
  app.innerHTML=`<h2>Latihan Soal</h2><div class="card"><p><b>Jumlah soal</b></p><div class="rds">${opts}</div>
  <p><b>Topik</b></p><select id="tp"><option value="all">Semua topik (${SOAL.length} soal)</option>${TOPIK.map(t=>`<option value="${t.id}" ${pre===t.id?"selected":""}>${t.judul} (${SOAL.filter(s=>s.t===t.id).length} soal)</option>`).join("")}</select>
  <p class="mut" id="inf" style="color:var(--mut)">Urutan soal dan pilihan jawaban diacak setiap sesi.</p>
  <div class="row"><button class="btn" id="go">Mulai latihan</button>
  <button class="btn alt" id="gw" ${S.wrong.length?"":"disabled"}>Ulangi soal yang pernah salah (${S.wrong.length})</button></div></div>`;
  $("#go").onclick=()=>{const n=+document.querySelector("[name=n]:checked").value,tp=$("#tp").value;
    mulai(SOAL.map((s,i)=>i).filter(i=>tp==="all"||SOAL[i].t===tp),n)};
  $("#gw").onclick=()=>mulai(S.wrong.slice(),99);
}

function mulai(ids,n){
  const pick=shuf(ids).slice(0,n);
  sesi={done:false,items:pick.map(id=>({id,opts:shuf(SOAL[id].o.map((t,i)=>({t,ok:i===0}))),pick:null}))};
  kerja();
}

function kerja(){
  const it=sesi.items;
  app.innerHTML=`<div class="bar"><span id="pg"></span><div class="meter" style="flex:1;min-width:80px"><i id="mt"></i></div><button class="btn" id="fin">Selesai dan nilai</button></div>`+
  it.map((x,qi)=>`<div class="card q" data-q="${qi}"><p><b>${qi+1}.</b> ${esc(SOAL[x.id].q)}</p>${x.opts.map((o,oi)=>`<button class="opt" data-o="${oi}"><b>${"ABCD"[oi]}.</b> ${esc(o.t)}</button>`).join("")}</div>`).join("");
  const upd=()=>{const a=it.filter(x=>x.pick!==null).length;$("#pg").textContent=`Terjawab ${a} dari ${it.length}`;$("#mt").style.width=a/it.length*100+"%"};
  app.querySelectorAll(".q").forEach(c=>c.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
    it[c.dataset.q].pick=+b.dataset.o;c.querySelectorAll(".opt").forEach(x=>x.classList.toggle("sel",x===b));upd()}));
  it.forEach((x,qi)=>{if(x.pick!==null)app.querySelectorAll(".q")[qi].querySelectorAll(".opt")[x.pick].classList.add("sel")});
  $("#fin").onclick=()=>{const k=it.filter(x=>x.pick===null).length;
    if(k&&!confirm(`Masih ${k} soal belum dijawab (dianggap salah). Selesaikan sekarang?`))return;hasil()};
  upd();
}

function hasil(){
  const it=sesi.items;sesi.done=true;
  const benar=it.filter(x=>x.pick!==null&&x.opts[x.pick].ok).length,n=Math.round(benar/it.length*100);
  const salah=it.filter(x=>!(x.pick!==null&&x.opts[x.pick].ok)).map(x=>x.id);
  it.forEach(x=>{const t=SOAL[x.id].t,s=S.stat[t]||(S.stat[t]=[0,0]);s[1]++;if(x.pick!==null&&x.opts[x.pick].ok)s[0]++});
  const ids=it.map(x=>x.id);
  S.wrong=[...new Set(S.wrong.filter(i=>!ids.includes(i)).concat(salah))];
  S.hist.push({d:new Date().toISOString(),n,b:benar,t:it.length});S.hist=S.hist.slice(-50);save();
  const pesan=n>=85?"Luar biasa! Pertahankan.":n>=70?"Bagus! Sedikit lagi sempurna.":n>=50?"Cukup baik. Pelajari lagi materinya lalu coba ulangi.":"Jangan menyerah. Baca ulang materi, lalu latihan lagi.";
  app.innerHTML=`<div class="card" style="text-align:center"><p>Nilai kamu</p><div class="score">${n}</div><p>${benar} benar dari ${it.length} soal. ${pesan}</p>
  <div class="row" style="justify-content:center">${salah.length?`<button class="btn" id="rw">Ulangi ${salah.length} soal yang salah</button>`:""}<a class="btn alt" href="#latihan" id="nw">Sesi baru</a></div></div>
  <h2 style="margin-top:1.5rem">Pembahasan</h2>`+it.map((x,qi)=>{const ok=x.pick!==null&&x.opts[x.pick].ok;
  return `<div class="card q ${ok?"benar":"salah"}"><p><b>${qi+1}.</b> ${esc(SOAL[x.id].q)} <span class="tag" style="${ok?"":"background:var(--badbg);color:var(--bad)"}">${ok?"Benar":x.pick===null?"Tidak dijawab":"Salah"}</span></p>
  ${x.opts.map((o,oi)=>`<div class="opt ${o.ok?"right":oi===x.pick?"wrong":""}"><b>${"ABCD"[oi]}.</b> ${esc(o.t)}${o.ok?" ✓":oi===x.pick?" ✗ (jawabanmu)":""}</div>`).join("")}
  <div class="exp"><b>Pembahasan:</b> ${esc(SOAL[x.id].e)} <a href="#materi/${SOAL[x.id].t}">Baca materi</a></div></div>`}).join("");
  const rw=$("#rw");if(rw)rw.onclick=()=>mulai(salah,99);
  $("#nw").onclick=()=>{sesi=null};
  window.scrollTo(0,0);
}

function progres(){
  const done=Object.keys(S.read).length,h=S.hist,avg=h.length?Math.round(h.reduce((a,x)=>a+x.n,0)/h.length):0;
  app.innerHTML=`<h2>Progres Belajar</h2><div class="grid">
  <div class="card"><h3>Materi dibaca</h3><div class="score">${done}/${TOPIK.length}</div><div class="meter"><i style="width:${done/TOPIK.length*100}%"></i></div></div>
  <div class="card"><h3>Sesi latihan</h3><div class="score">${h.length}</div><p>Rata-rata nilai: ${avg}</p></div>
  <div class="card"><h3>Soal perlu diulang</h3><div class="score">${S.wrong.length}</div><a href="#latihan">Latihan sekarang</a></div></div>
  <h3 style="margin-top:1.5rem">Penguasaan per topik</h3><div class="card">${TOPIK.map(t=>{const s=S.stat[t.id]||[0,0],p=s[1]?Math.round(s[0]/s[1]*100):0;
  return `<p style="margin:.5rem 0 .2rem">${t.ikon} ${t.judul}: <b>${s[1]?p+"%":"belum ada data"}</b></p><div class="meter"><i style="width:${p}%"></i></div>`}).join("")}</div>
  <h3 style="margin-top:1.5rem">Riwayat terakhir</h3><div class="card" style="overflow-x:auto">${h.length?`<table class="h"><tr><th>Tanggal</th><th>Benar</th><th>Nilai</th></tr>${h.slice(-10).reverse().map(x=>`<tr><td>${new Date(x.d).toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"})}</td><td>${x.b}/${x.t}</td><td><b>${x.n}</b></td></tr>`).join("")}</table>`:"<p>Belum ada riwayat. Mulai dari menu Latihan.</p>"}</div>
  <div class="row"><button class="btn alt" id="rs">Hapus semua progres</button></div>`;
  $("#rs").onclick=()=>{if(confirm("Hapus semua progres di perangkat ini?")){S=def();save();progres()}};
}

addEventListener("hashchange",route);route();
})();
