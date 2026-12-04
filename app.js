const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rp=n=>(n<0?'-':'')+'Rp'+Math.abs(Math.round(n||0)).toLocaleString('id-ID');
const iso=d=>d.toLocaleDateString('sv-SE');
const fd=(s,t)=>{s=String(s==null?'':s);const m=/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/.exec(s);return m?m[3]+'/'+m[2]+'/'+m[1]+(t&&m[4]?' '+m[4]+':'+m[5]:''):s};
const dfmt=v=>v?String(v).slice(8,10)+'/'+String(v).slice(5,7)+'/'+String(v).slice(0,4):'';
const pd=s=>{const d=String(s||'').replace(/\D/g,'');if(d.length!=8)return null;const dd=+d.slice(0,2),mm=+d.slice(2,4);if(mm<1||mm>12||dd<1||dd>31)return null;return d.slice(4)+'-'+d.slice(2,4)+'-'+d.slice(0,2)};
const J=(s,d)=>{try{return JSON.parse(s||'')}catch(e){return d}};
const rd=(x,n)=>Math.round(x*(n||1))/(n||1);
const sumA=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);
const cps=b=>(+b.harga||0)/(+b.isi||1);
const isLow=b=>(+b.min>0&&+b.stok<=+b.min)||(+b.minq>0&&+b.stok/(+b.isi||1)<=+b.minq);
const mem={};
const store={get:(k,d)=>{try{return localStorage.getItem(k)||mem[k]||d}catch(e){return mem[k]||d}},set:(k,v)=>{mem[k]=v;try{localStorage.setItem(k,v)}catch(e){}}};
const LOGO='<svg viewBox="0 0 1024 1024" aria-hidden="true"><rect width="1024" height="1024" rx="224" style="fill:var(--card)"/><g style="fill:var(--ink-dark)"><rect x="312" y="226" width="400" height="214" rx="46"/><path d="M436 430h152l40 92H396z"/><rect x="206" y="506" width="612" height="308" rx="76"/></g><g style="fill:var(--card)"><rect x="356" y="270" width="312" height="126" rx="26"/><circle cx="372" cy="604" r="34"/><circle cx="512" cy="604" r="34"/><circle cx="652" cy="604" r="34"/><circle cx="372" cy="706" r="34"/><circle cx="512" cy="706" r="34"/><rect x="618" y="672" width="68" height="68" rx="20"/></g></svg>';
const TH=[['crumb','Crumb',28],['matcha','Matcha',95],['berry','Berry',335],['ocean','Ocean',200],['sunset','Sunset',12],['lilac','Lilac',268]];
function theme(){const h=document.documentElement;h.dataset.t=store.get('pt','crumb');h.dataset.m=store.get('pm','dark');const m=document.querySelector('meta[name=theme-color]');if(m&&document.body)m.content=getComputedStyle(document.body).backgroundColor}theme();
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();S.bip=e});
function net(){let b=document.getElementById('off');if(!navigator.onLine){if(!b){b=document.createElement('div');b.id='off';b.textContent='Offline: perubahan tidak bisa disimpan sampai tersambung lagi';document.body.appendChild(b)}}else if(b)b.remove()}
window.addEventListener('online',net);window.addEventListener('offline',net);net();
const blank=()=>({tgl:'',cust:'',dv:0,dt:'Rp',cl:'',cv:0,ct:'Rp',m:'Tunai',paid:0});
const S={foto:{},u:null,pin:'',d:{},ts:{},cfg:{},cart:[],adj:blank(),rp:'month',cat:'Semua',q:'',cab:'*',edit:null};
const A={},CR={};
S.ck={};
const dIn=(id,v)=>`<input class=dt type=date id=${id} value="${v||''}">`;
const dv_=id=>(document.getElementById(id)||{}).value||'';
const WR=['checkout','ordel','belanja','income','opname','produksi','produksidel','kastgl','save','del','cleardata','setcfg'];
const stale=()=>{Object.values(S.ck).forEach(c=>c.t=0);Object.keys(S.ts).forEach(k=>S.ts[k]=0)};
let _ck;const ckSave=()=>{clearTimeout(_ck);_ck=setTimeout(()=>{try{if(!S.u)return;const j=JSON.stringify({uid:S.u.id,c:S.ck});if(j.length<900000)sessionStorage.setItem('pos_ck',j)}catch(e){}},500)};
const ckLoad=()=>{try{const h=JSON.parse(sessionStorage.getItem('pos_ck')||'null');if(h&&S.u&&h.uid==S.u.id){S.ck=h.c||{};Object.values(S.ck).forEach(c=>c.t=0)}}catch(e){}};
const dropId=id=>{const f=a=>Array.isArray(a)?a.filter(x=>!(x&&x.id==id)):a;['Kas','KasL'].forEach(k=>{if(S.d[k])S.d[k]=f(S.d[k])});Object.values(S.ck).forEach(c=>{if(Array.isArray(c.v))c.v=f(c.v)})};
const kasAll=()=>(S.d.Kas||[]).concat(S.d.KasL||[]);
let toastT;
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>e.style.display='none',2800)}
const POS_API=window.POS_API||'';
const rpc=(f,a,pin)=>{
if(!POS_API&&typeof google!=='undefined'&&google.script&&google.script.run)return new Promise((ok,no)=>google.script.run.withSuccessHandler(ok).withFailureHandler(no).api(f,a,pin));
const ac=new AbortController(),to=setTimeout(()=>ac.abort(),45000);
return fetch(POS_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({f,a,pin}),redirect:'follow',signal:ac.signal})
.then(r=>r.json()).then(j=>{if(!j||!j.ok)throw new Error((j&&j.e)||'Gagal');return j.r})
.catch(e=>{throw e&&e.name=='AbortError'?new Error('Server tidak merespons, coba lagi'):(e instanceof TypeError?new Error('Tidak ada koneksi ke server'):e)})
.finally(()=>clearTimeout(to))};
const call=(f,a)=>rpc(f,a,S.pin).then(r=>{if(WR.includes(f))stale();return r}).catch(e=>{toast(String(e&&e.message||e).replace(/^Error: /,''));throw e});
window.addEventListener('unhandledrejection',e=>e.preventDefault());
const SKEL='<div class=sk></div><div class=sk></div><div class="sk s"></div>';
const MASTER=['Produk','Bahan','Resep','Pool','Cabang','Produksi','KasL'],FRESH=45000;
let _pt;const persist=()=>{clearTimeout(_pt);_pt=setTimeout(()=>{try{if(!S.u)return;const o={};MASTER.forEach(k=>{if(S.d[k])o[k]=S.d[k]});const j=JSON.stringify({uid:S.u.id,d:o});if(j.length<1500000)sessionStorage.setItem('pos_d',j)}catch(e){}},400)};
const hydrate=()=>{try{const h=JSON.parse(sessionStorage.getItem('pos_d')||'null');if(h&&S.u&&h.uid==S.u.id)MASTER.forEach(k=>{if(h.d[k]&&!S.d[k]){S.d[k]=h.d[k];S.ts[k]=0}})}catch(e){}};
const LN=n=>n=='KasL'?'Kas':n;
const ls=async n=>{const r=await call('list',LN(n));S.d[n]=r;S.ts[n]=Date.now();persist();return r};
const multi=ns=>ns.length==1?call('list',LN(ns[0])).then(r=>[r]):rpc('multi',ns.map(LN),S.pin).catch(()=>Promise.all(ns.map(n=>call('list',LN(n)))));
async function swrView(names,draw){const tk=S.tok,have=names.every(n=>S.d[n]),fresh=have&&names.every(n=>Date.now()-(S.ts[n]||0)<FRESH);
if(have)draw();else $('#main').innerHTML=SKEL;
if(fresh)return;
const r=await multi(names);let ch=!have;names.forEach((n,i)=>{if(JSON.stringify(S.d[n])!=JSON.stringify(r[i]))ch=true;S.d[n]=r[i];S.ts[n]=Date.now()});persist();if(ch&&S.tok===tk)draw()}
async function swr(key,get,draw,hdr,ttl){const tk=S.tok,c=S.ck[key];S.cur=key;
if(c)draw(c.v);else $('#main').innerHTML=(hdr?hdr():'')+SKEL;
if(c&&Date.now()-c.t<(ttl||20000))return;
const v=await get();const ch=!c||JSON.stringify(v)!=JSON.stringify(c.v);S.ck[key]={t:Date.now(),v};ckSave();
if(S.tok===tk&&S.cur===key&&ch)draw(v)}
const modal=h=>{$('#m').innerHTML='<div>'+h+'</div>';$('#m').style.display='flex'};
const closeM=()=>{$('#m').style.display='none';$('#m').innerHTML=''};
function ask(msg,fn){S.ask=fn;modal(`<h2>${esc(msg)}</h2><div class=row style="margin-top:8px"><button class=btn data-a=yes>Ya, lanjutkan</button><button class="btn g" data-a=x>Batal</button></div>`)}
A.yes=()=>{const f=S.ask;S.ask=null;closeM();if(f)f()};
function printHtml(html){const w=(+S.cfg.lebar)==58?58:80;
const win=window.open('','_blank','width=440,height=700');
if(!win){toast('Pop-up diblokir. Izinkan pop-up atau pakai Ctrl+P');return}
const D=prDim(S.cfg),W=D.W,css='@page{size:'+w+'mm auto;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0;background:#fff}body{font-family:Arial,Helvetica,sans-serif;font-size:'+(w==58?10:12)+'px;line-height:1.35;color:#000}.struk{width:'+W+'mm!important;max-width:none!important;margin:0 0 0 '+D.X+'mm!important;padding:2mm 1mm 2mm 0!important;color:#000;background:#fff}.r{display:flex;justify-content:space-between;align-items:flex-start;gap:4px;padding:1px 0}.r span:first-child{min-width:0;overflow-wrap:anywhere}.r span+span{white-space:nowrap;text-align:right}hr{border:0;border-top:1px dashed #000;margin:5px 0}img.lg{display:block;max-width:60%;max-height:50px;margin:0 auto 5px}table{width:100%;border-collapse:collapse}td{padding:0;border:0}';
win.document.open();win.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>Struk</title><style>'+css+'</style></head><body>'+html+'</body></html>');win.document.close();
win.onafterprint=()=>win.close();setTimeout(()=>{try{win.focus();win.print()}catch(e){}},400)}
A.prts=()=>printHtml(S.lastS||'');
A.prt=()=>{try{window.print()}catch(e){toast('Tekan Ctrl+P untuk mencetak')}};
A.x=closeM;
const adm=()=>S.u&&S.u.role=='admin';
const cabName=id=>(S.d.Cabang||[]).find(c=>c.id==(id||'pusat'))?.nama||id||'Pusat';
const katList=()=>[...new Set(['Biaya','Pemasukan lain','Modal','Prive','Material Loss','Penjualan','Bunga','Pajak',...(S.cfg.katKeluar||'').split(',').map(s=>s.trim()).filter(Boolean)])];
/* ---------- Navigasi ---------- */
const MENU=[['kasir','Kasir',vKasir,'&#129534;'],['dash','Dashboard',vDash,'&#128202;'],['produk','Produk',()=>crud('Produk','Produk',F.produk,{sort:1}),'&#129360;'],['stok','Stok',()=>crud('Bahan','Stok bahan',F.bahan,{top:lowBanner,sort:1}),'&#128230;'],['opname','Opname',vOpname,'&#9989;'],['resep','Resep',vResep,'&#128214;'],['produksi','Produksi',vProduksi,'&#127981;'],['hpp','HPP',vHpp,'&#129518;'],['hppsim','HPP Maker',vHs,'&#9878;&#65039;'],['pengeluaran','Pengeluaran',vExp,'&#128184;'],['pemasukan','Pemasukan',vInc,'&#128181;'],['kas','Kas',()=>crud('Kas','Kas masuk & keluar',F.kas,{rev:1,ex:'kas',top:kasTop,filter:kasFlt,args:kasArgs,hdr:()=>rangeBar(2)}),'&#128176;'],['lr','Laba rugi',vLR,'&#128200;'],['struk','Struk',vStruk,'&#128424;&#65039;'],['data','Data',vData,'&#128465;'],['akun','Akun',vAkun,'&#128100;']];
const PERMS=[['ordedit','Edit/hapus order','&#9999;']];
const HIDDEN=[['log','Log hapus',vLog]];
function go(id){S.tok=(S.tok||0)+1;S.page=id;const m=MENU.concat(HIDDEN).find(x=>x[0]==id);S.view=m[2];
document.querySelectorAll('nav a[data-id]').forEach(a=>a.classList.toggle('on',a.dataset.id==id));
document.body.classList.remove('cartopen');const mo=document.querySelector('nav a.mo');if(mo)mo.classList.toggle('on',!document.querySelector('nav a.pri.on'));
if(S.rp=='c'||(id=='lr'&&(S.rp=='today'||S.rp=='all')))S.rp='month';
S.r=preset(S.rp);m[2]();window.scrollTo(0,0);const na=document.querySelector('nav a.on');if(na)navTo(na)}
function navTo(el){const n=$('#nav');n.scrollTo({left:el.offsetLeft-n.clientWidth/2+el.offsetWidth/2,behavior:'smooth'})}
let navDrag=null;
function navFx(){const n=$('#nav');if(n._fx)return;n._fx=1;
n.addEventListener('wheel',e=>{if(n.scrollWidth>n.clientWidth&&Math.abs(e.deltaY)>=Math.abs(e.deltaX)){n.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
n.addEventListener('mousedown',e=>{navDrag={x:e.clientX,l:n.scrollLeft,m:0}});
window.addEventListener('mousemove',e=>{if(!navDrag)return;const dx=e.clientX-navDrag.x;if(Math.abs(dx)>4)navDrag.m=1;if(navDrag.m)n.scrollLeft=navDrag.l-dx});
window.addEventListener('mouseup',()=>{setTimeout(()=>{navDrag=null},0)});
n.addEventListener('click',e=>{if(navDrag&&navDrag.m){e.stopPropagation();e.preventDefault()}},true)}
function boot(){
const al=MENU.filter(m=>S.u.menu.includes(m[0])),PRI=['kasir','dash','stok','produk','pengeluaran','kas','resep','produksi'];
let pri=al.length<=5?al.map(m=>m[0]):PRI.filter(k=>al.some(m=>m[0]==k)).slice(0,4);
if(al.length>5&&pri.length<4)al.forEach(m=>{if(pri.length<4&&!pri.includes(m[0])&&m[0]!='akun')pri.push(m[0])});
if(al.length>5&&al.some(m=>m[0]=='akun'))pri=pri.slice(0,3).concat(['akun']);
document.body.classList.add('app');$('#nav').hidden=false;
$('#nav').innerHTML='<b><span class=lgo>'+LOGO+'</span><span>'+esc(S.cfg.toko||'POS TOKO')+'</span></b>'+al.map(m=>`<a data-a=go data-id=${m[0]} class="${pri.includes(m[0])?'pri':''}"><i>${m[3]}</i><span>${m[1]}</span></a>`).join('')+(al.length>5?'<a class=mo data-a=more><i>&#9776;</i><span>Menu</span></a>':'')+'<span class=sp></span><a data-a=out class=lo><i>&#128682;</i><span>Keluar</span></a>';
navFx();go(S.u.menu.includes('kasir')?'kasir':'akun')}
function sheetHtml(){const al=MENU.filter(m=>S.u.menu.includes(m[0])),t=store.get('pt','crumb'),md=store.get('pm','dark');
return `<div class=bk data-a=morex></div><div class=bx><div class=shh><span class=lgo>${LOGO}</span><div><b>${esc(S.cfg.toko||'POS TOKO')}</b><br><span class=mut>${esc(S.u.nama)} &#183; ${esc(S.u.role)}</span></div></div>
<div class=mgrid>${al.map(m=>`<a data-a=go data-id=${m[0]} class="${S.page==m[0]?'on':''}"><i>${m[3]}</i><span>${m[1]}</span></a>`).join('')}</div>
<div class=sw>${TH.map(([k,l,h])=>`<button title="${l}" data-a=theme data-t=${k} class="${t==k?'on':''}" style="background:hsl(${h} 55% 62%)"></button>`).join('')}</div>
<div class=row style="padding:0 0 4px"><div class=seg><button class="chip ${md=='light'?'on':''}" data-a=mode data-m=light>&#9728; Terang</button><button class="chip ${md=='dark'?'on':''}" data-a=mode data-m=dark>&#127769; Gelap</button></div><button class="btn g sm" data-a=out style="margin-left:auto">Keluar</button></div></div>`}
A.more=()=>{let s=$('#sheet');if(!s){s=document.createElement('div');s.id='sheet';document.body.appendChild(s)}s.innerHTML=sheetHtml();s.classList.add('open')};
A.morex=()=>{const s=$('#sheet');if(s)s.classList.remove('open')};
A.cartx=()=>document.body.classList.remove('cartopen');
document.addEventListener('toggle',e=>{const t=e.target;if(t.classList&&t.classList.contains('adjx'))S.adjOpen=t.open},true);
A.go=d=>{A.morex();go(d.id)};
A.out=()=>{if(A.morex)A.morex();document.body.classList.remove('app','cartopen');if(String(S.pin).indexOf('tk:')==0)call('logout').catch(()=>{});store.set('tk','');S.u=null;S.pin='';S.cart=[];S.edit=null;S.adj=blank();S.d={};S.ts={};S.ck={};try{sessionStorage.removeItem('pos_d');sessionStorage.removeItem('pos_ck')}catch(e){}S.cab='*';$('#nav').hidden=true;loginView()};
function loginView(){$('#main').innerHTML='<div class="card lg"><div class=lgo>'+LOGO+'</div><h2>POS TOKO</h2><span class=mut>Masukkan PIN</span><input id=pin type=password inputmode=numeric autocomplete=off maxlength=6><label class=ck style="display:flex;gap:8px;align-items:center;justify-content:center;color:var(--ink);font-size:13px;margin:0 0 14px"><input type=checkbox id=rm>Tetap login di perangkat ini</label><button class=btn data-a=login>Masuk</button></div>';setTimeout(()=>{const p=$('#pin');p&&p.focus()},50)}
function loginOk(r){S.u=r.u;S.cfg=r.cfg||{};S.d.Cabang=r.Cabang||[];S.d.Produk=r.Produk||[];S.url=POS_API?(location.origin+location.pathname):(r.url||'');
hydrate();ckLoad();S.ts={};const t0=Date.now();['Cabang','Produk'].forEach(k=>S.ts[k]=t0);Object.keys(r.d||{}).forEach(k=>{S.d[k]=r.d[k];S.ts[k]=t0});persist();
if(r.tk){store.set('tk',r.tk);if(store.get('tk','')==r.tk)S.pin='tk:'+r.tk;else toast('Penyimpanan perangkat tidak tersedia, login tidak disimpan')}
boot();loadFoto();setTimeout(prefetch,900)}
async function prefetch(){if(!S.u)return;const m=S.u.menu,r=preset('month'),uid=S.u.id;
const run=async(k,f)=>{if(!S.u||S.u.id!=uid)return;const c=S.ck[k];if(c&&Date.now()-c.t<20000)return;try{const v=await f();S.ck[k]={t:Date.now(),v};ckSave()}catch(e){}};
if(m.includes('dash'))await run('dash|'+r.from+r.to+S.cab,()=>rpc('dash',{...r,cabang:S.cab},S.pin));
if(m.includes('kas'))await run('kas|'+r.from+r.to,()=>rpc('list',{n:'Kas',from:r.from,to:r.to},S.pin));
if(S.u&&S.u.id==uid&&(m.includes('pengeluaran')||m.includes('pemasukan'))){try{S.d.KasL=await rpc('list','Kas',S.pin);S.ts.KasL=Date.now();persist()}catch(e){}}}
A.login=async(d,b)=>{const p=$('#pin').value.trim();if(!p)return toast('Masukkan PIN');S.pin=p;if(b)b.disabled=true;
try{const r=await call('login',{remember:!!($('#rm')&&$('#rm').checked)});if(!r){toast('PIN salah');S.pin='';$('#pin').value='';return}loginOk(r)}catch(e){S.pin=''}finally{if(b)b.disabled=false}};
async function autoLogin(){const tk=store.get('tk','');if(!tk)return loginView();S.pin='tk:'+tk;$('#main').innerHTML='<p class=mut style="padding:24px">Memuat&#8230;</p>';
try{const r=await call('login');if(!r){store.set('tk','');S.pin='';return loginView()}loginOk(r)}catch(e){S.pin='';loginView()}}
const isD=t=>t&&t.tagName=='INPUT'&&(t.type=='date'||t.type=='datetime-local');
const pick=t=>{try{t.showPicker()}catch(x){}};
document.addEventListener('click',e=>{if(isD(e.target))pick(e.target)});
document.addEventListener('keydown',e=>{if(isD(e.target)&&e.key!='Tab'&&e.key!='Escape'){e.preventDefault();if(e.key=='Enter'||e.key==' ')pick(e.target)}},true);
document.addEventListener('paste',e=>{if(isD(e.target))e.preventDefault()},true);
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='pin')A.login({},$('.card.lg .btn'))});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a]){if(b.dataset.busy)return;const r=A[b.dataset.a](b.dataset,b);if(r&&typeof r.then=='function'){b.dataset.busy=1;b.classList.add('busy');const dn=()=>{delete b.dataset.busy;b.classList.remove('busy')};r.then(dn,dn)}}if(e.target.id=='m')closeM()});
/* ---------- Rentang tanggal & cabang ---------- */
function preset(p){const d=new Date(),t=iso(d);
if(p=='today')return{from:t,to:t};
if(p=='yesterday'){const y=new Date(d);y.setDate(d.getDate()-1);return{from:iso(y),to:iso(y)}}
if(p=='all')return{from:'2000-01-01',to:'2099-12-31'};
if(p=='week'){const a=new Date(d);a.setDate(d.getDate()-(d.getDay()+6)%7);const b=new Date(a);b.setDate(a.getDate()+6);return{from:iso(a),to:iso(b)}}
return{from:iso(new Date(d.getFullYear(),d.getMonth(),1)),to:iso(new Date(d.getFullYear(),d.getMonth()+1,0))}}
const rangeBar=lr=>{const P=[['today','Hari ini'],['yesterday','Kemarin'],['week','Minggu ini'],['month','Bulan ini']];if(lr==2)P.push(['all','Semua']);
return `<div class="bar2 np">${P.filter(x=>!(lr==1&&x[0]=='today')).map(([k,l])=>`<button class="chip ${S.rp==k?'on':''}" data-a=rp data-p=${k}>${l}</button>`).join('')}<span class=cu>${dIn('f',S.rp=='all'?'':S.r.from)}${dIn('t',S.rp=='all'?'':S.r.to)}<button class=btn data-a=rc>Terapkan</button></span></div>`};
const cabBar=()=>adm()?`<div class="bar2 np">${[['*','Semua cabang'],...(S.d.Cabang||[]).map(c=>[c.id,c.nama])].map(([k,l])=>`<button class="chip ${S.cab==k?'on':''}" data-a=cab data-c="${esc(k)}">${esc(l)}</button>`).join('')}</div>`:'';
A.rp=d=>{S.rp=d.p;S.r=preset(d.p);S.view()};
A.rc=()=>{const f=dv_('f'),t=dv_('t');if(!f||!t||f>t)return toast('Pilih rentang tanggal yang valid');S.rp='c';S.r={from:f,to:t};S.view()};
A.cab=d=>{S.cab=d.c;S.view()};
/* ---------- Kasir ---------- */
async function vKasir(){if(S.d.Produk)drawKasir();else $('#main').innerHTML=SKEL;
const p=await call('list','Produk'),ch=JSON.stringify(p)!=JSON.stringify(S.d.Produk);S.d.Produk=p;if(S.view===vKasir&&(ch||!$('#sq')))drawKasir()}
function gridHtml(){const q=S.q.toLowerCase();
return S.d.Produk.filter(p=>(S.cat=='Semua'||p.kategori==S.cat)&&String(p.nama).toLowerCase().includes(q)).map(p=>{const v=J(p.varian,[]),st=p.vs&&p.vs['']!==undefined?`<br><span class="${p.vs['']<=0?'neg':''}">Stok ${rd(p.vs[''],100)}</span>`:'';
return `<button class=tile data-a=pick data-id=${p.id}>${S.foto[p.id]?`<img src="${esc(S.foto[p.id])}" alt="">`:''}<b>${esc(p.nama)}</b><span>${v.length?v.length+' varian':esc(p.kategori||'')}${st}</span><em>${rp(p.harga)}</em></button>`}).join('')||'<p class=mut>Belum ada produk. Tambahkan di menu Produk.</p>'}
function drawKasir(){const P=S.d.Produk,cats=['Semua',...new Set(P.map(p=>p.kategori).filter(Boolean))];
if(!cats.includes(S.cat))S.cat='Semua';
$('#main').innerHTML=`<div class=pos><section><div class=row style="padding-top:0;flex-wrap:nowrap;align-items:center"><div class=srch><span class=si>&#128269;</span><input id=sq placeholder="Cari produk" value="${esc(S.q)}"></div><button class=chip data-a=hist>&#128344; Riwayat</button></div><div class="row catrow">${cats.map(c=>`<button class="chip ${S.cat==c?'on':''}" data-a=cat data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
<div class=grid id=grid>${gridHtml()}</div></section>
<aside class="card cart" id=cart></aside></div><div id=cbk data-a=cartx></div><button class=fab data-a=tocart id=fab hidden></button>`;
let tm;$('#sq').oninput=e=>{S.q=e.target.value;clearTimeout(tm);tm=setTimeout(()=>{const g=$('#grid');if(g)g.innerHTML=gridHtml()},80)};
cartDraw()}
A.cat=d=>{S.cat=d.c;drawKasir()};
A.tocart=()=>document.body.classList.add('cartopen');
A.pick=d=>{const p=S.d.Produk.find(x=>x.id==d.id),v=J(p.varian,[]);
if(!v.length)return addCart(p);
modal(`<h2>${esc(p.nama)}</h2><p class=mut>Pilih varian</p>${v.map((x,i)=>`<button class="btn g big" style="margin-bottom:8px;display:flex;justify-content:space-between" data-a=pickv data-id=${p.id} data-i=${i}><span>${esc(x.n)}${p.vs&&p.vs[x.n]!==undefined?` <span class="mut ${p.vs[x.n]<=0?'neg':''}">&#183; stok ${rd(p.vs[x.n],100)}</span>`:''}</span><span>${rp(+p.harga+ +x.p)}</span></button>`).join('')}<button class="btn g big" data-a=x>Batal</button>`)};
A.pickv=d=>{const p=S.d.Produk.find(x=>x.id==d.id);addCart(p,J(p.varian,[])[d.i]);closeM()};
function addCart(p,v){const k=p.id+'|'+(v?v.n:''),c=S.cart.find(x=>x.k==k);
c?c.qty++:S.cart.push({k,pid:p.id,nama:p.nama,varian:v?v.n:'',harga:+p.harga+(v?+v.p:0),qty:1});cartDraw();warnStok(p,v)}
function warnStok(p,v){const t=p.tr&&p.tr[v?v.n:''];if(!t||!(t.g>0))return;let use=0;S.cart.forEach(i=>{const P=S.d.Produk.find(x=>x.id==i.pid),e=P&&P.tr&&P.tr[i.varian];if(e&&e.r==t.r)use+=e.g*i.qty});if(use>t.s)toast('Stok '+p.nama+(v?' '+v.n:'')+' tinggal '+rd(Math.max(0,t.s/t.g),100)+' pcs (stok digabung satu resep)')}
A.qty=d=>{const c=S.cart.find(x=>x.k==d.k);if(!c)return;c.qty+=+d.s;if(c.qty<=0)S.cart=S.cart.filter(x=>x!=c);cartDraw()};
function calc(){const a=S.adj,sub=S.cart.reduce((s,i)=>s+i.harga*i.qty,0),
d=Math.round(Math.min(sub,a.dt=='%'?sub*Math.min(a.dv,100)/100:a.dv)),c=Math.round(a.ct=='%'?(sub-d)*a.cv/100:a.cv);
return{sub,d,c,total:sub-d+c}}
function cartDraw(){const a=S.adj,el=$('#cart');if(!el)return;
el.innerHTML=`${S.edit?`<div class=banner><span>Mengedit order ${esc(S.edit.slice(-8))}</span><button class="btn sm" data-a=editx>Batal</button></div>`:''}<div class=bar style="margin-bottom:8px"><h2 style="margin:0">Pesanan</h2><span style="display:flex;gap:6px"><button class="btn g sm" data-a=reset>Reset</button><button class="btn sm mobonly" data-a=cartx>Tutup</button></span></div><input data-j=cust value="${esc(a.cust)}" placeholder="Nama customer (opsional)" maxlength=40 style="margin-bottom:6px">${S.edit&&adm()?`<label>Tanggal &amp; jam order (admin)</label><input type=datetime-local data-j=tgl value="${esc(a.tgl||'')}" style="margin-bottom:6px">`:''}${S.cart.map(i=>`<div class=ci><div><b>${esc(i.nama)}</b>${i.varian?`<br><span class=mut>${esc(i.varian)}</span>`:''}<br><span class=mut>${rp(i.harga)}</span></div><div class=q><button data-a=qty data-k="${esc(i.k)}" data-s=-1>&#8722;</button>${i.qty}<button data-a=qty data-k="${esc(i.k)}" data-s=1>+</button></div></div>`).join('')||'<p class=mut>Pilih produk untuk memulai.</p>'}
<details class=adjx ${S.adjOpen||a.dv||a.cv||a.cl?'open':''}><summary>Diskon &amp; biaya tambahan</summary><div class=adj><label class=full>Diskon (opsional)</label><input type=number min=0 data-j=dv value="${a.dv||''}" placeholder=0 style="grid-column:1/3"><select data-j=dt><option ${a.dt=='Rp'?'selected':''}>Rp</option><option ${a.dt=='%'?'selected':''}>%</option></select>
<label class=full>Biaya tambahan (opsional)</label><input data-j=cl value="${esc(a.cl)}" placeholder="Mis. packing, ongkir" class=full><input type=number min=0 data-j=cv value="${a.cv||''}" placeholder=0 style="grid-column:1/3"><select data-j=ct><option ${a.ct=='Rp'?'selected':''}>Rp</option><option ${a.ct=='%'?'selected':''}>%</option></select>
</div></details><div class=adj><select data-j=m class=full>${['Tunai','QRIS'].map(m=>`<option ${a.m==m?'selected':''}>${m}</option>`).join('')}</select>
<input type=number min=0 data-j=paid value="${a.paid||''}" placeholder="Uang diterima" class=full ${a.m!='Tunai'?'hidden':''}></div>
<div class=paybar><div class=tot id=tot></div><button class="btn big" style="margin-top:6px;text-align:center" data-a=pay ${S.cart.length?'':'disabled'}>${S.edit?'Simpan perubahan':'Bayar'}</button></div>`;
totDraw()}
A.reset=()=>{const go=()=>{S.cart=[];S.adj=blank();S.edit=null;cartDraw()};if(S.cart.length)ask('Reset pesanan ini?',go);else go()};
A.editx=()=>{S.edit=null;S.cart=[];S.adj=blank();cartDraw()};
function totDraw(){const c=calc(),a=S.adj;
$('#tot').innerHTML=`<div><span>Subtotal</span><span>${rp(c.sub)}</span></div>${c.d?`<div><span>Diskon</span><span>-${rp(c.d)}</span></div>`:''}${c.c?`<div><span>${esc(a.cl||'Biaya tambahan')}</span><span>${rp(c.c)}</span></div>`:''}<div class=gt><span>Total</span><span>${rp(c.total)}</span></div>${a.m=='Tunai'&&a.paid?`<div><span>Kembalian</span><span class="${a.paid<c.total?'neg':''}">${rp(a.paid-c.total)}</span></div>`:''}`;
const f=$('#fab'),n=S.cart.reduce((s,i)=>s+i.qty,0);if(f){f.hidden=!n;f.innerHTML=`<span>&#128722; ${n} item</span><span>${rp(c.total)} &rsaquo;</span>`}}
A.pay=async(d,b)=>{const c=calc(),a={...S.adj};if(!S.cart.length)return;
if(a.m=='Tunai'&&a.paid&&a.paid<c.total)return toast('Uang diterima kurang');
b.disabled=true;
try{const t=await call('checkout',{items:S.cart.map(i=>({pid:i.pid,nama:i.nama,varian:i.varian,qty:i.qty})),dt:a.dt,dv:a.dv,ct:a.ct,cv:a.cv,cl:a.cl,cust:a.cust,bayar:a.m=='Tunai'?a.paid:0,metode:a.m,editId:S.edit,tgl:S.edit&&adm()?a.tgl:''});
struk(t,a);if(S.cfg.autoPrint=='1')printHtml(S.lastS);S.cart=[];S.adj=blank();S.edit=null;S.adjOpen=false;document.body.classList.remove('cartopen');cartDraw();if(t.warn&&t.warn.length)toast('Stok kurang: '+t.warn.join(', '));call('list','Produk').then(p=>{S.d.Produk=p;const g=$('#grid');if(g)g.innerHTML=gridHtml()})}catch(e){b.disabled=false}};
/* ---------- Struk (tampilan & cetak) ---------- */
function prDim(c){c=c||{};const w=(+c.lebar)==58,W=+c.prW>0?+c.prW:(w?44:66),X=String(c.prX||'')!==''&&!isNaN(+c.prX)?+c.prX:1;return{W,X}}
function strukBody(t,a,c){c=c||S.cfg||{};const w58=(+c.lebar)==58,pr=(l,v)=>`<div class=r style="padding:1px 0"><span>${l}</span>${v?`<span>${v}</span>`:''}</div>`,td='padding:0;border:0;vertical-align:top;font-size:inherit;',ki=[['Transaksi',esc(t.id)],['Tanggal',esc(fd(t.tgl,1))]];
if(c.showKasir!='0')ki.push(['Kasir',esc(t.kasir)]);if(t.cust)ki.push(['Pemesan',esc(t.cust)]);
return `<div class="struk pr ${w58?'w58':'w80'}" style="width:${prDim(c).W}mm;max-width:100%;margin:0 auto">${c.logo&&c.showLogo!='0'?`<img class=lg src="${esc(c.logo)}">`:''}<div style="text-align:center"><b>${esc(c.toko||'POS TOKO')}</b>${c.alamat?'<br>'+esc(c.alamat):''}${c.telp?'<br>'+esc(c.telp):''}</div><div style="height:10px"></div>
<table style="width:100%;border-collapse:collapse">${ki.map(k=>`<tr><td style="${td}white-space:nowrap;width:1%">${k[0]}</td><td style="${td}width:1%;padding:0 4px">:</td><td style="${td}overflow-wrap:anywhere">${k[1]}</td></tr>`).join('')}</table><hr>
${t.items.map(i=>`<div class=r><span>${esc(i.nama)}${i.varian?' ('+esc(i.varian)+')':''}</span></div><div class=r><span>${i.qty} x ${rp(i.harga)}</span><span>${rp(i.qty*i.harga)}</span></div>`).join('')}<hr>
<div class=r><span>Subtotal</span><span>${rp(t.subtotal)}</span></div>${t.diskon?`<div class=r><span>Diskon</span><span>-${rp(t.diskon)}</span></div>`:''}${t.charge?`<div class=r><span>${esc((a&&a.cl)||'Biaya tambahan')}</span><span>${rp(t.charge)}</span></div>`:''}
<div class=r style="padding:3px 0 2px"><b>TOTAL</b><b>${rp(t.total)}</b></div><div style="margin-top:3px;padding-top:4px;border-top:1px dotted currentColor">${pr(esc(t.metode))}${t.metode=='Tunai'&&a&&a.paid?pr('Bayar',rp(a.paid))+pr('Kembali',rp(a.paid-t.total)):''}</div><div style="height:10px"></div><hr><div style="text-align:center">${esc(c.footer||'Terima kasih').replace(/\n/g,'<br>')}</div></div>`}
function struk(t,a){S.lastS=strukBody(t,a);modal(S.lastS+`<div class="row np" style="margin:14px 0 0"><button class=btn data-a=prts>Cetak struk</button><button class="btn g" data-a=x>Tutup</button></div>`)}
/* ---------- Riwayat order (Kasir) ---------- */
const HP=[['today','Hari ini'],['yesterday','Kemarin'],['week','Minggu ini'],['month','Bulan ini'],['all','Semua']];
A.hist=()=>{S.hp='today';S.hl=100;S.view=vHist;vHist()};
function vHist(){S.hp=S.hp||'today';S.hl=S.hl||100;if(S.hp!='c'||!S.hr)S.hr=preset(S.hp=='c'?'today':S.hp);
return swr('hist|'+S.hr.from+S.hr.to+'|'+S.hl,()=>call('orders',{...S.hr,limit:S.hl}),drawHist,histHdr,10000)}
function histHdr(){return `<div class=bar><h2>Riwayat order</h2><span style="display:flex;gap:8px"><button class="btn g" data-a=exp data-k=orders>Ekspor</button><button class="btn g" data-a=kasirback>&#8592; Kasir</button>${adm()?'<button class="btn g" data-a=log>&#128465; Log hapus</button>':''}</span></div>
<div class="bar2 np">${HP.map(([k,l])=>`<button class="chip ${S.hp==k?'on':''}" data-a=hp data-p=${k}>${l}</button>`).join('')}</div>
<div class="bar2 np"><label class=dl>Dari${dIn('hf',S.hp=='all'?'':S.hr.from)}</label><label class=dl>Sampai${dIn('ht',S.hp=='all'?'':S.hr.to)}</label><button class=btn data-a=hrange>Terapkan</button></div>`}
function drawHist(L){S.ords=L;
$('#main').innerHTML=histHdr()+`${L.length>=S.hl?`<p class=mut>Menampilkan ${L.length} order terbaru.${S.hl<1000?' <button class="btn g sm" data-a=hmore>Muat lebih banyak</button>':' Persempit rentang tanggal untuk melihat yang lain.'}</p>`:`<p class=mut>${L.length} order</p>`}<div class=card><div class=tw><table><tr><th>Waktu</th><th>Order</th><th>Kasir</th><th class=num>Total</th><th>Bayar</th><th></th></tr>${L.map(o=>`<tr><td>${esc(fd(o.tgl,1))}</td><td>${esc(o.id.slice(-8))}${o.cust?' &#183; '+esc(o.cust):''}<br><span class=mut>${o.items.map(i=>esc(i.nama)+'&#215;'+i.qty).join(', ')}</span></td><td>${esc(o.kasir)}</td><td class=num>${rp(o.total)}</td><td>${esc(o.metode)}</td><td class=ac><button class="btn g" data-a=hstruk data-id=${o.id}>Struk</button>${o.edit?` <button class="btn g" data-a=hedit data-id=${o.id}>Edit</button> <button class="btn g" data-a=hdel data-id=${o.id}>Hapus</button>`:''}</td></tr>`).join('')||'<tr><td class=mut>Belum ada order di rentang ini</td></tr>'}</table></div></div>`}
A.hp=d=>{S.hp=d.p;S.hl=100;vHist()};
A.hmore=()=>{S.hl=Math.min(1000,(S.hl||100)+100);vHist()};
A.kasirback=()=>go('kasir');
A.hrange=()=>{const f=dv_('hf'),t=dv_('ht');if(!f||!t||f>t)return toast('Pilih rentang tanggal yang valid');S.hp='c';S.hr={from:f,to:t};S.hl=100;vHist()};
A.hstruk=d=>{const t=S.ords.find(x=>x.id==d.id);struk(t,{cl:t.cl,paid:t.bayar})};
A.hedit=async d=>{const t=S.ords.find(x=>x.id==d.id);await ls('Produk');
S.cart=t.items.map(i=>({k:i.pid+'|'+i.varian,pid:i.pid,nama:i.nama,varian:i.varian,harga:i.harga,qty:i.qty}));
S.adj={tgl:String(t.tgl||'').slice(0,16).replace(' ','T'),cust:t.cust||'',dv:t.diskon,dt:'Rp',cl:t.cl||'',cv:t.charge,ct:'Rp',m:t.metode,paid:t.bayar||0};S.edit=t.id;go('kasir');if(matchMedia('(max-width:699px)').matches)document.body.classList.add('cartopen')};
A.hdel=d=>modal(`<h2>Hapus order ini?</h2><p class=mut>Stok dikembalikan, kas penjualan dibatalkan, dan order dicatat di Log hapus.</p><label>Alasan (opsional)<input id=alasan maxlength=200></label><div class=row style="margin-top:8px"><button class=btn data-a=hdelok data-id=${d.id}>Hapus</button><button class="btn g" data-a=x>Batal</button></div>`);
A.hdelok=async(d,b)=>{const al=$('#alasan').value;b.disabled=true;try{await call('ordel',{id:d.id,alasan:al});dropId(d.id);closeM();toast('Order dihapus');vHist()}catch(e){b.disabled=false}};
A.log=()=>{S.view=vLog;vLog()};
async function vLog(){$('#main').innerHTML=SKEL;const L=(await call('list','LogHapus')).reverse();
$('#main').innerHTML=`<div class=bar><h2>Log order dihapus</h2><span style="display:flex;gap:8px"><button class="btn g" data-a=exp data-k=log>Ekspor</button><button class="btn g" data-a=hist>&#8592; Riwayat</button></span></div><div class=card><div class=tw><table><tr><th>Dihapus</th><th>Oleh</th><th>Order</th><th class=num>Total</th><th>Alasan</th></tr>${L.map(o=>`<tr><td>${esc(fd(o.dihapus,1))}</td><td>${esc(o.oleh)}</td><td>${esc(String(o.id).slice(-8))} &#183; ${esc(o.kasir)}<br><span class=mut>${esc(fd(o.tgl,1))} &#183; ${J(o.items,[]).map(i=>esc(i.nama)+'&#215;'+i.qty).join(', ')}</span></td><td class=num>${rp(o.total)}</td><td>${esc(o.alasan||'-')}</td></tr>`).join('')||'<tr><td class=mut>Belum ada order yang dihapus</td></tr>'}</table></div></div>`}
/* ---------- Input handler ---------- */
document.addEventListener('input',e=>{const t=e.target,D=t.dataset;
if(!e.isComposing&&(t.tagName=='TEXTAREA'||(t.tagName=='INPUT'&&(!t.type||t.type=='text')&&!t.closest('.srch')&&!(t.classList&&t.classList.contains('dt'))))){const v=t.value;if(v&&v[0]!==v[0].toUpperCase()){const a=t.selectionStart,b=t.selectionEnd;t.value=v[0].toUpperCase()+v.slice(1);try{t.setSelectionRange(a,b)}catch(x){}}}
if(t.type=='date'||t.type=='datetime-local')return;
if(D.h){hsIn(t);return}
if(D.j){const k=D.j;S.adj[k]=['dv','cv','paid'].includes(k)?Math.max(0,+t.value||0):t.value;if(k=='dt'||k=='ct'||k=='m'){cartDraw()}else totDraw()}
else if(D.r){const r=S.rs,k=D.r,i=D.i,x=D.x;
if(k=='sel'){loadRs(t.value);drawResep();return}
if(k=='nama')r.nama=t.value;
if(k=='kt'){setK(r.l[i],t.value);drawResep();return}
if(k=='xk'){setK(r.it[i].bahan[x],t.value);drawResep();return}
if(k=='pq'){r.pq=t.value;$('#pklist').innerHTML=pickHtml();return}
if(k=='pk'){const key=t.dataset.k,j=key.indexOf('|'),pid=key.slice(0,j),vn=key.slice(j+1),ix=r.it.findIndex(z=>z.pid==pid&&z.vn==vn);
if(t.checked&&ix<0)r.it.push({pid,vn,g:0,bahan:[]});else if(!t.checked&&ix>=0)r.it.splice(ix,1);
r.open={};$('#ilist').innerHTML=itemsHtml();$('#pkb').textContent=pkLabel();rsum();return}
if(k=='b'){r.l[i].b=t.value;const u=$('#u'+i);if(u)u.textContent=(S.d.Bahan.find(z=>z.id==t.value)||{}).satuan||''}
if(k=='q')r.l[i].q=+t.value||0;
if(k=='on')r.o[i].n=t.value;if(k=='op')r.o[i].p=+t.value||0;if(k=='mk')r.mk=Math.max(0,+t.value||0);
if(k=='ipv'){const j=t.value.indexOf('|');r.it[i].pid=j<0?'':t.value.slice(0,j);r.it[i].vn=j<0?'':t.value.slice(j+1);drawResep();return}
if(k=='ig')r.it[i].g=Math.max(0,+t.value||0);
if(k=='xb'){r.it[i].bahan[x].b=t.value;drawResep();return}
if(k=='xq')r.it[i].bahan[x].q=+t.value||0;
rsum()}
else if(D.o){const b=S.d.Bahan.find(x=>x.id==D.o);if(!b)return;const is=+b.isi||1,row=t.closest('tr'),qi=row.querySelector('[data-k=q]'),si=row.querySelector('[data-k=s]');
if(D.k=='q')si.value=rd((+t.value||0)*is,1000);else qi.value=rd((+t.value||0)/is,1000);
const v=(si.value===''?+b.stok:+si.value)-b.stok,loss=-v*cps(b),s=$('#s'+D.o),n=$('#n'+D.o);
s.textContent=rd(v,1000)+' '+b.satuan+(is>1?' ('+rd(v/is,100)+' '+(b.kemasan||'kemasan')+')':'');s.className=v<0?'neg':'';
n.textContent=v==0?'-':(loss>0?'Rugi ':'Lebih ')+rp(Math.abs(loss));n.className=loss>0?'neg':''}
else if(t.id=='eb'||t.id=='eq'){expPrev()}
else if(D.p){prodIn(t)}
else if(D.e){S.exp.kat=t.value;drawExp()}
else if(D.sf){S.sd[D.sf]=t.type=='checkbox'?(t.checked?'1':'0'):t.value;if(D.sf!='prW'&&D.sf!='prX')drawSp()}});
document.addEventListener('change',e=>{if(e.target.id=='lg'&&e.target.files[0])logoLoad(e.target.files[0]);if(e.target.id=='pf'&&e.target.files[0])photoLoad(e.target.files[0])});
/* ---------- CRUD generik ---------- */
const F={
produk:[{k:'_f',l:'Foto',h:1,v:(x,r)=>S.foto[r.id]?`<img class=th src="${esc(S.foto[r.id])}" alt="">`:'<span class=mut>-</span>'},{k:'nama',l:'Nama'},{k:'kategori',l:'Kategori'},{k:'harga',l:'Harga',t:'n',v:rp},{k:'_st',l:'Stok produk jadi (digabung per resep)',h:1,v:(x,r)=>{const k=Object.keys(r.vs||{});return k.length?k.map(a=>(a?esc(a)+': ':'')+rd(r.vs[a],100)+' pcs').join('<br>'):'<span class=mut>-</span>'}},{k:'varian',l:'Varian (satu per baris: Nama=tambahan harga)',t:'v',v:x=>J(x,[]).map(a=>esc(a.n)+(+a.p?' (+'+rp(a.p)+')':'')).join(', ')||'<span class=mut>-</span>'}],
bahan:[{k:'nama',l:'Nama bahan'},{k:'kategori',l:'Kategori (mis. Tepung, Susu, Topping)',dl:1,v:x=>esc(x||'-')},
{k:'kemasan',l:'Qty / kemasan (mis. pak, botol, kg)',v:x=>esc(x||'-')},
{k:'isi',l:'Gramasi per kemasan',t:'n',v:(x,r)=>x?x+' '+esc(r.satuan):'-'},
{k:'satuan',l:'Satuan gramasi',t:'s',o:['g','ml','pcs'],nt:1},
{k:'_q',l:'Total qty',h:1,v:(x,r)=>`<b>${rd(r.stok/(+r.isi||1),100)}</b> ${esc(r.kemasan||'kemasan')}`+(isLow(r)?' <span class=badge>Menipis</span>':'')},
{k:'stok',l:'Stok real (dalam satuan)',t:'n',v:(x,r)=>`${rd(x,1000)} ${esc(r.satuan)}`},
{k:'harga',l:'Harga per kemasan',t:'n',v:(x,r)=>rp(x)+(+r.isi>1?`<br><span class=mut>${rp(cps(r))}/${esc(r.satuan)}</span>`:'')},
{k:'min',l:'Min. stok (satuan gramasi)',t:'n',nt:1},{k:'minq',l:'Min. stok (jumlah kemasan)',t:'n',nt:1}],
kas:()=>[{k:'tgl',l:'Tanggal',v:x=>esc(fd(x,1))},{k:'jenis',l:'Jenis',t:'s',o:[['in','Masuk'],['out','Keluar'],['loss','Material loss']],v:x=>x=='in'?'<span class=pos>Masuk</span>':x=='loss'?'<span class=neg>Loss</span>':'<span class=neg>Keluar</span>'},{k:'kat',l:'Kategori',t:'s',o:katList()},{k:'ket',l:'Keterangan'},{k:'jumlah',l:'Jumlah',t:'n',v:rp},{k:'metode',l:'Metode',t:'s',o:['Tunai','QRIS'],v:x=>esc(x||'Tunai')}],
cabang:[{k:'nama',l:'Nama cabang'}],
role:[{k:'nama',l:'Nama peran'},{k:'menu',l:'Akses menu',t:'m',v:x=>x=='*'?'Semua menu':J(x,[]).map(m=>(MENU.concat(PERMS).find(z=>z[0]==m)||[0,m])[1]).join(', ')||'-'}],
user:()=>[{k:'nama',l:'Nama'},{k:'pin',l:'PIN (4&#8211;6 angka)',v:()=>'&#8226;&#8226;&#8226;&#8226;'},{k:'role',l:'Peran',t:'s',o:S.d.Role.map(r=>[r.id,r.nama]),v:x=>esc((S.d.Role.find(r=>r.id==x)||{}).nama||x)},{k:'cabang',l:'Cabang',t:'s',o:S.d.Cabang.map(c=>[c.id,c.nama]),v:x=>esc(cabName(x))}]};
const fsOf=n=>typeof CR[n].Fs=='function'?CR[n].Fs():CR[n].Fs;
const lowBanner=()=>{const l=S.d.Bahan.filter(isLow);return l.length?`<div class=alert>&#9888; Stok menipis: ${l.map(b=>esc(b.nama)+' ('+rd(b.stok,1000)+' '+esc(b.satuan)+')').join(', ')}</div>`:''};
async function crud(n,title,Fs,opt={}){CR[n]={title,Fs,opt};const into=opt.into||'#main',tk=S.tok,key=opt.args?'kas|'+S.r.from+S.r.to:'',ck=key&&S.ck[key];let had=!!S.d[n]&&!opt.args;
if(ck){S.d[n]=ck.v;had=true}
if(had)crudDraw(n);else $(into).innerHTML=(opt.hdr?opt.hdr():'')+SKEL;
S.cur=key||n;if(ck&&Date.now()-ck.t<20000)return;
const p=await call('list',opt.args?opt.args():n),ch=JSON.stringify(p)!=JSON.stringify(S.d[n]);
if(key){S.ck[key]={t:Date.now(),v:p};ckSave()}
if(key&&S.cur!==key)return;S.d[n]=p;if(S.tok===tk&&(ch||!had))crudDraw(n)}
function crudDraw(n){const {title,opt}=CR[n],into=opt.into||'#main',fs=fsOf(n),lock=opt.lock||[];let R=[...S.d[n]];if(opt.filter)R=R.filter(opt.filter);if(opt.rev)R.reverse();
$(into).innerHTML=`${opt.top?opt.top():''}<div class=bar><h2>${title}</h2><span style="display:flex;gap:8px">${opt.ex?`<button class="btn g" data-a=exp data-k=${opt.ex}>Ekspor</button>`:''}<button class=btn data-a=new data-n=${n}>+ Tambah</button></span></div><div class=card><div class=tw><table><tr>${fs.filter(f=>!f.nt).map(f=>`<th>${f.l.replace(/ \(.*/,'')}</th>`).join('')}<th></th></tr>${R.map(r=>`<tr>${fs.filter(f=>!f.nt).map(f=>`<td>${f.v?f.v(r[f.k],r):esc(r[f.k])}</td>`).join('')}<td class=ac>${opt.sort?`<span class=mv><button data-a=mv data-n=${n} data-id=${r.id} data-d=-1 title="Naik">&#9650;</button><button data-a=mv data-n=${n} data-id=${r.id} data-d=1 title="Turun">&#9660;</button></span>`:''}${lock.includes(r.id)?'<span class=mut>Bawaan</span>':`<button class="btn g" data-a=edit data-n=${n} data-id=${r.id}>Ubah</button> <button class="btn g" data-a=del data-n=${n} data-id=${r.id}>Hapus</button>`}</td></tr>`).join('')||'<tr><td class=mut>Belum ada data</td></tr>'}</table></div></div>`}
const kasArgs=()=>({n:'Kas',from:S.r.from,to:S.r.to});
const kasFlt=x=>!S.kf||S.kf=='all'||(S.kf=='in'?x.jenis=='in':x.jenis=='out');
function kasTop(){const L=S.d.Kas||[],tin=sumA(L.filter(x=>x.jenis=='in'),x=>x.jumlah),tout=sumA(L.filter(x=>x.jenis=='out'),x=>x.jumlah);
return `${rangeBar(2)}<div class="bar2 np">${[['all','Semua'],['in','Masuk'],['out','Keluar']].map(([k,l])=>`<button class="chip ${(S.kf||'all')==k?'on':''}" data-a=kf data-k=${k}>${l}</button>`).join('')}</div><div class=stats><div class=card><span class=mut>Masuk</span><b class=pos>${rp(tin)}</b></div><div class=card><span class=mut>Keluar</span><b class=neg>${rp(tout)}</b></div><div class=card><span class=mut>Selisih</span><b>${rp(tin-tout)}</b></div></div>`}
A.kf=d=>{S.kf=d.k;crudDraw('Kas')};
A.mv=d=>{const L=S.d[d.n],i=L.findIndex(x=>x.id==d.id),j=i+ +d.d;if(i<0||j<0||j>=L.length)return;const t=L[i];L[i]=L[j];L[j]=t;crudDraw(d.n);call('reorder',{n:d.n,ids:L.map(x=>x.id)}).catch(()=>reload(d.n))};
const reload=n=>{if(CR[n].opt.args)Object.values(S.ck).forEach(c=>c.t=0);else S.d[n]=null;return crud(n,CR[n].title,CR[n].Fs,CR[n].opt)};
A.new=d=>form(d.n,{});A.edit=d=>form(d.n,S.d[d.n].find(r=>r.id==d.id));
A.del=d=>ask(d.n=='Kas'?'Hapus data ini? Jika ini belanja bahan baku, stok bahan dikembalikan seperti sebelum belanja.':'Hapus data ini?',async()=>{try{await call('del',{n:d.n,id:d.id});if(d.n=='Kas'){S.d.Bahan=null;S.ts.Bahan=0;dropId(d.id)}toast('Data dihapus');reload(d.n)}catch(e){}});
function form(n,r){S.pf=undefined;const fs=fsOf(n).filter(f=>f.k!='tgl'&&!f.h);
modal(`<h2 style="margin-bottom:12px">${r.id?'Ubah':'Tambah'} data</h2>${fs.map(f=>{const v=r[f.k]??'';let inp;
if(f.t=='s')inp=`<select name=${f.k}>${f.o.map(o=>{const[a,l]=Array.isArray(o)?o:[o,o];return `<option value="${esc(a)}" ${a==v?'selected':''}>${esc(l)}</option>`}).join('')}</select>`;
else if(f.t=='v')inp=`<textarea name=${f.k} rows=4 placeholder="Coklat=2000&#10;Keju=3000">${esc(J(v,[]).map(a=>a.n+'='+a.p).join('\n'))}</textarea>`;
else if(f.t=='m'){const on=v=='*'?MENU.concat(PERMS).map(m=>m[0]):J(v,[]);return `<label>${f.l}</label><div class=chk data-menu=${f.k}>${MENU.filter(m=>m[0]!='akun'&&m[0]!='data').concat(PERMS).map(m=>`<label class=ck><input type=checkbox value=${m[0]} ${on.includes(m[0])?'checked':''}>${m[3]} ${m[1]}</label>`).join('')}</div>`}
else inp=`<input name=${f.k} ${f.t=='n'?'type=number step=any':''} ${f.dl?'list=katbhn autocomplete=off':''} value="${esc(v)}">`;
return `<label>${f.l}${inp}</label>`}).join('')}${n=='Bahan'?`<datalist id=katbhn>${kats().map(c=>`<option value="${esc(c)}">`).join('')}</datalist>`:''}${n=='Produk'?`<label>Foto produk (opsional)<input type=file id=pf accept="image/*"></label><div class=row style="align-items:center"><div id=pfv>${S.foto[r.id]?`<img class=th src="${esc(S.foto[r.id])}" alt="">`:''}</div><button class="btn g sm" data-a=pfdel>Hapus foto</button></div>`:''}<div class=row style="margin:10px 0 0"><button class=btn data-a=fsave data-n=${n} data-id="${r.id||''}">Simpan</button><button class="btn g" data-a=x>Batal</button></div>`)}
A.fsave=async(d,btn)=>{const n=d.n,old=d.id?S.d[n].find(r=>r.id==d.id):{},o={...old};if(d.id)o.id=d.id;
fsOf(n).filter(f=>f.k!='tgl'&&!f.h).forEach(f=>{
if(f.t=='m'){o[f.k]=JSON.stringify([...document.querySelectorAll('#m .chk input:checked')].map(e=>e.value));return}
const e=document.querySelector(`#m [name=${f.k}]`);let v=e.value;
if(f.t=='n')v=+v||0;
if(f.t=='v')v=JSON.stringify(v.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const i=s.lastIndexOf('='),a=i<0?s:s.slice(0,i),b=i<0?0:s.slice(i+1);return{n:a.trim(),p:+b||0}}));
o[f.k]=v});
btn.disabled=true;
try{const res=await call('save',{n,o});
if(n=='Produk'&&S.pf!==undefined){const v=await call('setfoto',{id:res.id,data:S.pf});if(S.pf)S.foto[res.id]=S.pf;else delete S.foto[res.id];S.cfg.fotoVer=v;cacheFoto()}
closeM();toast('Tersimpan');reload(n)}catch(e){btn.disabled=false}};
A.pfdel=()=>{S.pf='';const v=$('#pfv');if(v)v.innerHTML=''};
function cacheFoto(){store.set('pf_v',String(S.cfg.fotoVer||''));store.set('pf_d',JSON.stringify(S.foto))}
function loadFoto(){const fv=String(S.cfg.fotoVer||'');if(!fv)return;
if(store.get('pf_v','')==fv){try{S.foto=JSON.parse(store.get('pf_d','{}'));return}catch(e){}}
call('list','Foto').then(L=>{const m={};L.forEach(x=>m[x.id]=x.data);S.foto=m;cacheFoto();const g=$('#grid');if(g)g.innerHTML=gridHtml()}).catch(()=>{})}
function photoLoad(f){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{let mx=180,out='';
while(mx>=60){const k=Math.min(1,mx/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));
const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',.72);if(out.length<42000)break;mx-=30}
if(out.length>=42000)return toast('Foto terlalu besar');S.pf=out;const v=$('#pfv');if(v)v.innerHTML='<img class=th src="'+out+'" alt="">'};im.onerror=()=>toast('File bukan gambar');im.src=r.result};r.readAsDataURL(f)}
/* ---------- Dashboard ---------- */
async function vDash(){await swr('dash|'+S.r.from+S.r.to+S.cab,()=>call('dash',{...S.r,cabang:S.cab}),drawDash,()=>rangeBar(2)+cabBar())}
function drawDash(d){const mx=Math.max(1,...d.top.map(x=>x.qty)),kp=+S.cfg.komisi||0;
const tot=o=>o.tunai+o.qris;
const hero=d.saldo?`<div class=hero><span>Saldo kas</span><div class=n>${rp(tot(d.saldo))}</div><div class=s><span>Saldo tunai<b>${rp(d.saldo.tunai)}</b></span><span>Saldo QRIS<b>${rp(d.saldo.qris)}</b></span><span>Arus kas periode<b>${rp(tot(d.kin)-tot(d.kout))}</b></span></div></div>`
:`<div class=hero><span>Omzet saya</span><div class=n>${rp(d.omzet)}</div><div class=s><span>Tunai<b>${rp(d.kin.tunai)}</b></span><span>QRIS<b>${rp(d.kin.qris)}</b></span><span>Transaksi<b>${d.trx}</b></span></div></div>`;
$('#main').innerHTML=rangeBar(2)+cabBar()+hero+
`<div class=stats><div class=card><span class=mut>Kas masuk &#183; Tunai</span><b class=pos>${rp(d.kin.tunai)}</b></div><div class=card><span class=mut>Kas masuk &#183; QRIS</span><b class=pos>${rp(d.kin.qris)}</b></div>${d.adm?`<div class=card><span class=mut>Kas keluar &#183; Tunai</span><b class=neg>${rp(d.kout.tunai)}</b></div><div class=card><span class=mut>Kas keluar &#183; QRIS</span><b class=neg>${rp(d.kout.qris)}</b></div>`:''}</div>
<div class=stats><div class=card><span class=mut>Omzet</span><b>${rp(d.omzet)}</b></div><div class=card><span class=mut>Transaksi</span><b>${d.trx}</b></div><div class=card><span class=mut>Total pcs terjual</span><b>${d.pcs}</b></div>${kp>0?`<div class=card><span class=mut>Total komisi (${kp}%)</span><b>${rp(d.kasir.reduce((s,k)=>s+k.omzet,0)*kp/100)}</b></div>`:''}${d.adm?`<div class=card><span class=mut>Total pengeluaran</span><b class=neg>${rp(tot(d.kout)+d.loss)}</b>${d.loss?`<br><span class=mut>termasuk material loss ${rp(d.loss)}</span>`:''}</div>`:''}</div>
${d.low.length?`<div class=alert>&#9888; Stok menipis: ${d.low.map(b=>esc(b.nama)+' ('+rd(b.stok,1000)+' '+esc(b.satuan)+')').join(', ')}</div>`:''}
${d.adm||kp>0?`<div class=card><h2 style="margin-bottom:8px">Komisi kasir <span class=mut>(opsional)</span></h2>${d.adm?`<div class=row><label>Persen komisi dari omzet (%)<input id=kp type=number min=0 step=any value="${kp||''}" placeholder="0 = nonaktif"></label><button class=btn data-a=ksave>Simpan</button></div>`:''}${kp>0?`<div class=tw><table><tr><th>Kasir</th><th class=num>Transaksi</th><th class=num>Omzet</th><th class=num>Komisi ${kp}%</th></tr>${d.kasir.map(k=>`<tr><td>${esc(k.nama)}</td><td class=num>${k.trx}</td><td class=num>${rp(k.omzet)}</td><td class=num><b>${rp(k.omzet*kp/100)}</b></td></tr>`).join('')||'<tr><td class=mut>Belum ada penjualan</td></tr>'}${d.kasir.length?`<tr><td colspan=3><b>Total komisi</b></td><td class=num><b>${rp(d.kasir.reduce((s,k)=>s+k.omzet,0)*kp/100)}</b></td></tr>`:''}</table></div>`:'<p class=mut>Isi persen untuk menampilkan komisi per kasir.</p>'}</div>`:''}
<div class=cols style="margin-top:14px"><div class=card><h2 style="margin-bottom:12px">Produk terlaris</h2>${d.top.map(x=>`<div class=bl><span>${esc(x.nama)}</span><b>${x.qty} pcs</b><i style="width:${x.qty/mx*100}%"></i></div>`).join('')||'<p class=mut>Belum ada penjualan di periode ini.</p>'}</div>
<div class=card><h2 style="margin-bottom:12px">Pcs terjual per varian</h2><div class=tw><table><tr><th>Produk</th><th>Varian</th><th class=num>Pcs</th></tr>${d.varian.map(v=>`<tr><td>${esc(v.nama)}</td><td>${esc(v.varian)}</td><td class=num>${v.qty}</td></tr>`).join('')}<tr><td colspan=2><b>Total</b></td><td class=num><b>${d.pcs}</b></td></tr></table></div></div></div>`}
A.ksave=async()=>{const v=Math.max(0,+$('#kp').value||0);S.cfg=await call('setcfg',{komisi:v});toast('Komisi disimpan');vDash()};
/* ---------- Opname ---------- */
async function vOpname(){await swrView(['Bahan'],drawOpname)}
function drawOpname(){
$('#main').innerHTML=`<div class=bar><h2>Stok opname</h2><button class=btn data-a=osave>Simpan opname</button></div><p class=mut>Hitung per kemasan (qty) atau per gramasi, keduanya saling terhubung. Selisih dicatat sebagai <b>Material Loss</b> di Pengeluaran dan biaya operasional di Laba rugi.</p><div class=card><div class=tw><table><tr><th>Bahan</th><th>Total qty sistem</th><th>Fisik (qty)</th><th>Fisik (satuan)</th><th>Selisih</th><th class=num>Nilai</th></tr>${S.d.Bahan.map(b=>{const is=+b.isi||1,k=esc(b.kemasan||'kemasan');return `<tr><td>${esc(b.nama)}</td><td><b>${rd(b.stok/is,100)}</b> ${k}<br><span class=mut>${rd(b.stok,1000)} ${esc(b.satuan)}</span></td><td style="white-space:nowrap"><input type=number step=any data-o=${b.id} data-k=q value=${rd(b.stok/is,1000)} style="width:90px"> <span class=mut>${k}</span></td><td style="white-space:nowrap"><input type=number step=any data-o=${b.id} data-k=s value=${b.stok} style="width:100px"> <span class=mut>${esc(b.satuan)}</span></td><td id=s${b.id}>0</td><td class=num id=n${b.id}>-</td></tr>`}).join('')||'<tr><td class=mut>Belum ada bahan. Tambahkan di menu Stok.</td></tr>'}</table></div></div>`}
A.osave=async()=>{const items=[...document.querySelectorAll('[data-k=s]')].map(e=>({id:e.dataset.o,fisik:e.value}));const n=await call('opname',items);toast(n?n+' bahan disesuaikan, Material Loss tercatat':'Tidak ada selisih');vOpname()};
/* ---------- Resep & HPP ---------- */
/* ---------- Resep master, HPP per gramasi, Produksi ---------- */
const isG=b=>!!b&&(b.satuan=='g'||b.satuan=='ml');
const rcalc=(l,bm)=>{let bt=0,G=0;l.forEach(x=>{const b=bm[x.b];if(!b)return;bt+=x.q*cps(b);if(isG(b))G+=+x.q});return{bt,G}};
const hitem=(r,it,bm,c)=>{const g=+it.g||0;let xb=0,xg=0;(it.bahan||[]).forEach(x=>{const b=bm[x.b];if(b){xb+=x.q*cps(b);if(isG(b))xg+=+x.q}});
const dough=c.G>0?c.bt/c.G*g:0,ops=sumA(r.o||[],x=>x.p),buf=c.bt*(+r.mk||0)/100;return{dough,xb,xg,ops,buf,total:dough+xb+ops+buf}};
const bmap=()=>{const m={};S.d.Bahan.forEach(b=>m[b.id]=b);return m};
const rr=x=>{const l=J(x.bahan,[]);return{id:x.id,nama:x.nama||'',l:l.length?l:[{b:'',q:0}],o:J(x.ops,[]),mk:+x.buf||0,it:J(x.items,[]).map(i=>({pid:i.pid,vn:i.vn||'',g:+i.g||0,bahan:i.bahan||[]})),open:{},pick:false,pq:''}};
const combos=()=>{const o=[];S.d.Produk.forEach(p=>{const v=J(p.varian,[]);if(v.length)v.forEach(x=>o.push({pid:p.id,vn:x.n,l:p.nama+' - '+x.n,h:+p.harga+(+x.p||0)}));else o.push({pid:p.id,vn:'',l:p.nama,h:+p.harga})});return o};
const pvName=(pid,vn)=>{const p=S.d.Produk.find(x=>x.id==pid);return p?p.nama+(vn?' - '+vn:''):'(produk sudah dihapus)'};
const salePrice=it=>{const c=combos().find(x=>x.pid==it.pid&&x.vn==it.vn);return c?c.h:0};
const kats=()=>[...new Set(S.d.Bahan.map(b=>b.kategori).filter(Boolean))];
const rowK=x=>{if(x.k!==undefined)return x.k;const b=S.d.Bahan.find(z=>z.id==x.b);return b&&b.kategori?b.kategori:'*'};
const inK=(b,k)=>k=='*'||(k=='~'?!b.kategori:b.kategori==k);
const katSel=(key,i,x,j)=>{const ks=kats();if(!ks.length)return '';const k=rowK(x),nc=S.d.Bahan.some(b=>!b.kategori);return `<select data-r=${key} data-i=${i}${j!==undefined?' data-x='+j:''} style="margin-bottom:6px"><option value="*" ${k=='*'?'selected':''}>Semua kategori</option>${ks.map(c=>`<option value="${esc(c)}" ${k==c?'selected':''}>${esc(c)}</option>`).join('')}${nc?`<option value="~" ${k=='~'?'selected':''}>Tanpa kategori</option>`:''}</select>`};
const bahanOpts=x=>{const k=rowK(x);return S.d.Bahan.filter(b=>inK(b,k)||b.id==x.b).map(b=>`<option value=${b.id} ${b.id==x.b?'selected':''}>${esc(b.nama)}</option>`).join('')};
const setK=(row,v)=>{row.k=v;const b=S.d.Bahan.find(z=>z.id==row.b);if(b&&!inK(b,v))row.b=''};
const pkLabel=()=>(S.rs.pick?'Tutup':'Pilih produk')+' ('+S.rs.it.length+')';
function pickHtml(){const r=S.rs,q=String(r.pq||'').toLowerCase(),tk=takenMap(),sel={};r.it.forEach(i=>sel[i.pid+'|'+i.vn]=1);
return combos().filter(x=>x.l.toLowerCase().includes(q)).map(x=>{const k=x.pid+'|'+x.vn,t=tk[k];return `<label class=ck><input type=checkbox data-r=pk data-k="${esc(k)}" ${sel[k]?'checked':''} ${t&&!sel[k]?'disabled':''}>${esc(x.l)}${t?` <span class=mut>(resep ${esc(t)})</span>`:''}</label>`}).join('')||'<p class=mut>Produk tidak ditemukan</p>'}
const takenMap=()=>{const m={};S.d.Resep.forEach(x=>{if(x.id==S.rs.id)return;J(x.items,[]).forEach(i=>m[i.pid+'|'+(i.vn||'')]=x.nama)});return m};
async function vResep(){$('#main').innerHTML=SKEL;await Promise.all([ls('Produk'),ls('Bahan'),ls('Resep')]);S.rs=null;drawResep()}
function loadRs(id){const x=S.d.Resep.find(z=>z.id==id);S.rs=x?rr(x):{id:'',nama:'',l:[{b:'',q:0}],o:[{n:'Packaging',p:0},{n:'Stiker',p:0},{n:'Labour',p:0}],mk:0,it:[],open:{},pick:false,pq:''}}
function drawResep(){const B=S.d.Bahan;
if(!S.d.Produk.length){$('#main').innerHTML='<div class=card>Tambahkan produk dulu di menu Produk.</div>';return}
if(!B.length){$('#main').innerHTML='<div class=card>Tambahkan bahan dulu di menu Stok.</div>';return}
if(!S.rs)loadRs(S.d.Resep.length?S.d.Resep[0].id:'');const r=S.rs;
$('#main').innerHTML=`<div class=bar><h2>Resep master</h2><button class=btn data-a=rnew>+ Resep master</button></div>
<div class=card><div class=row><label>Resep master<select data-r=sel>${S.d.Resep.map(x=>`<option value=${x.id} ${x.id==r.id?'selected':''}>${esc(x.nama||'(tanpa nama)')}</option>`).join('')}${r.id?'':'<option value="" selected>(Resep baru, belum disimpan)</option>'}</select></label>${r.id?'<button class="btn g" data-a=rdelm>Hapus resep</button>':''}</div>
<label>Nama resep master<input data-r=nama value="${esc(r.nama)}" placeholder="Mis. Adonan Cookies"></label>
<p class=mut style="margin-top:10px">Isi bahan untuk <b>1 batch</b> (resep penuh) dalam satuan gramasi (g, ml, atau pcs). Total gramasi (g/ml) dipakai untuk menghitung biaya per gram, lalu dikalikan gramasi tiap produk / varian di bawah.</p>
<div class=tw><table><tr><th>Bahan</th><th>Jumlah resep penuh</th><th class=num>Biaya</th><th></th></tr>${r.l.map((x,i)=>`<tr><td>${katSel('kt',i,x)}<select data-r=b data-i=${i}><option value="">Pilih bahan</option>${bahanOpts(x)}</select></td><td style="white-space:nowrap"><input type=number step=any min=0 data-r=q data-i=${i} value="${x.q||''}" placeholder="Jumlah" style="width:100px"> <span class=mut id=u${i}>${esc((B.find(b=>b.id==x.b)||{}).satuan||'')}</span></td><td class=num id=c${i}></td><td class=ac><button class="btn g" data-a=rdel data-i=${i}>Hapus</button></td></tr>`).join('')}</table></div>
<div class=row style="margin-top:8px"><button class="btn g" data-a=radd>+ Bahan</button></div>
<h3 style="margin-top:16px">Operasional per pcs <span class=mut>(berlaku untuk semua produk &amp; varian)</span></h3><div class=tw><table>${r.o.map((x,i)=>`<tr><td><input data-r=on data-i=${i} value="${esc(x.n)}" placeholder="Packaging, stiker, labour&#8230;"></td><td><input type=number min=0 step=any data-r=op data-i=${i} value=${x.p||''} placeholder="Rp per pcs" style="width:130px"></td><td class=ac><button class="btn g" data-a=odel data-i=${i}>Hapus</button></td></tr>`).join('')}</table></div>
<div class=row style="margin-top:8px"><button class="btn g" data-a=oadd>+ Biaya operasional</button><label style="max-width:260px">Tambahan COGS (% dari total biaya bahan baku 1 batch) <span class=mut>cadangan jika harga bahan naik</span><input type=number min=0 step=any data-r=mk value="${r.mk||''}" placeholder=0></label></div>
<div id=rsum class=tot></div></div>
<div class=card><div class=bar style="margin-bottom:8px"><h3 style="margin:0">Pilihan pengali: produk dengan resep master ini</h3><button class="btn g sm" data-a=pkt id=pkb>${pkLabel()}</button></div>
<p class=mut>Centang produk / varian dari daftar Produk yang memakai resep master ini (mis. Classic, Marshmallow, Chocoreo). Gramasi per pcs tiap produk menjadi pengali dari resep master. Stok digabung: jika satu terjual, stok yang lain di resep ini ikut berkurang sesuai gramasinya.</p>
<div id=pkpanel ${r.pick?'':'hidden'}><div class=srch style="margin:8px 0"><span class=si>&#128269;</span><input data-r=pq value="${esc(r.pq||'')}" placeholder="Cari produk"></div><div class=chk id=pklist>${pickHtml()}</div></div>
<h3 style="margin:16px 0 8px">Gramasi &amp; HPP per produk / varian</h3><div id=ilist>${itemsHtml()}</div></div>
<button class=btn data-a=rsave>Simpan resep</button>`;rsum()}
function itemsHtml(){const r=S.rs,C=combos(),tk=takenMap(),B=S.d.Bahan;
return r.it.map((it,i)=>{const open=!!r.open[i],cur=it.pid+'|'+it.vn,used=r.it.filter((z,j)=>j!=i).map(z=>z.pid+'|'+z.vn);
const head=`<div class=ivh data-a=itog data-i=${i}><span><b id=in${i}>${esc(it.pid?pvName(it.pid,it.vn):'Pilih produk / varian')}</b><br><span class=mut id=ig${i}></span></span><span class=num style="margin-left:auto"><b id=ih${i}></b><br><span class=mut id=im${i}></span></span><span>${open?'&#9650;':'&#9660;'}</span></div>`;
if(!open)return `<div class=iv>${head}</div>`;
return `<div class=iv>${head}<div class=ivb><div class=row><label>Gramasi adonan master per pcs (g)<input type=number step=any min=0 data-r=ig data-i=${i} value="${it.g||''}" placeholder="mis. 60"></label></div>
<p class=mut style="margin:12px 0 4px"><b>Bahan khusus varian</b> (per pcs, di luar resep master; dikurangi dari stok bahan baku saat produk terjual)</p>
<div class=tw><table>${it.bahan.map((x,j)=>`<tr><td>${katSel('xk',i,x,j)}<select data-r=xb data-i=${i} data-x=${j}><option value="">Pilih bahan</option>${bahanOpts(x)}</select></td><td style="white-space:nowrap"><input type=number step=any min=0 data-r=xq data-i=${i} data-x=${j} value="${x.q||''}" style="width:90px"> <span class=mut>${esc((B.find(b=>b.id==x.b)||{}).satuan||'')}</span></td><td class=ac><button class="btn g" data-a=xdel data-i=${i} data-x=${j}>Hapus</button></td></tr>`).join('')}</table></div>
<div class=row style="margin-top:6px"><button class="btn g sm" data-a=xadd data-i=${i}>+ Bahan varian</button><button class="btn g sm" data-a=idel data-i=${i}>Hapus dari resep</button></div><div class=tot id=iv${i}></div></div></div>`}).join('')||'<p class=mut>Belum ada produk dipilih. Klik Pilih produk di atas.</p>'}
function ivSum(r,it,bm,c){const h=hitem(r,it,bm,c),jual=salePrice(it),m=jual-h.total;
return `<div><span>Adonan master ${rd(+it.g||0,100)} g &#215; ${c.G?rp(c.bt/c.G):'Rp0'}/g</span><span>${rp(h.dough)}</span></div>${h.xb?`<div><span>Bahan khusus varian${h.xg?' ('+rd(h.xg,100)+' g)':''}</span><span>${rp(h.xb)}</span></div>`:''}<div><span>Operasional per pcs</span><span>${rp(h.ops)}</span></div>${h.buf?`<div><span>Tambahan COGS ${r.mk}% &#215; biaya bahan 1 batch</span><span>${rp(h.buf)}</span></div>`:''}<div class=gt><span>HPP per pcs</span><span>${rp(h.total)}</span></div><div><span>Total gramasi per pcs</span><span>${rd((+it.g||0)+h.xg,100)} g</span></div><div><span>Harga jual</span><span>${rp(jual)}</span></div><div><span>Margin per pcs</span><span class="${m<0?'neg':''}">${rp(m)} (${jual?Math.round(m/jual*100):0}%)</span></div>`}
A.rnew=()=>{loadRs('');drawResep()};
A.rdelm=()=>ask('Hapus resep master ini? Produk tidak ikut terhapus, tetapi stok adonan resep ini hilang.',async()=>{try{await call('del',{n:'Resep',id:S.rs.id});await Promise.all([ls('Resep'),ls('Produk')]);S.rs=null;toast('Resep dihapus');drawResep()}catch(e){}});
A.radd=()=>{S.rs.l.push({b:'',q:0});drawResep()};
A.rdel=d=>{S.rs.l.splice(d.i,1);if(!S.rs.l.length)S.rs.l.push({b:'',q:0});drawResep()};
A.oadd=()=>{S.rs.o.push({n:'',p:0});drawResep()};
A.odel=d=>{S.rs.o.splice(d.i,1);drawResep()};
A.pkt=()=>{const r=S.rs;r.pick=!r.pick;$('#pkpanel').hidden=!r.pick;$('#pkb').textContent=pkLabel()};
A.itog=d=>{const r=S.rs,o=!r.open[d.i];r.open={};if(o)r.open[d.i]=true;drawResep()};
A.idel=d=>{S.rs.it.splice(d.i,1);S.rs.open={};drawResep()};
A.xadd=d=>{S.rs.it[d.i].bahan.push({b:'',q:0});drawResep()};
A.xdel=d=>{S.rs.it[d.i].bahan.splice(d.x,1);drawResep()};
function rsum(){const r=S.rs,bm=bmap(),c=rcalc(r.l.filter(x=>x.b),bm);
r.l.forEach((x,i)=>{const e=$('#c'+i);if(e)e.textContent=rp((bm[x.b]?cps(bm[x.b]):0)*x.q)});
const np=sumA(r.l.filter(x=>bm[x.b]&&!isG(bm[x.b])),x=>x.q);
$('#rsum').innerHTML=`<div><span>Total gramasi bahan (1 batch)</span><span><b>${rd(c.G,100)} g/ml</b></span></div>${np?`<div><span>Bahan satuan pcs (tidak masuk gramasi)</span><span>${rd(np,100)} pcs</span></div>`:''}<div><span>Total biaya bahan (1 batch)</span><span>${rp(c.bt)}</span></div><div class=gt><span>Biaya bahan per gram</span><span>${c.G?rp(c.bt/c.G):'-'}</span></div>${c.G?'':'<div class=neg style="padding-top:6px">Tambahkan minimal satu bahan bersatuan g / ml agar HPP per gramasi bisa dihitung.</div>'}`;
const set=(id,i,t)=>{const e=$(id+i);if(e)e.textContent=t};
r.it.forEach((it,i)=>{const h=hitem(r,it,bm,c),jual=salePrice(it),m=jual-h.total;
set('#ih',i,rp(h.total));set('#im',i,it.pid&&jual?'margin '+Math.round(m/jual*100)+'%':'');set('#ig',i,(+it.g>0?rd(+it.g,100)+' g/pcs':'Isi gramasi per pcs')+(h.xg?' + '+rd(h.xg,100)+' g varian':''));
const e=$('#iv'+i);if(e)e.innerHTML=ivSum(r,it,bm,c)})}
A.rsave=async(d,btn)=>{const r=S.rs;if(!r.nama.trim())return toast('Isi nama resep master');const l=r.l.filter(x=>x.b&&x.q>0).map(x=>({b:x.b,q:x.q}));if(!l.length)return toast('Isi minimal satu bahan');
if(r.it.some(x=>!x.pid))return toast('Pilih produk / varian pada setiap baris');if(r.it.some(x=>!(x.g>0)))return toast('Isi gramasi per pcs pada setiap produk / varian');
btn.disabled=true;try{const o=await call('save',{n:'Resep',o:{id:r.id,nama:r.nama.trim(),bahan:JSON.stringify(l),ops:JSON.stringify(r.o.filter(x=>String(x.n).trim()&&x.p>0)),buf:r.mk||0,items:JSON.stringify(r.it.map(x=>({pid:x.pid,vn:x.vn,g:x.g,bahan:x.bahan.filter(y=>y.b&&y.q>0).map(y=>({b:y.b,q:y.q}))})))}});r.id=o.id;await Promise.all([ls('Resep'),ls('Produk')]);toast('Resep tersimpan');drawResep()}catch(e){}finally{btn.disabled=false}};
/* ---------- Produksi ---------- */
async function vProduksi(){if(!S.pr)S.pr={rid:'',b:1,al:{},open:false,edit:''};await swrView(['Produk','Bahan','Resep','Pool','Produksi'],drawProd)}
function prodCalc(){const P=S.pr,r=S.d.Resep.find(x=>x.id==P.rid),bm=bmap(),b=+P.b||0,L=J(r.bahan,[]),items=J(r.items,[]),c=rcalc(L,bm),tot=c.G*b,need={};
const ot=P.edit?S.d.Produksi.find(x=>x.id==P.edit):null,ou=ot?J(ot.use,{}):{};
L.forEach(l=>need[l.b]=(need[l.b]||0)+l.q*b);
const est=items.map(it=>({it,est:it.g>0?Math.floor(rd(tot/it.g,1000)):0}));
let cost=0;const rows=Object.keys(need).map(id=>{const x=bm[id]||{nama:'?',satuan:'',stok:0,harga:0,isi:1},q=need[id],c1=q*cps(x),st=(+x.stok)+(+ou[id]||0);cost+=c1;return{nama:x.nama,satuan:x.satuan,q,stok:st,cost:c1,low:st<q}});
return{r,items,est,b,c,tot,rows,cost,kurang:rows.filter(x=>x.low).map(x=>x.nama)}}
function drawProd(){const R=S.d.Resep,P=S.pr;
if(!R.length){$('#main').innerHTML='<div class=bar><h2>Produksi</h2></div><div class=card>Buat resep master dulu di menu Resep.</div>';return}
if(!R.find(x=>x.id==P.rid)){P.rid=R[0].id;P.al={};P.edit=''}
const r=R.find(x=>x.id==P.rid),items=J(r.items,[]),pool=+((S.d.Pool.find(x=>x.id==r.id)||{}).g)||0,hist=(S.d.Produksi||[]).slice(-15).reverse();
$('#main').innerHTML=`<div class=bar><h2>Produksi</h2></div>
${P.edit?'<div class=banner><span>Mengedit batch produksi</span><button class="btn sm" data-a=pcancel>Batal</button></div>':''}
<div class=card><div class=row><label>Resep master<select data-p=rid ${P.edit?'disabled':''}>${R.map(x=>`<option value=${x.id} ${x.id==r.id?'selected':''}>${esc(x.nama||'(tanpa nama)')}</option>`).join('')}</select></label><label style="max-width:160px">Jumlah batch<input type=number min=0 step=any data-p=b value="${P.b}"></label></div>
<p class=mut style="margin-top:8px">1 batch = seluruh resep master. Produksi hanya mencatat WIP (produk setengah jadi) milik resep master dan mengurangi bahan baku master resep. Gramasi batch dibagi gramasi tiap produk / varian untuk estimasi pcs (tidak mengubah HPP). Saat produk terjual, WIP berkurang sesuai gramasi dan bahan tambahan varian (mis. Oreo) dikurangi dari stok bahan baku.</p><div id=pinfo class=tot></div></div>
<div class=card><h3>Estimasi hasil WIP per produk / varian</h3><div class=tw><table><tr><th>Produk / varian</th><th class=num>Gramasi</th><th class=num>Estimasi hasil</th><th class=num>Stok WIP</th></tr>${items.map((it,i)=>{return `<tr><td>${esc(pvName(it.pid,it.vn))}</td><td class=num>${rd(it.g,100)} g</td><td class=num id=pe${i}>-</td><td class=num>${Math.floor(pool/(it.g||1))} pcs</td></tr>`}).join('')||'<tr><td class=mut>Resep ini belum punya produk. Pilih produk di menu Resep.</td></tr>'}</table></div>
<p class=mut style="margin-top:8px">Stok WIP gabungan resep: <b>${rd(pool,100)} g</b></p></div>
<div class=card><div class=ivh data-a=ptog style="padding:0 0 8px"><b>Rincian bahan baku</b><span id=ptg></span></div><div id=pdet></div><button class="btn big" style="margin-top:12px;text-align:center" data-a=pgo>${P.edit?'Simpan perubahan':'Produksi sekarang'}</button></div>
${hist.length?`<div class=card><h3>Riwayat produksi</h3><div class=tw><table><tr><th>Waktu</th><th>Resep</th><th class=num>Batch</th><th class=num>Total gramasi</th><th class=num>Biaya bahan</th><th></th></tr>${hist.map(x=>{const dt=J(x.detail,[]);return `<tr><td>${esc(fd(x.tgl,1))}</td><td>${esc(x.produk)}${dt.length?`<br><span class=mut>${dt.map(z=>esc(z.n)+' '+rd(z.est!==undefined?z.est:z.pcs,100)+' pcs').join(' &#183; ')}</span>`:''}</td><td class=num>${x.batch}</td><td class=num>${x.gram?rd(x.gram,100)+' g':'-'}</td><td class=num>${rp(x.biaya)}</td><td class=ac><button class="btn g" data-a=pedit data-id=${x.id}>Edit</button> <button class="btn g" data-a=pdel data-id=${x.id}>Hapus</button></td></tr>`}).join('')}</table></div></div>`:''}`;prodSum()}
function prodSum(){const e=$('#pinfo');if(!e||!S.pr)return;const x=prodCalc(),P=S.pr;
x.est.forEach((z,i)=>{const g=$('#pe'+i);if(g)g.textContent=z.est+' pcs'});
e.innerHTML=`<div><span>Total gramasi resep (${rd(x.b,100)} batch &#215; ${rd(x.c.G,100)} g/ml)</span><span><b>${rd(x.tot,100)} g/ml</b></span></div><div class=gt><span>Estimasi biaya produksi (bahan baku)</span><span>${rp(x.cost)}</span></div>${x.kurang.length?`<div class=neg style="padding-top:6px">Stok bahan kurang: ${x.kurang.map(esc).join(', ')}</div>`:''}`;
const tg=$('#ptg');if(tg)tg.innerHTML=P.open?'&#9650;':'&#9660;';
const d=$('#pdet');if(d)d.innerHTML=P.open?`<div class=tw><table><tr><th>Bahan</th><th class=num>Kebutuhan</th><th class=num>Stok</th><th class=num>Biaya</th></tr>${x.rows.map(z=>`<tr><td>${esc(z.nama)}</td><td class=num>${rd(z.q,100)} ${esc(z.satuan)}</td><td class="num ${z.low?'neg':''}">${rd(z.stok,100)} ${esc(z.satuan)}</td><td class=num>${rp(z.cost)}</td></tr>`).join('')}</table></div>`:''}
function prodIn(t){const D=t.dataset,P=S.pr;if(!P)return;if(D.p=='rid'){P.rid=t.value;P.al={};drawProd();return}if(D.p=='b')P.b=Math.max(0,+t.value||0);if(D.p=='al')P.al[D.k]=Math.max(0,+t.value||0);prodSum()}
A.ptog=()=>{S.pr.open=!S.pr.open;prodSum()};
A.pcancel=()=>{S.pr.edit='';S.pr.al={};S.pr.b=1;drawProd()};
A.pedit=d=>{const t=S.d.Produksi.find(x=>x.id==d.id),P=S.pr;if(!t)return;if(!t.resep||!S.d.Resep.find(r=>r.id==t.resep))return toast('Batch lama / resep sudah dihapus: tidak bisa diedit, hapus saja');
P.edit=t.id;P.rid=t.resep;P.b=+t.batch||1;P.al={};drawProd();window.scrollTo(0,0)};
A.pdel=d=>ask('Hapus batch produksi ini? Stok bahan dikembalikan dan stok produk jadi dikurangi sebesar gramasi batch.',async()=>{try{await call('produksidel',{id:d.id});if(S.pr.edit==d.id){S.pr.edit='';S.pr.al={}}await Promise.all([ls('Produk'),ls('Bahan'),ls('Pool'),ls('Produksi')]);toast('Batch dihapus');drawProd()}catch(e){}});
A.pgo=async(d,btn)=>{const x=prodCalc(),P=S.pr;if(!(x.b>0))return toast('Isi jumlah batch');if(!(x.c.G>0))return toast('Resep belum punya bahan bersatuan g / ml');
const go=async()=>{btn.disabled=true;try{const res=await call('produksi',{rid:P.rid,batch:x.b,editId:P.edit||'',alloc:[]});
toast(res.kurang.length?'Tersimpan. Stok bahan kurang: '+res.kurang.join(', '):(P.edit?'Perubahan tersimpan':'Produksi tersimpan')+': '+rd(res.total,100)+' g, biaya bahan '+rp(res.biaya));P.al={};P.edit='';
await Promise.all([ls('Produk'),ls('Bahan'),ls('Pool'),ls('Produksi')]);drawProd()}catch(e){btn.disabled=false}};
if(x.kurang.length)ask('Stok bahan kurang: '+x.kurang.join(', ')+'. Tetap simpan?',go);else go()};
/* ---------- Daftar HPP (per produk / varian, per gramasi) ---------- */
async function vHpp(){await swrView(['Produk','Bahan','Resep','Pool'],drawHpp)}
function drawHpp(){const bm=bmap(),pl={},C=combos(),seen={};S.d.Pool.forEach(x=>pl[x.id]=+x.g||0);let h='';
S.d.Resep.forEach(x=>{const r=rr(x),c=rcalc(r.l,bm);
h+=`<tr class=grp><td colspan=9><b>${esc(r.nama)}</b> <span class=mut>&#183; total gramasi ${rd(c.G,100)} g/ml &#183; biaya bahan ${rp(c.bt)} (${c.G?rp(c.bt/c.G)+'/g':'-'}) &#183; stok gabungan ${rd(pl[r.id]||0,100)} g</span></td></tr>`;
r.it.forEach(it=>{seen[it.pid+'|'+it.vn]=1;const hh=hitem(r,it,bm,c),jual=salePrice(it),m=jual?(jual-hh.total)/jual*100:0;
h+=`<tr><td>${esc(pvName(it.pid,it.vn))}</td><td class=num>${rd(it.g,100)} g${hh.xg?' + '+rd(hh.xg,100):''}</td><td class=num>${rp(hh.dough+hh.xb)}</td><td class=num>${rp(hh.ops)}</td><td class=num>${hh.buf?rp(hh.buf):'-'}</td><td class=num><b>${rp(hh.total)}</b></td><td class=num>${rp(jual)}</td><td class="num ${m<0?'neg':''}">${Math.round(m)}%</td><td class=num>${it.g>0?Math.floor((pl[r.id]||0)/it.g):0}</td></tr>`})});
const miss=C.filter(x=>!seen[x.pid+'|'+x.vn]);
$('#main').innerHTML=`<div class=bar><h2>Daftar HPP</h2></div><div class=card><div class=tw><table><tr><th>Produk / varian</th><th class=num>Gramasi/pcs</th><th class=num>Bahan</th><th class=num>Operasional</th><th class=num>Tambahan COGS</th><th class=num>HPP</th><th class=num>Harga jual</th><th class=num>Margin</th><th class=num>Stok WIP (pcs)</th></tr>${h||'<tr><td class=mut colspan=9>Belum ada resep master</td></tr>'}</table></div></div>${miss.length?`<div class=card><span class=badge>Belum ada resep</span> <span class=mut>${miss.map(x=>esc(x.l)).join(', ')}</span></div>`:''}<p class=mut>HPP = (biaya bahan master &#247; total gramasi master) &#215; gramasi produk / varian + bahan khusus varian + operasional + tambahan COGS. Tambahan COGS = persen &#215; total biaya bahan baku 1 batch, dijumlahkan langsung ke HPP (tidak dibagi), sebagai cadangan jika harga bahan naik. Stok pcs = stok gabungan resep (gram) &#247; gramasi varian.</p>`}
/* ---------- Pengeluaran & Pemasukan ---------- */
async function vExp(){S.exp=S.exp||{kat:'Belanja Bahan Baku'};await swrView(['Bahan','KasL'],drawExp)}
function drawExp(){const cats=['Belanja Bahan Baku',...(S.cfg.katKeluar||'').split(',').map(s=>s.trim()).filter(c=>c&&c!='Belanja Bahan Baku')],bb=S.exp.kat=='Belanja Bahan Baku';
['Bunga','Pajak'].forEach(c=>{if(!cats.includes(c))cats.push(c)});if(!cats.includes(S.exp.kat))S.exp.kat=cats[0];
const L=[...S.d.KasL].reverse().filter(x=>x.jenis=='out'||x.jenis=='loss').slice(0,40);
$('#main').innerHTML=`<div class=bar><h2>Pengeluaran</h2><button class="btn g" data-a=exp data-k=keluar>Ekspor</button></div><div class=card><div class=row><label>Kategori<select data-e=kat>${cats.map(c=>`<option ${c==S.exp.kat?'selected':''}>${esc(c)}</option>`).join('')}</select></label><label>Jenis transaksi<select id=em><option>Tunai</option><option>QRIS</option></select></label></div>
${bb?(S.d.Bahan.length?`<div class=row><label>Bahan baku<select id=eb>${S.d.Bahan.map(b=>`<option value=${b.id}>${esc(b.nama)}${b.kemasan?' ('+esc(b.kemasan)+(+b.isi>1?' @'+b.isi+' '+esc(b.satuan):'')+')':''}</option>`).join('')}</select></label><label>Jumlah (kemasan)<input id=eq type=number step=any min=0></label><label>Total harga<input id=et type=number min=0></label></div><div class=mut id=ep style="margin:6px 0"></div><p class=mut>Total qty stok bertambah otomatis, harga kemasan diperbarui.</p>`:'<p class=mut>Tambahkan bahan dulu di menu Stok.</p>'):`<div class=row><label>Keterangan<input id=ek maxlength=80 placeholder="Mis. listrik bulan ini"></label><label>Jumlah<input id=et type=number min=0></label></div>`}
<div class=row style="margin-top:8px"><button class=btn data-a=esave>Simpan pengeluaran</button></div></div>
<div class=card><div class=tw><table><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th>Jenis</th><th class=num>Jumlah</th><th></th></tr>${L.map(x=>`<tr><td>${esc(fd(x.tgl,1))}</td><td>${esc(x.kat)}${x.jenis=='loss'?' <span class=badge>Loss</span>':''}</td><td>${esc(x.ket)}</td><td>${x.jenis=='loss'?'-':esc(x.metode||'Tunai')}</td><td class=num>${rp(x.jumlah)}</td><td class=ac>${adm()?`<button class="btn g" data-a=ktgl data-id=${x.id}>Tanggal</button> `:''}${x.jenis=='loss'?'':`<button class="btn g" data-a=edel data-id=${x.id}>Hapus</button>`}</td></tr>`).join('')||'<tr><td class=mut>Belum ada pengeluaran</td></tr>'}</table></div></div>`;expPrev()}
function expPrev(){const e=$('#ep'),sel=$('#eb');if(!e||!sel)return;const b=S.d.Bahan.find(x=>x.id==sel.value);if(!b){e.textContent='';return}
const is=+b.isi||1,q=+$('#eq').value||0,k=esc(b.kemasan||'kemasan'),su=esc(b.satuan);
e.innerHTML='Total qty sekarang: <b>'+rd(b.stok/is,100)+' '+k+'</b> ('+rd(b.stok,1000)+' '+su+')'+(q>0?' &#8594; setelah belanja: <b>'+rd(b.stok/is+q,100)+' '+k+'</b> ('+rd(+b.stok+q*is,1000)+' '+su+')':'')}
A.esave=async(d,b)=>{const tot=+$('#et').value,bb=S.exp.kat=='Belanja Bahan Baku';if(!(tot>0))return toast('Isi jumlah / total harga');
const o={kat:S.exp.kat,metode:$('#em').value,total:tot};if(bb){o.id=$('#eb').value;o.qty=+$('#eq').value;if(!(o.qty>0))return toast('Isi jumlah kemasan')}else o.ket=$('#ek').value;
b.disabled=true;try{await call('belanja',o);toast('Pengeluaran tersimpan');vExp()}catch(e){b.disabled=false}};
async function vInc(){await swrView(['KasL'],drawInc)}
function drawInc(){const L=[...S.d.KasL].reverse().filter(x=>x.kat=='Pemasukan lain').slice(0,50);
$('#main').innerHTML=`<div class=bar><h2>Pemasukan lain</h2><button class="btn g" data-a=exp data-k=masuk>Ekspor</button></div><div class=card><div class=row><label>Keterangan<input id=ik maxlength=80 placeholder="Mis. titipan, bunga, tambahan modal"></label><label>Jumlah<input id=ij type=number min=0></label><label>Jenis transaksi<select id=im><option>Tunai</option><option>QRIS</option></select></label><button class=btn data-a=isave>Simpan</button></div><p class=mut style="margin-top:10px">Untuk pemasukan di luar penjualan kasir. Masuk ke saldo kas dan Laba rugi sebagai pendapatan lain-lain.</p></div>
<div class=card><div class=tw><table><tr><th>Tanggal</th><th>Keterangan</th><th>Jenis</th><th class=num>Jumlah</th><th></th></tr>${L.map(x=>`<tr><td>${esc(fd(x.tgl,1))}</td><td>${esc(x.ket)}</td><td>${esc(x.metode||'Tunai')}</td><td class=num>${rp(x.jumlah)}</td><td class=ac>${adm()?`<button class="btn g" data-a=ktgl data-id=${x.id}>Tanggal</button> `:''}<button class="btn g" data-a=idel data-id=${x.id}>Hapus</button></td></tr>`).join('')||'<tr><td class=mut>Belum ada pemasukan lain</td></tr>'}</table></div></div>`}
A.isave=async(d,b)=>{const j=+$('#ij').value;if(!(j>0))return toast('Isi jumlah');b.disabled=true;try{await call('income',{ket:$('#ik').value,jumlah:j,metode:$('#im').value});toast('Pemasukan tersimpan');vInc()}catch(e){b.disabled=false}};
A.idel=d=>ask('Hapus pemasukan ini?',async()=>{try{await call('del',{n:'Kas',id:d.id});dropId(d.id);vInc()}catch(e){}});
A.edel=d=>ask('Hapus pengeluaran ini? Jika ini belanja bahan baku, stok bahan dikembalikan seperti sebelum belanja.',async()=>{try{await call('del',{n:'Kas',id:d.id});dropId(d.id);S.d.Bahan=null;S.ts.Bahan=0;toast('Pengeluaran dihapus');if(S.view)S.view()}catch(e){}});
A.ktgl=d=>{const x=kasAll().find(z=>z.id==d.id);if(!x)return;modal(`<h2 style="margin-bottom:12px">Ubah tanggal &amp; jam</h2><p class=mut>${esc(x.kat)}${x.ket?' &#183; '+esc(x.ket):''} &#183; ${rp(x.jumlah)}</p><label>Tanggal &amp; jam<input type=datetime-local id=ktv value="${esc(String(x.tgl).slice(0,16).replace(' ','T'))}"></label><div class=row style="margin:10px 0 0"><button class=btn data-a=ktsave data-id=${x.id}>Simpan</button><button class="btn g" data-a=x>Batal</button></div>`)};
A.ktsave=async(d,b)=>{const v=$('#ktv').value;if(!v)return toast('Isi tanggal & jam');b.disabled=true;try{await call('kastgl',{id:d.id,tgl:v});closeM();if(S.view)S.view();toast('Tanggal diubah')}catch(e){b.disabled=false}};
/* ---------- Laba rugi ---------- */
async function vLR(){await swr('lr|'+S.r.from+S.r.to+S.cab,()=>call('lr',{...S.r,cabang:S.cab}),drawLR,()=>rangeBar(1)+cabBar())}
function drawLR(d){
const net=d.subtotal-d.diskon+d.charge,gp=net-d.hpp,ob=sumA(Object.values(d.biaya),x=>x),kk=w=>sumA(Object.entries(d.biaya).filter(e=>e[0].trim().toLowerCase()==w),e=>e[1]),bi=kk('bunga'),pj=kk('pajak'),opx=ob-bi-pj,ebit=gp+d.lain-opx,np=ebit-bi-pj,pc=x=>net?(x/net*100).toFixed(1)+'%':'-';
const cn=adm()?(S.cab=='*'?'Semua cabang':cabName(S.cab)):cabName(S.u.cabang);
const row=(l,v,c='')=>`<tr class="${c}"><td>${l}</td><td class=num>${v}</td></tr>`;
$('#main').innerHTML=rangeBar(1)+cabBar()+`<div class="card rep pr"><h3>Laporan Laba Rugi</h3><div class=p>${esc(S.cfg.toko||'POS TOKO')} &#183; ${esc(cn)}<br>Periode ${esc(fd(S.r.from))} s/d ${esc(fd(S.r.to))} &#183; ${d.trx} transaksi</div><table>
${row('Pendapatan','','h')}${row('Penjualan kotor',rp(d.subtotal),'i')}${row('Diskon','('+rp(d.diskon)+')','i')}${row('Biaya tambahan (charge)',rp(d.charge),'i')}${row('Penjualan bersih',rp(net),'t')}
${row('Harga pokok penjualan (HPP)','('+rp(d.hpp)+')','h')}${row('Laba kotor',rp(gp),'t')}${row('Margin kotor',pc(gp),'i')}
${row('Pendapatan lain-lain',rp(d.lain),'h')}
${row('Biaya operasional (termasuk Material Loss)','','h')}${Object.entries(d.biaya).filter(e=>!['bunga','pajak'].includes(e[0].trim().toLowerCase())).map(([k,v])=>row(esc(k),rp(v),'i')).join('')||row('Tidak ada biaya tercatat','-','i')}${row('Total biaya operasional','('+rp(opx)+')','t')}${row('EBIT (laba sebelum bunga &amp; pajak)',`<span class="${ebit<0?'neg':''}">${rp(ebit)}</span>`,'t')}${row('Margin EBIT',pc(ebit),'i')}${bi?row('Bunga','('+rp(bi)+')','i'):''}${pj?row('Pajak','('+rp(pj)+')','i'):''}
${row('Laba bersih',`<span class="${np<0?'neg':''}">${rp(np)}</span>`,'gtt')}${row('Margin bersih',pc(np),'i')}</table>
${d.cab?`<h3 style="margin-top:20px">Per cabang</h3><table><tr><th>Cabang</th><th class=num>Transaksi</th><th class=num>Penjualan bersih</th><th class=num>Laba bersih</th></tr>${d.cab.map(c=>`<tr><td>${esc(c.nama)}</td><td class=num>${c.trx}</td><td class=num>${rp(c.net)}</td><td class="num ${c.laba<0?'neg':''}">${rp(c.laba)}</td></tr>`).join('')}</table>`:''}
${d.noHpp?`<div class="warn np">${d.noHpp} pcs terjual tanpa resep, HPP-nya dihitung Rp0 sehingga laba bisa tampak terlalu besar. Lengkapi di menu Resep.</div>`:''}
<p class=mut style="margin-top:14px">HPP dari resep (bahan + operasional per pcs). Belanja bahan baku tidak dihitung sebagai biaya karena sudah masuk HPP. Biaya operasional diambil dari menu Pengeluaran (selain belanja bahan baku) dan selisih Opname (Material Loss).</p>
<div class=np><button class=btn data-a=prt>Cetak / simpan PDF</button></div></div>${adm()?valCard(ebit):''}`}
function valCard(ebit){const a=new Date(S.r.from),b=new Date(S.r.to),days=Math.max(1,Math.round((b-a)/86400000)+1),x=+S.cfg.ebitX||4,ann=ebit*365/days,ev=Math.max(0,ann)*x;
return `<div class="card rep np"><h3>Valuasi usaha (EBIT)</h3><div class=row><label>Kelipatan EV/EBIT (x)<input id=ex type=number min=0 step=any value="${x}"></label><button class=btn data-a=xsave>Simpan</button></div>
<table><tr><td>EBIT periode (${days} hari)</td><td class=num>${rp(ebit)}</td></tr><tr><td>EBIT disetahunkan (&#215; 365/${days})</td><td class=num>${rp(ann)}</td></tr><tr class=gtt><td>Estimasi nilai usaha = EBIT tahunan &#215; ${x}</td><td class=num>${ebit>0?rp(ev):'-'}</td></tr></table>
${ebit<=0?'<div class=warn>EBIT periode ini nol atau negatif, nilai usaha tidak dapat dihitung.</div>':''}${days<28?'<div class=warn>Periode kurang dari 28 hari: hasil sangat dipengaruhi hari ramai/sepi. Pakai periode bulanan atau lebih.</div>':''}
<p class=mut style="margin-top:12px">Estimasi kasar sebagai acuan. UKM umumnya dihargai sekitar 2&#8211;5&#215; EBIT tahunan, tergantung risiko, pertumbuhan, dan aset. Bunga dan pajak dicatat di menu Pengeluaran (kategori Bunga / Pajak) agar tidak masuk EBIT. Bukan penilaian resmi.</p></div>`}
A.xsave=async()=>{const v=Math.max(0,+$('#ex').value||0);S.cfg=await call('setcfg',{ebitX:v});toast('Kelipatan disimpan');vLR()};
/* ---------- HPP Maker: simulasi & penilaian harga ---------- */
const HS_CH=[['Offline',0],['QRIS',0.7],['Ojol / marketplace',20],['Reseller',15]];
const hsNew=()=>({nama:'',ref:'',y:1,l:[{b:'',q:'',u:'',n:''}],o:[],susut:'',buf:'',fee:'',pajak:'',jual:'',tm:30,vol:'',fix:'',tab:'sim',at:40});
const hsSc=()=>J(store.get('hs_sc','[]'),[]);
const hsStep=x=>x>=20000?1000:500;
const hsUp=x=>x>0?Math.ceil(x/hsStep(x)-1e-9)*hsStep(x):0;
const hsRd=x=>x>0?Math.round(x/hsStep(x))*hsStep(x):0;
const nz=v=>+v||0;
function hsCalc(s){const bm=bmap();
const lines=s.l.map(x=>{const b=bm[x.b],u=b?cps(b):nz(x.u);return{b,cost:nz(x.q)*u,sat:b?b.satuan:(x.s||'satuan')}});
const bt=sumA(lines,x=>x.cost),y=Math.max(1,nz(s.y)||1),bahan=bt/y,susut=bahan*nz(s.susut)/100,buf=bahan*nz(s.buf)/100,ops=sumA(s.o,x=>nz(x.p));
const vc=bahan+susut+buf+ops,vol=nz(s.vol),fix=nz(s.fix),oh=vol>0?fix/vol:0,hpp=vc+oh;
const P=nz(s.jual),fp=nz(s.fee),tp=nz(s.pajak),fee=P*fp/100,tax=P*tp/100,net=P-hpp-fee-tax,nm=P?net/P*100:0;
const k=1-(fp+tp)/100,tm=Math.max(1,nz(s.tm)||30),pmin=k>0?hpp/k:0,pt=k-tm/100>0?hpp/(k-tm/100):0,cm=P-vc-fee-tax,bep=cm>0&&fix>0?Math.ceil(fix/cm):0,bv=bahan+susut+buf;
return{lines,bt,y,bahan,susut,buf,ops,vc,oh,hpp,P,fee,tax,fp,tp,net,nm,mk:hpp?(P-hpp)/hpp*100:0,fc:P?bv/P*100:0,pmin,pt,cm,bep,bv,tol:bv>0?net/bv*100:0,vol,fix,tm}}
function hsVd(nm,tm,P){if(!(P>0))return{t:'Isi harga jual',c:'',e:'&#9898;'};
if(nm<0)return{t:'RUGI',c:'neg',e:'&#128308;'};if(nm<tm*.5)return{t:'SANGAT TIPIS',c:'neg',e:'&#128992;'};
if(nm<tm)return{t:'TIPIS',c:'',e:'&#128993;'};if(nm<tm*1.3)return{t:'SEHAT',c:'pos',e:'&#128994;'};return{t:'SANGAT SEHAT',c:'pos',e:'&#128154;'}}
function hsGauge(nm,tm){const lo=-10,hi=Math.max(50,tm*1.6),z=v=>Math.max(0,Math.min(100,(v-lo)/(hi-lo)*100)).toFixed(1),pos=z(nm);
const bg=`linear-gradient(90deg,#d9795b 0 ${z(0)}%,#e08a4f ${z(0)}% ${z(tm*.5)}%,#d9b84f ${z(tm*.5)}% ${z(tm)}%,#8fbf6a ${z(tm)}% ${z(tm*1.3)}%,#4fa96a ${z(tm*1.3)}% 100%)`;
return `<div style="position:relative;height:10px;border-radius:6px;background:${bg};margin:14px 0 6px"><i style="position:absolute;left:${pos}%;top:-5px;width:4px;height:20px;border-radius:2px;background:var(--ink);transform:translateX(-50%)"></i></div><div class=mut style="display:flex;justify-content:space-between;font-size:11px"><span>Rugi</span><span>0%</span><span>Target ${rd(tm,10)}%</span><span>${Math.round(hi)}%</span></div>`}
const bahanSel=sel=>{const g={};S.d.Bahan.forEach(b=>(g[b.kategori||'']=g[b.kategori||'']||[]).push(b));
return Object.keys(g).sort().map(k=>{const o=g[k].map(b=>`<option value=${b.id} ${b.id==sel?'selected':''}>${esc(b.nama)}</option>`).join('');return k?`<optgroup label="${esc(k)}">${o}</optgroup>`:o}).join('')};
async function vHs(){if(!S.hs)S.hs=hsNew();await swrView(['Produk','Bahan','Resep'],drawHs)}
function drawHs(){const s=S.hs;if(!s)return;
const tabs=[['sim','Simulator'],['audit','Audit harga'],['sc','Skenario ('+hsSc().length+')']];
$('#main').innerHTML=`<div class=bar><h2>HPP Maker</h2></div><div class="bar2 np">${tabs.map(([k,l])=>`<button class="chip ${s.tab==k?'on':''}" data-a=hstab data-k=${k}>${l}</button>`).join('')}</div>`+(s.tab=='audit'?hsAuditView():s.tab=='sc'?hsScView():hsSimView());
if(s.tab=='sim')hsOut()}
function hsSimView(){const s=S.hs,C=combos(),canApply=adm()||S.u.menu.includes('produk');
const lineH=s.l.map((x,i)=>{const b=S.d.Bahan.find(z=>z.id==x.b);
return `<div class=hsl><select data-h=lb data-i=${i}><option value="">Bahan manual</option>${bahanSel(x.b)}</select><input type=number step=any min=0 inputmode=decimal data-h=lq data-i=${i} value="${esc(x.q)}" placeholder="Qty"><span class=mut id=hu${i}>${esc(b?b.satuan:(x.s||'satuan'))}</span><b class=num id=hc${i}></b><button class="btn g sm" data-a=hsdel data-i=${i} title="Hapus">&#10005;</button></div>${x.b?'':`<div class=hsl2><input data-h=ln data-i=${i} value="${esc(x.n)}" placeholder="Nama bahan" maxlength=40><input type=number step=any min=0 inputmode=decimal data-h=lu data-i=${i} value="${esc(x.u)}" placeholder="Harga per satuan (Rp)"></div>`}`}).join('');
const opsH=s.o.map((x,i)=>`<div class=hsl2><input data-h=on data-i=${i} value="${esc(x.n)}" placeholder="Mis. Packaging" maxlength=40><input type=number step=any min=0 inputmode=decimal data-h=op data-i=${i} value="${esc(x.p)}" placeholder="Rp per pcs"><button class="btn g sm" data-a=hsodel data-i=${i}>&#10005;</button></div>`).join('');
const N=(k,l,ph,st)=>`<label>${l}<input type=number step=${st||'any'} min=0 inputmode=decimal data-h=${k} value="${esc(s[k])}" placeholder="${ph||''}"></label>`;
return `<div id=hsb></div>
<div class=card><h2 style="margin-bottom:8px">1. Mulai dari</h2><div class=row><label>Produk acuan<select data-h=src><option value="">Produk baru (dari nol)</option>${C.map(x=>`<option value="${esc(x.pid+'|'+x.vn)}" ${s.ref==x.pid+'|'+x.vn?'selected':''}>${esc(x.l)}</option>`).join('')}</select></label><label>Nama simulasi<input data-h=nama value="${esc(s.nama)}" maxlength=50 placeholder="Mis. Cookies Brownie 80g"></label></div><p class=mut>Memilih produk memuat HPP dari resep. Semua perubahan di sini hanya simulasi, data asli tidak berubah.</p></div>
<div class=card><h2 style="margin-bottom:8px">2. Bahan baku</h2>${lineH}<div class=row><button class="btn g sm" data-a=hsadd>+ Bahan</button></div><div class=row>${N('y','Hasil per batch (pcs)','1')}${N('susut','Susut / reject (%)','0')}${N('buf','Cadangan harga naik (%)','0')}</div><p class=mut>Isi qty untuk <b>satu batch</b>, lalu isi hasil pcs-nya. Produk dari resep dimuat per 1 pcs (hasil = 1).</p></div>
<div class=card><h2 style="margin-bottom:8px">3. Biaya per pcs</h2>${opsH||'<p class=mut>Packaging, stiker, tenaga kerja langsung, gas, dll.</p>'}<div class=row><button class="btn g sm" data-a=hsoadd>+ Biaya per pcs</button></div></div>
<div class=card><h2 style="margin-bottom:8px">4. Harga jual &amp; potongan</h2><div class=row>${N('jual','Harga jual (Rp)','0')}${N('tm','Target laba bersih (%)','30')}</div><div class="bar2 np" style="margin:6px 0">${HS_CH.map(([l,v])=>`<button class="chip ${nz(s.fee)==v&&s.fee!==''?'on':''}" data-a=hsfee data-v=${v}>${l} ${v}%</button>`).join('')}</div><div class=row>${N('fee','Potongan platform / pembayaran (%)','0')}${N('pajak','Pajak final (%)','0')}</div><p class=mut>Contoh: QRIS sekitar 0,7%, komisi ojol 15&#8211;25%, PPh final UMKM 0,5% dari omzet (jika berlaku untuk usaha Anda).</p></div>
<div class=card><h2 style="margin-bottom:8px">5. Proyeksi bulanan <span class=mut>(opsional)</span></h2><div class=row>${N('vol','Target penjualan (pcs / bulan)','0')}${N('fix','Biaya tetap / bulan (Rp)','sewa, gaji, listrik')}</div><p class=mut>Jika diisi, biaya tetap dibagi ke tiap pcs (HPP penuh) dan titik impas dihitung.</p></div>
<div id=hsr></div>
<div class=card><div class=row><button class=btn data-a=hssave>Simpan skenario</button>${s.ref&&canApply?'<button class="btn g" data-a=hsapply>Terapkan harga ke produk</button>':''}<button class="btn g" data-a=hsreset>Reset</button></div></div>`}
function hsOut(){const s=S.hs,c=hsCalc(s),vd=hsVd(c.nm,c.tm,c.P),b=$('#hsb'),r=$('#hsr');if(!b||!r)return;
s.l.forEach((x,i)=>{const e=$('#hc'+i);if(e)e.textContent=rp(c.lines[i].cost)});
b.innerHTML=`<div class="card hsbar"><div class=hsh><b class="${vd.c}">${vd.e} ${vd.t}</b><span class=mut>HPP ${rp(c.hpp)} &#183; Harga ${rp(c.P)}</span></div><div class=hsn>Laba bersih / pcs <b class="${c.net<0?'neg':c.P?'pos':''}">${rp(c.net)}</b> &#183; margin <b>${c.P?rd(c.nm,10)+'%':'-'}</b></div>${c.P?hsGauge(c.nm,c.tm):''}</div>`;
const R=(l,v,k)=>`<div${k?` class="${k}"`:''}><span>${l}</span><span>${v}</span></div>`,P=c.P;
let h=`<div class=card><h2 style="margin-bottom:8px">Rincian per pcs</h2><div class=tot>${R('Bahan baku ('+rp(c.bt)+' &#247; '+c.y+' pcs)',rp(c.bahan))}${c.susut?R('Susut / reject '+nz(s.susut)+'%',rp(c.susut)):''}${c.buf?R('Cadangan harga naik '+nz(s.buf)+'%',rp(c.buf)):''}${R('Biaya per pcs (packaging, tenaga kerja, dll.)',rp(c.ops))}${c.oh?R('Alokasi biaya tetap ('+rp(c.fix)+' &#247; '+c.vol+' pcs)',rp(c.oh)):''}${R('HPP'+(c.oh?' penuh':''),rp(c.hpp),'gt')}${R('Harga jual',rp(P))}${c.fee?R('Potongan platform '+c.fp+'%','-'+rp(c.fee)):''}${c.tax?R('Pajak '+c.tp+'%','-'+rp(c.tax)):''}${R('Laba bersih / pcs',`<b class="${c.net<0?'neg':'pos'}">${rp(c.net)}</b>`,'gt')}</div>
<p class=mut style="margin-top:8px">Food cost (bahan &#247; harga) <b>${P?rd(c.fc,10)+'%':'-'}</b> &#183; Markup atas HPP <b>${P?Math.round(c.mk)+'%':'-'}</b></p>${P&&c.fc>40?'<div class=alert style="margin:10px 0 0">Food cost di atas 40%. Untuk roti &amp; kue umumnya 25&#8211;35%. Cek porsi, harga bahan, atau naikkan harga.</div>':''}</div>`;
if(c.hpp>0){const ps=[['Harga impas (BEP)',hsUp(c.pmin),'laba 0'],['Harga target '+rd(c.tm,10)+'%',hsUp(c.pt),'laba bersih '+rd(c.tm,10)+'%']];
h+=`<div class=card><h2 style="margin-bottom:8px">Saran harga</h2><div class=stats>${ps.map(([l,v,n])=>`<div class=card><span class=mut>${l}</span><b>${rp(v)}</b><span class=mut>${n}</span><br><button class="btn g sm" style="margin-top:6px" data-a=hsprice data-v=${v}>Pakai harga ini</button></div>`).join('')}</div>`;
const base=P>0?P:hsUp(c.pt),sc=[...new Set([-10,-5,0,5,10,15,20,30].map(d=>hsRd(base*(1+d/100))).filter(x=>x>0))].sort((a,b)=>a-b);
h+=`<div class=tw><table><tr><th>Harga</th><th class=num>Laba / pcs</th><th class=num>Margin</th><th>Status</th><th></th></tr>${sc.map(pr=>{const fe=pr*c.fp/100,tx=pr*c.tp/100,n=pr-c.hpp-fe-tx,m=pr?n/pr*100:0,v=hsVd(m,c.tm,pr);return `<tr${pr==P?' style="font-weight:800"':''}><td>${rp(pr)}</td><td class="num ${n<0?'neg':''}">${rp(n)}</td><td class=num>${rd(m,10)}%</td><td>${v.e} ${v.t}</td><td class=ac>${pr==P?'<span class=mut>sekarang</span>':`<button class="btn g sm" data-a=hsprice data-v=${pr}>Pakai</button>`}</td></tr>`}).join('')}</table></div></div>`}
if(P>0&&c.bv>0){h+=`<div class=card><h2 style="margin-bottom:8px">Jika harga bahan naik</h2><div class=tw><table><tr><th>Kenaikan bahan</th><th class=num>HPP</th><th class=num>Laba / pcs</th><th class=num>Margin</th></tr>${[0,10,20,30].map(k=>{const n=c.net-c.bv*k/100,m=n/P*100;return `<tr><td>+${k}%</td><td class=num>${rp(c.hpp+c.bv*k/100)}</td><td class="num ${n<0?'neg':''}">${rp(n)}</td><td class="num ${n<0?'neg':''}">${rd(m,10)}%</td></tr>`}).join('')}</table></div><p class=mut style="margin-top:8px">${c.net>0?`Harga ini masih untung sampai biaya bahan naik sekitar <b>${Math.floor(c.tol)}%</b>.`:'Harga ini sudah tidak menutup biaya.'}</p></div>`}
if(P>0&&(c.vol>0||c.fix>0)){const om=P*c.vol,lb=c.net*c.vol;
h+=`<div class=card><h2 style="margin-bottom:8px">Proyeksi bulanan</h2><div class=tot>${R('Omzet ('+c.vol+' pcs)',rp(om))}${R('Biaya variabel (bahan + per pcs)','-'+rp(c.vc*c.vol))}${c.fee||c.tax?R('Potongan &amp; pajak','-'+rp((c.fee+c.tax)*c.vol)):''}${R('Biaya tetap','-'+rp(c.fix))}${R('Laba bersih / bulan',`<b class="${lb<0?'neg':'pos'}">${rp(lb)}</b>`,'gt')}</div>${c.fix>0?(c.bep?`<p class=mut style="margin-top:8px">Titik impas: <b>${c.bep} pcs / bulan</b> (&#8776; ${Math.ceil(c.bep/30)} pcs / hari).${c.vol>0?(c.vol>=c.bep?' Target Anda '+rd(c.vol/c.bep,10)+'&#215; titik impas.':' Target Anda masih di bawah titik impas.'):''}</p>`:'<p class=mut style="margin-top:8px">Titik impas tidak tercapai: margin per pcs belum positif.</p>'):''}</div>`}
r.innerHTML=h}
function hsAuditRows(){const bm=bmap(),tm=Math.max(1,nz(S.hs.at)||40),rows=[];
S.d.Resep.forEach(x=>{const r=rr(x),c=rcalc(r.l,bm);r.it.forEach(it=>{const h=hitem(r,it,bm,c),P=salePrice(it),m=P?(P-h.total)/P*100:-999;rows.push({k:it.pid+'|'+it.vn,n:pvName(it.pid,it.vn),h:h.total,P,m,rec:hsUp(h.total/(1-tm/100)),v:hsVd(m,tm,P)})})});
return{rows:rows.sort((a,b)=>a.m-b.m),tm}}
function hsAuditBody(){const {rows,tm}=hsAuditRows(),cnt=t=>rows.filter(x=>x.v.t==t).length;
const bad=rows.filter(x=>x.v.t=='RUGI'||x.v.t=='SANGAT TIPIS').length,tip=cnt('TIPIS'),ok=rows.length-bad-tip;
return `<div class=stats><div class=card><span class=mut>Perlu dibenahi</span><b class=neg>${bad}</b></div><div class=card><span class=mut>Tipis</span><b>${tip}</b></div><div class=card><span class=mut>Sehat</span><b class=pos>${ok}</b></div></div>
<div class=card><div class=tw><table><tr><th>Produk / varian</th><th class=num>HPP</th><th class=num>Harga</th><th class=num>Margin</th><th>Status</th><th class=num>Saran harga</th><th></th></tr>${rows.map(x=>`<tr><td>${esc(x.n)}</td><td class=num>${rp(x.h)}</td><td class=num>${rp(x.P)}</td><td class="num ${x.m<0?'neg':''}">${x.P?Math.round(x.m)+'%':'-'}</td><td>${x.v.e} ${x.v.t}</td><td class=num>${x.P>=x.rec?'<span class=mut>sudah cukup</span>':rp(x.rec)}</td><td class=ac><button class="btn g sm" data-a=hsopen data-k="${esc(x.k)}">Simulasi</button></td></tr>`).join('')||'<tr><td class=mut colspan=7>Belum ada produk yang terhubung ke resep</td></tr>'}</table></div></div>`}
function hsAuditView(){const s=S.hs;
return `<div class=card><div class=row><label>Target margin setelah HPP (%)<input type=number min=1 step=any inputmode=decimal data-h=at value="${esc(s.at)}"></label></div><p class=mut>Menilai semua produk dari HPP resep (bahan + biaya per pcs) terhadap harga jual saat ini. Potongan platform dan biaya tetap belum dihitung, gunakan Simulator untuk itu. Urut dari margin terendah.</p></div><div id=hsa>${hsAuditBody()}</div>`}
function hsScView(){const L=hsSc();
return `<div class=card><div class=tw><table><tr><th>Skenario</th><th class=num>HPP</th><th class=num>Harga</th><th class=num>Margin</th><th></th></tr>${L.map(x=>{const c=hsCalc(x.s),v=hsVd(c.nm,c.tm,c.P);return `<tr><td>${esc(x.nama)}<br><span class=mut>${esc(fd(x.t))}</span></td><td class=num>${rp(c.hpp)}</td><td class=num>${rp(c.P)}</td><td class=num>${c.P?rd(c.nm,10)+'%':'-'}<br>${v.e}</td><td class=ac><button class="btn g sm" data-a=hsscl data-id=${x.id}>Buka</button> <button class="btn g sm" data-a=hsscd data-id=${x.id}>Hapus</button></td></tr>`}).join('')||'<tr><td class=mut colspan=5>Belum ada skenario. Simpan dari tab Simulator.</td></tr>'}</table></div></div><p class=mut>Skenario tersimpan di perangkat ini. Angka dihitung ulang dengan harga bahan terbaru.</p>`}
function hsLoad(key){const s=hsNew();s.ref=key||'';S.hs=s;
const cb=key&&combos().find(x=>x.pid+'|'+x.vn==key);
if(cb){s.nama=cb.l;s.jual=cb.h;s.l=[];const bm=bmap();
for(const x of S.d.Resep){const r=rr(x),it=r.it.find(i=>i.pid==cb.pid&&i.vn==cb.vn);if(!it)continue;
const c=rcalc(r.l,bm),h=hitem(r,it,bm,c);
if(+it.g>0&&c.G>0)s.l.push({b:'',n:'Adonan master '+r.nama,s:'g',q:+it.g,u:c.bt/c.G});
(it.bahan||[]).forEach(z=>{if(z.b)s.l.push({b:z.b,q:z.q,u:'',n:''})});
(r.o||[]).forEach(z=>s.o.push({n:z.n||'Operasional',p:+z.p||0}));
if(h.buf>0)s.o.push({n:'Tambahan COGS resep '+r.mk+'%',p:h.buf});break}
if(!s.l.length){s.l=[{b:'',q:'',u:'',n:''}];toast('Produk ini belum punya resep, isi bahan secara manual')}}
drawHs()}
function hsIn(t){const D=t.dataset,s=S.hs,k=D.h,i=+D.i,v=t.value;if(!s)return;
if(k=='src'){hsLoad(v);return}
if(k=='lb'){s.l[i].b=v;if(v){s.l[i].n='';s.l[i].u='';s.l[i].s=''}drawHs();return}
if(k=='lq')s.l[i].q=v;else if(k=='lu')s.l[i].u=v;else if(k=='ln')s.l[i].n=v;
else if(k=='on')s.o[i].n=v;else if(k=='op')s.o[i].p=v;
else if(k=='at'){s.at=v;const a=$('#hsa');if(a)a.innerHTML=hsAuditBody();return}
else s[k]=v;
hsOut()}
A.hstab=d=>{S.hs.tab=d.k;drawHs()};
A.hsadd=()=>{S.hs.l.push({b:'',q:'',u:'',n:''});drawHs()};
A.hsdel=d=>{const s=S.hs;s.l.splice(+d.i,1);if(!s.l.length)s.l.push({b:'',q:'',u:'',n:''});drawHs()};
A.hsoadd=()=>{S.hs.o.push({n:'',p:''});drawHs()};
A.hsodel=d=>{S.hs.o.splice(+d.i,1);drawHs()};
A.hsfee=d=>{S.hs.fee=String(d.v);drawHs()};
A.hsprice=d=>{S.hs.jual=String(d.v);drawHs();toast('Harga jual disimulasikan: '+rp(+d.v))};
A.hsreset=()=>ask('Kosongkan simulasi ini?',()=>{S.hs=hsNew();drawHs()});
A.hsopen=d=>{hsLoad(d.k)};
A.hssave=()=>{const s=S.hs,L=hsSc();if(!(nz(s.jual)>0)&&!s.l.some(x=>nz(x.q)>0))return toast('Isi bahan atau harga dulu');
const o=JSON.parse(JSON.stringify(s));o.tab='sim';L.unshift({id:String(Date.now()),nama:s.nama.trim()||('Skenario '+(L.length+1)),t:iso(new Date()),s:o});
store.set('hs_sc',JSON.stringify(L.slice(0,30)));toast('Skenario disimpan');drawHs()};
A.hsscl=d=>{const x=hsSc().find(z=>z.id==d.id);if(!x)return;S.hs=Object.assign(hsNew(),JSON.parse(JSON.stringify(x.s)),{tab:'sim'});drawHs()};
A.hsscd=d=>ask('Hapus skenario ini?',()=>{store.set('hs_sc',JSON.stringify(hsSc().filter(z=>z.id!=d.id)));drawHs()});
A.hsapply=()=>{const s=S.hs,c=hsCalc(s);if(!s.ref||!(c.P>0))return toast('Isi harga jual dulu');
const [pid,vn]=s.ref.split('|'),p=S.d.Produk.find(x=>x.id==pid);if(!p)return toast('Produk tidak ditemukan');
ask('Ubah harga jual '+pvName(pid,vn)+' menjadi '+rp(c.P)+'? Harga di menu Kasir ikut berubah.',async()=>{const o={...p};
if(vn){const v=J(p.varian,[]),x=v.find(z=>z.n==vn);if(!x)return toast('Varian tidak ditemukan');x.p=c.P-(+p.harga||0);o.varian=JSON.stringify(v)}else o.harga=c.P;
try{await call('save',{n:'Produk',o});await ls('Produk');toast('Harga produk diperbarui');drawHs()}catch(e){}})};

/* ---------- Menu Struk ---------- */
const SK=['alamat','telp','footer','logo','showLogo','showKasir','lebar','autoPrint','prW','prX'];
function vStruk(){S.sd={};SK.forEach(k=>S.sd[k]=S.cfg[k]||'');
$('#main').innerHTML=`<div class=bar><h2>Pengaturan struk</h2><button class=btn data-a=ssave>Simpan struk</button></div><div class=cols><div class=card><label>Alamat<input data-sf=alamat value="${esc(S.sd.alamat)}"></label><label>No. telepon<input data-sf=telp type=tel inputmode=tel value="${esc(S.sd.telp)}"></label><label>Teks footer<textarea data-sf=footer rows=3 placeholder="Terima kasih">${esc(S.sd.footer)}</textarea></label>
<label>Lebar kertas struk<select data-sf=lebar><option value=58 ${S.sd.lebar==58?'selected':''}>58 mm</option><option value=80 ${S.sd.lebar!=58?'selected':''}>80 mm</option></select></label><div class=row><label>Lebar area cetak (mm)<input type=number step=any min=20 max=80 data-sf=prW value="${esc(S.sd.prW||'')}" placeholder="${prDim(S.sd).W} (otomatis)"></label><label>Geser dari kiri (mm)<input type=number step=any min=0 max=20 data-sf=prX value="${esc(S.sd.prX||'')}" placeholder="${prDim(S.sd).X} (otomatis)"></label></div><p class=mut>Jika sisi kanan struk masih terpotong, kecilkan lebar area cetak (mis. 40). Jika margin kiri terlalu besar, kecilkan geser dari kiri.</p><label>Logo (gambar otomatis dikecilkan)<input type=file id=lg accept="image/*"></label><div class=row><button class="btn g sm" data-a=lgdel>Hapus logo</button></div>
<div class=row><label class=ck style="display:flex;gap:8px;align-items:center;color:var(--ink);font-size:13px"><input type=checkbox data-sf=showLogo ${S.sd.showLogo!='0'?'checked':''}>Tampilkan logo</label><label class=ck style="display:flex;gap:8px;align-items:center;color:var(--ink);font-size:13px"><input type=checkbox data-sf=showKasir ${S.sd.showKasir!='0'?'checked':''}>Tampilkan nama kasir</label><label class=ck style="display:flex;gap:8px;align-items:center;color:var(--ink);font-size:13px"><input type=checkbox data-sf=autoPrint ${S.sd.autoPrint=='1'?'checked':''}>Cetak otomatis setelah bayar</label></div><p class=mut>Tombol Cetak membuka dialog printer: pilih printer yang terpasang (USB/Bluetooth/jaringan). Untuk cetak tanpa dialog, buka Chrome dengan opsi --kiosk-printing. Nama toko diubah di menu Akun.</p></div><div class=card><div class=mut style="margin-bottom:8px">Pratinjau</div><div id=sp></div></div></div>`;drawSp()}
function drawSp(){const t={id:'T2611010000000',tgl:'2026-11-01 10:00:00',kasir:S.u.nama,items:[{nama:'Roti Coklat',varian:'Keju',qty:2,harga:12000},{nama:'Donat',varian:'',qty:1,harga:8000}],subtotal:32000,diskon:0,charge:0,total:32000,metode:'Tunai',cust:'Budi'};
const e=$('#sp');if(e)e.innerHTML=strukBody(t,{paid:50000},{...S.cfg,...S.sd})}
A.lgdel=()=>{S.sd.logo='';drawSp()};
A.ssave=async()=>{const o={};SK.forEach(k=>o[k]=S.sd[k]||(k.startsWith('show')?'1':k=='lebar'?'80':k=='autoPrint'?'0':''));try{S.cfg=await call('setcfg',o);toast('Struk tersimpan')}catch(e){}};
function logoLoad(f){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{let w=220,out='';
while(w>=60){const k=Math.min(1,w/im.width),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
out=c.toDataURL('image/png');if(out.length<45000)break;out=c.toDataURL('image/jpeg',.8);if(out.length<45000)break;w-=40}
if(out.length>=45000)return toast('Gambar terlalu rumit, pakai logo yang lebih sederhana');S.sd.logo=out;drawSp()};im.onerror=()=>toast('File bukan gambar');im.src=r.result};r.readAsDataURL(f)}
/* ---------- Akun ---------- */
async function vAkun(){const a=adm(),m=store.get('pm','dark'),t=store.get('pt','crumb');
$('#main').innerHTML=`<div class=card style="max-width:420px"><h2>${esc(S.u.nama)}</h2><p class=mut>Peran: ${esc(S.u.role)} &#183; Cabang: ${esc(cabName(S.u.cabang))}</p><div class=row><button class=btn data-a=pinform>Ganti PIN</button><button class="btn g" data-a=out>Keluar</button></div></div>
<div class=card style="max-width:420px"><h3>Tampilan</h3><div class=sw>${TH.map(([k,l,h])=>`<button title="${l}" data-a=theme data-t=${k} class="${t==k?'on':''}" style="background:hsl(${h} 55% 62%)"></button>`).join('')}</div><div class=seg><button class="chip ${m=='light'?'on':''}" data-a=mode data-m=light>&#9728; Terang</button><button class="chip ${m=='dark'?'on':''}" data-a=mode data-m=dark>&#127769; Gelap</button></div></div>
<div class=card style="max-width:420px"><h3>Pasang di perangkat</h3><p class=mut>${installHint()}</p><div class=row>${S.bip?'<button class=btn data-a=install>Pasang aplikasi</button>':''}<button class=btn data-a=cplink>Salin link aplikasi</button><button class="btn g" data-a=dlurl>Unduh pintasan</button></div></div>
${a?`<div class=card style="max-width:420px"><h3>Pengaturan toko</h3><label>Nama toko<input id=st value="${esc(S.cfg.toko||'')}" maxlength=40></label><label>Kategori pengeluaran (pisahkan dengan koma)<input id=sk value="${esc(S.cfg.katKeluar||'')}"></label><div class=row style="margin-top:10px"><button class=btn data-a=psave>Simpan</button><button class="btn g" data-a=flushsrv>Segarkan data server</button></div></div><div id=cr1 class=sec></div><div id=cr2 class=sec></div><div id=cr3 class=sec></div>`:''}`;
if(a){await crud('Cabang','Cabang',F.cabang,{into:'#cr1',lock:['pusat']});await crud('Role','Peran & akses menu',F.role,{into:'#cr2',lock:['admin']});await crud('User','Akun pengguna',F.user,{into:'#cr3'})}}
function installHint(){const u=navigator.userAgent;
if(/iPhone|iPad|iPod/.test(u))return 'iPhone/iPad (Safari): ketuk tombol Bagikan, lalu pilih "Tambah ke Layar Utama".';
if(/Android/.test(u))return 'Android (Chrome): ketuk menu &#8942;, lalu pilih "Tambahkan ke layar utama" atau "Instal aplikasi".';
return 'Komputer (Chrome/Edge): buka menu &#8942; &gt; Cast, simpan, dan bagikan &gt; Buat pintasan (centang "Buka sebagai jendela"). Atau unduh file pintasan di bawah.'}
function cpFb(u){const t=document.createElement('textarea');t.value=u;document.body.appendChild(t);t.select();try{document.execCommand('copy');toast('Link disalin')}catch(e){toast(u)}t.remove()}
A.install=async()=>{const e=S.bip;if(!e)return;e.prompt();try{await e.userChoice}catch(x){}S.bip=null;if(S.u)vAkun()};
A.flushsrv=async()=>{await call('flush');S.d={};S.ts={};S.ck={};toast('Cache server disegarkan');if(S.u)vAkun()};
A.cplink=()=>{const u=S.url||'';if(!u)return toast('Link belum tersedia');
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(()=>toast('Link disalin'),()=>cpFb(u));else cpFb(u)};
A.dlurl=()=>{const u=S.url;if(!u)return toast('Link belum tersedia');const nl=String.fromCharCode(13,10),win=/Windows/.test(navigator.userAgent),nm=S.cfg.toko||'POS TOKO';
const txt=win?'[InternetShortcut]'+nl+'URL='+u+nl:'<!DOCTYPE html><meta charset=utf-8><title>'+esc(nm)+'</title><meta http-equiv=refresh content="0;url='+u+'"><a href="'+u+'">Buka '+esc(nm)+'</a>';
const bl=new Blob([txt],{type:win?'text/plain':'text/html'}),el=document.createElement('a');el.href=URL.createObjectURL(bl);el.download=nm+(win?'.url':'.html');document.body.appendChild(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(el.href),2000)};
A.theme=d=>{store.set('pt',d.t);theme();document.querySelectorAll('.sw button').forEach(b=>b.classList.toggle('on',b.dataset.t==d.t))};
A.mode=d=>{store.set('pm',d.m);theme();document.querySelectorAll('[data-a=mode]').forEach(b=>b.classList.toggle('on',b.dataset.m==d.m))};
A.psave=async()=>{const n=$('#st').value.trim();if(!n)return toast('Nama toko wajib diisi');try{S.cfg=await call('setcfg',{toko:n,katKeluar:$('#sk').value});const b=$('#nav b');if(b)b.textContent=n;toast('Pengaturan tersimpan')}catch(e){}};
A.pinform=()=>modal(`<h2 style="margin-bottom:12px">Ganti PIN</h2><label>PIN baru (4&#8211;6 angka)<input id=np type=password inputmode=numeric maxlength=6></label><label>Ulangi PIN baru<input id=np2 type=password inputmode=numeric maxlength=6></label><div class=row style="margin-top:10px"><button class=btn data-a=pinsave>Simpan</button><button class="btn g" data-a=x>Batal</button></div>`);
A.pinsave=async(d,b)=>{const a=$('#np').value.trim(),c=$('#np2').value.trim();
if(!/^\d{4,6}$/.test(a))return toast('PIN harus 4&#8211;6 angka');if(a!==c)return toast('PIN tidak sama');
b.disabled=true;try{await call('setpin',a);S.pin=a;closeM();toast('PIN diganti')}catch(e){b.disabled=false}};
/* ---------- Ekspor .xlsx (dibuat langsung di browser, tanpa pustaka) ---------- */
const CRC=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(b){let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
function zipBlob(files){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
files.forEach(f=>{const nm=enc.encode(f.name),d=enc.encode(f.text),crc=crc32(d),h=new DataView(new ArrayBuffer(30));
h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(12,0x21,true);h.setUint32(14,crc,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,nm.length,true);
parts.push(new Uint8Array(h.buffer),nm,d);
const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,d.length,true);c.setUint32(24,d.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
cd.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+d.length});
let cs=0;cd.forEach(x=>{cs+=x.length});const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
return new Blob(parts.concat(cd,[new Uint8Array(e.buffer)]),{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
const xe=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'');
const colL=i=>{let s='';i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
function sheetXml(head,rows){const cell=(v,r,c,h)=>{if(v===null||v===undefined||v==='')return '';const ref=colL(c)+(r+1),st=h?' s="1"':'';
return typeof v=='number'&&isFinite(v)?'<c r="'+ref+'"'+st+'><v>'+v+'</v></c>':'<c r="'+ref+'"'+st+' t="inlineStr"><is><t xml:space="preserve">'+xe(v)+'</t></is></c>'};
const R=[head].concat(rows),w=head.map((x,c)=>Math.min(45,Math.max(String(x).length,...rows.slice(0,200).map(r=>String(r[c]==null?'':r[c]).length))+2));
let x='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+w.map((n,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+n+'" customWidth="1"/>').join('')+'</cols><sheetData>';
R.forEach((row,r)=>{x+='<row r="'+(r+1)+'">'+row.map((v,c)=>cell(v,r,c,r==0)).join('')+'</row>'});return x+'</sheetData></worksheet>'}
function xlsxBlob(sheets){const H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',NS='http://schemas.openxmlformats.org/spreadsheetml/2006/main',RL='http://schemas.openxmlformats.org/officeDocument/2006/relationships',n=sheets.length;
const nm=sheets.map((s,i)=>String(s.name||'Sheet'+(i+1)).replace(/[\[\]:*?\/\\]/g,'').slice(0,31)||'Sheet'+(i+1));
const files=[{name:'[Content_Types].xml',text:H+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((s,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>'},
{name:'_rels/.rels',text:H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="'+RL+'/officeDocument" Target="xl/workbook.xml"/></Relationships>'},
{name:'xl/workbook.xml',text:H+'<workbook xmlns="'+NS+'" xmlns:r="'+RL+'"><sheets>'+nm.map((s,i)=>'<sheet name="'+xe(s)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>'},
{name:'xl/_rels/workbook.xml.rels',text:H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sheets.map((s,i)=>'<Relationship Id="rId'+(i+1)+'" Type="'+RL+'/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'<Relationship Id="rId'+(n+1)+'" Type="'+RL+'/styles" Target="styles.xml"/></Relationships>'},
{name:'xl/styles.xml',text:H+'<styleSheet xmlns="'+NS+'"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'}];
sheets.forEach((s,i)=>files.push({name:'xl/worksheets/sheet'+(i+1)+'.xml',text:sheetXml(s.head,s.rows)}));
return zipBlob(files)}
function saveXlsx(sheets,fname){const el=document.createElement('a');el.href=URL.createObjectURL(xlsxBlob(sheets));el.download=fname;document.body.appendChild(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(el.href),4000)}
async function doExport(a){toast('Menyiapkan file...');const r=await call('export',a);saveXlsx(r.sheets,r.name+'.xlsx');toast('File diunduh: '+r.name+'.xlsx')}
A.exp=d=>{if(d.k=='log'){doExport({k:'log'}).catch(()=>{});return}const r=preset('month');S.ex={k:d.k};
modal(`<h2>Ekspor ke Excel (.xlsx)</h2><p class=mut>Pilih rentang tanggal. File bisa dibuka di Excel dan Google Sheets.</p><div class=row><label>Dari${dIn('xf',r.from)}</label><label>Sampai${dIn('xt',r.to)}</label></div><div class=row style="margin-top:8px"><button class=btn data-a=exgo>Unduh</button><button class="btn g" data-a=x>Batal</button></div>`)};
A.exgo=async(d,b)=>{const f=dv_('xf'),t=dv_('xt');if(!f||!t||f>t)return toast('Pilih rentang tanggal yang valid');b.disabled=true;try{await doExport({k:S.ex.k,from:f,to:t});closeM()}catch(e){b.disabled=false}};
/* ---------- Menu Data: ekspor & kosongkan data (admin) ---------- */
async function vData(){const c=await call('counts'),n=x=>Number(x).toLocaleString('id-ID');
$('#main').innerHTML=`<div class=bar><h2>Data &amp; ekspor</h2></div><div class=card style="max-width:560px"><h3>Ekspor ke Excel (.xlsx)</h3><p class=mut>Unduh data sebagai file lembar kerja sebelum mengosongkan database.</p><div class=row><button class=btn data-a=exp data-k=orders>Orderan</button><button class=btn data-a=exp data-k=kas>Kas</button><button class=btn data-a=exp data-k=log>Log hapus</button></div></div>
<div class=card style="max-width:560px"><h3 class=neg>Kosongkan data</h3><p class=mut>Menghapus <b>permanen</b> semua baris data terpilih dari database (Google Sheet) dan dari tampilan aplikasi. Stok tidak dikembalikan, dan saldo kas ikut nol bila Kas dipilih. Ekspor dulu bila perlu.</p>
<div class=chk style="grid-template-columns:1fr"><label class=ck><input type=checkbox data-cl=orders>Orderan (${n(c.orders)} baris)</label><label class=ck><input type=checkbox data-cl=log>Log hapus orderan (${n(c.log)} baris)</label><label class=ck><input type=checkbox data-cl=kas>Kas (${n(c.kas)} baris)</label></div>
<label>Ketik HAPUS untuk konfirmasi<input id=cf autocomplete=off></label><div class=row style="margin-top:10px"><button class=btn style="background:var(--danger)" data-a=clear>Kosongkan data terpilih</button></div></div>`}
A.clear=async(d,b)=>{const t=[...document.querySelectorAll('[data-cl]:checked')].map(e=>e.dataset.cl);if(!t.length)return toast('Pilih data yang akan dikosongkan');if($('#cf').value.trim()!=='HAPUS')return toast('Ketik HAPUS untuk konfirmasi');
b.disabled=true;try{await call('cleardata',{t,confirm:'HAPUS'});
if(t.includes('orders')){S.ords=[];S.hr=null;S.cart=[];S.edit=null;S.adj=blank()}if(t.includes('kas'))S.d.Kas=null;if(t.includes('log'))S.d.LogHapus=null;
toast('Data dikosongkan');vData()}catch(e){b.disabled=false}};
autoLogin();