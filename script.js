/* Selalu mulai dari Home (paling atas) saat dibuka atau di-refresh */
try{history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search)}catch{}
const toTop=()=>window.scrollTo({top:0,left:0,behavior:'instant'});
toTop();addEventListener('load',toTop,{once:true});
/* ========== EDIT DI SINI ========== */
const FOTO = './assets/foto-id.jpg'; // FOTO ID CARD (4:5). Ganti dengan 'foto.jpg' bila perlu
// <!-- FOTO CV --> ganti dengan 'cv.jpg' atau 'cv.pdf' bila perlu
const CV = './assets/cv.jpg';
const EMAIL = 'halo@example.com';
const holder = (t,w=600,h=400) => 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#1e3a6e"/><text x="50%" y="50%" fill="#fff" font-family="sans-serif" font-size="30" text-anchor="middle">${t}</text></svg>`);

// PENDIDIKAN (terbaru di atas). logo: isi path gambar bila ada.
const EDU = [
 {nama:'LKP Mitra Insan Prima (Kotabaru)', tahun:'2024 - 2025', judul:'Business Computer', tag:'Vocational Course', logo:''},
 {nama:'SMAN 1 Sampanahan', tahun:'2021 - 2024', judul:'Social Sciences', tag:'High School', logo:''},
 {nama:'SMPN 1 Sampanahan', tahun:'2018 - 2021', judul:'', tag:'Junior High School', logo:''},
 {nama:'SDN 2 Gunung Batu Besar', tahun:'2012 - 2018', judul:'', tag:'Elementary School', logo:''}
];

// PENGALAMAN. Teks tugas di bawah masih CONTOH, sesuaikan dengan kenyataan.
const exp = (posisi,nama,lokasi,tag,tahun,ringkas,tugas,skill) => ({posisi,nama,lokasi,tag,tahun,ringkas,tugas,skill,
  foto:[['','Dokumentasi 1'],['','Dokumentasi 2'],['','Dokumentasi 3']]});  // ['file.jpg','caption']
const EXP = [
 exp('On The Job Training (OJT)','PT Arutmin Indonesia Site Senakin','Site Senakin','OJT','Dec - May 2026','Mengikuti pelatihan kerja dan mendukung kegiatan administrasi.',['Membantu pengarsipan dokumen','Menginput dan merapikan data'],['Administrasi','Microsoft Office']),
 exp('Team Creative & Customer Service','Borneo Group','Lokasi belum diisi','Creative Team','Jan - Jul 2026','Membuat materi visual dan melayani pertanyaan pelanggan.',['Mendesain materi promosi','Menanggapi pertanyaan pelanggan'],['Canva','Photoshop','Komunikasi']),
 exp('Internship','PT Pelabuhan Indonesia (Persero) Cabang Kotabaru','Kotabaru','Internship','Jun - Sep 2025','Mendukung pekerjaan administrasi di kantor cabang.',['Membantu kegiatan surat-menyurat','Menyiapkan dokumen dan dokumentasi'],['Administrasi','Microsoft Office'])
];
// <!-- FOTO DOKUMENTASI --> assets/dok-arutmin-1.jpg s.d. dok-pelindo-3.jpg
EXP.forEach((e,i)=>e.foto.forEach((f,n)=>f[0]=`./assets/dok-${['arutmin','borneo','pelindo'][i]}-${n+1}.jpg`));
// KARYA & SERTIFIKAT: [judul, file gambar]
// <!-- SERTIFIKAT 1 --> Sertifikat Mahir LPK MIP
const CERT1 = './assets/sertifikat-1.jpg';
// <!-- SERTIFIKAT 2 --> Sertifikat program aplikasi komputer LPK MIP
const CERT2 = './assets/sertifikat-2.jpg';
// <!-- SERTIFIKAT 3 --> Sertifikat PKL Pelindo
const CERT3 = './assets/sertifikat-3.jpg';
const WORKS = [[1,2,3,4].map(i=>['Karya Desain '+i,`./assets/karya-${i}.jpg`]), [['Sertifikat Mahir LPK Mitra Insan Prima',CERT1],['Sertifikat Komputer LPK Mitra Insan Prima',CERT2],['Sertifikat PKL Pelindo',CERT3]]];
/* ========== AKHIR BAGIAN EDIT ========== */

