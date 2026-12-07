'use strict';
// Foto model kendaraan yang disediakan VANRENT; Reborn masih memakai ilustrasi kategori.
const vehicles=[
{id:'avanza',name:'Toyota Avanza',price:350000,service:'car',type:'MPV',detail:'Lepas kunci',illustration:'vehicle-mpv.svg',photo:'assets/avanza.webp'},
{id:'reborn',name:'Innova Reborn',price:600000,service:'car',type:'MPV',detail:'Lepas kunci',illustration:'vehicle-mpv.svg',photo:'assets/reborn.webp'},
{id:'zenix-g',name:'Innova Zenix G HEV',price:700000,service:'car',type:'Hybrid',detail:'Lepas kunci',illustration:'vehicle-mpv.svg',photo:'assets/zenix.webp'},
{id:'zenix-q',name:'Innova Zenix Q HEV',price:1200000,service:'car',type:'Hybrid',detail:'Lepas kunci',illustration:'vehicle-mpv.svg',photo:'assets/zenix.webp'},
{id:'commuter',name:'HiAce Commuter',price:1200000,service:'driver',type:'Minibus',detail:'Mobil + Driver',illustration:'vehicle-van.svg',photo:'assets/commuter.webp'},
{id:'premio',name:'HiAce Premio',price:1500000,service:'driver',type:'Minibus',detail:'Mobil + Driver',illustration:'vehicle-van.svg',photo:'assets/premio.webp'}
];
const serviceLabels={car:'Car Only / Lepas kunci',driver:'Car + Driver',monthly:'Monthly / Bulanan',yearly:'Yearly / Tahunan'};
const money=n=>'Rp'+new Intl.NumberFormat('id-ID').format(n);
const $=id=>document.getElementById(id);
const service=$('service'),vehicle=$('vehicle'),start=$('start'),time=$('time'),duration=$('duration'),grid=$('fleet-grid');
function card(v){return `<article class="vehicle" data-id="${v.id}"><div class="vehicle-visual"><img ${v.photo?'class="real-photo"':''} src="${v.photo||'assets/'+v.illustration}" alt="${v.photo?(v.id.startsWith('zenix-')?'Foto referensi Innova Zenix HEV':v.name):'Ilustrasi kategori '+v.type}" loading="lazy" width="640" height="300"><span class="kind">${v.type}</span>${v.photo?(v.id.startsWith('zenix-')?'<span class="illustration">Foto referensi Zenix</span>':''):'<span class="illustration">Ilustrasi kategori</span>'}</div><div class="vehicle-content"><h3>${v.name}</h3><p class="detail">${v.detail}</p><button type="button" class="detail-link" data-detail="${v.id}">Lihat detail</button><div class="vehicle-price"><div><small>Mulai dari</small><strong>${money(v.price)}</strong></div><button type="button" class="book-card" data-vehicle="${v.id}">Pesan ↗</button></div></div></article>`;}
function watchImages(){grid.querySelectorAll('.vehicle-visual img').forEach(img=>{const box=img.closest('.vehicle-visual');if(img.complete)return;box.classList.add('is-loading');const done=()=>box.classList.remove('is-loading');img.addEventListener('load',done,{once:true});img.addEventListener('error',done,{once:true});});}
function renderFleet(filter='all'){grid.innerHTML=vehicles.filter(v=>filter==='all'||v.service===filter).map(card).join('');grid.removeAttribute('aria-busy');watchImages();}
function choices(preferred=''){const list=vehicles.filter(v=>!['car','driver'].includes(service.value)||v.service===service.value);const old=preferred||vehicle.value;vehicle.replaceChildren(new Option('Pilih kendaraan',''));list.forEach(v=>vehicle.add(new Option(v.name,v.id)));if(list.some(v=>v.id===old))vehicle.value=old;const unit=service.value==='monthly'?'bulan':service.value==='yearly'?'tahun':'hari';$('duration-label').textContent='Durasi ('+unit+')';duration.max=unit==='tahun'?'10':unit==='bulan'?'60':'365';if(Number(duration.value)>Number(duration.max))duration.value='1';summary();}
function summary(){const v=vehicles.find(x=>x.id===vehicle.value);const long=['monthly','yearly'].includes(service.value);$('booking-summary').textContent=v&&!long?`Harga mulai dari ${money(v.price)}. Tarif akhir dan ketersediaan dikonfirmasi melalui WhatsApp.`:long?'Harga kontrak disesuaikan dengan kebutuhan. Hubungi admin untuk penawaran.':'Permintaan dikirim melalui WhatsApp; bukan konfirmasi booking otomatis.';}
function cirebonToday(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const p=Object.fromEntries(parts.map(i=>[i.type,i.value]));return `${p.year}-${p.month}-${p.day}`;}
start.min=cirebonToday();start.value=start.min;
service.addEventListener('change',()=>choices());vehicle.addEventListener('change',summary);
renderFleet();choices();
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-pressed',String(b===btn));});renderFleet(btn.dataset.filter);}));
function goBooking(){document.getElementById('reservasi').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});vehicle.focus({preventScroll:true});}
grid.addEventListener('click',e=>{const btn=e.target.closest('[data-vehicle]');if(!btn)return;const v=vehicles.find(i=>i.id===btn.dataset.vehicle);if(!v)return;service.value=v.service;choices(v.id);goBooking();});
document.querySelectorAll('[data-service]').forEach(btn=>btn.addEventListener('click',()=>{service.value=btn.dataset.service;choices();goBooking();}));
$('booking-form').addEventListener('submit',e=>{e.preventDefault();start.min=cirebonToday();if(!e.target.reportValidity())return;const v=vehicles.find(x=>x.id===vehicle.value);if(!v)return;const date=new Intl.DateTimeFormat('id-ID',{dateStyle:'long',timeZone:'Asia/Jakarta'}).format(new Date(start.value+'T00:00:00+07:00'));const unit=service.value==='monthly'?'bulan':service.value==='yearly'?'tahun':'hari';const msg=['Halo VANRENT, saya ingin menanyakan ketersediaan dan penawaran rental mobil.','','Layanan: '+serviceLabels[service.value],'Kendaraan: '+v.name,'Tanggal mulai: '+date,'Jam mulai: '+time.value+' WIB','Durasi: '+duration.value+' '+unit,'','Mohon informasi ketersediaan, tarif akhir, dan syarat pemesanan. Terima kasih.'].join('\n');const url='https://wa.me/628122985264?text='+encodeURIComponent(msg);window.location.href=url;});
const menu=document.querySelector('.menu'),navigation=$('navigation');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Buka menu':'Tutup menu');navigation.classList.toggle('open',!open);});navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Buka menu');navigation.classList.remove('open');}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){menu.click();menu.focus();}});$('year').textContent=new Date().getFullYear();

// Detail tambahan per kendaraan (opsional). Bagian yang kosong otomatis disembunyikan.
// Contoh pengisian:
// avanza:{desc:'Deskripsi singkat.',specs:[['Kapasitas','7 penumpang'],['Transmisi','Manual']],features:['AC double blower','Audio Bluetooth'],gallery:['assets/avanza.webp','assets/avanza-interior.webp']}
const vehicleDetails={};
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const modal=$('vehicle-modal'),modalBody=$('vm-body');let lastFocus=null;
function altFor(v){return v.photo?(v.id.startsWith('zenix-')?'Foto referensi Innova Zenix HEV':v.name):'Ilustrasi kategori '+v.type;}
function openDetail(id,trigger){const v=vehicles.find(x=>x.id===id);if(!v)return;const d=vehicleDetails[id]||{};
const imgs=d.gallery&&d.gallery.length?d.gallery:[v.photo||'assets/'+v.illustration];
const specs=(d.specs||[]).map(s=>`<div><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join('');
const feats=(d.features||[]).map(f=>`<li>${esc(f)}</li>`).join('');
const standard=['Armada maksimal berusia 5 tahun','Perawatan rutin di bengkel resmi'].concat(v.service==='driver'?['Driver berpengalaman dan profesional']:[]).map(f=>`<li>${f}</li>`).join('');
const thumbs=imgs.length>1?`<div class="vm-thumbs">${imgs.map((s,i)=>`<button type="button" data-i="${i}" aria-label="Foto ${i+1}" aria-current="${i===0}"><img src="${esc(s)}" alt="" loading="lazy"></button>`).join('')}</div>`:'';
const wa='https://wa.me/628122985264?text='+encodeURIComponent('Halo VANRENT, saya ingin menanyakan unit '+v.name+'.');
modalBody.innerHTML=`<div class="vm-gallery"><div class="vm-main"><img id="vm-img" src="${esc(imgs[0])}" alt="${esc(altFor(v))}"><span class="kind">${esc(v.type)}</span></div>${thumbs}</div>
<div class="vm-info"><p class="eyebrow"><span></span> DETAIL ARMADA</p><h3 id="vm-title">${esc(v.name)}</h3><p class="vm-sub">${esc(v.detail)} · ${esc(v.type)}</p>
<div class="vm-price"><small>Mulai dari</small><strong>${money(v.price)}</strong></div>
${d.desc?`<p class="vm-desc">${esc(d.desc)}</p>`:''}
${specs?`<h4>Spesifikasi</h4><dl class="vm-specs">${specs}</dl>`:''}
${feats?`<h4>Fasilitas</h4><ul class="vm-features">${feats}</ul>`:''}
${!specs&&!feats&&!d.desc?'<p class="vm-desc">Spesifikasi, fasilitas, dan kondisi interior unit ini dikonfirmasi langsung oleh admin melalui WhatsApp.</p>':''}
<h4>Standar VANRENT</h4><ul class="vm-features">${standard}</ul>
<div class="vm-actions"><button type="button" class="btn" data-book="${esc(v.id)}">Pesan unit ini <span aria-hidden="true">↗</span></button><a class="btn ghost" href="${wa}" target="_blank" rel="noopener">Tanya via WhatsApp</a></div>
<p class="vm-note">${v.photo?'Foto merupakan referensi model; warna dan varian unit aktual dapat berbeda.':'Ilustrasi kategori; foto unit dapat berbeda.'} Tarif akhir dan ketersediaan dikonfirmasi oleh admin.</p></div>`;
const main=modalBody.querySelector('.vm-main'),img=$('vm-img');
if(!img.complete){main.classList.add('is-loading');const done=()=>main.classList.remove('is-loading');img.addEventListener('load',done,{once:true});img.addEventListener('error',done,{once:true});}
lastFocus=trigger||document.activeElement;document.documentElement.classList.add('modal-open');modal.showModal();const panel=modal.querySelector('.modal-panel');panel.scrollTop=0;panel.focus({preventScroll:true});}
function closeDetail(){if(modal.open)modal.close();}
modal.addEventListener('close',()=>{document.documentElement.classList.remove('modal-open');if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});});
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.modal-close')){closeDetail();return;}
const t=e.target.closest('.vm-thumbs button');if(t){const src=t.querySelector('img').getAttribute('src'),main=modalBody.querySelector('.vm-main'),img=$('vm-img');main.classList.add('is-loading');img.addEventListener('load',()=>main.classList.remove('is-loading'),{once:true});img.addEventListener('error',()=>main.classList.remove('is-loading'),{once:true});img.src=src;modalBody.querySelectorAll('.vm-thumbs button').forEach(b=>b.setAttribute('aria-current',String(b===t)));if(img.complete)main.classList.remove('is-loading');return;}
const b=e.target.closest('[data-book]');if(b){const v=vehicles.find(i=>i.id===b.dataset.book);if(!v)return;lastFocus=null;closeDetail();service.value=v.service;choices(v.id);goBooking();}});
grid.addEventListener('click',e=>{if(e.target.closest('[data-vehicle]'))return;const c=e.target.closest('.vehicle[data-id]');if(!c)return;openDetail(c.dataset.id,e.target.closest('.detail-link')||c.querySelector('.detail-link'));});

// Harga HiAce Premio pada hero mengikuti data armada
(()=>{const el=$('hx-price'),pv=vehicles.find(v=>v.id==='premio');if(el&&pv)el.textContent=money(pv.price);})();
// Penanda menu aktif saat menggulir
(()=>{const links=[...document.querySelectorAll('#navigation a')];const byId=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));if(!('IntersectionObserver' in window))return;
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;links.forEach(l=>{l.classList.remove('active');l.removeAttribute('aria-current');});const a=byId.get(en.target.id);if(a){a.classList.add('active');a.setAttribute('aria-current','true');}}),{rootMargin:'-45% 0px -50% 0px'});
byId.forEach((a,id)=>{const el=document.getElementById(id);if(el)io.observe(el);});})();