const $ = s => document.querySelector(s), pill = t => `<span class="pill">${t}</span>`;
if(FOTO)$('#foto').innerHTML=`<img src="${FOTO}" alt="Foto Jumadi" draggable="false">`;
$('#topo').innerHTML = Array.from({length:14},(_,r)=>'<path d="M'+Array.from({length:73},(_,i)=>{const a=i/72*Math.PI*2,d=(r+1)*48*(1+.14*Math.sin(3*a+r*.3)+.08*Math.cos(5*a));return (500+d*Math.cos(a)).toFixed(1)+','+(500+d*Math.sin(a)).toFixed(1)}).join('L')+'Z"/>').join('');
$('#edu').innerHTML = EDU.map((e,i)=>`<li><span class="no">${i+1}</span><div class="card"><div class="head">${e.logo?`<img class="logo" src="${e.logo}" alt="">`:`<span class="logo">${e.nama[0]}</span>`}<b class="name" title="${e.nama}">${e.nama}</b><span class="pill year">${e.tahun}</span></div>${e.judul?`<p style="font-weight:400">${e.judul}</p>`:''}<span class="pill tag">${e.tag}</span></div></li>`).join('');
$('#exps').innerHTML = EXP.map((e,i)=>`<button class="card exp" data-i="${i}"><b>${i+1}</b><span class="body"><span class="head"><b class="name" title="${e.nama}">${e.nama}</b><span class="pill year">${e.tahun}</span></span><span style="display:block">${e.posisi}</span><span class="hi">View Details →</span></span></button>`).join('');

/* Education: klik untuk menyorot */
const items=[...document.querySelectorAll('#edu li')];
let chosen=0;   // item yang terakhir diklik
const light=n=>items.forEach((li,i)=>li.classList.toggle('on',i===n));
const pick=n=>{chosen=n;light(n);items.forEach((li,i)=>li.setAttribute('aria-current',i===n))};
/* Desktop (mouse): hover menyorot sementara, keluar dari daftar kembali ke pilihan */
if(matchMedia('(hover: hover) and (pointer: fine)').matches){
  items.forEach((li,i)=>li.addEventListener('mouseenter',()=>light(i)));
  $('#edu').addEventListener('mouseleave',()=>light(chosen));
}
items.forEach((li,i)=>{li.tabIndex=0;li.onclick=()=>pick(i);li.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}}});
pick(0);

/* Halaman penuh pengalaman (tombol Back browser juga berfungsi) */
const page=$('#page'), others=['header','#home','#about','#portfolio','#contact'].map($);
function route(){
  const m=location.hash.match(/^#exp-(\d+)$/), e=m&&EXP[m[1]];
  if(e){page.innerHTML=`<section><button class="tab" id="back">← Kembali ke About</button><div class="card" style="margin-top:16px">${pill(e.tag)}<h2>${e.posisi}</h2><b>${e.nama}</b><br>📍 ${e.lokasi} · ${e.tahun}</div><h3>Ringkasan Pekerjaan</h3><p>${e.ringkas}</p><h3>Tanggung Jawab & Pencapaian</h3><ul>${e.tugas.map(t=>`<li>${t}</li>`).join('')}</ul><h3>Tools / Keahlian</h3><div class="row">${e.skill.map(pill).join('')}</div><h3>Galeri Dokumentasi</h3><div class="grid">${e.foto.map(([f,c])=>`<figure><img src="${f||holder(c)}" alt="${c}"><figcaption>${c}</figcaption></figure>`).join('')}</div></section>`;
    page.prepend($('#topo').cloneNode(true));page.scrollTop=0;$('#back').onclick=()=>location.hash='about';}
  const was=page.classList.contains('open');page.classList.toggle('open',!!e);others.forEach(x=>x.inert=!!e);document.body.style.overflow=e?'hidden':'';
  if(e)$('#back').focus({preventScroll:true});else if(was)$('#about').scrollIntoView();
}
$('#exps').onclick=ev=>{const b=ev.target.closest('[data-i]');if(b)location.hash='exp-'+b.dataset.i};
addEventListener('hashchange',route);route();

/* Pop-up CV */
const cv=$('#cv'), src=CV||holder('Pratinjau CV',600,800);
$('#cvBox').innerHTML=/\.pdf$/i.test(src)?`<iframe id="cvView" src="${src}" title="CV"></iframe>`:`<img id="cvView" src="${src}" alt="CV">`;
$('#dl').href=src;$('#dl').download='CV-Jumadi.'+(/\.pdf$/i.test(src)?'pdf':'jpg');
$('#cvBtn').onclick=()=>cv.showModal();$('#close').onclick=()=>cv.close();cv.onclick=e=>{if(e.target===cv)cv.close()};

/* ID Card: fisika pegas (x, y) */
const card=$('#idcard'),strap=$('#strap'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let x=calm?0:60,y=calm?0:-50,vx=0,vy=0,grab=null,raf=0,last=0;
function draw(){
  const a=Math.atan2(-x,170+y);
  strap.style.height=Math.hypot(x,170+y)+'px';strap.style.transform=`rotate(${a}rad)`;
  card.style.transform=`translate(${x}px,${y}px) rotate(${a*1.2}rad)`;
}
function step(t){
  const d=Math.min((t-last)/1000||.016,.03);last=t;
  vx+=(-60*x-4*vx)*d;vy+=(-160*y-9*vy)*d;x+=vx*d;y+=vy*d;draw();
  raf=Math.abs(x)+Math.abs(y)+Math.abs(vx)+Math.abs(vy)>.5?requestAnimationFrame(step):0;
}
function swing(){if(calm){x=y=0;draw();return}last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(step)}
card.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
card.onpointerdown=e=>{e.preventDefault();cancelAnimationFrame(raf);card.setPointerCapture(e.pointerId);grab={px:e.clientX-x,py:e.clientY-y};vx=vy=0};
card.onpointermove=e=>{if(!grab)return;const lim=Math.min(160,innerWidth/2-60);x=Math.max(-lim,Math.min(lim,e.clientX-grab.px));y=Math.max(-60,Math.min(180,e.clientY-grab.py));draw()};
card.onpointerup=card.onpointercancel=card.onlostpointercapture=()=>{if(grab){grab=null;swing()}};
draw();swing();

/* Marquee: auto-scroll lewat scrollLeft + geser manual. Isi digandakan 3x. */
document.querySelectorAll('.marquee').forEach((box,k)=>{
  let set=WORKS[k];while(set.length<6)set=set.concat(WORKS[k]);
  const html=set.map(([j,f])=>`<div class="card${k?' cert':''}" role="button" tabindex="0"><img src="${f||holder(k?'Foto Sertifikat':j)}" alt="${j}" draggable="false">${k?'':`<b>${j}</b>`}</div>`).join('');
  const row=box.firstElementChild;row.innerHTML=html+html+html;
  [...row.children].forEach((c,i)=>c.setAttribute('aria-hidden',i<set.length||i>=set.length*2));
  const speed=k?-32:42;   // piksel per detik; minus = ke kanan
  let pos=0,prev=0,until=0,hover=false,down=false,lastX=null,startX=0,moved=false;
  const touch=()=>until=performance.now()+1500;
  box.tabIndex=0;
  box.onpointerenter=e=>{if(e.pointerType==='mouse')hover=true};
  box.onpointerleave=()=>{if(hover)touch();hover=false;if(!moved){lastX=null;down=false}};
  box.onwheel=touch;box.onkeydown=e=>{touch();if((e.key==='Enter'||e.key===' ')&&e.target.matches('.card')){e.preventDefault();moved=false;e.target.click()}};
  box.onclick=e=>{const c=e.target.closest('.card');if(!c||moved)return;const i=c.querySelector('img');$('#lbImg').src=i.src;$('#lbImg').alt=i.alt;$('#lb').showModal()};
  box.ontouchstart=()=>{down=true};box.ontouchend=box.ontouchcancel=()=>{down=false;touch()};
  box.onpointerdown=e=>{moved=false;if(e.pointerType==='mouse'&&e.button===0){lastX=startX=e.clientX;down=true}};
  box.onpointermove=e=>{if(lastX===null)return;if(!moved){if(Math.abs(e.clientX-startX)<5)return;moved=true;box.setPointerCapture(e.pointerId)}box.scrollLeft-=e.clientX-lastX;lastX=e.clientX};
  box.onpointerup=box.onlostpointercapture=()=>{if(lastX!==null){lastX=null;down=false;touch()}};
  box.onscroll=()=>{if(performance.now()<until)touch()};
  function tick(t){
    const unit=row.scrollWidth/3,dt=Math.min((t-prev)/1000,.05)||0;prev=t;
    if($('#lb').open){hover=down=false;until=t+400}
    const auto=!calm&&!hover&&!down&&t>until;
    if(!auto||Math.abs(box.scrollLeft-pos)>2)pos=box.scrollLeft;
    if(auto)pos+=speed*dt;
    let wrapped=pos;if(wrapped<unit*.5)wrapped+=unit;else if(wrapped>=unit*1.5)wrapped-=unit;
    if(auto||wrapped!==pos)box.scrollLeft=pos=wrapped;
    requestAnimationFrame(tick);
  }
  box.scrollLeft=pos=row.scrollWidth/3;requestAnimationFrame(tick);
});

/* Lightbox: tutup lewat X, klik di luar foto, atau Esc (bawaan dialog) */
$('#lb').onclick=e=>{if(e.target.id!=='lbImg')$('#lb').close()};

/* Tema: Home & About gelap, Portfolio & Contact terang. Tombol membalik keduanya. */
let inverted=false,current='home';
try{inverted=localStorage.getItem('invert')==='1'}catch{}
const mb=$('#modeBtn');
function paint(){
  const dark=(current==='home'||current==='about')!==inverted;
  document.documentElement.dataset.mode=dark?'dark':'light';
  mb.textContent=dark?'☀️':'🌙';mb.setAttribute('aria-pressed',inverted);
}
mb.onclick=()=>{inverted=!inverted;try{localStorage.setItem('invert',inverted?'1':'0')}catch{}paint()};

$('#mail').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Pesan dari '+f.get('nama'))}&body=${encodeURIComponent(f.get('pesan'))}`};
function spy(){let c='home';for(const id of ['about','portfolio','contact'])if($('#'+id).getBoundingClientRect().top<innerHeight/2)c=id;if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)c='contact';current=c;paint();document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+c))}
addEventListener('scroll',spy,{passive:true});spy();
