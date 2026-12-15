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
const blank=()=>({tgl:'',cust:'',dv:0,dt:'Rp',cl:'',cv:0,ct:'Rp',m:'Tunai',paid:0,tipe:'',meja:'',cat:''});
const S={foto:{},u:null,pin:'',d:{},ts:{},cfg:{},cart:[],adj:blank(),rp:'month',cat:'Semua',q:'',cab:'*',edit:null};
const A={},CR={};
S.ck={};
const dIn=(id,v)=>`<input class=dt type=date id=${id} value="${v||''}">`;
const dv_=id=>(document.getElementById(id)||{}).value||'';
const WR=['rtransfer','rsesuai','belanjam','hbayar','checkout','ordel','belanja','income','opname','produksi','produksidel','kastgl','save','del','cleardata','setcfg'];
const stale=()=>{Object.values(S.ck).forEach(c=>c.t=0);Object.keys(S.ts).forEach(k=>S.ts[k]=0)};
let _ck;const ckSave=()=>{clearTimeout(_ck);_ck=setTimeout(()=>{try{if(!S.u)return;const j=JSON.stringify({uid:S.u.id,c:S.ck});if(j.length<900000)sessionStorage.setItem('pos_ck',j)}catch(e){}},500)};
const ckLoad=()=>{try{const h=JSON.parse(sessionStorage.getItem('pos_ck')||'null');if(h&&S.u&&h.uid==S.u.id){S.ck=h.c||{};Object.values(S.ck).forEach(c=>c.t=0)}}catch(e){}};
const dropId=id=>{const f=a=>Array.isArray(a)?a.filter(x=>!(x&&x.id==id)):a;['Kas','KasL'].forEach(k=>{if(S.d[k])S.d[k]=f(S.d[k])});Object.values(S.ck).forEach(c=>{if(Array.isArray(c.v))c.v=f(c.v)})};
S.so={};
const byTgl=(L,k,g)=>{const asc=(S.so[k]||'baru')=='lama',f=g||(x=>x.tgl);return L.map((x,i)=>[x,i]).sort((a,b)=>{const p=String(f(a[0])),q=String(f(b[0])),c=p<q?-1:p>q?1:a[1]-b[1];return asc?c:-c}).map(x=>x[0])};
const recent=(L,k,n,g)=>{const R=byTgl(L,'_r',g).slice(0,n);return (S.so[k]||'baru')=='lama'?R.reverse():R};
const sortBar=k=>`<div class="bar2 np"><span class=mut style="align-self:center">Urut:</span>${[['baru','Terbaru'],['lama','Terlama']].map(([v,l])=>`<button class="chip ${(S.so[k]||'baru')==v?'on':''}" data-a=so data-k=${k} data-v=${v}>${l}</button>`).join('')}</div>`;
const SORTV={hist:()=>vHist(),exp:()=>vExp(),inc:()=>vInc(),prod:()=>vProduksi(),log:()=>vLog()};
A.so=d=>{S.so[d.k]=d.v;(SORTV[d.k]||(()=>S.view&&S.view()))()};
const kasAll=()=>(S.d.Kas||[]).concat(S.d.KasL||[]);
let toastT;
function toast(t){const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toastT);toastT=setTimeout(()=>e.style.display='none',2800)}
const POS_API=window.POS_API||'';
const tmr=(f,srv,tot)=>{if(f=='ping')return;const L=S.tm=S.tm||[];L.unshift({f,s:srv,t:tot});if(L.length>10)L.length=10};
const rpc=(f,a,pin)=>{const t0=Date.now();
if(!POS_API&&typeof google!=='undefined'&&google.script&&google.script.run)return new Promise((ok,no)=>google.script.run.withSuccessHandler(ok).withFailureHandler(no).api(f,a,pin));
const ac=new AbortController(),to=setTimeout(()=>ac.abort(),45000);
return fetch(POS_API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({f,a,pin}),redirect:'follow',signal:ac.signal})
.then(r=>r.json()).then(j=>{tmr(f,j&&j.ms,Date.now()-t0);if(!j||!j.ok)throw new Error((j&&j.e)||'Gagal');return j.r})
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
A.prt=()=>{try{window.print()}catch(e){toast('Tekan Ctrl+P untuk mencetak')}};
A.x=closeM;
const adm=()=>S.u&&S.u.role=='admin';
const cabName=id=>(S.d.Cabang||[]).find(c=>c.id==(id||'pusat'))?.nama||id||'Pusat';
const KAT_HPP=['Upah Produksi (di HPP)','Kemasan & Label (di HPP)','Biaya Produksi Lain (di HPP)'];
const inHppK=k=>/\(di HPP\)\s*$/i.test(String(k||''));
const katList=()=>[...new Set(['Biaya','Pemasukan lain',...KAT_HPP,'Modal','Prive','Material Loss','Penjualan','Bunga','Pajak',...(S.cfg.katKeluar||'').split(',').map(s=>s.trim()).filter(Boolean)])];
/* ---------- Navigasi ---------- */
const MENU=[['kasir','Kasir',vKasir,'&#129534;'],['antrian','Antrian',vAntri,'&#128276;'],['dash','Dashboard',vDash,'&#128202;'],['produk','Produk',()=>crud('Produk','Produk',F.produk,{sort:1,top:prodTop,filter:prodFlt,rowx:prodRowx}),'&#129360;'],['opsi','Opsi & Add-on',vOpsi,'&#127899;&#65039;'],['stok','Stok',()=>crud('Bahan','Stok bahan',F.bahan,{top:lowBanner,sort:1}),'&#128230;'],['opname','Opname',vOpname,'&#9989;'],['resep','Resep',vResep,'&#128214;'],['rnd','R&D',vRnd,'&#129514;'],['produksi','Produksi',vProduksi,'&#127981;'],['jadwal','Jadwal Produksi',vJadwal,'&#128197;'],['hpp','HPP',vHpp,'&#129518;'],['hppsim','HPP Maker',vHs,'&#9878;&#65039;'],['promo','Promo',vPromo,'&#127991;&#65039;'],['crm','Pelanggan',vCrm,'&#128101;'],['pengeluaran','Pengeluaran',vExp,'&#128184;'],['pemasukan','Pemasukan',vInc,'&#128181;'],['kas','Kas',()=>crud('Kas','Kas masuk & keluar',F.kas,{rev:1,ex:'kas',top:kasTop,filter:kasFlt,args:kasArgs,hdr:()=>rangeBar(2)}),'&#128176;'],['rekening','Rekening',vRek,'&#127974;'],['lr','Laba rugi',vLR,'&#128200;'],['struk','Struk',vStruk,'&#128424;&#65039;'],['data','Data',vData,'&#128465;'],['akun','Akun',vAkun,'&#128100;']];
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
function buildNav(){
const al=MENU.filter(m=>S.u.menu.includes(m[0])).sort((a,b)=>gOf(a[0])-gOf(b[0])),PRI=['kasir','antrian','dash','stok','produk','pengeluaran','kas','resep','produksi'];
let pri=al.length<=5?al.map(m=>m[0]):PRI.filter(k=>al.some(m=>m[0]==k)).slice(0,4);
if(al.length>5&&pri.length<4)al.forEach(m=>{if(pri.length<4&&!pri.includes(m[0])&&m[0]!='akun')pri.push(m[0])});
if(al.length>5&&al.some(m=>m[0]=='akun'))pri=pri.slice(0,3).concat(['akun']);
document.body.classList.add('app');$('#nav').hidden=false;
$('#nav').innerHTML='<b><span class=lgo>'+LOGO+'</span><span>'+esc(S.cfg.toko||'POS TOKO')+'</span></b>'+al.map((m,ix)=>(al.length>5&&(ix==0||gOf(al[ix-1][0])!=gOf(m[0]))?`<span class=ng>${GRP[gOf(m[0])]?GRP[gOf(m[0])][0]:'Lainnya'}</span>`:'')+`<a data-a=go data-id=${m[0]} class="${pri.includes(m[0])?'pri':''}"><i>${m[3]}</i><span>${m[1]}</span></a>`).join('')+(al.length>5?'<a class=mo data-a=more><i>&#9776;</i><span>Menu</span></a>':'')+'<span class=sp></span><a data-a=out class=lo><i>&#128682;</i><span>Keluar</span></a>';
navFx()}
function boot(){buildNav();go(['kasir','antrian','dash'].find(x=>S.u.menu.includes(x))||'akun')}
function sheetHtml(){const al=MENU.filter(m=>S.u.menu.includes(m[0])),t=store.get('pt','crumb'),md=store.get('pm','dark');
return `<div class=bk data-a=morex></div><div class=bx><div class=shh><span class=lgo>${LOGO}</span><div><b>${esc(S.cfg.toko||'POS TOKO')}</b><br><span class=mut>${esc(S.u.nama)} &#183; ${esc(S.u.role)}</span></div></div>
${GRP.map(([gn,ids])=>{const L=al.filter(m=>ids.includes(m[0]));return L.length?`<div class=mgh>${gn}</div><div class=mgrid>${L.map(m=>`<a data-a=go data-id=${m[0]} class="${S.page==m[0]?'on':''}"><i>${m[3]}</i><span>${m[1]}</span></a>`).join('')}</div>`:''}).join('')}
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
S.custs=null;boot();loadFoto();setTimeout(prefetch,900);setTimeout(qTick,3000);keepWarm()}
async function prefetch(){if(!S.u)return;const m=S.u.menu,r=preset('month'),uid=S.u.id;
const run=async(k,f)=>{if(!S.u||S.u.id!=uid)return;const c=S.ck[k];if(c&&Date.now()-c.t<20000)return;try{const v=await f();S.ck[k]={t:Date.now(),v};ckSave()}catch(e){}};
if(m.includes('dash'))await run('dash|'+r.from+r.to+S.cab,()=>rpc('dash',{...r,cabang:S.cab},S.pin));
if(m.includes('kas'))await run('kas|'+r.from+r.to,()=>rpc('list',{n:'Kas',from:r.from,to:r.to},S.pin));
if(S.u&&S.u.id==uid&&(m.includes('pengeluaran')||m.includes('pemasukan'))){try{S.d.KasL=await rpc('list','Kas',S.pin);S.ts.KasL=Date.now();persist()}catch(e){}}}
A.login=async(d,b)=>{const p=$('#pin').value.trim();if(!p)return toast('Masukkan PIN');S.pin=p;if(b)b.disabled=true;
try{const r=await call('login',{remember:!!($('#rm')&&$('#rm').checked)});if(!r){toast('PIN salah');S.pin='';$('#pin').value='';return}loginOk(r)}catch(e){S.pin=''}finally{if(b)b.disabled=false}};
async function autoLogin(){const tk=store.get('tk','');if(!tk)return loginView();S.pin='tk:'+tk;$('#main').innerHTML='<p class=mut style="padding:24px">Memuat&#8230;</p>';
try{const r=await call('login');if(!r){store.set('tk','');S.pin='';return loginView()}loginOk(r)}catch(e){S.pin='';loginView()}}
const isD=t=>t&&t.tagName=='INPUT'&&(t.type=='date'||t.type=='datetime-local'||t.type=='time');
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
if(!S.custs&&S.u.menu.includes('kasir')&&modOn('crm'))rpc('custs',{},S.pin).then(r=>{S.custs=r}).catch(()=>{S.custs=[]});
const p=await call('list','Produk'),ch=JSON.stringify(p)!=JSON.stringify(S.d.Produk);S.d.Produk=p;if(S.view===vKasir&&(ch||!$('#sq')))drawKasir()}
const pq=pid=>S.cart.reduce((n,i)=>i.pid==pid?n+i.qty:n,0);
const qbHtml=pid=>{const n=pq(pid);return `<i class=qb${n?'':' hidden'}>${n||''}</i>`};
function syncBadges(pop){const g=$('#grid');if(!g)return;
g.querySelectorAll('.tile').forEach(t=>{const id=t.dataset.id,n=pq(id);let b=t.querySelector('.qb');if(!b){b=document.createElement('i');b.className='qb';t.appendChild(b)}
b.textContent=n?String(n):'';b.hidden=!n;
if(pop&&id==pop&&n){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');const f=document.createElement('i');f.className='qp';f.textContent='+1';t.appendChild(f);setTimeout(()=>f.remove(),800)}});
const fb=$('#fab');if(pop&&fb&&!fb.hidden){fb.classList.remove('pop');void fb.offsetWidth;fb.classList.add('pop')}}
function gridHtml(){const q=S.q.toLowerCase();
return S.d.Produk.filter(p=>p.arsip!='1'&&(S.cat=='Semua'||p.kategori==S.cat)&&String(p.nama).toLowerCase().includes(q)).map(p=>{const v=J(p.varian,[]),st=p.vs&&p.vs['']!==undefined?`<br><span class="${p.vs['']<=0?'neg':''}">Stok ${rd(p.vs[''],100)}</span>`:'';
return `<button class=tile data-a=pick data-id=${p.id}>${promoFor(p.id)?'<i class=pbg>PROMO</i>':''}${qbHtml(p.id)}${S.foto[p.id]?`<img src="${esc(S.foto[p.id])}" alt="">`:''}<b>${esc(p.nama)}</b><span>${v.length?v.length+' varian':esc(p.kategori||'')}${st}</span><em>${rp(p.harga)}</em></button>`}).join('')||'<p class=mut>Belum ada produk. Tambahkan di menu Produk.</p>'}
function drawKasir(){const P=S.d.Produk.filter(p=>p.arsip!='1'),cats=['Semua',...new Set(P.map(p=>p.kategori).filter(Boolean))];
if(!cats.includes(S.cat))S.cat='Semua';
$('#main').innerHTML=`<div class=pos><section><div class=row style="padding-top:0;flex-wrap:nowrap;align-items:center"><div class=srch><span class=si>&#128269;</span><input id=sq placeholder="Cari produk" value="${esc(S.q)}"></div><button class=chip data-a=hist>&#128344; Riwayat</button></div><div class="row catrow">${cats.map(c=>`<button class="chip ${S.cat==c?'on':''}" data-a=cat data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
<div class=grid id=grid>${gridHtml()}</div></section>
<aside class="card cart" id=cart></aside></div><div id=cbk data-a=cartx></div><button class=fab data-a=tocart id=fab hidden></button>`;
let tm;$('#sq').oninput=e=>{S.q=e.target.value;clearTimeout(tm);tm=setTimeout(()=>{const g=$('#grid');if(g)g.innerHTML=gridHtml()},80)};
cartDraw()}
A.cat=d=>{S.cat=d.c;drawKasir()};
A.tocart=()=>document.body.classList.add('cartopen');
A.pick=d=>{const p=S.d.Produk.find(x=>x.id==d.id),v=J(p.varian,[]),G=optFor(p);
if(G.length)return pkOpen(p,v,G);
if(!v.length)return addCart(p);
modal(`<h2>${esc(p.nama)}</h2><p class=mut>Pilih varian</p>${v.map((x,i)=>`<button class="btn g big" style="margin-bottom:8px;display:flex;justify-content:space-between" data-a=pickv data-id=${p.id} data-i=${i}><span>${esc(x.n)}${p.vs&&p.vs[x.n]!==undefined?` <span class="mut ${p.vs[x.n]<=0?'neg':''}">&#183; stok ${rd(p.vs[x.n],100)}</span>`:''}</span><span>${rp(+p.harga+ +x.p)}</span></button>`).join('')}<button class="btn g big" data-a=x>Batal</button>`)};
A.pickv=d=>{const p=S.d.Produk.find(x=>x.id==d.id);addCart(p,J(p.varian,[])[d.i]);closeM()};
function addCart(p,v,ops){ops=ops||[];const k=p.id+'|'+(v?v.n:'')+opKey(ops),c=S.cart.find(x=>x.k==k);
c?c.qty++:S.cart.push({k,pid:p.id,nama:p.nama,varian:v?v.n:'',harga:+p.harga+(v?+v.p:0)+sumA(ops,x=>x.h),qty:1,ops});S.popId=p.id;cartDraw();warnStok(p,v)}
function warnStok(p,v){const t=p.tr&&p.tr[v?v.n:''];if(!t||!(t.g>0))return;let use=0;S.cart.forEach(i=>{const P=S.d.Produk.find(x=>x.id==i.pid),e=P&&P.tr&&P.tr[i.varian];if(e&&e.r==t.r)use+=e.g*i.qty});if(use>t.s)toast('Stok '+p.nama+(v?' '+v.n:'')+' tinggal '+rd(Math.max(0,t.s/t.g),100)+' pcs (stok digabung satu resep)')}
A.qty=d=>{const c=S.cart.find(x=>x.k==d.k);if(!c)return;c.qty+=+d.s;if(c.qty<=0)S.cart=S.cart.filter(x=>x!=c);cartDraw()};
function calc(){const a=S.adj,sub=S.cart.reduce((s,i)=>s+i.harga*i.qty,0),pr=promoJs(S.cart,S.edit?(a.tgl?String(a.tgl).replace('T',' '):S.editTgl?String(S.editTgl):null):null),pd=Math.min(sub,pr.total),base=sub-pd,
d=Math.round(Math.min(base,a.dt=='%'?base*Math.min(a.dv,100)/100:a.dv)),c=Math.round(a.ct=='%'?(base-d)*a.cv/100:a.cv);
return{sub,pd,pl:pr.list,d,c,total:base-d+c}}
function cartDraw(){const a=S.adj,el=$('#cart');if(!el)return;
el.innerHTML=`${S.edit?`<div class=banner><span>Mengedit order ${esc(S.edit.slice(-8))}</span><button class="btn sm" data-a=editx>Batal</button></div>`:''}<div class=bar style="margin-bottom:8px"><h2 style="margin:0">Pesanan</h2><span style="display:flex;gap:6px"><button class="btn g sm" data-a=reset>Reset</button><button class="btn sm mobonly" data-a=cartx>Tutup</button></span></div><input data-j=cust list=custl value="${esc(a.cust)}" placeholder="Nama customer (opsional)" maxlength=40 style="margin-bottom:6px"><datalist id=custl>${(S.custs||[]).map(n=>`<option value="${esc(n)}">`).join('')}</datalist>${modOn('antrian')?`<div class="bar2 np tpr">${['Dine in','Take away','Online'].map(t=>`<button class="chip ${a.tipe==t?'on':''}" data-a=tipe data-t="${t}">${t}</button>`).join('')}${a.tipe=='Dine in'?`<input data-j=meja value="${esc(a.meja)}" placeholder="Meja" maxlength=10 style="width:84px;min-height:36px">`:''}</div><input data-j=cat value="${esc(a.cat)}" placeholder="Catatan untuk dapur / bar" maxlength=120 style="margin-bottom:6px">`:''}${S.edit&&adm()?`<label>Tanggal &amp; jam order (admin)</label><input type=datetime-local data-j=tgl value="${esc(a.tgl||'')}" style="margin-bottom:6px">`:''}${S.cart.map(i=>`<div class=ci><div><b>${esc(i.nama)}</b>${i.varian?`<br><span class=mut>${esc(i.varian)}</span>`:''}${i.ops&&i.ops.length?`<br><span class=mut>+ ${i.ops.map(x=>esc(x.n)).join(', ')}</span>`:''}<br><span class=mut>${rp(i.harga)}</span></div><div class=q><button data-a=qty data-k="${esc(i.k)}" data-s=-1>&#8722;</button>${i.qty}<button data-a=qty data-k="${esc(i.k)}" data-s=1>+</button></div></div>`).join('')||'<p class=mut>Pilih produk untuk memulai.</p>'}
<details class=adjx ${S.adjOpen||a.dv||a.cv||a.cl?'open':''}><summary>Diskon &amp; biaya tambahan</summary><div class=adj><label class=full>Diskon (opsional)</label><input type=number min=0 data-j=dv value="${a.dv||''}" placeholder=0 style="grid-column:1/3"><select data-j=dt><option ${a.dt=='Rp'?'selected':''}>Rp</option><option ${a.dt=='%'?'selected':''}>%</option></select>
<label class=full>Biaya tambahan (opsional)</label><input data-j=cl value="${esc(a.cl)}" placeholder="Mis. packing, ongkir" class=full><input type=number min=0 data-j=cv value="${a.cv||''}" placeholder=0 style="grid-column:1/3"><select data-j=ct><option ${a.ct=='Rp'?'selected':''}>Rp</option><option ${a.ct=='%'?'selected':''}>%</option></select>
</div></details><div class=adj><select data-j=m class=full>${['Tunai','QRIS'].map(m=>`<option ${a.m==m?'selected':''}>${m}</option>`).join('')}</select>
<input type=number min=0 data-j=paid value="${a.paid||''}" placeholder="Uang diterima" class=full ${a.m!='Tunai'?'hidden':''}></div>
<div class=paybar><div class=tot id=tot></div><button class="btn big" style="margin-top:6px;text-align:center" data-a=pay ${S.cart.length?'':'disabled'}>${S.edit?'Simpan perubahan':'Bayar'}</button></div>`;
totDraw()}
A.tipe=d=>{S.adj.tipe=S.adj.tipe==d.t?'':d.t;cartDraw()};
A.reset=()=>{const go=()=>{S.cart=[];S.adj=blank();S.edit=null;cartDraw()};if(S.cart.length)ask('Reset pesanan ini?',go);else go()};
A.editx=()=>{S.edit=null;S.cart=[];S.adj=blank();cartDraw()};
function totDraw(){const c=calc(),a=S.adj;
$('#tot').innerHTML=`<div><span>Subtotal</span><span>${rp(c.sub)}</span></div>${c.pl.map(x=>`<div><span>&#127991; ${esc(x.n)}</span><span>-${rp(x.v)}</span></div>`).join('')}${c.d?`<div><span>Diskon</span><span>-${rp(c.d)}</span></div>`:''}${c.c?`<div><span>${esc(a.cl||'Biaya tambahan')}</span><span>${rp(c.c)}</span></div>`:''}<div class=gt><span>Total</span><span>${rp(c.total)}</span></div>${a.m=='Tunai'&&a.paid?`<div><span>Kembalian</span><span class="${a.paid<c.total?'neg':''}">${rp(a.paid-c.total)}</span></div>`:''}`;
const f=$('#fab'),n=S.cart.reduce((s,i)=>s+i.qty,0);if(f){f.hidden=!n;f.innerHTML=`<span>&#128722; ${n} item</span><span>${rp(c.total)} &rsaquo;</span>`}syncBadges(S.popId);S.popId=null}
A.pay=async(d,b)=>{const c=calc(),a={...S.adj};if(!S.cart.length)return;
if(a.m=='Tunai'&&a.paid&&a.paid<c.total)return toast('Uang diterima kurang');
b.disabled=true;const bl=b.textContent;b.textContent='Menyimpan...';
try{const t=await call('checkout',{items:cartItems(),dt:a.dt,dv:a.dv,ct:a.ct,cv:a.cv,cl:a.cl,cust:a.cust,tipe:a.tipe,meja:a.meja,cat:a.cat,bayar:a.m=='Tunai'?a.paid:0,metode:a.m,editId:S.edit,tgl:S.edit&&adm()?a.tgl:''});
struk(t,a);autoPrint(t,a);S.cart=[];S.adj=blank();S.edit=null;S.adjOpen=false;document.body.classList.remove('cartopen');cartDraw();if(t.warn&&t.warn.length)toast('Stok kurang: '+t.warn.join(', '));if(S.d.Produk.some(p=>p.trk))call('list','Produk').then(p=>{S.d.Produk=p;const g=$('#grid');if(g)g.innerHTML=gridHtml()})}catch(e){b.disabled=false;b.textContent=bl}};
/* ---------- Struk (tampilan & cetak) ---------- */
function prDim(c){c=c||{};const w=(+c.lebar)==58,W=+c.prW>0?+c.prW:(w?44:66),X=String(c.prX||'')!==''&&!isNaN(+c.prX)?+c.prX:1;return{W,X}}
function strukBody(t,a,c){c=c||S.cfg||{};const w58=(+c.lebar)==58,pr=(l,v)=>`<div class=r style="padding:1px 0"><span>${l}</span>${v?`<span>${v}</span>`:''}</div>`,td='padding:0;border:0;vertical-align:top;font-size:inherit;',ki=[['Transaksi',esc(t.id)],['Tanggal',esc(fd(t.tgl,1))]];
if(c.showKasir!='0')ki.push(['Kasir',esc(t.kasir)]);if(t.cust)ki.push(['Pemesan',esc(t.cust)]);if(t.tipe)ki.push(['Tipe',esc(t.tipe)+(t.meja?' / Meja '+esc(t.meja):'')]);
return `<div class="struk pr ${w58?'w58':'w80'}" style="width:${prDim(c).W}mm;max-width:100%;margin:0 auto">${c.logo&&c.showLogo!='0'?`<img class=lg src="${esc(c.logo)}">`:''}<div style="text-align:center"><b>${esc(c.toko||'POS TOKO')}</b>${c.alamat?'<br>'+esc(c.alamat):''}${c.telp?'<br>'+esc(c.telp):''}</div><div style="height:10px"></div>
<table style="width:100%;border-collapse:collapse">${ki.map(k=>`<tr><td style="${td}white-space:nowrap;width:1%">${k[0]}</td><td style="${td}width:1%;padding:0 4px">:</td><td style="${td}overflow-wrap:anywhere">${k[1]}</td></tr>`).join('')}</table><hr>
${t.items.map(i=>`<div class=r><span>${esc(i.nama)}${i.varian?' ('+esc(i.varian)+')':''}</span></div>${i.ops&&i.ops.length?`<div class=r style="font-size:.92em"><span>+ ${i.ops.map(x=>esc(x.n)).join(', ')}</span></div>`:''}<div class=r><span>${i.qty} x ${rp(i.harga)}</span><span>${rp(i.qty*i.harga)}</span></div>`).join('')}<hr>
<div class=r><span>Subtotal</span><span>${rp(t.subtotal)}</span></div>${pj(t.promo).map(x=>`<div class=r><span>Promo ${esc(x.n)}</span><span>-${rp(x.v)}</span></div>`).join('')}${(+t.diskon||0)-sumA(pj(t.promo),x=>x.v)>0?`<div class=r><span>Diskon</span><span>-${rp((+t.diskon||0)-sumA(pj(t.promo),x=>x.v))}</span></div>`:''}${t.charge?`<div class=r><span>${esc((a&&a.cl)||'Biaya tambahan')}</span><span>${rp(t.charge)}</span></div>`:''}
<div class=r style="padding:3px 0 2px"><b>TOTAL</b><b>${rp(t.total)}</b></div><div style="margin-top:3px;padding-top:4px;border-top:1px dotted currentColor">${pr(esc(t.metode))}${t.metode=='Tunai'&&a&&a.paid?pr('Bayar',rp(a.paid))+pr('Kembali',rp(a.paid-t.total)):''}</div><div style="height:10px"></div><hr><div style="text-align:center">${esc(c.footer||'Terima kasih').replace(/\n/g,'<br>')}</div></div>`}
function struk(t,a){S.lastS=strukBody(t,a);S.lastT=t;S.lastA=a;const tk=tkI(t);modal(S.lastS+`<div class="row np" style="margin:14px 0 0"><button class=btn data-a=prts>Cetak struk</button>${tk.some(i=>i.st=='dapur')?'<button class="btn g" data-a=prtk data-s=dapur>Tiket Dapur</button>':''}${tk.some(i=>i.st=='bar')?'<button class="btn g" data-a=prtk data-s=bar>Tiket Bar</button>':''}<button class="btn g" data-a=x>Tutup</button></div>`)}
/* ---------- Riwayat order (Kasir) ---------- */
const HP=[['today','Hari ini'],['yesterday','Kemarin'],['week','Minggu ini'],['month','Bulan ini'],['all','Semua']];
A.hist=()=>{S.hp='today';S.hl=100;S.view=vHist;vHist()};
function vHist(){S.hp=S.hp||'today';S.hl=S.hl||100;if(S.hp!='c'||!S.hr)S.hr=preset(S.hp=='c'?'today':S.hp);
const so=S.so.hist=='lama'?'lama':'baru';return swr('hist|'+S.hr.from+S.hr.to+'|'+S.hl+'|'+so,()=>call('orders',{...S.hr,limit:S.hl,sort:so}),drawHist,histHdr,10000)}
function histHdr(){return `<div class=bar><h2>Riwayat order</h2><span style="display:flex;gap:8px"><button class="btn g" data-a=exp data-k=orders>Ekspor</button><button class="btn g" data-a=kasirback>&#8592; Kasir</button>${adm()?'<button class="btn g" data-a=log>&#128465; Log hapus</button>':''}</span></div>
<div class="bar2 np">${HP.map(([k,l])=>`<button class="chip ${S.hp==k?'on':''}" data-a=hp data-p=${k}>${l}</button>`).join('')}</div>
${sortBar('hist')}<div class="bar2 np"><label class=dl>Dari${dIn('hf',S.hp=='all'?'':S.hr.from)}</label><label class=dl>Sampai${dIn('ht',S.hp=='all'?'':S.hr.to)}</label><button class=btn data-a=hrange>Terapkan</button></div>`}
function drawHist(L){L=byTgl(L,'hist');S.ords=L;
$('#main').innerHTML=histHdr()+`${L.length>=S.hl?`<p class=mut>Menampilkan ${L.length} order terbaru.${S.hl<1000?' <button class="btn g sm" data-a=hmore>Muat lebih banyak</button>':' Persempit rentang tanggal untuk melihat yang lain.'}</p>`:`<p class=mut>${L.length} order</p>`}<div class=card><div class=tw><table><tr><th>Waktu</th><th>Order</th><th>Kasir</th><th class=num>Total</th><th>Bayar</th><th></th></tr>${L.map(o=>`<tr><td>${esc(fd(o.tgl,1))}</td><td>${esc(o.id.slice(-8))}${o.cust?' &#183; '+esc(o.cust):''}<br><span class=mut>${o.items.map(i=>esc(i.nama)+'&#215;'+i.qty).join(', ')}</span></td><td>${esc(o.kasir)}</td><td class=num>${rp(o.total)}</td><td>${esc(o.metode)}</td><td class=ac><button class="btn g" data-a=hstruk data-id=${o.id}>Struk</button>${o.edit?` <button class="btn g" data-a=hedit data-id=${o.id}>Edit</button> <button class="btn g" data-a=hdel data-id=${o.id}>Hapus</button>`:''}</td></tr>`).join('')||'<tr><td class=mut>Belum ada order di rentang ini</td></tr>'}</table></div></div>`}
A.hp=d=>{S.hp=d.p;S.hl=100;vHist()};
A.hmore=()=>{S.hl=Math.min(1000,(S.hl||100)+100);vHist()};
A.kasirback=()=>go('kasir');
A.hrange=()=>{const f=dv_('hf'),t=dv_('ht');if(!f||!t||f>t)return toast('Pilih rentang tanggal yang valid');S.hp='c';S.hr={from:f,to:t};S.hl=100;vHist()};
A.hstruk=d=>{const t=S.ords.find(x=>x.id==d.id);struk(t,{cl:t.cl,paid:t.bayar})};
A.hedit=async d=>{const t=S.ords.find(x=>x.id==d.id);await ls('Produk');
S.cart=t.items.map(i=>({k:i.pid+'|'+i.varian+opKey(i.ops),pid:i.pid,nama:i.nama,varian:i.varian,harga:i.harga,qty:i.qty,ops:i.ops||[]}));
S.adj={tgl:String(t.tgl||'').slice(0,16).replace(' ','T'),cust:t.cust||'',dv:Math.max(0,(+t.diskon||0)-sumA(pj(t.promo),x=>x.v)),dt:'Rp',cl:t.cl||'',cv:t.charge,ct:'Rp',m:t.metode,paid:t.bayar||0,tipe:t.tipe||'',meja:t.meja||'',cat:t.cat||''};S.edit=t.id;S.editTgl=t.tgl;go('kasir');if(matchMedia('(max-width:699px)').matches)document.body.classList.add('cartopen')};
A.hdel=d=>modal(`<h2>Hapus order ini?</h2><p class=mut>Stok dikembalikan, kas penjualan dibatalkan, dan order dicatat di Log hapus.</p><label>Alasan (opsional)<input id=alasan maxlength=200></label><div class=row style="margin-top:8px"><button class=btn data-a=hdelok data-id=${d.id}>Hapus</button><button class="btn g" data-a=x>Batal</button></div>`);
A.hdelok=async(d,b)=>{const al=$('#alasan').value;b.disabled=true;try{await call('ordel',{id:d.id,alasan:al});dropId(d.id);closeM();toast('Order dihapus');vHist()}catch(e){b.disabled=false}};
A.log=()=>{S.view=vLog;vLog()};
async function vLog(){$('#main').innerHTML=SKEL;const L=byTgl(await call('list','LogHapus'),'log',x=>x.dihapus);
$('#main').innerHTML=`<div class=bar><h2>Log order dihapus</h2><span style="display:flex;gap:8px"><button class="btn g" data-a=exp data-k=log>Ekspor</button><button class="btn g" data-a=hist>&#8592; Riwayat</button></span></div>${sortBar('log')}<div class=card><div class=tw><table><tr><th>Dihapus</th><th>Oleh</th><th>Order</th><th class=num>Total</th><th>Alasan</th></tr>${L.map(o=>`<tr><td>${esc(fd(o.dihapus,1))}</td><td>${esc(o.oleh)}</td><td>${esc(String(o.id).slice(-8))} &#183; ${esc(o.kasir)}<br><span class=mut>${esc(fd(o.tgl,1))} &#183; ${J(o.items,[]).map(i=>esc(i.nama)+'&#215;'+i.qty).join(', ')}</span></td><td class=num>${rp(o.total)}</td><td>${esc(o.alasan||'-')}</td></tr>`).join('')||'<tr><td class=mut>Belum ada order yang dihapus</td></tr>'}</table></div></div>`}
/* ---------- Input handler ---------- */
document.addEventListener('input',e=>{const t=e.target,D=t.dataset;
if(!e.isComposing&&(t.tagName=='TEXTAREA'||(t.tagName=='INPUT'&&(!t.type||t.type=='text')&&!t.closest('.srch')&&!(t.classList&&t.classList.contains('dt'))))){const v=t.value;if(v&&v[0]!==v[0].toUpperCase()){const a=t.selectionStart,b=t.selectionEnd;t.value=v[0].toUpperCase()+v.slice(1);try{t.setSelectionRange(a,b)}catch(x){}}}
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
produk:[{k:'_f',l:'Foto',h:1,v:(x,r)=>S.foto[r.id]?`<img class=th src="${esc(S.foto[r.id])}" alt="">`:'<span class=mut>-</span>'},{k:'nama',l:'Nama'},{k:'kategori',l:'Kategori'},{k:'harga',l:'Harga',t:'n',v:rp},{k:'_st',l:'Stok produk jadi (digabung per resep)',h:1,v:(x,r)=>{const k=Object.keys(r.vs||{});return k.length?k.map(a=>(a?esc(a)+': ':'')+rd(r.vs[a],100)+' pcs').join('<br>'):'<span class=mut>-</span>'}},{k:'varian',l:'Varian (satu per baris: Nama=tambahan harga)',t:'v',v:x=>J(x,[]).map(a=>esc(a.n)+(+a.p?' (+'+rp(a.p)+')':'')).join(', ')||'<span class=mut>-</span>'},{k:'stasiun',l:'Cetak tiket ke (antrian)',t:'s',o:[['','Dapur (default)'],['dapur','Dapur'],['bar','Bar'],['none','Tidak dicetak']],v:x=>x=='bar'?'Bar':x=='none'?'<span class=mut>-</span>':'Dapur'},{k:'arsip',l:'Status',t:'s',o:[['','Aktif'],['1','Diarsipkan (tidak tampil di kasir)']],v:x=>x=='1'?'<span class=badge>Arsip</span>':'<span class=mut>Aktif</span>'}],
bahan:[{k:'nama',l:'Nama bahan'},{k:'kategori',l:'Kategori (mis. Tepung, Susu, Topping)',dl:1,v:x=>esc(x||'-')},
{k:'kemasan',l:'Qty / kemasan (mis. pak, botol, kg)',v:x=>esc(x||'-')},
{k:'isi',l:'Gramasi per kemasan',t:'n',v:(x,r)=>x?x+' '+esc(r.satuan):'-'},
{k:'satuan',l:'Satuan gramasi',t:'s',o:['g','ml','pcs'],nt:1},
{k:'_q',l:'Total qty',h:1,v:(x,r)=>`<b>${rd(r.stok/(+r.isi||1),100)}</b> ${esc(r.kemasan||'kemasan')}`+(isLow(r)?' <span class=badge>Menipis</span>':'')},
{k:'stok',l:'Stok real (dalam satuan)',t:'n',v:(x,r)=>`${rd(x,1000)} ${esc(r.satuan)}`},
{k:'harga',l:'Harga per kemasan',t:'n',v:(x,r)=>rp(x)+(+r.isi>1?`<br><span class=mut>${rp(cps(r))}/${esc(r.satuan)}</span>`:'')},
{k:'min',l:'Min. stok (satuan gramasi)',t:'n',nt:1},{k:'minq',l:'Min. stok (jumlah kemasan)',t:'n',nt:1}],
kas:()=>[{k:'tgl',l:'Tanggal',v:x=>esc(fd(x,1))},{k:'jenis',l:'Jenis',t:'s',o:[['in','Masuk'],['out','Keluar'],['loss','Material loss']],v:x=>x=='in'?'<span class=pos>Masuk</span>':x=='loss'?'<span class=neg>Loss</span>':'<span class=neg>Keluar</span>'},{k:'kat',l:'Kategori',t:'s',o:katList()},{k:'ket',l:'Keterangan'},{k:'jumlah',l:'Jumlah',t:'n',v:rp},{k:'rek',l:'Rekening',t:'s',o:[['','Otomatis']].concat(rekAct().map(r=>[r.id,r.nama])),v:(x,r)=>esc(rekName(x||(r&&r.metode=='QRIS'?'rk_qris':'rk_tunai')))}],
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
function crudDraw(n){const {title,opt}=CR[n],into=opt.into||'#main',fs=fsOf(n),lock=opt.lock||[];let R=[...S.d[n]];if(opt.filter)R=R.filter(opt.filter);if(opt.rev)R=byTgl(R,'kas');
$(into).innerHTML=`${opt.top?opt.top():''}<div class=bar><h2>${title}</h2><span style="display:flex;gap:8px">${opt.ex?`<button class="btn g" data-a=exp data-k=${opt.ex}>Ekspor</button>`:''}<button class=btn data-a=new data-n=${n}>+ Tambah</button></span></div><div class=card><div class=tw><table><tr>${fs.filter(f=>!f.nt).map(f=>`<th>${f.l.replace(/ \(.*/,'')}</th>`).join('')}<th></th></tr>${R.map(r=>`<tr>${fs.filter(f=>!f.nt).map(f=>`<td>${f.v?f.v(r[f.k],r):esc(r[f.k])}</td>`).join('')}<td class=ac>${opt.sort?`<span class=mv><button data-a=mv data-n=${n} data-id=${r.id} data-d=-1 title="Naik">&#9650;</button><button data-a=mv data-n=${n} data-id=${r.id} data-d=1 title="Turun">&#9660;</button></span>`:''}${opt.rowx?opt.rowx(r):''}${lock.includes(r.id)?'<span class=mut>Bawaan</span>':`<button class="btn g" data-a=edit data-n=${n} data-id=${r.id}>Ubah</button> <button class="btn g" data-a=del data-n=${n} data-id=${r.id}>Hapus</button>`}</td></tr>`).join('')||'<tr><td class=mut>Belum ada data</td></tr>'}</table></div></div>`}
const kasArgs=()=>({n:'Kas',from:S.r.from,to:S.r.to});
const kasFlt=x=>!S.kf||S.kf=='all'||(S.kf=='in'?x.jenis=='in':x.jenis=='out');
function kasTop(){const L=S.d.Kas||[],tin=sumA(L.filter(x=>x.jenis=='in'&&x.kat!='Transfer'),x=>x.jumlah),tout=sumA(L.filter(x=>x.jenis=='out'&&x.kat!='Transfer'),x=>x.jumlah);
return `<div class="bar2 np">${modOn('hutang')?'<button class=chip data-a=hut>&#128179; Hutang &amp; piutang</button>':''}${S.u.menu.includes('rekening')?'<button class=chip data-a=rekgo>&#127974; Rekening</button>':''}</div>${rangeBar(2)}${sortBar('kas')}<div class="bar2 np">${[['all','Semua'],['in','Masuk'],['out','Keluar']].map(([k,l])=>`<button class="chip ${(S.kf||'all')==k?'on':''}" data-a=kf data-k=${k}>${l}</button>`).join('')}</div><div class=stats><div class=card><span class=mut>Masuk</span><b class=pos>${rp(tin)}</b></div><div class=card><span class=mut>Keluar</span><b class=neg>${rp(tout)}</b></div><div class=card><span class=mut>Selisih</span><b>${rp(tin-tout)}</b></div></div>`}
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
const hero=d.saldo?`<div class=hero><span>Saldo kas</span><div class=n>${rp(tot(d.saldo))}</div><div class=s>${rekHero(d)}<span>Arus kas periode<b>${rp(tot(d.kin)-tot(d.kout))}</b></span></div></div>`
:`<div class=hero><span>Omzet saya</span><div class=n>${rp(d.omzet)}</div><div class=s><span>Tunai<b>${rp(d.kin.tunai)}</b></span><span>QRIS<b>${rp(d.kin.qris)}</b></span><span>Transaksi<b>${d.trx}</b></span></div></div>`;
$('#main').innerHTML=rangeBar(2)+cabBar()+hero+
`<div class=stats><div class=card><span class=mut>Kas masuk &#183; Tunai</span><b class=pos>${rp(d.kin.tunai)}</b></div><div class=card><span class=mut>Kas masuk &#183; Non-tunai</span><b class=pos>${rp(d.kin.qris)}</b></div>${d.adm?`<div class=card><span class=mut>Kas keluar &#183; Tunai</span><b class=neg>${rp(d.kout.tunai)}</b></div><div class=card><span class=mut>Kas keluar &#183; Non-tunai</span><b class=neg>${rp(d.kout.qris)}</b></div>`:''}</div>
<div class=stats><div class=card><span class=mut>Omzet</span><b>${rp(d.omzet)}</b></div><div class=card><span class=mut>Transaksi</span><b>${d.trx}</b></div><div class=card><span class=mut>Total pcs terjual</span><b>${d.pcs}</b></div>${kp>0?`<div class=card><span class=mut>Total komisi (${kp}%)</span><b>${rp(d.kasir.reduce((s,k)=>s+k.omzet,0)*kp/100)}</b></div>`:''}${d.adm?`<div class=card><span class=mut>Total pengeluaran</span><b class=neg>${rp(tot(d.kout)+d.loss)}</b>${d.loss?`<br><span class=mut>termasuk material loss ${rp(d.loss)}</span>`:''}</div>`:''}</div>
${d.low.length?`<div class=alert>&#9888; Stok menipis: ${d.low.map(b=>esc(b.nama)+' ('+rd(b.stok,1000)+' '+esc(b.satuan)+')').join(', ')}</div>`:''}
${d.adm||kp>0?`<div class=card><h2 style="margin-bottom:8px">Komisi kasir <span class=mut>(opsional)</span></h2>${d.adm?`<div class=row><label>Persen komisi dari omzet (%)<input id=kp type=number min=0 step=any value="${kp||''}" placeholder="0 = nonaktif"></label><button class=btn data-a=ksave>Simpan</button></div>`:''}${kp>0?`<div class=tw><table><tr><th>Kasir</th><th class=num>Transaksi</th><th class=num>Omzet</th><th class=num>Komisi ${kp}%</th></tr>${d.kasir.map(k=>`<tr><td>${esc(k.nama)}</td><td class=num>${k.trx}</td><td class=num>${rp(k.omzet)}</td><td class=num><b>${rp(k.omzet*kp/100)}</b></td></tr>`).join('')||'<tr><td class=mut>Belum ada penjualan</td></tr>'}${d.kasir.length?`<tr><td colspan=3><b>Total komisi</b></td><td class=num><b>${rp(d.kasir.reduce((s,k)=>s+k.omzet,0)*kp/100)}</b></td></tr>`:''}</table></div>`:'<p class=mut>Isi persen untuk menampilkan komisi per kasir.</p>'}</div>`:''}
<div class=cols style="margin-top:14px"><div class=card><h2 style="margin-bottom:12px">Produk terlaris</h2>${d.top.map(x=>`<div class=bl><span>${esc(x.nama)}</span><b>${x.qty} pcs</b><i style="width:${x.qty/mx*100}%"></i></div>`).join('')||'<p class=mut>Belum ada penjualan di periode ini.</p>'}</div>
<div class=card><h2 style="margin-bottom:12px">Pcs terjual per varian</h2><div class=tw><table><tr><th>Produk</th><th>Varian</th><th class=num>Pcs</th></tr>${d.varian.map(v=>`<tr><td>${esc(v.nama)}</td><td>${esc(v.varian)}</td><td class=num>${v.qty}</td></tr>`).join('')}<tr><td colspan=2><b>Total</b></td><td class=num><b>${d.pcs}</b></td></tr></table></div></div></div>`}
A.ksave=async()=>{const v=Math.max(0,+$('#kp').value||0);S.cfg=await call('setcfg',{komisi:v});toast('Komisi disimpan');vDash()};
/* ---------- Opname ---------- */
async function vOpname(){await swrView(['Bahan','Resep','Pool','Produk'],drawOpname)}
function drawOpnameBahan(){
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
if(!S.rs)loadRs(S.rsOpen&&S.d.Resep.some(x=>x.id==S.rsOpen)?S.rsOpen:(S.d.Resep.length?S.d.Resep[0].id:''));S.rsOpen=null;const r=S.rs;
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
<div class=row style="margin-top:6px"><button class="btn g sm" data-a=xadd data-i=${i}>+ Bahan varian</button><button class="btn g sm" data-a=ridel data-i=${i}>Hapus dari resep</button></div><div class=tot id=iv${i}></div></div></div>`}).join('')||'<p class=mut>Belum ada produk dipilih. Klik Pilih produk di atas.</p>'}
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
A.ridel=d=>{S.rs.it.splice(d.i,1);S.rs.open={};drawResep()};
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
const r=R.find(x=>x.id==P.rid),items=J(r.items,[]),pool=+((S.d.Pool.find(x=>x.id==r.id)||{}).g)||0,hist=recent(S.d.Produksi||[],'prod',15);
$('#main').innerHTML=`<div class=bar><h2>Produksi</h2></div>
${P.edit?'<div class=banner><span>Mengedit batch produksi</span><button class="btn sm" data-a=pcancel>Batal</button></div>':''}
<div class=card><div class=row><label>Resep master<select data-p=rid ${P.edit?'disabled':''}>${R.map(x=>`<option value=${x.id} ${x.id==r.id?'selected':''}>${esc(x.nama||'(tanpa nama)')}</option>`).join('')}</select></label><label style="max-width:160px">Jumlah batch<input type=number min=0 step=any data-p=b value="${P.b}"></label></div>
<p class=mut style="margin-top:8px">1 batch = seluruh resep master. Produksi hanya mencatat WIP (produk setengah jadi) milik resep master dan mengurangi bahan baku master resep. Gramasi batch dibagi gramasi tiap produk / varian untuk estimasi pcs (tidak mengubah HPP). Saat produk terjual, WIP berkurang sesuai gramasi dan bahan tambahan varian (mis. Oreo) dikurangi dari stok bahan baku.</p><div id=pinfo class=tot></div></div>
<div class=card><h3>Estimasi hasil WIP per produk / varian</h3><div class=tw><table><tr><th>Produk / varian</th><th class=num>Gramasi</th><th class=num>Estimasi hasil</th><th class=num>Stok WIP</th></tr>${items.map((it,i)=>{return `<tr><td>${esc(pvName(it.pid,it.vn))}</td><td class=num>${rd(it.g,100)} g</td><td class=num id=pe${i}>-</td><td class=num>${Math.floor(pool/(it.g||1))} pcs</td></tr>`}).join('')||'<tr><td class=mut>Resep ini belum punya produk. Pilih produk di menu Resep.</td></tr>'}</table></div>
<p class=mut style="margin-top:8px">Stok WIP gabungan resep: <b>${rd(pool,100)} g</b></p></div>
<div class=card><div class=ivh data-a=ptog style="padding:0 0 8px"><b>Rincian bahan baku</b><span id=ptg></span></div><div id=pdet></div><button class="btn big" style="margin-top:12px;text-align:center" data-a=pgo>${P.edit?'Simpan perubahan':'Produksi sekarang'}</button></div>
${hist.length?`<div class=card><h3>Riwayat produksi</h3>${sortBar('prod')}<div class=tw><table><tr><th>Waktu</th><th>Resep</th><th class=num>Batch</th><th class=num>Total gramasi</th><th class=num>Biaya bahan</th><th></th></tr>${hist.map(x=>{const dt=J(x.detail,[]);return `<tr><td>${esc(fd(x.tgl,1))}</td><td>${x.rnd?'<span class="badge bp">R&amp;D</span> ':''}${esc(x.produk)}${dt.length?`<br><span class=mut>${dt.map(z=>esc(z.n)+' '+rd(z.est!==undefined?z.est:z.pcs,100)+' pcs').join(' &#183; ')}</span>`:''}</td><td class=num>${x.batch}</td><td class=num>${x.gram?rd(x.gram,100)+' g':(x.rnd?rd(x.hasil,100)+' g (R&amp;D)':'-')}</td><td class=num>${rp(x.biaya)}</td><td class=ac>${x.rnd?'':`<button class="btn g" data-a=pedit data-id=${x.id}>Edit</button> `}<button class="btn g" data-a=pdel data-id=${x.id}>Hapus</button></td></tr>`}).join('')}</table></div></div>`:''}`;prodSum()}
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
function drawExp(){const cats=['Belanja Bahan Baku',...KAT_HPP,...(S.cfg.katKeluar||'').split(',').map(s=>s.trim()).filter(c=>c&&c!='Belanja Bahan Baku'&&!KAT_HPP.includes(c))],bb=S.exp.kat=='Belanja Bahan Baku';
['Bunga','Pajak'].forEach(c=>{if(!cats.includes(c))cats.push(c)});if(!cats.includes(S.exp.kat))S.exp.kat=cats[0];
const L=recent(S.d.KasL.filter(x=>x.jenis=='out'||x.jenis=='loss'),'exp',40);
$('#main').innerHTML=`<div class=bar><h2>Pengeluaran</h2><button class="btn g" data-a=exp data-k=keluar>Ekspor</button></div><div class=card><div class=row><label>Kategori<select data-e=kat>${cats.map(c=>`<option ${c==S.exp.kat?'selected':''}>${esc(c)}</option>`).join('')}</select></label><label>Bayar dari<select id=em>${rekOpts(S.exp.m||rekDef())}</select></label></div>
${inHppK(S.exp.kat)?'<div class=alert style="margin:8px 0">Biaya ini <b>sudah dihitung di HPP</b> produk (biaya per pcs di Resep), jadi pembayarannya <b>tidak</b> masuk biaya operasional di Laba Rugi. Kas dan saldo rekening tetap berkurang. Pastikan biayanya memang sudah ada di resep.</div>':''}${bb?bkForm():`<div class=row><label>Keterangan<input id=ek maxlength=80 placeholder="Mis. listrik bulan ini"></label><label>Jumlah<input id=et type=number min=0></label></div>`}
${bb?'':'<div class=row style="margin-top:8px"><button class=btn data-a=esave>Simpan pengeluaran</button></div>'}</div>
${sortBar('exp')}<div class=card><div class=tw><table><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th>Jenis</th><th class=num>Jumlah</th><th></th></tr>${L.map(x=>`<tr><td>${esc(fd(x.tgl,1))}</td><td>${esc(x.kat)}${x.jenis=='loss'?' <span class=badge>Loss</span>':''}</td><td>${esc(x.ket)}</td><td>${x.jenis=='loss'?'-':esc(x.metode||'Tunai')}</td><td class=num>${rp(x.jumlah)}</td><td class=ac>${adm()?`<button class="btn g" data-a=ktgl data-id=${x.id}>Tanggal</button> `:''}${x.jenis=='loss'?'':`<button class="btn g" data-a=edel data-id=${x.id}>Hapus</button>`}</td></tr>`).join('')||'<tr><td class=mut>Belum ada pengeluaran</td></tr>'}</table></div></div>`;expPrev()}
function expPrev(){const e=$('#ep'),sel=$('#eb');if(!e||!sel)return;const b=S.d.Bahan.find(x=>x.id==sel.value);if(!b){e.textContent='';return}
const is=+b.isi||1,q=+$('#eq').value||0,k=esc(b.kemasan||'kemasan'),su=esc(b.satuan);
e.innerHTML='Total qty sekarang: <b>'+rd(b.stok/is,100)+' '+k+'</b> ('+rd(b.stok,1000)+' '+su+')'+(q>0?' &#8594; setelah belanja: <b>'+rd(b.stok/is+q,100)+' '+k+'</b> ('+rd(+b.stok+q*is,1000)+' '+su+')':'')}
A.esave=async(d,b)=>{const tot=+$('#et').value,bb=S.exp.kat=='Belanja Bahan Baku';if(!(tot>0))return toast('Isi jumlah / total harga');
const o={kat:S.exp.kat,rek:$('#em').value,total:tot};if(bb){o.id=$('#eb').value;o.qty=+$('#eq').value;if(!(o.qty>0))return toast('Isi jumlah kemasan')}else o.ket=$('#ek').value;
const go1=async()=>{b.disabled=true;try{await call('belanja',o);toast('Pengeluaran tersimpan');vExp()}catch(e){b.disabled=false}};
if(!bb&&!inHppK(o.kat)&&/upah|plastik|stiker|kemasan|label|packaging|pembungkus|boks|box/i.test((o.ket||'')+' '+o.kat))return ask('Keterangan ini menyebut upah / kemasan. Jika biayanya sudah ada di biaya per pcs resep (sudah masuk HPP), pilih kategori yang berakhiran "(di HPP)" agar tidak dihitung dua kali di Laba Rugi. Tetap simpan sebagai biaya operasional?',go1);
go1()};
async function vInc(){await swrView(['KasL'],drawInc)}
function drawInc(){const L=recent(S.d.KasL.filter(x=>x.kat=='Pemasukan lain'),'inc',50);
$('#main').innerHTML=`<div class=bar><h2>Pemasukan lain</h2><button class="btn g" data-a=exp data-k=masuk>Ekspor</button></div><div class=card><div class=row><label>Keterangan<input id=ik maxlength=80 placeholder="Mis. titipan, bunga, tambahan modal"></label><label>Jumlah<input id=ij type=number min=0></label><label>Masuk ke<select id=im>${rekOpts(rekDef())}</select></label><button class=btn data-a=isave>Simpan</button></div><p class=mut style="margin-top:10px">Untuk pemasukan di luar penjualan kasir. Masuk ke saldo kas dan Laba rugi sebagai pendapatan lain-lain.</p></div>
${sortBar('inc')}<div class=card><div class=tw><table><tr><th>Tanggal</th><th>Keterangan</th><th>Jenis</th><th class=num>Jumlah</th><th></th></tr>${L.map(x=>`<tr><td>${esc(fd(x.tgl,1))}</td><td>${esc(x.ket)}</td><td>${esc(x.metode||'Tunai')}</td><td class=num>${rp(x.jumlah)}</td><td class=ac>${adm()?`<button class="btn g" data-a=ktgl data-id=${x.id}>Tanggal</button> `:''}<button class="btn g" data-a=idel data-id=${x.id}>Hapus</button></td></tr>`).join('')||'<tr><td class=mut>Belum ada pemasukan lain</td></tr>'}</table></div></div>`}
A.isave=async(d,b)=>{const j=+$('#ij').value;if(!(j>0))return toast('Isi jumlah');b.disabled=true;try{await call('income',{ket:$('#ik').value,jumlah:j,rek:$('#im').value});toast('Pemasukan tersimpan');vInc()}catch(e){b.disabled=false}};
A.idel=d=>ask('Hapus pemasukan ini?',async()=>{try{await call('del',{n:'Kas',id:d.id});dropId(d.id);vInc()}catch(e){}});
A.edel=d=>ask('Hapus pengeluaran ini? Jika ini belanja bahan baku, stok bahan dikembalikan seperti sebelum belanja.',async()=>{try{await call('del',{n:'Kas',id:d.id});dropId(d.id);S.d.Bahan=null;S.ts.Bahan=0;toast('Pengeluaran dihapus');if(S.view)S.view()}catch(e){}});
A.ktgl=d=>{const x=kasAll().find(z=>z.id==d.id);if(!x)return;modal(`<h2 style="margin-bottom:12px">Ubah tanggal &amp; jam</h2><p class=mut>${esc(x.kat)}${x.ket?' &#183; '+esc(x.ket):''} &#183; ${rp(x.jumlah)}</p><label>Tanggal &amp; jam<input type=datetime-local id=ktv value="${esc(String(x.tgl).slice(0,16).replace(' ','T'))}"></label><div class=row style="margin:10px 0 0"><button class=btn data-a=ktsave data-id=${x.id}>Simpan</button><button class="btn g" data-a=x>Batal</button></div>`)};
A.ktsave=async(d,b)=>{const v=$('#ktv').value;if(!v)return toast('Isi tanggal & jam');b.disabled=true;try{await call('kastgl',{id:d.id,tgl:v});closeM();if(S.view)S.view();toast('Tanggal diubah')}catch(e){b.disabled=false}};
/* ---------- Laba rugi ---------- */
async function vLR(){await swr('lr|'+S.r.from+S.r.to+S.cab,()=>call('lr',{...S.r,cabang:S.cab}),drawLR,()=>rangeBar(1)+cabBar())}
function hppCard(d){const hp=d.hpaid||0;if(!hp)return '';const rec=d.hppOps||0,df=hp-rec,tol=Math.max(rec*.1,1000);
const tip=Math.abs(df)<=tol?'Selisih wajar: pembayaran sebanding dengan biaya per pcs yang tercatat di HPP.':df>0?'Pembayaran lebih besar dari beban di HPP. Biasanya karena produk sudah diproduksi tetapi belum terjual (stok jadi), atau tarif biaya per pcs di Resep terlalu rendah.':'Beban di HPP lebih besar dari pembayaran. Biasanya karena upah atau biaya belum dibayar, atau tarif biaya per pcs di Resep terlalu tinggi.';
return `<h3 style="margin-top:18px">Biaya produksi yang sudah di HPP</h3><table>${Object.entries(d.hbayar||{}).map(([k,v])=>`<tr class=i><td>${esc(k)}</td><td class=num>${rp(v)}</td></tr>`).join('')}<tr class=t><td>Dibayar periode ini (tidak dihitung lagi sebagai biaya operasional)</td><td class=num>${rp(hp)}</td></tr><tr class=i><td>Tercatat di HPP (biaya per pcs di Resep &#215; jumlah terjual)</td><td class=num>${rp(rec)}</td></tr><tr class=t><td>Selisih (dibayar &#8722; tercatat)</td><td class=num>${rp(df)}</td></tr></table><p class=mut style="margin-top:6px">${tip}</p>`}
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
${hppCard(d)}<p class=mut style="margin-top:14px">HPP dari resep (bahan + operasional per pcs). Belanja bahan baku tidak dihitung sebagai biaya karena sudah masuk HPP. Biaya operasional diambil dari menu Pengeluaran (selain belanja bahan baku) dan selisih Opname (Material Loss).</p>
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

const cmp=v=>{const a=Math.abs(v),g=v<0?'-':'';return g+(a>=1e9?rd(a/1e9,10)+'M':a>=1e6?rd(a/1e6,10)+'jt':a>=1e3?Math.round(a/1e3)+'rb':Math.round(a))};
const niceMax=v=>{if(!(v>0))return 10;const p=Math.pow(10,Math.floor(Math.log10(v))),f=v/p;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p};
function hsBep(c){const P=c.P,pn=P-c.fee-c.tax,vc=c.vc,fix=c.fix;
if(!(fix>0))return '<p class=mut>Isi <b>biaya tetap per bulan</b> di langkah 5 untuk melihat grafik titik impas.</p>';
const cm=pn-vc,x0=cm>0?fix/cm:0,xm=niceMax(Math.max(cm>0?x0*2:0,c.vol*1.3,50)),W=360,H=210,L=48,R=14,T=16,B=30,pw=W-L-R,ph=H-T-B,ym=niceMax(Math.max(pn*xm,fix+vc*xm,1)),
X=q=>(L+Math.min(q,xm)/xm*pw).toFixed(1),Y=v=>(T+(1-Math.max(0,Math.min(v,ym))/ym)*ph).toFixed(1),cost=q=>fix+vc*q,rev=q=>pn*q;
let g='';for(let i=0;i<=4;i++){const yv=ym*i/4,xv=xm*i/4;g+=`<line x1=${L} x2=${W-R} y1=${Y(yv)} y2=${Y(yv)} style="stroke:var(--line);stroke-width:1"/><text x=${L-5} y=${+Y(yv)+3} text-anchor=end style="fill:var(--muted);font-size:9px">${cmp(yv)}</text><text x=${X(xv)} y=${H-14} text-anchor=middle style="fill:var(--muted);font-size:9px">${Math.round(xv)}</text>`}
let ar='';if(cm>0){ar=`<polygon points="${X(0)},${Y(fix)} ${X(x0)},${Y(cost(x0))} ${X(0)},${Y(0)}" style="fill:rgba(217,121,91,.2)"/><polygon points="${X(x0)},${Y(cost(x0))} ${X(xm)},${Y(rev(xm))} ${X(xm)},${Y(cost(xm))}" style="fill:rgba(79,169,106,.22)"/>`}
else ar=`<polygon points="${X(0)},${Y(fix)} ${X(xm)},${Y(cost(xm))} ${X(xm)},${Y(rev(xm))} ${X(0)},${Y(0)}" style="fill:rgba(217,121,91,.2)"/>`;
const bx=cm>0?+X(x0):0,anc=bx>W-70?'end':'middle';
let mk=cm>0?`<circle cx=${X(x0)} cy=${Y(cost(x0))} r=5 style="fill:var(--ink);stroke:var(--surface);stroke-width:2"><title>Titik impas ${Math.ceil(x0)} pcs</title></circle><text x=${X(x0)} y=${+Y(cost(x0))-9} text-anchor=${anc} style="fill:var(--ink);font-size:10px;font-weight:700">BEP ${Math.ceil(x0)} pcs</text>`:'';
if(c.vol>0){mk+=`<line x1=${X(c.vol)} x2=${X(c.vol)} y1=${T} y2=${H-B} style="stroke:var(--muted);stroke-width:1.5;stroke-dasharray:4 3"/><text x=${X(c.vol)} y=${T-4} text-anchor=${+X(c.vol)>W-60?'end':'middle'} style="fill:var(--muted);font-size:9px">Target ${c.vol}</text>`}
const lb=c.vol>0?c.net*c.vol:null;
return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;max-width:600px;display:block;margin:6px auto" role=img aria-label="Grafik titik impas">${g}${ar}<line x1=${L} x2=${W-R} y1=${Y(fix)} y2=${Y(fix)} style="stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3"/><polyline points="${X(0)},${Y(cost(0))} ${X(xm)},${Y(cost(xm))}" style="fill:none;stroke:var(--danger);stroke-width:2.2"/><polyline points="${X(0)},${Y(0)} ${X(xm)},${Y(rev(xm))}" style="fill:none;stroke:var(--sage);stroke-width:2.2"/>${mk}<text x=${L+4} y=${+Y(fix)-4} style="fill:var(--muted);font-size:9px">Biaya tetap ${cmp(fix)}</text><text x=${(L+W-R)/2} y=${H-2} text-anchor=middle style="fill:var(--muted);font-size:9px">Penjualan per bulan (pcs)</text></svg>
<div class=lgd><span><i style="background:var(--sage)"></i>Pendapatan bersih</span><span><i style="background:var(--danger)"></i>Total biaya</span><span><i style="background:rgba(217,121,91,.45)"></i>Area rugi</span><span><i style="background:rgba(79,169,106,.5)"></i>Area untung</span></div>
<p class=mut style="margin-top:6px">${cm>0?`Di bawah <b>${Math.ceil(x0)} pcs</b> per bulan Anda rugi, di atasnya untung <b>${rp(cm)}</b> per pcs.${lb!==null?` Pada target ${c.vol} pcs: <b class="${lb<0?'neg':'pos'}">${rp(lb)}</b> per bulan.`:''}`:'Pendapatan bersih per pcs masih di bawah biaya variabel, sehingga berapa pun volumenya tidak akan impas. Naikkan harga atau turunkan biaya.'}</p>`}
function hsStack(c){const P=c.P;if(!(P>0))return '';
const seg=[['Bahan baku',c.bahan+c.susut+c.buf,'#d9795b'],['Biaya per pcs',c.ops,'#e0a458'],['Biaya tetap',c.oh,'#b08968'],['Potongan &amp; pajak',c.fee+c.tax,'#8c8c8c']].filter(x=>x[1]>.5),cost=sumA(seg,x=>x[1]),tot=Math.max(P,cost),net=P-cost;if(net>.5)seg.push(['Laba bersih',net,'#4fa96a']);
return `<h3 style="margin:14px 0 6px">Ke mana uang dari harga jual?</h3><div style="position:relative"><div style="display:flex;height:24px;border-radius:8px;overflow:hidden;background:var(--line)">${seg.map(x=>`<div title="${x[0]}" style="width:${x[1]/tot*100}%;background:${x[2]}"></div>`).join('')}</div>${cost>P?`<div style="position:absolute;top:-4px;bottom:-4px;left:${P/tot*100}%;width:2px;background:var(--ink)"></div>`:''}</div>
<div class=lgd style="flex-direction:column;align-items:stretch;gap:4px;margin-top:8px">${seg.map(x=>`<span style="justify-content:space-between"><span style="display:flex;align-items:center;gap:6px"><i style="background:${x[2]}"></i>${x[0]}</span><span>${rp(x[1])} <span class=mut>(${Math.round(x[1]/P*100)}% harga)</span></span></span>`).join('')}</div>${cost>P?`<p class=neg style="margin-top:6px">Biaya melebihi harga jual sebesar ${rp(cost-P)} per pcs (garis hitam = harga jual).</p>`:''}`}
function hsOut(){const s=S.hs,c=hsCalc(s),vd=hsVd(c.nm,c.tm,c.P),b=$('#hsb'),r=$('#hsr');if(!b||!r)return;
s.l.forEach((x,i)=>{const e=$('#hc'+i);if(e)e.textContent=rp(c.lines[i].cost)});
b.innerHTML=`<div class="card hsbar"><div class=hsh><b class="${vd.c}">${vd.e} ${vd.t}</b><span class=mut>HPP ${rp(c.hpp)} &#183; Harga ${rp(c.P)}</span></div><div class=hsn>Laba bersih / pcs <b class="${c.net<0?'neg':c.P?'pos':''}">${rp(c.net)}</b> &#183; margin <b>${c.P?rd(c.nm,10)+'%':'-'}</b></div>${c.P?hsGauge(c.nm,c.tm):''}</div>`;
const R=(l,v,k)=>`<div${k?` class="${k}"`:''}><span>${l}</span><span>${v}</span></div>`,P=c.P;
let h=`<div class=card><h2 style="margin-bottom:8px">Rincian per pcs</h2><div class=tot>${R('Bahan baku ('+rp(c.bt)+' &#247; '+c.y+' pcs)',rp(c.bahan))}${c.susut?R('Susut / reject '+nz(s.susut)+'%',rp(c.susut)):''}${c.buf?R('Cadangan harga naik '+nz(s.buf)+'%',rp(c.buf)):''}${R('Biaya per pcs (packaging, tenaga kerja, dll.)',rp(c.ops))}${c.oh?R('Alokasi biaya tetap ('+rp(c.fix)+' &#247; '+c.vol+' pcs)',rp(c.oh)):''}${R('HPP'+(c.oh?' penuh':''),rp(c.hpp),'gt')}${R('Harga jual',rp(P))}${c.fee?R('Potongan platform '+c.fp+'%','-'+rp(c.fee)):''}${c.tax?R('Pajak '+c.tp+'%','-'+rp(c.tax)):''}${R('Laba bersih / pcs',`<b class="${c.net<0?'neg':'pos'}">${rp(c.net)}</b>`,'gt')}</div>
<p class=mut style="margin-top:8px">Food cost (bahan &#247; harga) <b>${P?rd(c.fc,10)+'%':'-'}</b> &#183; Markup atas HPP <b>${P?Math.round(c.mk)+'%':'-'}</b></p>${P&&c.fc>40?'<div class=alert style="margin:10px 0 0">Food cost di atas 40%. Untuk roti &amp; kue umumnya 25&#8211;35%. Cek porsi, harga bahan, atau naikkan harga.</div>':''}${hsStack(c)}</div>`;
if(c.hpp>0){const ps=[['Harga impas (BEP)',hsUp(c.pmin),'laba 0'],['Harga target '+rd(c.tm,10)+'%',hsUp(c.pt),'laba bersih '+rd(c.tm,10)+'%']];
h+=`<div class=card><h2 style="margin-bottom:8px">Saran harga</h2><div class=stats>${ps.map(([l,v,n])=>`<div class=card><span class=mut>${l}</span><b>${rp(v)}</b><span class=mut>${n}</span><br><button class="btn g sm" style="margin-top:6px" data-a=hsprice data-v=${v}>Pakai harga ini</button></div>`).join('')}</div>`;
const base=P>0?P:hsUp(c.pt),sc=[...new Set([-10,-5,0,5,10,15,20,30].map(d=>hsRd(base*(1+d/100))).filter(x=>x>0))].sort((a,b)=>a-b);
h+=`<div class=tw><table><tr><th>Harga</th><th class=num>Laba / pcs</th><th class=num>Margin</th><th>Status</th><th></th></tr>${sc.map(pr=>{const fe=pr*c.fp/100,tx=pr*c.tp/100,n=pr-c.hpp-fe-tx,m=pr?n/pr*100:0,v=hsVd(m,c.tm,pr);return `<tr${pr==P?' style="font-weight:800"':''}><td>${rp(pr)}</td><td class="num ${n<0?'neg':''}">${rp(n)}</td><td class=num>${rd(m,10)}%</td><td>${v.e} ${v.t}</td><td class=ac>${pr==P?'<span class=mut>sekarang</span>':`<button class="btn g sm" data-a=hsprice data-v=${pr}>Pakai</button>`}</td></tr>`}).join('')}</table></div></div>`}
if(P>0&&c.bv>0){h+=`<div class=card><h2 style="margin-bottom:8px">Jika harga bahan naik</h2><div class=tw><table><tr><th>Kenaikan bahan</th><th class=num>HPP</th><th class=num>Laba / pcs</th><th class=num>Margin</th></tr>${[0,10,20,30].map(k=>{const n=c.net-c.bv*k/100,m=n/P*100;return `<tr><td>+${k}%</td><td class=num>${rp(c.hpp+c.bv*k/100)}</td><td class="num ${n<0?'neg':''}">${rp(n)}</td><td class="num ${n<0?'neg':''}">${rd(m,10)}%</td></tr>`}).join('')}</table></div><p class=mut style="margin-top:8px">${c.net>0?`Harga ini masih untung sampai biaya bahan naik sekitar <b>${Math.floor(c.tol)}%</b>.`:'Harga ini sudah tidak menutup biaya.'}</p></div>`}
if(P>0){const om=P*c.vol,lb=c.net*c.vol;
h+=`<div class=card><h2 style="margin-bottom:8px">Titik impas &amp; proyeksi bulanan</h2>${hsBep(c)}${c.vol>0||c.fix>0?`<div class=tot>${R('Omzet ('+c.vol+' pcs)',rp(om))}${R('Biaya variabel (bahan + per pcs)','-'+rp(c.vc*c.vol))}${c.fee||c.tax?R('Potongan &amp; pajak','-'+rp((c.fee+c.tax)*c.vol)):''}${R('Biaya tetap','-'+rp(c.fix))}${R('Laba bersih / bulan',`<b class="${lb<0?'neg':'pos'}">${rp(lb)}</b>`,'gt')}</div>${c.fix>0?(c.bep?`<p class=mut style="margin-top:8px">Titik impas: <b>${c.bep} pcs / bulan</b> (&#8776; ${Math.ceil(c.bep/30)} pcs / hari).${c.vol>0?(c.vol>=c.bep?' Target Anda '+rd(c.vol/c.bep,10)+'&#215; titik impas.':' Target Anda masih di bawah titik impas.'):''}</p>`:'<p class=mut style="margin-top:8px">Titik impas tidak tercapai: margin per pcs belum positif.</p>'):''}`:''}</div>`}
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

/* ====================== v13: promo, printer ESC/POS, notifikasi, antrian, ekspor ====================== */
const pad3=n=>String(n||0).padStart(3,'0'),pj=x=>Array.isArray(x)?x:J(x,[]);
const tkI=t=>(t.items||[]).map(i=>({n:i.nama||i.n||'',v:i.varian||i.v||'',q:+(i.qty||i.q)||0,st:i.st===undefined?'dapur':i.st,o:i.o||(i.ops||[]).map(x=>x.n)}));
/* ---------- Promo (cermin mesin di server; server tetap menghitung ulang saat bayar) ---------- */
const nowTs=()=>{const d=new Date();return iso(d)+' '+d.toTimeString().slice(0,5)};
function promoOk(p,ts){ts=ts||nowTs();const d=ts.slice(0,10),tm=ts.slice(11,16),wd=new Date(d+'T12:00:00').getDay(),hr=J(p.hari,[]);
return String(p.aktif)!='0'&&(!p.mulai||String(p.mulai)<=d)&&(!p.selesai||String(p.selesai)>=d)&&(!hr.length||hr.includes(wd))&&(!p.jm||tm>=p.jm)&&(!p.js||tm<=p.js)&&(!p.cabang||p.cabang=='*'||p.cabang==S.u.cabang)}
const pMt=(k,l)=>{const x=String(k).split('|');return k=='*'||(x[0]==l.pid&&(x[1]=='*'||(x[1]||'')===(l.varian||'')))};
function promoJs(lines,at){const ps=(modOn('promo')?(S.d.Promo||[]):[]).filter(p=>promoOk(p,at)).sort((a,b)=>(+a.pri||0)-(+b.pri||0)),av=lines.map(l=>l.qty),out=[];
ps.forEach(p=>{const tg=J(p.target,[]),val=+p.nilai||0,mn=Math.max(1,+p.min||1);let v=0;
if(p.tipe=='bundle'){const comp=tg.map(t=>({t,ix:lines.map((l,i)=>i).filter(i=>pMt(t.k,lines[i]))})),cnt=Math.min(...comp.map(c=>Math.floor(sumA(c.ix,i=>av[i])/c.t.q)));
if(!(cnt>=1)||!isFinite(cnt))return;let reg=0;comp.forEach(c=>{let nd=c.t.q*cnt;c.ix.forEach(i=>{const x=Math.min(nd,av[i]);reg+=x*lines[i].harga;av[i]-=x;nd-=x})});v=reg-val*cnt}
else{const ix=lines.map((l,i)=>i).filter(i=>av[i]>0&&tg.some(t=>pMt(t.k,lines[i]))),un=sumA(ix,i=>av[i]);
if(p.tipe=='bxgy'){const g=mn+(+p.bonus||0),cy=Math.floor(un/g);if(!(cy>=1))return;const pr=[];ix.forEach(i=>{for(let j=0;j<av[i];j++)pr.push(lines[i].harga)});pr.sort((a,b)=>a-b);v=sumA(pr.slice(0,cy*(+p.bonus||0)),x=>x);let use=cy*g;ix.forEach(i=>{const x=Math.min(use,av[i]);av[i]-=x;use-=x})}
else{if(un<mn)return;ix.forEach(i=>{v+=p.tipe=='persen'?lines[i].harga*av[i]*Math.min(val,100)/100:Math.min(val,lines[i].harga)*av[i];av[i]=0})}}
v=Math.round(v);if(v>0)out.push({id:p.id,n:p.nama,v})});
return{list:out,total:sumA(out,x=>x.v)}}
const promoDesc=p=>{const t=p.tipe,v=+p.nilai||0;return t=='persen'?'Diskon '+v+'%':t=='nominal'?'Potongan '+rp(v)+' / item':t=='bundle'?'Paket '+rp(v):'Beli '+(+p.min||1)+' gratis '+(+p.bonus||0)};
const DAYS=['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
function promoSched(p){const o=[],h=J(p.hari,[]);if(p.mulai||p.selesai)o.push((p.mulai?fd(p.mulai):'...')+' - '+(p.selesai?fd(p.selesai):'...'));if(h.length&&h.length<7)o.push(h.map(x=>DAYS[x]).join(', '));if(p.jm||p.js)o.push((p.jm||'00:00')+'-'+(p.js||'23:59'));return o.join(' | ')||'Selalu berlaku'}
function promoStat(p){const d=iso(new Date());if(String(p.aktif)=='0')return['off','Nonaktif'];if(p.selesai&&String(p.selesai)<d)return['end','Berakhir'];if(p.mulai&&String(p.mulai)>d)return['soon','Terjadwal'];return promoOk(p)?['on','Berlaku sekarang']:['wait','Aktif (di luar jam/hari)']}
function promoFor(pid){return modOn('promo')&&(S.d.Promo||[]).some(p=>promoOk(p)&&J(p.target,[]).some(t=>t.k=='*'||String(t.k).split('|')[0]==pid))}
/* ---------- ESC/POS ---------- */
const asc=s=>String(s==null?'':s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/[^\x20-\x7e]/g,'?');
function wrapT(s,w){s=asc(s);const o=[];let cur='';s.split(' ').forEach(wd=>{while(wd.length>w){if(cur){o.push(cur);cur=''}o.push(wd.slice(0,w));wd=wd.slice(w)}if(!cur)cur=wd;else if((cur+' '+wd).length<=w)cur+=' '+wd;else{o.push(cur);cur=wd}});if(cur||!o.length)o.push(cur);return o}
class EP{constructor(c){this.c=c;this.b=[27,64]}
raw(a){for(const x of a)this.b.push(x);return this}
t(s){s=asc(s);for(let i=0;i<s.length;i++)this.b.push(s.charCodeAt(i));return this}
nl(n){for(let i=0;i<(n||1);i++)this.b.push(10);return this}
al(n){return this.raw([27,97,n])}bd(o){return this.raw([27,69,o?1:0])}sz(w,h){return this.raw([29,33,((w-1)<<4)|(h-1)])}
line(s){return this.t(s).nl()}
hr(ch){return this.line((ch||'-').repeat(this.c))}
lr(l,r){l=asc(l);r=asc(r);const w=Math.max(4,this.c-r.length-1),ls=wrapT(l,w);ls.forEach((x,i)=>{if(i<ls.length-1)this.line(x);else this.line(x+' '.repeat(Math.max(1,this.c-x.length-r.length))+r)});return this}
wr(s){wrapT(s,this.c).forEach(x=>this.line(x));return this}
cut(){return this.nl(4).raw([29,86,66,0])}
out(){return new Uint8Array(this.b)}}
const prCols=()=>{const c=+store.get('pr_cols',0);return c>=24?c:((+S.cfg.lebar)==58?32:48)};
function escStruk(t,a,c){c=c||S.cfg||{};const e=new EP(prCols()),pm=pj(t.promo),ps=sumA(pm,x=>x.v),dm=Math.max(0,(+t.diskon||0)-ps);
e.al(1).bd(1).sz(1,2).wr(c.toko||'POS TOKO').sz(1,1).bd(0);if(c.alamat)e.wr(c.alamat);if(c.telp)e.line(c.telp);e.al(0).hr();
const ki=[['Transaksi',t.id],['Tanggal',fd(t.tgl,1)]];if(c.showKasir!='0')ki.push(['Kasir',t.kasir]);if(t.cust)ki.push(['Pemesan',t.cust]);if(t.tipe)ki.push(['Tipe',t.tipe+(t.meja?' / Meja '+t.meja:'')]);
const kw=Math.max(...ki.map(k=>k[0].length));ki.forEach(k=>{const hd=k[0]+' '.repeat(kw-k[0].length)+' : ';wrapT(k[1],Math.max(8,e.c-hd.length)).forEach((x,i)=>e.line((i?' '.repeat(hd.length):hd)+x))});e.hr();
t.items.forEach(i=>{e.wr(i.nama+(i.varian?' ('+i.varian+')':''));if(i.ops&&i.ops.length)e.wr('  + '+i.ops.map(x=>x.n).join(', '));e.lr('  '+i.qty+' x '+rp(i.harga),rp(i.qty*i.harga))});e.hr();
e.lr('Subtotal',rp(t.subtotal));pm.forEach(x=>e.lr('Promo '+x.n,'-'+rp(x.v)));if(dm)e.lr('Diskon','-'+rp(dm));if(t.charge)e.lr((a&&a.cl)||t.cl||'Biaya tambahan',rp(t.charge));
e.bd(1).lr('TOTAL',rp(t.total)).bd(0).hr('.');e.line(t.metode);if(t.metode=='Tunai'&&a&&a.paid){e.lr('Bayar',rp(a.paid));e.lr('Kembali',rp(a.paid-t.total))}
e.hr().al(1).wr(c.footer||'Terima kasih');return e.cut().out()}
function escTicket(t,st){const its=tkI(t).filter(i=>i.st==st);if(!its.length)return null;const e=new EP(prCols());
e.al(1).bd(1).sz(2,2).line(st=='bar'?'BAR':'DAPUR').sz(1,1);if(t.antri)e.sz(3,3).line('#'+pad3(t.antri)).sz(1,1);e.bd(0).al(0).hr('=');
e.line('Order  : '+(t.id||'').slice(-8));e.line('Waktu  : '+fd(t.tgl,1));if(t.tipe)e.line('Tipe   : '+t.tipe+(t.meja?' / Meja '+t.meja:''));if(t.cust)e.wr('Pemesan: '+t.cust);e.hr('=');
e.bd(1).sz(1,2);its.forEach(i=>{e.wr(i.q+' x '+i.n+(i.v?' ('+i.v+')':''));if(i.o&&i.o.length)e.wr('   > '+i.o.join(', '))});e.sz(1,1).bd(0);
if(t.cat){e.hr();e.bd(1).line('CATATAN:').bd(0).wr(t.cat)}return e.cut().out()}
function ticketHtml(t,st,c){c=c||S.cfg;const its=tkI(t).filter(i=>i.st==st);if(!its.length)return '';const w=(+c.lebar)==58;
return `<div class="struk pr ${w?'w58':'w80'}" style="width:${prDim(c).W}mm;max-width:100%;margin:0 auto"><div style="text-align:center"><b style="font-size:2em">${st=='bar'?'BAR':'DAPUR'}</b>${t.antri?`<br><b style="font-size:3em;line-height:1.1">#${pad3(t.antri)}</b>`:''}</div><hr>
<div class=r><span>Order</span><span>${esc((t.id||'').slice(-8))}</span></div><div class=r><span>Waktu</span><span>${esc(fd(t.tgl,1))}</span></div>${t.tipe?`<div class=r><span>Tipe</span><span>${esc(t.tipe)}${t.meja?' / Meja '+esc(t.meja):''}</span></div>`:''}${t.cust?`<div class=r><span>Pemesan</span><span>${esc(t.cust)}</span></div>`:''}<hr>
${its.map(i=>`<div style="font-size:1.35em;font-weight:700;padding:2px 0">${i.q} x ${esc(i.n)}${i.v?' ('+esc(i.v)+')':''}</div>${i.o&&i.o.length?`<div style="font-size:1.1em;font-weight:700;padding:0 0 4px">&#8594; ${i.o.map(esc).join(', ')}</div>`:''}`).join('')}${t.cat?`<hr><b>Catatan:</b><br>${esc(t.cat)}`:''}</div>`}
/* ---------- Koneksi printer: Bluetooth BLE, USB, Serial, RawBT, dialog browser ---------- */
const PRK={browser:'Dialog browser (default)',ble:'Bluetooth BLE',usb:'USB (WebUSB)',serial:'Serial / Bluetooth COM',rawbt:'RawBT (Android)'};
const PR={dev:null,ch:null,usb:null,ep:0,port:null,name:store.get('pr_nm',''),q:Promise.resolve()};
const prMode=()=>store.get('pr_mode','browser');
const BLE_SV=['000018f0-0000-1000-8000-00805f9b34fb','0000ff00-0000-1000-8000-00805f9b34fb','0000ffe0-0000-1000-8000-00805f9b34fb','0000fee7-0000-1000-8000-00805f9b34fb','e7810a71-73ae-499d-8c15-faa9aef0c3f2','49535343-fe7d-4ae5-8fa9-9fafd205e455','0000ae30-0000-1000-8000-00805f9b34fb'];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function bleConnect(pick){if(!navigator.bluetooth)throw new Error('Browser ini tidak mendukung Web Bluetooth. Pakai Chrome (Android/desktop) atau mode lain.');
let d=PR.dev;if(pick||!d){d=await navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:BLE_SV});PR.dev=d;d.addEventListener('gattserverdisconnected',()=>{PR.ch=null})}
const sv=await d.gatt.connect();let ch=null;
for(const s of await sv.getPrimaryServices()){for(const c of await s.getCharacteristics()){if(c.properties.write||c.properties.writeWithoutResponse){ch=c;break}}if(ch)break}
if(!ch)throw new Error('Jalur tulis printer tidak ditemukan. Printer ini mungkin Bluetooth klasik: coba mode Serial (desktop) atau RawBT (Android).');
PR.ch=ch;PR.name=d.name||'Printer BLE';store.set('pr_nm',PR.name);return PR.name}
async function bleSend(b){if(!PR.ch||!PR.dev||!PR.dev.gatt.connected){if(PR.dev)await bleConnect(false);else throw new Error('Printer belum terhubung. Buka Akun > Perangkat ini > Hubungkan.')}
const put=async n=>{const c=PR.ch;for(let i=0;i<b.length;i+=n){const p=b.slice(i,i+n);if(c.properties.writeWithoutResponse)await c.writeValueWithoutResponse(p);else await c.writeValue(p);await sleep(20)}};
try{await put(60)}catch(e){await put(20)}}
async function usbConnect(pick){if(!navigator.usb)throw new Error('Browser ini tidak mendukung WebUSB. Pakai Chrome di desktop/Android.');
let d=PR.usb;if(pick||!d){if(!pick){const g=await navigator.usb.getDevices();d=g[0]}if(!d||pick)d=await navigator.usb.requestDevice({filters:[]})}
if(!d.opened)await d.open();if(!d.configuration)await d.selectConfiguration(1);let ifc=null,ep=null;
for(const i of d.configuration.interfaces){for(const a of i.alternates){const e=a.endpoints.find(x=>x.direction=='out'&&x.type=='bulk');if(e&&(!ifc||a.interfaceClass==7)){ifc=i;ep=e}}}
if(!ep)throw new Error('Endpoint cetak USB tidak ditemukan');try{await d.claimInterface(ifc.interfaceNumber)}catch(e){}
PR.usb=d;PR.ep=ep.endpointNumber;PR.name=d.productName||'Printer USB';store.set('pr_nm',PR.name);return PR.name}
async function usbSend(b){if(!PR.usb||!PR.usb.opened)await usbConnect(false);for(let i=0;i<b.length;i+=4096)await PR.usb.transferOut(PR.ep,b.slice(i,i+4096))}
async function serConnect(pick){if(!navigator.serial)throw new Error('Browser ini tidak mendukung Web Serial. Pakai Chrome/Edge di desktop.');
let p=PR.port;if(pick||!p){if(!pick){const g=await navigator.serial.getPorts();p=g[0]}if(!p||pick)p=await navigator.serial.requestPort()}
if(!p.writable)await p.open({baudRate:+store.get('pr_baud',9600)||9600});PR.port=p;PR.name='Serial';store.set('pr_nm',PR.name);return PR.name}
async function serSend(b){if(!PR.port||!PR.port.writable)await serConnect(false);const w=PR.port.writable.getWriter();try{await w.write(b)}finally{w.releaseLock()}}
function rawbtSend(b){let s='';for(let i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);location.href='intent:base64,'+btoa(s)+'#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;'}
const prSend=async b=>{const m=prMode();if(m=='ble')return bleSend(b);if(m=='usb')return usbSend(b);if(m=='serial')return serSend(b);if(m=='rawbt')return rawbtSend(b);throw new Error('Pilih jenis printer di Akun > Perangkat ini')};
async function prPrint(kind,t,a){const m=prMode();
if(m=='browser'){if(kind=='struk')printHtml(strukBody(t,a));else{const h=ticketHtml(t,kind);if(!h)return toast('Tidak ada item untuk tiket '+(kind=='bar'?'Bar':'Dapur'));printHtml(h)}return}
const b=kind=='struk'?escStruk(t,a):escTicket(t,kind);if(!b)return toast('Tidak ada item untuk tiket '+(kind=='bar'?'Bar':'Dapur'));await prSend(b)}
const prQueue=fn=>{PR.q=PR.q.then(fn).catch(e=>{toast('Cetak gagal: '+(e&&e.message||e))});return PR.q};
function autoPrint(t,a){const f=k=>store.get('pr_a_'+k,'0')=='1',m=prMode();S.qseen.add(t.id);qSeenSave();
if(f('struk')||S.cfg.autoPrint=='1')prQueue(()=>prPrint('struk',t,a));
if(m!='browser'){if(f('dapur')&&t.sd)prQueue(()=>prPrint('dapur',t,a));if(f('bar')&&t.sb)prQueue(()=>prPrint('bar',t,a))}}
/* ---------- Notifikasi & polling antrian ---------- */
S.qseen=new Set(J(store.get('pr_seen','[]'),[]));
const qSeenSave=()=>store.set('pr_seen',JSON.stringify([...S.qseen].slice(-300)));
const nOn=()=>store.get('pr_n','0')=='1'&&typeof Notification!='undefined'&&Notification.permission=='granted';
const stRole=()=>store.get('pr_st','none');
const needPoll=()=>S.u&&(S.u.menu.includes('antrian')||S.u.menu.includes('kasir'))&&(nOn()||stRole()!='none'||S.page=='antrian');
async function notify(title,body,tag){if(!nOn())return;try{const r=await navigator.serviceWorker.ready;r.showNotification(title,{body,tag,icon:'icons/icon-192.png',badge:'icons/icon-192.png',renotify:true,vibrate:[150,70,150]})}catch(e){try{new Notification(title,{body})}catch(x){}}}
function beep(){try{const c=new (window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=.15;o.start();setTimeout(()=>{o.stop();c.close()},220)}catch(e){}}
let _qt;const qSched=()=>{clearTimeout(_qt);if(S.u)_qt=setTimeout(qTick,document.hidden?30000:12000)};
async function qTick(){if(!S.u)return;if(!needPoll()){qSched();return}try{qHandle(await rpc('qpoll',{cabang:S.cab},S.pin))}catch(e){}qSched()}
const ageMs=(r,o)=>Date.parse(String(r.now).replace(' ','T'))-Date.parse(String(o.tgl).replace(' ','T'));
function qHandle(r){S.qp=r;const st=stRole(),first=!S.qinit&&!store.get('pr_seen',''),dk=iso(new Date());let nw=0;
r.q.forEach(o=>{if(S.qseen.has(o.id))return;S.qseen.add(o.id);if(first)return;const age=ageMs(r,o),mine=st=='none'||((st=='dapur'||st=='both')&&o.sd)||((st=='bar'||st=='both')&&o.sb);
if(age<=30*60e3&&mine){nw++;notify('Order baru #'+pad3(o.antri),o.items.map(i=>i.q+'x '+i.n).join(', ').slice(0,120),'ord-'+o.id)}
if(age<=10*60e3&&prMode()!='browser'&&store.get('pr_ar','0')=='1'&&st!='none'){const t={...o,items:o.items,id:o.id};
if((st=='dapur'||st=='both')&&o.sd)prQueue(()=>prPrint('dapur',t));if((st=='bar'||st=='both')&&o.sb)prQueue(()=>prPrint('bar',t))}});
S.qinit=1;qSeenSave();if(nw&&S.page=='antrian')beep();
const nd=k=>store.get('pr_nd_'+k,'')!=dk&&store.set('pr_nd_'+k,dk)===undefined;
if(r.low&&r.low.length&&nOn()&&nd('low'))notify('Stok bahan menipis',r.low.slice(0,6).join(', '),'low');
if(r.due&&(r.due.piutang||r.due.hutang)&&nOn()&&nd('due'))notify('Jatuh tempo hari ini',(r.due.piutang?r.due.piutang+' piutang ':'')+(r.due.hutang?r.due.hutang+' hutang':''),'due');
if(S.page=='antrian'&&S.view===vAntri)drawAntri()}
let _kw;const wake=()=>{if(S.u&&!document.hidden&&navigator.onLine&&S.u.menu.includes('kasir'))rpc('ping',{},S.pin).catch(()=>{})};
const keepWarm=()=>{clearInterval(_kw);_kw=setInterval(wake,180000);wake()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&S.u){qTick();wake()}});
/* ---------- Ekspor Excel untuk semua menu (dibuat di browser) ---------- */
const ckv=p=>{const ks=Object.keys(S.ck).filter(k=>k.indexOf(p)==0);return ks.length?(S.ck[S.cur&&S.cur.indexOf(p)==0?S.cur:ks[0]]||{}).v:null};
const xd=s=>fd(s,1);
function jdRows(){return S.jdRows||[]}
const XL={
produk:()=>[{name:'Produk',head:['Nama','Kategori','Harga','Varian','Tiket cetak','Stok (pcs)'],rows:S.d.Produk.map(p=>[p.nama,p.kategori||'',+p.harga,J(p.varian,[]).map(v=>v.n+(+v.p?'(+'+v.p+')':'')).join(', '),p.stasiun=='bar'?'Bar':p.stasiun=='none'?'Tidak dicetak':'Dapur',p.trk?rd(p.stok,100):''])}],
stok:()=>[{name:'Stok',head:['Bahan','Kategori','Satuan','Stok','Harga/kemasan','Isi/kemasan','Harga/satuan','Min stok','Min kemasan'],rows:S.d.Bahan.map(b=>[b.nama,b.kategori||'',b.satuan,+b.stok,+b.harga,+b.isi,rd(cps(b),100),+b.min||'',+b.minq||''])}],
opname:()=>[{name:'Opname',head:['Bahan','Satuan','Stok sistem','Stok fisik'],rows:S.d.Bahan.map(b=>[b.nama,b.satuan,+b.stok,''])}],
resep:()=>{const bm=bmap();return[{name:'Resep master',head:['Resep','Bahan (1 batch)','Biaya bahan','Total gramasi','Produk terhubung'],rows:S.d.Resep.map(x=>{const r=rr(x),c=rcalc(r.l,bm);return[r.nama,r.l.filter(l=>l.b).map(l=>(bm[l.b]?bm[l.b].nama:'?')+' '+l.q).join('; '),Math.round(c.bt),c.G,r.it.map(i=>pvName(i.pid,i.vn)+' '+i.g+'g').join('; ')]})}]},
hpp:()=>{const bm=bmap(),rows=[];S.d.Resep.forEach(x=>{const r=rr(x),c=rcalc(r.l,bm);r.it.forEach(it=>{const h=hitem(r,it,bm,c),P=salePrice(it);rows.push([pvName(it.pid,it.vn),r.nama,it.g,Math.round(h.dough),Math.round(h.xb),Math.round(h.ops),Math.round(h.buf),Math.round(h.total),P,P?rd((P-h.total)/P*100,10):''])})});
return[{name:'HPP',head:['Produk','Resep','Gramasi','Adonan','Bahan khusus','Operasional','Tambahan COGS','HPP','Harga jual','Margin %'],rows}]},
hppsim:()=>{if(!S.hs)return null;const a=hsAuditRows();return[{name:'Audit harga',head:['Produk','HPP','Harga jual','Margin %','Status','Saran harga'],rows:a.rows.map(x=>[x.n,Math.round(x.h),x.P,x.P?rd(x.m,10):'',x.v.t,x.rec])}]},
produksi:()=>[{name:'Produksi',head:['Tanggal','Resep','Batch','Total gramasi','Biaya bahan','Oleh'],rows:(S.d.Produksi||[]).map(x=>[xd(x.tgl),x.produk,+x.batch,+x.gram||+x.hasil,+x.biaya,x.oleh])}],
promo:()=>[{name:'Promo',head:['Nama','Jenis','Nilai','Status','Jadwal','Produk'],rows:(S.d.Promo||[]).map(p=>[p.nama,promoDesc(p),+p.nilai,promoStat(p)[1],promoSched(p),J(p.target,[]).map(t=>t.k=='*'?'Semua produk':pvKey(t.k)).join('; ')])}],
crm:()=>[{name:'Pelanggan',head:['Nama','Telepon','Jumlah order','Total belanja','Order pertama','Order terakhir','Favorit','Catatan'],rows:(S.crm||[]).map(c=>[c.nama,c.telp||'',c.n,c.total,xd(c.first),xd(c.last),c.fav.map(f=>f.n+' x'+f.q).join('; '),c.cat||''])}],
jadwal:()=>[{name:'Jadwal produksi',head:['Tanggal','Resep','Batch','Hasil (pcs)','Kebutuhan (pcs)','Stok awal (g)','Perkiraan biaya'],rows:jdRows()}],
antrian:()=>[{name:'Antrian hari ini',head:['No.','Order','Waktu','Pemesan','Tipe','Meja','Item','Dapur','Bar','Catatan'],rows:((S.qp||{}).q||[]).map(o=>[o.antri,o.id,xd(o.tgl),o.cust||'',o.tipe||'',o.meja||'',o.items.map(i=>i.q+'x '+i.n+(i.v?' '+i.v:'')).join('; '),o.sd||'',o.sb||'',o.cat||''])}],
hutang:()=>[{name:'Hutang & piutang',head:['Jenis','Pihak','Keterangan','Total','Terbayar','Sisa','Jatuh tempo','Dicatat'],rows:(S.d.Hutang||[]).map(h=>[h.jenis=='piutang'?'Piutang':'Hutang',h.pihak,h.ket,+h.total,h.bayar,h.sisa,h.tempo?fd(h.tempo):'',xd(h.tgl)])}],
dash:()=>{const d=ckv('dash|');if(!d)return null;return[{name:'Ringkasan',head:['Item','Nilai'],rows:[['Omzet',d.omzet],['Transaksi',d.trx],['Pcs terjual',d.pcs],['Kas masuk tunai',d.kin.tunai],['Kas masuk QRIS',d.kin.qris],['Kas keluar tunai',d.kout.tunai],['Kas keluar QRIS',d.kout.qris],['Material loss',d.loss]].concat(d.rek?d.rek.map(r=>['Saldo '+r.nama,r.saldo]):(d.saldo?[['Saldo tunai',d.saldo.tunai],['Saldo QRIS',d.saldo.qris]]:[]))},
{name:'Produk terlaris',head:['Produk','Qty','Omzet'],rows:d.top.map(x=>[x.nama,x.qty,x.omzet])},{name:'Varian',head:['Produk','Varian','Qty'],rows:d.varian.map(x=>[x.nama,x.varian,x.qty])},{name:'Kasir',head:['Kasir','Transaksi','Omzet'],rows:d.kasir.map(x=>[x.nama,x.trx,x.omzet])}]},
lr:()=>{const d=ckv('lr|');if(!d)return null;const bi=Object.keys(d.biaya),tb=sumA(bi,k=>d.biaya[k]),kot=d.subtotal-d.diskon+d.charge,lk=kot-d.hpp;
return[{name:'Laba rugi',head:['Pos','Nilai'],rows:[['Penjualan kotor',d.subtotal],['Diskon & promo',-d.diskon],['Biaya tambahan',d.charge],['Penjualan bersih',kot],['HPP',-d.hpp],['Laba kotor',lk]].concat(bi.map(k=>['Biaya: '+k,-d.biaya[k]])).concat([['Pemasukan lain',d.lain],['Laba bersih',lk+d.lain-tb],['Catatan: dibayar untuk biaya produksi yang sudah di HPP (bukan biaya operasional)',d.hpaid||0]])}]}};
const pvKey=k=>{const x=String(k).split('|');return x[1]=='*'?pvName(x[0],'')+' (semua varian)':pvName(x[0],x[1]||'')};
const EXS={kas:'kas',pengeluaran:'keluar',pemasukan:'masuk'};
A.xl=()=>{const id=S.page,k=S.view===vHutang?'hutang':id;
if(EXS[k]&&S.view!==vHutang)return A.exp({k:EXS[k]});
const f=XL[k];if(!f)return;let sh;try{sh=f()}catch(e){sh=null}if(!sh||!sh.length||!sh.some(s=>s.rows.length))return toast('Belum ada data untuk diekspor');
const nm=(MENU.find(m=>m[0]==id)||[0,id])[1].replace(/\s+/g,'_')+(k=='hutang'?'_Hutang':'')+'_'+iso(new Date()).replace(/-/g,'');saveXlsx(sh,nm+'.xlsx');toast('File diunduh: '+nm+'.xlsx')};
const XM=new Set(['produk','stok','opname','resep','hpp','hppsim','produksi','promo','crm','jadwal','antrian','hutang','dash','lr','kas','pengeluaran','pemasukan']);
function exBtn(){const m=$('#main');if(!m||!S.u)return;const k=S.view===vHutang?'hutang':S.page;if(!XM.has(k)){const o=$('#exb');if(o)o.remove();return}
const bar=m.querySelector('.bar');if(!bar||bar.querySelector('#exb,[data-a=exp]'))return;
let host=bar.querySelector('span[style*=flex]');if(!host){host=document.createElement('span');host.style.cssText='display:flex;gap:8px';bar.appendChild(host)}
const b=document.createElement('button');b.id='exb';b.className='btn g sm';b.dataset.a='xl';b.innerHTML='&#11015; Excel';host.appendChild(b)}
new MutationObserver(()=>exBtn()).observe(document.getElementById('main')||document.body,{childList:true,subtree:true});

/* ====================== v13: menu Antrian, Promo, Pelanggan, Jadwal produksi, Hutang & piutang, Perangkat ====================== */
const dAgo=s=>s?Math.floor((Date.now()-Date.parse(String(s).replace(' ','T')))/864e5):9999;
const hm=ts=>String(ts).slice(11,16);
const wa=(t,msg)=>{let n=String(t||'').replace(/[^0-9]/g,'');if(n[0]=='0')n='62'+n.slice(1);return 'https://wa.me/'+n+(msg?'?text='+encodeURIComponent(msg):'')};
/* ---------- Antrian dapur / bar ---------- */
const QN={baru:['Baru','proses','Mulai'],proses:['Diproses','siap','Siap'],siap:['Siap','selesai','Selesai'],selesai:['Selesai','baru','Buka lagi']};
async function vAntri(){S.qf=S.qf||'all';if(S.qp)drawAntri();else $('#main').innerHTML=SKEL;try{qHandle(await rpc('qpoll',{cabang:S.cab},S.pin))}catch(e){toast(String(e&&e.message||e).replace(/^Error: /,''))}}
const qSt=(o,s)=>o[s=='dapur'?'sd':'sb'];
function qCard(o,f){const sts=(f=='all'?['dapur','bar']:[f]).filter(s=>qSt(o,s)),min=Math.max(0,Math.round(ageMs(S.qp,o)/6e4));
return `<div class=qc><div class=qh><b class=qn>#${pad3(o.antri)}</b><span class=mut>${hm(o.tgl)} &#183; ${min} mnt</span></div>${o.tipe||o.meja||o.cust?`<div class=qm>${[o.tipe,o.meja?'Meja '+o.meja:'',o.cust].filter(Boolean).map(esc).join(' &#183; ')}</div>`:''}
${sts.map(s=>{const fk=s=='dapur'?'sd':'sb',v=o[fk],n=QN[v]||QN.baru,its=o.items.filter(i=>(i.st===undefined?'dapur':i.st)==s);
return `<div class="qs ${v}"><div class=qsh><b>${s=='dapur'?'Dapur':'Bar'}</b><span class=qb>${n[0]}</span></div>${its.map(i=>`<div class=qi><b>${i.q}&times;</b> ${esc(i.n)}${i.v?' <span class=mut>('+esc(i.v)+')</span>':''}${i.o&&i.o.length?`<div class=mut>&#8594; ${i.o.map(esc).join(', ')}</div>`:''}</div>`).join('')}<div class=row style="padding:6px 0 0"><button class="btn sm" data-a=qst data-id="${o.id}" data-f=${fk} data-v=${n[1]}>${n[2]}</button><button class="btn g sm" data-a=qprint data-id="${o.id}" data-s=${s}>&#128424; Tiket</button></div></div>`}).join('')}${o.cat?`<div class=qn2>&#128221; ${esc(o.cat)}</div>`:''}</div>`}
function drawAntri(){const r=S.qp;if(!r)return;const f=S.qf||'all',F=[['all','Semua'],['dapur','Dapur'],['bar','Bar']];
const st=o=>f=='dapur'?o.sd:f=='bar'?o.sb:((o.sd&&o.sd!='selesai')||(o.sb&&o.sb!='selesai')?'x':'selesai'),L=r.q.filter(o=>f=='all'||(f=='dapur'?o.sd:o.sb)),open=L.filter(o=>st(o)!='selesai'),done=L.filter(o=>st(o)=='selesai');
const cnt=k=>r.q.filter(o=>(k=='dapur'?o.sd:o.sb)&&(k=='dapur'?o.sd:o.sb)!='selesai').length;
$('#main').innerHTML=`<div class=bar><h2>Antrian</h2><span style="display:flex;gap:8px"><button class="btn g sm" data-a=qrefresh>&#8635; Segarkan</button></span></div>
<div class="bar2 np">${F.map(([k,l])=>`<button class="chip ${f==k?'on':''}" data-a=qf data-f=${k}>${l}${k!='all'?' ('+cnt(k)+')':''}</button>`).join('')}</div>
<div class=qg>${open.map(o=>qCard(o,f)).join('')||'<div class=card><p class=mut>Tidak ada antrian aktif. Order baru muncul otomatis di sini.</p></div>'}</div>
${done.length?`<div class=row style="padding:12px 0 6px"><button class="btn g sm" data-a=qdone>${S.qdone?'Sembunyikan':'Tampilkan'} yang selesai (${done.length})</button></div>${S.qdone?`<div class="qg qdn">${done.map(o=>qCard(o,f)).join('')}</div>`:''}`:''}`}
A.qrefresh=async()=>{try{qHandle(await rpc('qpoll',{cabang:S.cab},S.pin))}catch(e){}};
A.qf=d=>{S.qf=d.f;drawAntri()};A.qdone=()=>{S.qdone=!S.qdone;drawAntri()};
A.qst=async d=>{const o=S.qp.q.find(x=>x.id==d.id);if(!o)return;const old=o[d.f];o[d.f]=d.v;drawAntri();try{await call('qset',{id:d.id,f:d.f,v:d.v})}catch(e){o[d.f]=old;drawAntri()}};
A.qprint=d=>{const o=S.qp.q.find(x=>x.id==d.id);if(o)prQueue(()=>prPrint(d.s,o))};
/* ---------- Promo ---------- */
async function vPromo(){S.pf=null;await swrView(['Produk','Promo'],drawPromo)}
const targetText=p=>{const n=J(p.target,[]).map(x=>x.k=='*'?'Semua produk':pvKey(x.k)+(p.tipe=='bundle'&&x.q>1?' x'+x.q:''));return esc(n.slice(0,3).join(', ')+(n.length>3?' +'+(n.length-3)+' lainnya':''))};
function drawPromo(){const ord={on:0,wait:1,soon:2,off:3,end:4},L=(S.d.Promo||[]).map(p=>({p,s:promoStat(p)})).sort((a,b)=>ord[a.s[0]]-ord[b.s[0]]||(+a.p.pri||0)-(+b.p.pri||0)),c=k=>L.filter(x=>x.s[0]==k).length;
$('#main').innerHTML=`<div class=bar><h2>Promo &amp; deals</h2><span style="display:flex;gap:8px"><button class=btn data-a=pmnew>+ Promo baru</button></span></div>
<div class=stats><div class=card><span class=mut>Berlaku sekarang</span><b class=pos>${c('on')}</b></div><div class=card><span class=mut>Terjadwal / di luar jam</span><b>${c('soon')+c('wait')}</b></div><div class=card><span class=mut>Nonaktif / berakhir</span><b>${c('off')+c('end')}</b></div></div>
${L.map(({p,s})=>`<div class="card pc ${s[0]}"><div class=bar style="margin:0 0 6px"><div><b>${esc(p.nama)}</b> <span class="badge pb-${s[0]}">${s[1]}</span></div><span class=mut>${esc(promoDesc(p))}</span></div><div class=mut>${esc(promoSched(p))}</div><div class=mut style="margin:4px 0 8px">${targetText(p)}</div>
<div class=row style="padding:0"><button class="btn g sm" data-a=pmedit data-id=${p.id}>Edit</button><button class="btn g sm" data-a=pmtog data-id=${p.id}>${String(p.aktif)=='0'?'Aktifkan':'Nonaktifkan'}</button><button class="btn g sm" data-a=pmdup data-id=${p.id}>Duplikat</button><button class="btn g sm" data-a=pmdel data-id=${p.id}>Hapus</button></div></div>`).join('')||'<div class=card><p class=mut>Belum ada promo. Buat promo pertama: diskon %, potongan Rp, paket bundling, atau beli N gratis M, lengkap dengan jadwal tanggal, hari, dan jam. Promo otomatis terpasang di keranjang kasir.</p></div>'}`}
const pf0=()=>({id:'',nama:'',tipe:'persen',target:{},nilai:'',min:1,bonus:1,mulai:'',selesai:'',hari:[],jm:'',js:'',cabang:'*',pri:0,ket:'',aktif:'1',q:''});
A.pmnew=()=>{S.pf=pf0();pfModal()};
A.pmedit=d=>{const p=S.d.Promo.find(x=>x.id==d.id);if(!p)return;const t={};J(p.target,[]).forEach(x=>t[x.k]=x.q);
S.pf={id:p.id,nama:p.nama,tipe:p.tipe,target:t,nilai:p.nilai,min:+p.min||1,bonus:+p.bonus||1,mulai:p.mulai||'',selesai:p.selesai||'',hari:J(p.hari,[]),jm:p.jm||'',js:p.js||'',cabang:p.cabang||'*',pri:+p.pri||0,ket:p.ket||'',aktif:String(p.aktif)=='0'?'0':'1',q:''};pfModal()};
A.pmdup=d=>{A.pmedit(d);S.pf.id='';S.pf.nama+=' (salinan)';pfModal()};
function pfList(){const f=S.pf,q=String(f.q||'').toLowerCase(),bun=f.tipe=='bundle',R=[];
if(!bun)R.push(['*','Semua produk']);
S.d.Produk.filter(p=>p.arsip!='1').forEach(p=>{const v=J(p.varian,[]);if(v.length){if(!bun)R.push([p.id+'|*',p.nama+' (semua varian)']);v.forEach(x=>R.push([p.id+'|'+x.n,p.nama+' - '+x.n]))}else R.push([p.id+'|',p.nama])});
return R.filter(r=>r[0]=='*'||r[1].toLowerCase().includes(q)).map(([k,l])=>{const on=k in f.target;return `<label class=ck><input type=checkbox data-a=pfk data-k="${esc(k)}" ${on?'checked':''}><span style="flex:1">${esc(l)}</span>${bun&&on?`<input type=number min=1 class=qn3 data-pf=qty data-k="${esc(k)}" value="${f.target[k]}" title="Jumlah per paket">`:''}</label>`}).join('')||'<p class=mut>Produk tidak ditemukan</p>'}
function pfModal(){const f=S.pf,T=[['persen','Diskon %'],['nominal','Potongan Rp'],['bundle','Paket / bundling'],['bxgy','Beli N gratis M']],N=(k,l,x)=>`<label>${l}<input type=number min=1 ${x||''} data-pf=${k} value="${esc(f[k])}"></label>`;
const hint={persen:'Diskon persen untuk semua item produk yang dipilih.',nominal:'Potongan rupiah untuk setiap item produk yang dipilih.',bundle:'Pilih produk paket dan jumlahnya per paket. Harga paket menggantikan harga normal, berlaku per kelipatan paket di keranjang.',bxgy:'Contoh beli 2 gratis 1: item termurah dalam tiap kelompok menjadi gratis.'}[f.tipe];
modal(`<h2>${f.id?'Edit promo':'Promo baru'}</h2><label>Nama promo<input data-pf=nama value="${esc(f.nama)}" maxlength=50 placeholder="Mis. Happy hour, Paket hemat"></label>
<label>Jenis promo</label><div class="bar2 np" style="padding:0">${T.map(([k,l])=>`<button class="chip ${f.tipe==k?'on':''}" data-a=pft data-t=${k}>${l}</button>`).join('')}</div>
<div class=row>${f.tipe=='persen'?N('nilai','Diskon (%)','max=100'):f.tipe=='nominal'?N('nilai','Potongan per item (Rp)'):f.tipe=='bundle'?N('nilai','Harga paket (Rp)'):N('min','Beli (jumlah)')+N('bonus','Gratis (jumlah)')}${f.tipe=='persen'||f.tipe=='nominal'?N('min','Min. jumlah item'):''}</div><p class=mut>${hint}</p>
<label>Produk yang ikut promo</label><div class=srch><span class=si>&#128269;</span><input data-pf=q placeholder="Cari produk" value="${esc(f.q)}"></div><div class="chk pfl" id=pfl>${pfList()}</div>
<h3 style="margin:16px 0 0">Jadwal</h3><div class=row><label>Mulai tanggal<input class=dt type=date data-pf=mulai value="${esc(f.mulai)}"></label><label>Sampai tanggal<input class=dt type=date data-pf=selesai value="${esc(f.selesai)}"></label></div>
<label>Hari berlaku (kosong = setiap hari)</label><div class="bar2 np" style="padding:0">${DAYS.map((d,i)=>`<button class="chip ${f.hari.includes(i)?'on':''}" data-a=pfd data-d=${i}>${d}</button>`).join('')}</div>
<div class=row><label>Jam mulai<input type=time data-pf=jm value="${esc(f.jm)}"></label><label>Jam selesai<input type=time data-pf=js value="${esc(f.js)}"></label></div>
<div class=row><label>Cabang<select data-pf=cabang><option value="*">Semua cabang</option>${(S.d.Cabang||[]).map(c=>`<option value="${esc(c.id)}" ${f.cabang==c.id?'selected':''}>${esc(c.nama)}</option>`).join('')}</select></label>${N('pri','Prioritas (kecil = dulu)','min=0')}</div>
<label>Catatan<input data-pf=ket value="${esc(f.ket)}" maxlength=120></label><div class=row style="margin-top:12px"><button class=btn data-a=pfsave>Simpan promo</button><button class="btn g" data-a=x>Batal</button></div>`)}
function pfIn(t){const D=t.dataset,f=S.pf;if(!f)return;const k=D.pf;
if(k=='qty'){f.target[D.k]=Math.max(1,Math.floor(+t.value||1));return}
if(k=='q'){f.q=t.value;$('#pfl').innerHTML=pfList();return}
f[k]=t.value}
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.pf)pfIn(e.target)});
A.pft=d=>{const f=S.pf;f.tipe=d.t;if(d.t=='bundle')Object.keys(f.target).forEach(k=>{if(k=='*'||k.slice(-2)=='|*')delete f.target[k]});pfModal()};
A.pfd=(d,b)=>{const f=S.pf,i=+d.d,j=f.hari.indexOf(i);if(j<0)f.hari.push(i);else f.hari.splice(j,1);b.classList.toggle('on')};
A.pfk=d=>{const f=S.pf,k=d.k,pid=k.split('|')[0],all=k.slice(-2)=='|*';
if(k in f.target)delete f.target[k];else{f.target[k]=1;if(k=='*')f.target={'*':1};else{delete f.target['*'];Object.keys(f.target).forEach(x=>{const p=x.split('|');if(p[0]==pid&&((all&&x!=k)||(!all&&x==pid+'|*')))delete f.target[x]})}}
$('#pfl').innerHTML=pfList()};
A.pfsave=async(d,b)=>{const f=S.pf;b.disabled=true;
try{await call('save',{n:'Promo',o:{id:f.id||undefined,nama:f.nama,tipe:f.tipe,target:JSON.stringify(Object.keys(f.target).map(k=>({k,q:f.target[k]}))),nilai:f.nilai,min:f.min,bonus:f.tipe=='bxgy'?f.bonus:0,mulai:f.mulai,selesai:f.selesai,hari:JSON.stringify(f.hari),jm:f.jm,js:f.js,aktif:f.aktif,ket:f.ket,cabang:f.cabang,pri:f.pri}});
S.d.Promo=await call('list','Promo');closeM();toast('Promo disimpan');drawPromo()}catch(e){b.disabled=false}};
A.pmtog=async d=>{const p=S.d.Promo.find(x=>x.id==d.id);if(!p)return;try{await call('save',{n:'Promo',o:{...p,aktif:String(p.aktif)=='0'?'1':'0'}});S.d.Promo=await call('list','Promo');drawPromo()}catch(e){}};
A.pmdel=d=>ask('Hapus promo ini?',async()=>{try{await call('del',{n:'Promo',id:d.id});S.d.Promo=await call('list','Promo');drawPromo()}catch(e){}});
/* ---------- Pelanggan (CRM mini) ---------- */
function vCrm(){S.cf=S.cf||'all';S.cs=S.cs||'last';S.cd=S.cd||365;return swr('crm|'+S.cd,()=>call('crm',{days:S.cd}),d=>{S.crm=d;drawCrm()},()=>'<div class=bar><h2>Pelanggan</h2></div>',60000)}
const cSeg=c=>c.n>=5?['setia','Setia']:c.n>=2?['repeat','Repeat']:c.n==1?['baru','Baru']:['kontak','Kontak'];
function drawCrm(){const L=S.crm||[],A0=L.filter(c=>c.n>0),rep=A0.filter(c=>c.n>=2),mo=iso(new Date()).slice(0,7),tot=sumA(A0,c=>c.total),ord=sumA(A0,c=>c.n),q=String(S.cq||'').toLowerCase();
const F=[['all','Semua'],['repeat','Repeat (2x+)'],['setia','Setia (5x+)'],['baru','Baru (1x)'],['lama','Tidak aktif (>30 hari)']];
let V=L.filter(c=>(S.cf=='all'||(S.cf=='repeat'&&c.n>=2)||(S.cf=='setia'&&c.n>=5)||(S.cf=='baru'&&c.n==1)||(S.cf=='lama'&&c.n>=1&&dAgo(c.last)>30))&&(!q||c.nama.toLowerCase().includes(q)||String(c.telp).includes(q)));
V=V.sort((a,b)=>S.cs=='total'?b.total-a.total:S.cs=='n'?b.n-a.n:String(b.last).localeCompare(String(a.last)));
$('#main').innerHTML=`<div class=bar><h2>Pelanggan</h2><span style="display:flex;gap:8px"><button class="btn g sm" data-a=cnew>+ Kontak</button></span></div>
<div class=stats><div class=card><span class=mut>Pelanggan</span><b>${A0.length}</b></div><div class=card><span class=mut>Repeat order</span><b class=pos>${A0.length?Math.round(rep.length/A0.length*100):0}%</b><span class=mut>${rep.length} orang</span></div><div class=card><span class=mut>Rata-rata / order</span><b>${rp(ord?tot/ord:0)}</b></div><div class=card><span class=mut>Baru bulan ini</span><b>${A0.filter(c=>String(c.first).slice(0,7)==mo).length}</b></div></div>
<div class="row" style="padding-top:0"><div class=srch><span class=si>&#128269;</span><input id=cq placeholder="Cari nama / telepon" value="${esc(S.cq||'')}"></div></div>
<div class="bar2 np">${F.map(([k,l])=>`<button class="chip ${S.cf==k?'on':''}" data-a=cf data-k=${k}>${l}</button>`).join('')}</div>
<div class="bar2 np"><span class=mut style="align-self:center">Urut:</span>${[['last','Terbaru'],['total','Total belanja'],['n','Paling sering']].map(([k,l])=>`<button class="chip ${S.cs==k?'on':''}" data-a=cs data-k=${k}>${l}</button>`).join('')}<span class=mut style="align-self:center;margin-left:auto">Data ${S.cd} hari terakhir</span></div>
<div id=cl>${crmRows(V)}</div>`;
const e=$('#cq');if(e)e.oninput=ev=>{S.cq=ev.target.value;drawCrmList()}}
function drawCrmList(){const q=String(S.cq||'').toLowerCase(),L=(S.crm||[]).filter(c=>(S.cf=='all'||(S.cf=='repeat'&&c.n>=2)||(S.cf=='setia'&&c.n>=5)||(S.cf=='baru'&&c.n==1)||(S.cf=='lama'&&c.n>=1&&dAgo(c.last)>30))&&(!q||c.nama.toLowerCase().includes(q)||String(c.telp).includes(q))).sort((a,b)=>S.cs=='total'?b.total-a.total:S.cs=='n'?b.n-a.n:String(b.last).localeCompare(String(a.last)));const e=$('#cl');if(e)e.innerHTML=crmRows(L)}
const crmRows=V=>V.slice(0,300).map(c=>{const sg=cSeg(c),da=dAgo(c.last);return `<div class="card crow" data-a=cdet data-n="${esc(c.nama)}"><div class=bar style="margin:0 0 4px"><b>${esc(c.nama)}</b><span class="badge sg-${sg[0]}">${sg[1]}</span></div><div class=mut>${c.n?c.n+'x order &#183; '+rp(c.total)+' &#183; terakhir '+(da==0?'hari ini':da+' hari lalu'):'Belum ada order'}${c.telp?' &#183; '+esc(c.telp):''}</div>${c.fav.length?`<div class=mut style="margin-top:4px">Suka: ${c.fav.map(f=>esc(f.n)+' ('+f.q+')').join(', ')}</div>`:''}</div>`}).join('')||'<div class=card><p class=mut>Belum ada pelanggan. Isi kolom nama customer di kasir agar tercatat otomatis.</p></div>';
A.cf=d=>{S.cf=d.k;drawCrm()};A.cs=d=>{S.cs=d.k;drawCrm()};
A.cnew=()=>modal(`<h2>Kontak baru</h2><label>Nama<input id=cn maxlength=40></label><label>No. WhatsApp<input id=ct type=tel inputmode=tel maxlength=20></label><label>Catatan<input id=cc maxlength=120></label><div class=row style="margin-top:10px"><button class=btn data-a=csave>Simpan</button><button class="btn g" data-a=x>Batal</button></div>`);
A.csave=async(d,b)=>{b.disabled=true;try{await call('save',{n:'Pelanggan',o:{id:d.id||undefined,nama:$('#cn').value,telp:$('#ct').value,cat:$('#cc').value}});closeM();toast('Tersimpan');S.ck={};vCrm()}catch(e){b.disabled=false}};
A.cdet=async d=>{const c=(S.crm||[]).find(x=>x.nama==d.n);if(!c)return;modal('<h2>'+esc(c.nama)+'</h2><p class=mut>Memuat...</p>');
let H=[];try{H=c.n?await call('crmd',{nama:c.nama}):[]}catch(e){}
const iv=c.n>1?Math.round((Date.parse(String(c.last).replace(' ','T'))-Date.parse(String(c.first).replace(' ','T')))/864e5/(c.n-1)):0,sg=cSeg(c);
modal(`<h2>${esc(c.nama)} <span class="badge sg-${sg[0]}">${sg[1]}</span></h2><div class=stats style="margin:8px 0"><div class=card><span class=mut>Order</span><b>${c.n}</b></div><div class=card><span class=mut>Total belanja</span><b>${rp(c.total)}</b></div><div class=card><span class=mut>Rata-rata</span><b>${rp(c.n?c.total/c.n:0)}</b></div><div class=card><span class=mut>Rata-rata jarak order</span><b>${iv?iv+' hari':'-'}</b></div></div>
${c.fav.length?`<p class=mut>Produk favorit: ${c.fav.map(f=>esc(f.n)+' ('+f.q+')').join(', ')}</p>`:''}
<label>No. WhatsApp<input id=ct type=tel inputmode=tel value="${esc(c.telp)}" maxlength=20></label><label>Catatan<input id=cc value="${esc(c.cat)}" maxlength=120></label><input type=hidden id=cn value="${esc(c.nama)}">
<div class=row style="margin:8px 0"><button class=btn data-a=csave data-id="${esc(c.id)}">Simpan kontak</button>${c.telp?`<a class="btn g" target=_blank rel=noopener href="${esc(wa(c.telp,'Halo '+c.nama+', terima kasih sudah berbelanja di '+(S.cfg.toko||'toko kami')+'!'))}">WhatsApp</a>`:''}</div>
<h3 style="margin:10px 0 6px">Riwayat order</h3><div style="max-height:34vh;overflow:auto">${H.map(o=>`<div class=ci style="display:block"><b>${esc(fd(o.tgl,1))}</b> &#183; ${rp(o.total)} &#183; ${esc(o.metode)}<br><span class=mut>${o.items.map(i=>i.q+'x '+esc(i.n)+(i.v?' '+esc(i.v):'')).join(', ')}</span></div>`).join('')||'<p class=mut>Belum ada order</p>'}</div><div class=row style="margin-top:10px"><button class="btn g" data-a=x>Tutup</button></div>`)};
/* ---------- Jadwal produksi ---------- */
const JD=[['today',0,1,'Hari ini'],['tom',1,1,'Besok'],['3',0,3,'3 hari'],['7',0,7,'7 hari']];
async function vJadwal(){S.jd=S.jd||{o:'today',w:28,buf:10};await swrView(['Produk','Bahan','Resep','Pool'],()=>{if(S.jdd)drawJadwal()});await swr('jd|'+S.jd.w,()=>call('jadwal',{days:S.jd.w}),d=>{S.jdd=d;drawJadwal()},()=>'<div class=bar><h2>Jadwal produksi</h2></div>',60000)}
function jdCompute(){const d=S.jdd,j=S.jd,o=JD.find(x=>x[0]==j.o)||JD[0],bm=bmap(),stock={},res=[],need={},buf=1+(+j.buf||0)/100;S.d.Pool.forEach(x=>stock[x.id]=+x.g||0);
for(let i=0;i<o[2];i++){const dt=new Date();dt.setDate(dt.getDate()+o[1]+i);const ds=iso(dt),wd=dt.getDay();
S.d.Resep.forEach(x=>{const r=rr(x),c=rcalc(r.l,bm);if(!(c.G>0))return;let needG=0;const det=[];
r.it.forEach(it=>{const sw=d.k[it.pid+'|'+it.vn]||[0,0,0,0,0,0,0],all=sumA(sw,v=>v)/d.days,base=d.nWd[wd]>=2?(sw[wd]/d.nWd[wd])*.7+all*.3:all,pcs=Math.ceil(base*buf-1e-9);if(pcs>0){needG+=pcs*it.g;det.push({n:pvName(it.pid,it.vn),pcs})}});
if(!det.length)return;const have=Math.max(0,stock[r.id]||0),short=Math.max(0,needG-have),batch=short>0?Math.ceil(short/c.G-1e-9):0;stock[r.id]=have+batch*c.G-needG;
if(batch>0)r.l.forEach(l=>{if(l.b)need[l.b]=(need[l.b]||0)+l.q*batch});
res.push({ds,wd,rid:r.id,nama:r.nama,det,needG:Math.round(needG),have:Math.round(have),batch,biaya:Math.round(c.bt*batch),G:c.G})})}
S.jdRows=res.map(x=>[fd(x.ds),x.nama,x.batch,Math.round(x.batch*x.G),sumA(x.det,v=>v.pcs),x.have,x.biaya]);
return{res,need,bm}}
function drawJadwal(){if(!S.jdd||!S.d.Resep)return;const j=S.jd,{res,need,bm}=jdCompute(),tb=sumA(res,x=>x.batch),tc=sumA(res,x=>x.biaya),short=Object.keys(need).filter(id=>bm[id]&&need[id]>+bm[id].stok).map(id=>({n:bm[id].nama,s:bm[id].satuan,k:rd(need[id]-bm[id].stok,100)}));
const days=[...new Set(res.map(x=>x.ds))];
$('#main').innerHTML=`<div class=bar><h2>Jadwal produksi</h2></div>
<div class="bar2 np">${JD.map(x=>`<button class="chip ${j.o==x[0]?'on':''}" data-a=jdo data-k=${x[0]}>${x[3]}</button>`).join('')}</div>
<div class="bar2 np"><span class=mut style="align-self:center">Dasar penjualan:</span>${[14,28,56].map(w=>`<button class="chip ${j.w==w?'on':''}" data-a=jdw data-k=${w}>${w} hari</button>`).join('')}<span class=mut style="align-self:center">Cadangan:</span>${[0,10,20,30].map(b=>`<button class="chip ${j.buf==b?'on':''}" data-a=jdb data-k=${b}>${b}%</button>`).join('')}</div>
<div class=stats><div class=card><span class=mut>Total batch</span><b>${tb}</b></div><div class=card><span class=mut>Perkiraan biaya bahan</span><b>${rp(tc)}</b></div><div class=card><span class=mut>Bahan kurang</span><b class="${short.length?'neg':'pos'}">${short.length}</b></div></div>
${short.length?`<div class=alert>Perlu belanja: ${short.map(x=>esc(x.n)+' (kurang '+x.k+' '+esc(x.s)+')').join(', ')}</div>`:''}
${days.map(ds=>`<div class=card><h3 style="margin:0 0 8px">${DAYS[new Date(ds+'T12:00:00').getDay()]}, ${esc(fd(ds))}</h3><div class=tw><table><tr><th>Resep</th><th>Perkiraan terjual</th><th class=num>Kebutuhan</th><th class=num>Stok</th><th class=num>Batch</th><th></th></tr>${res.filter(x=>x.ds==ds).map(x=>`<tr><td>${esc(x.nama)}</td><td>${x.det.map(v=>esc(v.n)+' <b>'+v.pcs+'</b>').join('<br>')}</td><td class=num>${x.needG} g</td><td class=num>${x.have} g</td><td class=num><b class="${x.batch?'neg':'pos'}">${x.batch||'cukup'}</b></td><td class=ac>${x.batch?`<button class="btn g sm" data-a=jdgo data-id=${x.rid} data-b=${x.batch}>Produksi</button>`:''}</td></tr>`).join('')}</table></div></div>`).join('')||'<div class=card><p class=mut>Belum ada data penjualan untuk diramal. Jadwal muncul setelah ada penjualan produk yang terhubung ke resep.</p></div>'}
<p class=mut>Cara hitung: rata-rata penjualan hari yang sama dalam ${j.w} hari terakhir (70%) dipadukan rata-rata harian (30%), ditambah cadangan ${j.buf}%. Stok jadi (WIP) dikurangkan dan batch dibulatkan ke atas. Hari ini tidak ikut dihitung karena belum lengkap.</p>`}
A.jdo=d=>{S.jd.o=d.k;drawJadwal()};A.jdb=d=>{S.jd.buf=+d.k;drawJadwal()};A.jdw=d=>{S.jd.w=+d.k;vJadwal()};
A.jdgo=d=>{S.pr={rid:d.id,b:+d.b,al:{},open:false,edit:''};go('produksi')};
/* ---------- Hutang & piutang (dalam menu Kas) ---------- */
function vHutang(){S.view=vHutang;S.hf=S.hf||'open';return swr('hut',()=>call('list','Hutang'),d=>{S.d.Hutang=d;drawHut()},()=>'<div class=bar><h2>Hutang &amp; piutang</h2></div>',15000)}
A.hut=()=>vHutang();A.kasback=()=>go('kas');
const hStat=h=>{const d=iso(new Date()),s=h.sisa<=0?['lunas','Lunas']:h.tempo&&h.tempo<d?['late','Terlambat']:h.tempo&&h.tempo<=iso(new Date(Date.now()+3*864e5))?['soon','Segera jatuh tempo']:['open','Berjalan'];return s};
function drawHut(){const L=S.d.Hutang||[],op=L.filter(h=>h.sisa>0),pi=sumA(op.filter(h=>h.jenis=='piutang'),h=>h.sisa),hu=sumA(op.filter(h=>h.jenis=='hutang'),h=>h.sisa),late=op.filter(h=>hStat(h)[0]=='late').length,f=S.hf;
const F=[['open','Berjalan'],['hutang','Hutang'],['piutang','Piutang'],['lunas','Lunas'],['all','Semua']],V=L.filter(h=>f=='all'||(f=='open'&&h.sisa>0)||(f=='lunas'&&h.sisa<=0)||(f=='hutang'&&h.jenis=='hutang'&&h.sisa>0)||(f=='piutang'&&h.jenis=='piutang'&&h.sisa>0)).sort((a,b)=>String(a.tempo||'9999').localeCompare(String(b.tempo||'9999')));
$('#main').innerHTML=`<div class=bar><h2>Hutang &amp; piutang</h2><span style="display:flex;gap:8px"><button class="btn g sm" data-a=kasback>&#8592; Kas</button><button class=btn data-a=hnew>+ Catat</button></span></div>
<div class=stats><div class=card><span class=mut>Piutang (akan diterima)</span><b class=pos>${rp(pi)}</b></div><div class=card><span class=mut>Hutang (harus dibayar)</span><b class=neg>${rp(hu)}</b></div><div class=card><span class=mut>Terlambat</span><b class="${late?'neg':''}">${late}</b></div></div>
<div class="bar2 np">${F.map(([k,l])=>`<button class="chip ${f==k?'on':''}" data-a=hf data-k=${k}>${l}</button>`).join('')}</div>
${V.map(h=>{const s=hStat(h);return `<div class="card hc ${s[0]}"><div class=bar style="margin:0 0 4px"><div><b>${esc(h.pihak)}</b> <span class="badge ${h.jenis=='piutang'?'bp':''}">${h.jenis=='piutang'?'Piutang':'Hutang'}</span></div><span class="badge hs-${s[0]}">${s[1]}</span></div>
<div class=mut>${esc(h.ket||'-')}${h.tempo?' &#183; tempo '+esc(fd(h.tempo)):''}</div><div class=mut style="margin:4px 0 8px">Total ${rp(h.total)} &#183; terbayar ${rp(h.bayar)} &#183; sisa <b>${rp(h.sisa)}</b></div>
<div class=row style="padding:0">${h.sisa>0?`<button class="btn sm" data-a=hpay data-id=${h.id}>${h.jenis=='piutang'?'Terima':'Bayar'}</button>`:''}<button class="btn g sm" data-a=hhist data-id=${h.id}>Riwayat</button><button class="btn g sm" data-a=hedt data-id=${h.id}>Edit</button><button class="btn g sm" data-a=hdl data-id=${h.id}>Hapus</button></div></div>`}).join('')||'<div class=card><p class=mut>Belum ada catatan. Catat hutang ke supplier atau piutang dari pelanggan / titip jual, lalu catat pembayarannya bertahap.</p></div>'}`}
A.hf=d=>{S.hf=d.k;drawHut()};
const hForm=h=>modal(`<h2>${h?'Edit catatan':'Catat hutang / piutang'}</h2><label>Jenis<select id=hj><option value=hutang ${h&&h.jenis=='hutang'?'selected':''}>Hutang (saya berhutang)</option><option value=piutang ${h&&h.jenis=='piutang'?'selected':''}>Piutang (orang berhutang ke saya)</option></select></label>
<label>Nama pihak<input id=hp value="${esc(h?h.pihak:'')}" maxlength=40 placeholder="Supplier / pelanggan"></label><label>Keterangan<input id=hk value="${esc(h?h.ket:'')}" maxlength=100></label>
<div class=row><label>Jumlah (Rp)<input id=ht type=number min=1 value="${h?h.total:''}"></label><label>Jatuh tempo<input id=hw class=dt type=date value="${esc(h?h.tempo:'')}"></label></div>
<label>Masuk laba rugi?<select id=hl><option value=0 ${h&&h.lr!=1?'selected':''}>Tidak, hanya arus kas (pinjaman)</option><option value=1 ${h&&h.lr==1?'selected':''}>Ya, saat dibayar dicatat sebagai pemasukan lain / biaya operasional</option></select></label>
<div class=row style="margin-top:10px"><button class=btn data-a=hsave data-id="${h?h.id:''}">Simpan</button><button class="btn g" data-a=x>Batal</button></div>`);
A.hnew=()=>hForm(null);A.hedt=d=>hForm(S.d.Hutang.find(x=>x.id==d.id));
A.hsave=async(d,b)=>{b.disabled=true;try{await call('save',{n:'Hutang',o:{id:d.id||undefined,jenis:$('#hj').value,pihak:$('#hp').value,ket:$('#hk').value,total:$('#ht').value,tempo:$('#hw').value,lr:$('#hl').value}});closeM();toast('Tersimpan');S.ck={};vHutang()}catch(e){b.disabled=false}};
A.hpay=d=>{const h=S.d.Hutang.find(x=>x.id==d.id),pi=h.jenis=='piutang';modal(`<h2>${pi?'Terima pembayaran':'Bayar hutang'}</h2><p class=mut>${esc(h.pihak)} &#183; sisa ${rp(h.sisa)}</p><label>Jumlah (Rp)<input id=hj2 type=number min=1 max=${h.sisa} value="${h.sisa}"></label><label>${pi?'Masuk ke':'Bayar dari'}<select id=hm2>${rekOpts(rekDef())}</select></label>
<div class=row style="margin-top:10px"><button class=btn data-a=hpayok data-id=${h.id}>Simpan</button><button class="btn g" data-a=x>Batal</button></div>`)};
A.hpayok=async(d,b)=>{b.disabled=true;try{await call('hbayar',{id:d.id,jumlah:$('#hj2').value,rek:$('#hm2').value});closeM();toast('Pembayaran dicatat');S.ck={};vHutang()}catch(e){b.disabled=false}};
A.hhist=d=>{const h=S.d.Hutang.find(x=>x.id==d.id);modal(`<h2>Riwayat pembayaran</h2><p class=mut>${esc(h.pihak)} &#183; ${rp(h.bayar)} dari ${rp(h.total)}</p>${h.riwayat.map(r=>`<div class=r style="display:flex;justify-content:space-between;padding:6px 0"><span>${esc(fd(r.tgl,1))} &#183; ${esc(r.metode)}</span><b>${rp(r.jumlah)}</b></div>`).join('')||'<p class=mut>Belum ada pembayaran</p>'}<div class=row style="margin-top:10px"><button class="btn g" data-a=x>Tutup</button></div>`)};
A.hdl=d=>ask('Hapus catatan ini beserta catatan pembayarannya di Kas?',async()=>{try{await call('del',{n:'Hutang',id:d.id});S.ck={};vHutang()}catch(e){}});
/* ---------- Perangkat ini: printer, antrian, notifikasi ---------- */
const dvChk=(k,l,d)=>`<label class=ck><input type=checkbox data-dv=${k} ${store.get(k,d||'0')=='1'?'checked':''}><span>${l}</span></label>`;
function devCard(){const m=prMode(),sel=(k,o,v)=>`<select data-dv=${k}>${o.map(([a,b])=>`<option value="${a}" ${String(v)==String(a)?'selected':''}>${b}</option>`).join('')}</select>`,ok=m=='ble'?PR.ch:m=='usb'?PR.usb:m=='serial'?PR.port:null;
return `<div class=card style="max-width:420px"><h3>Perangkat ini</h3><p class=mut>Pengaturan ini hanya berlaku di perangkat yang sedang dipakai.</p>
<label>Printer<select data-dv=pr_mode>${Object.keys(PRK).map(k=>`<option value=${k} ${m==k?'selected':''}>${PRK[k]}</option>`).join('')}</select></label>
${m!='browser'?`<p class=mut id=prst>${m=='rawbt'?'Pastikan aplikasi RawBT terpasang dan printer sudah dipasangkan di sana.':ok?'Terhubung: '+esc(PR.name):'Belum terhubung'+(PR.name?' (terakhir: '+esc(PR.name)+')':'')}</p><div class=row style="padding:0">${m!='rawbt'?'<button class="btn sm" data-a=prconn>Hubungkan printer</button>':''}<button class="btn g sm" data-a=prtest>Tes cetak</button></div>
<label>Lebar kertas (karakter per baris)<select data-dv=pr_cols>${[[0,'Otomatis dari pengaturan struk'],[32,'58 mm (32)'],[42,'80 mm kecil (42)'],[48,'80 mm (48)']].map(([a,b])=>`<option value=${a} ${+store.get('pr_cols',0)==a?'selected':''}>${b}</option>`).join('')}</select></label>`:'<p class=mut>Mode ini membuka dialog cetak browser. Untuk cetak langsung tanpa dialog, pilih jenis printer lain.</p>'}
<label>Cetak otomatis setelah bayar</label><div class=chk style="grid-template-columns:1fr">${dvChk('pr_a_struk','Struk pelanggan')}${m!='browser'&&modOn('antrian')?dvChk('pr_a_dapur','Tiket Dapur')+dvChk('pr_a_bar','Tiket Bar'):''}</div>
${S.u.menu.includes('antrian')?`<label>Peran perangkat di antrian</label>${sel('pr_st',[['none','Tidak ada (hanya kasir)'],['dapur','Dapur'],['bar','Bar'],['both','Dapur &amp; Bar']],stRole())}${m!='browser'?`<div class=chk style="grid-template-columns:1fr">${dvChk('pr_ar','Cetak tiket otomatis untuk order dari perangkat lain')}</div>`:''}`:''}
<label>Notifikasi</label><div class=chk style="grid-template-columns:1fr">${dvChk('pr_n','Notifikasi order baru, stok menipis, jatuh tempo')}</div>
<div class=row style="padding:0"><button class="btn g sm" data-a=ntest>Tes notifikasi</button></div>
<p class=mut>Notifikasi dan cetak otomatis berjalan selama aplikasi terbuka (boleh di latar belakang). Notifikasi saat aplikasi benar-benar ditutup membutuhkan server push terpisah.</p></div>`}
document.addEventListener('change',async e=>{const t=e.target,k=t.dataset&&t.dataset.dv;if(!k)return;
if(t.type=='checkbox'){if(k=='pr_n'&&t.checked){if(typeof Notification=='undefined'){t.checked=false;return toast('Browser ini tidak mendukung notifikasi')}const p=await Notification.requestPermission();if(p!='granted'){t.checked=false;return toast('Izin notifikasi ditolak. Aktifkan di pengaturan browser.')}}store.set(k,t.checked?'1':'0');if(k=='pr_n'||k=='pr_ar')qSched();return}
store.set(k,t.value);if(k=='pr_mode'||k=='pr_st')vAkun()});
A.prconn=async(d,b)=>{b.disabled=true;try{const m=prMode(),n=m=='ble'?await bleConnect(true):m=='usb'?await usbConnect(true):await serConnect(true);toast('Terhubung: '+n);vAkun()}catch(e){toast(String(e&&e.message||e).replace(/^Error: /,''));b.disabled=false}};
A.prtest=()=>{const e=new EP(prCols());e.al(1).bd(1).sz(2,2).line('TES CETAK').sz(1,1).bd(0).line(S.cfg.toko||'POS TOKO').al(0).hr().lr('Kiri','Kanan').lr('Rp12.000','Rp24.000').hr().line('Lebar: '+e.c+' karakter').al(1).line('Printer siap dipakai');const b=e.cut().out();
if(prMode()=='browser')return printHtml('<div class="struk pr w80" style="text-align:center"><b>TES CETAK</b><hr>Printer siap dipakai</div>');prQueue(()=>prSend(b)).then(()=>toast('Tes cetak dikirim'))};
A.ntest=async()=>{if(typeof Notification=='undefined')return toast('Browser ini tidak mendukung notifikasi');if(Notification.permission!='granted'){const p=await Notification.requestPermission();if(p!='granted')return toast('Izin notifikasi ditolak')}
const r=await navigator.serviceWorker.ready;r.showNotification('Tes notifikasi',{body:'Notifikasi berfungsi di perangkat ini.',icon:'icons/icon-192.png'})};
/* ---------- Tiket dari detail order & pratinjau struk ---------- */
A.prtk=d=>{if(S.lastT)prQueue(()=>prPrint(d.s,S.lastT,S.lastA))};
A.prts=()=>{if(S.lastT)prQueue(()=>prPrint('struk',S.lastT,S.lastA));else printHtml(S.lastS||'')};
const spT={id:'TRX00123',tgl:'2026-11-01 10:00:00',kasir:'Kasir',items:[{nama:'Roti Coklat',varian:'Keju',qty:2,harga:12000,st:'dapur'},{nama:'Es Kopi Susu',varian:'',qty:1,harga:18000,st:'bar'}],subtotal:42000,diskon:4200,charge:0,total:37800,metode:'Tunai',cust:'Budi',antri:12,tipe:'Dine in',meja:'5',cat:'Kopi tanpa gula',promo:[{n:'Promo 10%',v:4200}],sd:'baru',sb:'baru'};
function drawSp(){const e=$('#sp');if(!e)return;const w=S.spw||(+S.cfg.lebar==58?'58':'80'),c={...S.cfg,...S.sd};
const chips=[['58','Struk 58 mm'],['80','Struk 80 mm'],['dapur','Tiket Dapur'],['bar','Tiket Bar']].filter((c,i)=>i<2||modOn('antrian'));
e.innerHTML=`<div class="bar2 np" style="padding:0 0 10px">${chips.map(([k,l])=>`<button class="chip ${w==k?'on':''}" data-a=spw data-w=${k}>${l}</button>`).join('')}</div>`+(w=='dapur'||w=='bar'?ticketHtml(spT,w,{...c,lebar:+c.lebar==58?58:80}):strukBody(spT,{paid:50000},{...c,lebar:w}))}
A.spw=d=>{S.spw=d.w;drawSp()};

/* ====================== v16: belanja bahan baku banyak item + pemindai struk ====================== */
const nrm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function bkMatch(n,hint){const q=nrm(n),h=nrm(hint);let best=null,bs=0;
S.d.Bahan.forEach(b=>{const t=nrm(b.nama);let sc=0;
if(h&&t==h)sc=1;else if(t&&t==q)sc=.95;else if(t&&q&&(t.includes(q)||q.includes(t)))sc=.8;
else{const A=t.split(' ').filter(Boolean),Q=q.split(' ').filter(Boolean),hit=Q.filter(w=>A.some(a=>a==w||(a.length>3&&w.length>3&&(a.startsWith(w)||w.startsWith(a))))).length;sc=Q.length&&A.length?hit/Math.max(Q.length,A.length)*.9:0}
if(sc>bs){bs=sc;best=b}});return bs>=.5?best.id:''}
const bk0=()=>({rows:[{b:'',q:'',t:'',n:'',s:''}],toko:'',tgl:'',stot:0});
const bkRow=(x,i)=>{const b=S.d.Bahan.find(z=>z.id==x.b);
return `<div class="bkr${x.n&&!x.b?' warn':''}" id=bkr${i}>${x.n?`<div class=mut style="margin-bottom:6px">Struk: <b>${esc(x.n)}</b>${x.s?' &#183; '+esc(x.s):''}</div>`:''}<div class=bkg><select data-bk=b data-i=${i}><option value="">Pilih bahan</option>${bahanSel(x.b)}</select><input type=number min=0 step=any inputmode=decimal data-bk=q data-i=${i} value="${esc(x.q)}" placeholder="Jml ${b?esc(b.kemasan||'kemasan'):'kemasan'}"><input type=number min=0 inputmode=numeric data-bk=t data-i=${i} value="${esc(x.t)}" placeholder="Total Rp"><button class="btn g sm" data-a=bkdel data-i=${i} title="Hapus baris">&#10005;</button></div><div class=mut id=bkp${i} style="margin-top:6px"></div></div>`};
function bkForm(){if(!S.bk)S.bk=bk0();const B=S.bk,k=S.kinfo;if(!S.kinfo&&!S.kreq){S.kreq=1;rpc('keyinfo',{},S.pin).then(r=>{S.kinfo=r;const e=$('#bkscn');if(e)e.innerHTML=bkScn()}).catch(()=>{S.kreq=0})}
if(!S.d.Bahan.length)return '<p class=mut>Tambahkan bahan baku dulu di menu Stok.</p>';
return `<div id=bkscn>${bkScn()}</div><div id=bkl>${B.rows.map(bkRow).join('')}</div><div class=row style="padding:0"><button class="btn g sm" data-a=bkadd>+ Tambah baris</button></div>
<div class=row style="margin-top:8px"><label>Toko / supplier (opsional)<input data-bk=toko value="${esc(B.toko)}" maxlength=30></label>${adm()?`<label>Tanggal struk (opsional)<input class=dt type=date data-bk=tgl value="${esc(B.tgl)}"></label>`:''}</div>
<div id=bks style="margin:8px 0"></div><div class=row><button class=btn data-a=bksave>Simpan belanja</button></div>`}
const bkScn=()=>{const k=S.kinfo,off=k&&!k.on;
return `<input type=file id=bkcam accept="image/*" capture=environment hidden><input type=file id=bkgal accept="image/*" hidden><div class=row style="padding:0 0 8px;align-items:center"><button class=btn data-a=bkcam>&#128247; Foto struk</button><button class="btn g" data-a=bkgal>&#128444; Dari galeri</button></div><p class=mut style="margin:0 0 10px">${off?(adm()?'Pemindai struk belum aktif. Aktifkan di Akun > Pemindai struk (AI) agar foto struk terbaca otomatis.':'Pemindai struk belum diaktifkan oleh admin. Anda tetap bisa mengisi manual.'):'Foto struk belanja, item terbaca otomatis. Periksa hasilnya sebelum disimpan.'}</p>`};
function bkPv(x){const b=S.d.Bahan.find(z=>z.id==x.b),q=+x.q,t=+x.t;if(!b||!(q>0))return '';const is=+b.isi||1,hn=t>0?t/q:0,ch=b.harga>0&&hn>0?(hn-b.harga)/b.harga*100:0;
return `+${rd(q*is,1000)} ${esc(b.satuan)} stok${hn>0?' &#183; '+rp(hn)+' / '+esc(b.kemasan||'kemasan')+(b.harga>0?` <span class="${Math.abs(ch)>40?'neg':''}">(${ch>=0?'+':''}${Math.round(ch)}% dari ${rp(b.harga)})</span>`:''):''}`}
function bkOut(){const B=S.bk;if(!B)return;B.rows.forEach((x,i)=>{const e=$('#bkp'+i);if(e)e.innerHTML=bkPv(x);const w=$('#bkr'+i);if(w)w.classList.remove('err')});
const ok=B.rows.filter(x=>x.b&&+x.q>0&&+x.t>0),tot=sumA(ok,x=>+x.t),s=$('#bks');
if(s)s.innerHTML=`<b>${ok.length}</b> item &#183; total <b>${rp(tot)}</b>`+(B.stot&&Math.abs(B.stot-tot)>100?`<div class=alert style="margin-top:6px">Total di struk ${rp(B.stot)}, jumlah baris ${rp(tot)} (selisih ${rp(Math.abs(B.stot-tot))}). Periksa baris yang kurang atau salah baca.</div>`:'')}
function bkDraw(){const e=$('#bkl');if(e)e.innerHTML=S.bk.rows.map(bkRow).join('');bkOut()}
function bkIn(t){const D=t.dataset,k=D.bk,B=S.bk;if(!B)return;if(k=='toko'){B.toko=t.value;return}if(k=='tgl'){B.tgl=t.value;return}const r=B.rows[+D.i];if(!r)return;r[k]=t.value;bkOut()}
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.bk)bkIn(e.target)});
A.bkadd=()=>{S.bk.rows.push({b:'',q:'',t:'',n:'',s:''});bkDraw()};
A.bkdel=d=>{S.bk.rows.splice(+d.i,1);if(!S.bk.rows.length)S.bk.rows.push({b:'',q:'',t:'',n:'',s:''});bkDraw()};
A.bksave=async(d,b)=>{const B=S.bk,f=B.rows.map((x,i)=>[x,i]).filter(([x])=>x.b||+x.q>0||+x.t>0);
if(!f.length)return toast('Isi minimal satu bahan');
const bad=f.find(([x])=>!(x.b&&+x.q>0&&+x.t>0));if(bad){const w=$('#bkr'+bad[1]);if(w){w.classList.add('err');if(w.scrollIntoView)w.scrollIntoView({block:'center'})}return toast('Lengkapi baris '+(bad[1]+1)+': pilih bahan, jumlah, dan total harga')}
b.disabled=true;try{const r=await call('belanjam',{items:f.map(([x])=>({id:x.b,qty:+x.q,total:+x.t})),rek:($('#em')||{}).value||'',toko:B.toko,tgl:B.tgl});
S.bk=bk0();S.d.Bahan=null;S.ts.Bahan=0;toast(r.n+' bahan tersimpan, total '+rp(r.total));vExp()}catch(e){b.disabled=false}};
A.bkcam=()=>{if(S.kinfo&&!S.kinfo.on)return toast(adm()?'Aktifkan pemindai di Akun > Pemindai struk (AI)':'Pemindai struk belum diaktifkan admin');const e=$('#bkcam');if(e)e.click()};
A.bkgal=()=>{if(S.kinfo&&!S.kinfo.on)return toast(adm()?'Aktifkan pemindai di Akun > Pemindai struk (AI)':'Pemindai struk belum diaktifkan admin');const e=$('#bkgal');if(e)e.click()};
document.addEventListener('change',e=>{const t=e.target;if(t.id=='bkcam'||t.id=='bkgal'){const f=t.files&&t.files[0];t.value='';bkImg(f)}if(t.id=='em'&&S.exp)S.exp.m=t.value});
function imgToJpeg(file,max,q){max=max||1600;q=q||.82;return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();
im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),w=Math.round(im.width*k),h=Math.round(im.height*k),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);URL.revokeObjectURL(u);
let d=c.toDataURL('image/jpeg',q);if(d.length>1500000){d=c.toDataURL('image/jpeg',.6)}ok({data:d.split(',')[1],url:d})};
im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('Gambar tidak dapat dibaca'))};im.src=u})}
async function bkImg(f){if(!f)return;modal('<h2>Membaca struk...</h2><p class=mut>Foto dikirim ke layanan AI untuk dibaca, biasanya beberapa detik.</p><div id=bkprev style="text-align:center"></div>');
try{const im=await imgToJpeg(f);const p=$('#bkprev');if(p)p.innerHTML=`<img src="${im.url}" alt="" style="max-width:100%;max-height:40vh;border-radius:12px">`;const r=await call('scan',{img:im.data,mt:'image/jpeg'});closeM();bkApply(r)}
catch(e){closeM();if(e&&!e.message)toast('Gagal membaca struk');else if(e&&/tidak dapat dibaca/.test(e.message))toast(e.message)}}
function bkApply(r){if(!S.bk)S.bk=bk0();const B=S.bk,keep=B.rows.filter(x=>x.b||+x.q>0||+x.t>0),add=r.items.map(it=>({b:bkMatch(it.nama,it.cocok),q:String(it.qty),t:String(it.total),n:it.nama,s:it.satuan?it.qty+' '+it.satuan:''}));
B.rows=keep.concat(add);if(!B.rows.length)B.rows=[{b:'',q:'',t:'',n:'',s:''}];if(r.toko&&!B.toko)B.toko=r.toko;if(r.tanggal&&adm())B.tgl=r.tanggal;B.stot=r.total||0;
S.exp=S.exp||{kat:'Belanja Bahan Baku'};S.exp.kat='Belanja Bahan Baku';drawExp();const un=add.filter(x=>!x.b).length;
toast(add.length?add.length+' item terbaca'+(un?', '+un+' perlu dipilih bahannya':'')+'. Periksa lalu simpan.':'Tidak ada item yang terbaca. Coba foto lebih dekat dan terang.')}
/* ---------- Akun: pengaturan pemindai struk (admin) ---------- */
const kicHtml=()=>{const k=S.kinfo;if(!k)return '<h3>Pemindai struk (AI)</h3><p class=mut>Memuat...</p>';
return `<h3>Pemindai struk (AI)</h3><p class=mut>${k.on?'Aktif (API key berakhiran '+esc(k.last4)+'). Terpakai hari ini: '+k.used+' dari '+k.max+'.':'Belum aktif. Masukkan API key Anthropic agar foto struk belanja terbaca otomatis.'}</p><label>API key<input id=kk type=password autocomplete=off placeholder="${k.on?'(tersimpan, isi untuk mengganti)':'sk-ant-...'}"></label><label>Model<select id=km>${k.models.map(m=>`<option ${k.model==m?'selected':''}>${m}</option>`).join('')}</select></label><div class=row style="padding:0"><button class="btn sm" data-a=keysave>Simpan</button>${k.on?'<button class="btn g sm" data-a=keydel>Hapus key</button>':''}</div><p class=mut>Foto struk dikirim ke API Anthropic untuk dibaca, biayanya dibebankan ke akun API Anda per pemakaian. Key hanya disimpan di server Apps Script Anda, tidak dikirim ke perangkat kasir. Hasil bacaan selalu bisa dikoreksi sebelum disimpan.</p>`};
function loadKinfo(){rpc('keyinfo',{},S.pin).then(r=>{S.kinfo=r;const e=$('#kic');if(e)e.innerHTML=kicHtml()}).catch(()=>{})}
const scanCard=()=>{if(!adm())return '';setTimeout(loadKinfo,0);return `<div class=card id=kic style="max-width:420px">${kicHtml()}</div>`};
A.keysave=async(d,b)=>{b.disabled=true;try{S.kinfo=await call('setkey',{key:($('#kk')||{}).value,model:($('#km')||{}).value});toast('Tersimpan');const e=$('#kic');if(e)e.innerHTML=kicHtml()}catch(e){b.disabled=false}};
A.keydel=()=>ask('Hapus API key pemindai struk?',async()=>{try{S.kinfo=await call('setkey',{clear:1});const e=$('#kic');if(e)e.innerHTML=kicHtml()}catch(e){}});

/* ====================== v18: Rekening (tunai, bank, e-wallet), transfer, penyesuaian saldo, MDR QRIS ====================== */
const RJ={tunai:'Tunai',bank:'Bank',ewallet:'E-wallet'};
const rekAct=()=>(S.d.Rekening||[]).filter(r=>r.aktif);
const rekName=id=>((S.d.Rekening||[]).find(r=>r.id==id)||{}).nama||id||'';
const rekDef=()=>(rekAct().find(r=>r.peran=='tunai')||rekAct()[0]||{}).id||'';
const rekOpts=(sel,auto)=>(auto?'<option value="">Otomatis (sesuai metode)</option>':'')+(rekAct().map(r=>`<option value="${esc(r.id)}" ${String(sel)==r.id?'selected':''}>${esc(r.nama)}</option>`).join('')||'<option value="">Kas Tunai</option>');
const rekHero=d=>{const R=(d.rek||[]).slice().sort((a,b)=>Math.abs(b.saldo)-Math.abs(a.saldo));if(!R.length)return `<span>Saldo tunai<b>${rp(d.saldo.tunai)}</b></span><span>Saldo QRIS<b>${rp(d.saldo.qris)}</b></span>`;
return R.slice(0,3).map(r=>`<span>${esc(r.nama)}<b>${rp(r.saldo)}</b></span>`).join('')+(R.length>3&&S.u.menu.includes('rekening')?`<span data-a=rekgo style="cursor:pointer">+${R.length-3} rekening lain<b>Lihat &rsaquo;</b></span>`:'')};
function vRek(){return swr('rek',()=>call('list','Rekening'),d=>{S.d.Rekening=d;drawRek()},()=>'<div class=bar><h2>Rekening</h2></div>',15000)}
const rekCard=r=>{const a=adm(),s=r.saldo!==undefined,canT=r.aktif&&(a||S.u.menu.includes('kas'));
return `<div class="card rk${r.aktif?'':' off'}"><div class=bar style="margin:0 0 6px"><div><b>${esc(r.nama)}</b> <span class=badge>${RJ[r.jenis]||esc(r.jenis)}</span>${r.peran=='tunai'?' <span class="badge bp">Kas tunai utama</span>':''}${r.peran=='qris'?' <span class="badge bp">Tujuan QRIS</span>':''}${r.mdr>0?` <span class=badge>MDR ${r.mdr}%</span>`:''}</div>${s?`<b class="${r.saldo<0?'neg':''}" style="font-size:18px">${rp(r.saldo)}</b>`:''}</div>${s&&r.awal?`<div class=mut>Saldo awal ${rp(r.awal)}</div>`:''}
<div class=row style="padding:8px 0 0">${a?`<button class="btn g sm" data-a=rmut data-id="${esc(r.id)}">Mutasi</button>`:''}${canT?`<button class="btn g sm" data-a=rtrf data-id="${esc(r.id)}">Transfer</button>`:''}${a?`<button class="btn g sm" data-a=rset data-id="${esc(r.id)}">Atur saldo</button><button class="btn g sm" data-a=redit data-id="${esc(r.id)}">Edit</button>${!r.used&&!r.peran?`<button class="btn g sm" data-a=rkdel data-id="${esc(r.id)}">Hapus</button>`:!r.peran?`<button class="btn g sm" data-a=rtog data-id="${esc(r.id)}">${r.aktif?'Nonaktifkan':'Aktifkan'}</button>`:''}`:''}</div></div>`};
function drawRek(){const L=S.d.Rekening||[],a=adm(),hasS=L.length&&L[0].saldo!==undefined,on=L.filter(r=>r.aktif),off=L.filter(r=>!r.aktif),tot=sumA(L,r=>r.saldo||0);
$('#main').innerHTML=`<div class=bar><h2>Rekening</h2><span style="display:flex;gap:8px">${a||S.u.menu.includes('kas')?'<button class="btn g sm" data-a=rtrf>&#8644; Transfer</button>':''}${a?'<button class=btn data-a=rknew>+ Rekening</button>':''}</span></div>
${hasS?`<div class=hero><span>Total saldo</span><div class=n>${rp(tot)}</div><div class=s><span>Rekening aktif<b>${on.length}</b></span></div></div>`:''}
${on.map(rekCard).join('')||'<div class=card><p class=mut>Belum ada rekening.</p></div>'}${off.length?`<h3 style="margin:16px 0 8px">Nonaktif</h3>${off.map(rekCard).join('')}`:''}
<div class=card><h3 style="margin:0 0 6px">Cara kerja</h3><p class=mut>Setiap penjualan, pengeluaran, dan pemasukan masuk ke satu rekening. Pembayaran <b>Tunai</b> di kasir masuk ke kas tunai utama, pembayaran <b>QRIS</b> masuk ke rekening tujuan QRIS. Memindahkan uang antar rekening (setor tunai, tarik tunai, QRIS cair) lewat <b>Transfer</b>, dan itu tidak dihitung sebagai biaya atau pendapatan di Laba Rugi. <b>MDR</b> diisi di rekening tujuan QRIS: bila lebih dari 0%, potongan dicatat otomatis sebagai biaya &quot;MDR QRIS&quot; pada setiap penjualan QRIS. Isi 0% bila belum dikenakan.</p></div>`}
A.rekgo=()=>go('rekening');
function rekForm(r){const n=!r;r=r||{nama:'',jenis:'bank',awal:'',mdr:0,aktif:true,peran:''};
modal(`<h2>${n?'Rekening baru':'Edit rekening'}</h2><label>Nama<input id=rn value="${esc(r.nama)}" maxlength=30 placeholder="Mis. BCA, BRI, GoPay"></label>
<div class=row><label>Jenis<select id=rj><option value=tunai ${r.jenis=='tunai'?'selected':''}>Tunai</option><option value=bank ${r.jenis=='bank'?'selected':''}>Bank</option><option value=ewallet ${r.jenis=='ewallet'?'selected':''}>E-wallet</option></select></label><label>Saldo awal (Rp)<input id=ra type=number inputmode=decimal value="${esc(r.awal)}" placeholder="0"></label></div>
<div id=rmd class=row><label>MDR QRIS (%)<input id=rm type=number min=0 max=5 step=0.01 inputmode=decimal value="${esc(r.mdr||0)}"></label></div><p class=mut id=rmh>MDR hanya berlaku bila rekening ini menjadi tujuan QRIS. Isi 0 jika belum dikenakan.</p>
<div class=chk style="grid-template-columns:1fr"><label class=ck><input type=checkbox id=rp ${r.peran?'checked disabled':''}><span id=rpt></span></label>${n?'':`<label class=ck><input type=checkbox id=rk ${r.aktif?'checked':''} ${r.peran?'disabled':''}><span>Rekening aktif</span></label>`}</div>
<div class=row style="margin-top:12px"><button class=btn data-a=rksave data-id="${esc(r.id||'')}" data-pr="${esc(r.peran||'')}">Simpan</button><button class="btn g" data-a=x>Batal</button></div>`);
const sy=()=>{const j=$('#rj').value,t=j=='tunai';$('#rmd').style.display=$('#rmh').style.display=t?'none':'';$('#rpt').textContent=r.peran?'Sudah menjadi '+(r.peran=='qris'?'tujuan pembayaran QRIS':'kas tunai utama')+'. Untuk memindahkan, jadikan rekening lain sebagai tujuan.':(t?'Jadikan kas tunai utama (tujuan pembayaran Tunai)':'Jadikan tujuan pembayaran QRIS')};
$('#rj').onchange=sy;sy()}
A.rknew=()=>rekForm(null);A.redit=d=>rekForm((S.d.Rekening||[]).find(r=>r.id==d.id));
const rekReload=async msg=>{S.d.Rekening=await call('list','Rekening');S.ck={};closeM();if(msg)toast(msg);drawRek()};
A.rksave=async(d,b)=>{const j=$('#rj').value,pe=$('#rp'),pr=d.pr||(pe&&pe.checked&&!pe.disabled?(j=='tunai'?'tunai':'qris'):''),ak=$('#rk');
b.disabled=true;try{await call('save',{n:'Rekening',o:{id:d.id||undefined,nama:$('#rn').value,jenis:j,awal:$('#ra').value,mdr:j=='tunai'?0:$('#rm').value,aktif:ak?(ak.checked?'1':'0'):'1',peran:pr}});await rekReload('Rekening disimpan')}catch(e){b.disabled=false}};
A.rtog=async d=>{const r=(S.d.Rekening||[]).find(x=>x.id==d.id);if(!r)return;try{await call('save',{n:'Rekening',o:{id:r.id,nama:r.nama,jenis:r.jenis,awal:r.awal,mdr:r.mdr,aktif:r.aktif?'0':'1',peran:r.peran}});await rekReload()}catch(e){}};
A.rkdel=d=>ask('Hapus rekening ini? Hanya bisa jika belum ada transaksi. Saldo awalnya ikut terhapus.',async()=>{try{await call('del',{n:'Rekening',id:d.id});await rekReload('Rekening dihapus')}catch(e){}});
A.rtrf=d=>{const R=rekAct();if(R.length<2)return toast('Tambahkan minimal dua rekening untuk transfer');const from=d&&d.id?d.id:rekDef(),to=f=>R.filter(r=>r.id!=f).map(r=>`<option value="${esc(r.id)}">${esc(r.nama)}</option>`).join('');
modal(`<h2>Transfer antar rekening</h2><div class=row><label>Dari<select id=td>${rekOpts(from)}</select></label><label>Ke<select id=tk>${to(from)}</select></label></div>
<div class=row><label>Jumlah (Rp)<input id=tj type=number min=1 inputmode=numeric></label><label>Biaya admin (Rp)<input id=tb type=number min=0 inputmode=numeric placeholder="opsional"></label></div><label>Catatan<input id=tc maxlength=60 placeholder="Mis. setor tunai, QRIS cair"></label>
<p class=mut>Transfer tidak masuk Laba Rugi. Biaya admin dicatat sebagai pengeluaran &quot;Biaya Bank&quot;.</p><div class=row style="margin-top:10px"><button class=btn data-a=rtrfok>Simpan transfer</button><button class="btn g" data-a=x>Batal</button></div>`);
$('#td').onchange=()=>{$('#tk').innerHTML=to($('#td').value)}};
A.rtrfok=async(d,b)=>{b.disabled=true;try{await call('rtransfer',{dari:$('#td').value,ke:$('#tk').value,jumlah:$('#tj').value,biaya:$('#tb').value,ket:$('#tc').value});await rekReload('Transfer tercatat')}catch(e){b.disabled=false}};
A.rset=d=>{const r=(S.d.Rekening||[]).find(x=>x.id==d.id);if(!r)return;
modal(`<h2>Atur saldo ${esc(r.nama)}</h2><p class=mut>Saldo di aplikasi: <b>${rp(r.saldo)}</b>. Isi saldo nyata (hitung uang fisik atau lihat saldo bank). Selisihnya dicatat sebagai &quot;Selisih Kas&quot; dan masuk Laba Rugi.</p><label>Saldo nyata (Rp)<input id=sa type=number inputmode=decimal></label><div id=sd class=mut style="margin:6px 0"></div><label>Catatan<input id=sc maxlength=50 placeholder="opsional"></label>
<div class=row style="margin-top:10px"><button class=btn data-a=rsetok data-id="${esc(r.id)}">Simpan penyesuaian</button><button class="btn g" data-a=x>Batal</button></div>`);
$('#sa').oninput=()=>{const v=$('#sa').value,df=+v-r.saldo;$('#sd').innerHTML=v===''?'':(df==0?'Sama dengan saldo aplikasi.':`Selisih <b class="${df<0?'neg':'pos'}">${df>0?'+':''}${rp(df)}</b>`)}};
A.rsetok=async(d,b)=>{b.disabled=true;try{const r=await call('rsesuai',{rek:d.id,aktual:$('#sa').value,ket:$('#sc').value});await rekReload(r.diff?'Saldo disesuaikan':'Saldo sudah sama')}catch(e){b.disabled=false}};
A.rmut=async d=>{const r=(S.d.Rekening||[]).find(x=>x.id==d.id);if(!r)return;modal(`<h2>Mutasi ${esc(r.nama)}</h2><p class=mut>Memuat...</p>`);
try{const m=await call('rmut',{rek:d.id});modal(`<h2>Mutasi ${esc(r.nama)}</h2><p class=mut>Saldo awal ${rp(m.awal)} &#183; ${m.n} transaksi${m.n>60?' (60 terbaru)':''} &#183; saldo ${rp(m.saldo)}</p><div style="max-height:50vh;overflow:auto"><div class=tw><table><tr><th>Waktu</th><th>Keterangan</th><th class=num>Jumlah</th><th class=num>Saldo</th></tr>${m.rows.map(x=>`<tr><td>${esc(fd(x.tgl,1))}</td><td>${esc(x.kat)}${x.ket?'<br><span class=mut>'+esc(x.ket)+'</span>':''}</td><td class="num ${x.jenis=='in'?'pos':'neg'}">${x.jenis=='in'?'+':'-'}${rp(x.jumlah)}</td><td class=num>${rp(x.saldo)}</td></tr>`).join('')||'<tr><td class=mut colspan=4>Belum ada transaksi</td></tr>'}</table></div></div><div class=row style="margin-top:10px"><button class="btn g" data-a=x>Tutup</button></div>`)}catch(e){closeM()}};
XL.rekening=()=>[{name:'Rekening',head:['Nama','Jenis','Saldo awal','Saldo','MDR %','Tujuan','Status'],rows:(S.d.Rekening||[]).map(r=>[r.nama,RJ[r.jenis]||r.jenis,r.awal||0,r.saldo===undefined?'':r.saldo,r.mdr||0,r.peran=='qris'?'QRIS':r.peran=='tunai'?'Tunai':'',r.aktif?'Aktif':'Nonaktif'])}];
XM.add('rekening');

/* ====================== v19: arsip produk, opname produk jadi, R&D resep ====================== */
/* ---------- Arsip produk ---------- */
S.pa='aktif';
const prodFlt=x=>S.pa=='semua'||(S.pa=='arsip'?x.arsip=='1':x.arsip!='1');
const prodTop=()=>`<div class="bar2 np">${[['aktif','Aktif'],['arsip','Arsip'],['semua','Semua']].map(([k,l])=>`<button class="chip ${(S.pa||'aktif')==k?'on':''}" data-a=pa data-k=${k}>${l}${k=='arsip'?' ('+(S.d.Produk||[]).filter(x=>x.arsip=='1').length+')':''}</button>`).join('')}</div>`;
const prodRowx=r=>`${r.trk&&(adm()||S.u.menu.includes('opname'))?`<button class="btn g" data-a=pstok data-id=${r.id}>Edit stok</button> `:''}<button class="btn g" data-a=parsip data-id=${r.id}>${r.arsip=='1'?'Aktifkan':'Arsipkan'}</button> `;
A.pa=d=>{S.pa=d.k;if(S.view)S.view()};
A.parsip=async d=>{const p=S.d.Produk.find(x=>x.id==d.id);if(!p)return;const to=p.arsip=='1'?'':'1';
const run=async()=>{try{await call('save',{n:'Produk',o:{...p,arsip:to}});await ls('Produk');if(to)S.cart=S.cart.filter(i=>i.pid!=p.id);toast(to?'Produk diarsipkan, tidak tampil di kasir':'Produk diaktifkan kembali');if(S.view)S.view()}catch(e){}};
if(to)ask('Arsipkan '+p.nama+'? Produk tidak tampil lagi di kasir. Riwayat order dan resep tetap utuh, dan bisa diaktifkan kembali.',run);else run()};
A.pstok=d=>{const p=S.d.Produk.find(x=>x.id==d.id);if(!p||!p.trk)return;const ks=Object.keys(p.tr||{});if(!ks.length)return toast('Produk ini belum terhubung ke resep');
modal(`<h2>Edit stok ${esc(p.nama)}</h2><p class=mut>Stok produk jadi dihitung <b>gabungan per resep master</b>. Menyesuaikan stok di sini ikut mengubah stok varian lain dalam resep yang sama. Selisih dicatat sebagai Material Loss senilai biaya adonan.</p>
<label>Varian acuan<select id=psv>${ks.map(k=>`<option value="${esc(k)}">${esc(k||'Standar')} (sistem ${rd(p.vs[k]||0,100)} pcs)</option>`).join('')}</select></label><label>Stok nyata (pcs)<input id=psn type=number min=0 step=any inputmode=decimal value="${rd(p.vs[ks[0]]||0,100)}"></label><div id=psd class=mut style="margin:6px 0"></div>
<div class=row style="margin-top:8px"><button class=btn data-a=pstokok data-id=${p.id}>Simpan stok</button><button class="btn g" data-a=x>Batal</button></div>`);
const f=()=>{const k=$('#psv').value,t=p.tr[k],n=+$('#psn').value,sys=+p.vs[k]||0;$('#psd').innerHTML=n==sys||$('#psn').value===''?'':`Selisih <b class="${n<sys?'neg':'pos'}">${n>sys?'+':''}${rd(n-sys,100)} pcs</b> (${rd((n-sys)*t.g,100)} g)`};
$('#psv').onchange=()=>{$('#psn').value=rd(p.vs[$('#psv').value]||0,100);f()};$('#psn').oninput=f};
A.pstokok=async(d,b)=>{const p=S.d.Produk.find(x=>x.id==d.id),k=$('#psv').value,t=p.tr[k],n=$('#psn').value;if(n==='')return toast('Isi stok nyata');
b.disabled=true;try{const c=await call('opnameproduk',[{rid:t.r,fisik:(+n)*t.g}]);await ls('Produk');closeM();toast(c?'Stok disesuaikan, selisih tercatat sebagai Material Loss':'Tidak ada selisih');if(S.view)S.view()}catch(e){b.disabled=false}};
/* ---------- Opname produk jadi (tab di menu Opname) ---------- */
const opTabs=()=>`<div class="bar2 np">${[['bahan','Bahan baku'],['jadi','Produk jadi']].map(([k,l])=>`<button class="chip ${(S.opt||'bahan')==k?'on':''}" data-a=opt data-k=${k}>${l}</button>`).join('')}</div>`;
A.opt=d=>{S.opt=d.k;drawOpname()};
function drawOpname(){if(S.opt=='jadi')return drawOpJadi();drawOpnameBahan();const m=$('#main');m.innerHTML=opTabs()+m.innerHTML}
function ojReal(r,o){const v=+o.v;if(o.v===''||!isFinite(v)||v<0)return null;if(o.u=='g')return v;const it=r.it.find(i=>i.pid+'|'+i.vn==o.u);return it?v*it.g:null}
function ojOut(id){const x=S.d.Resep.find(z=>z.id==id),e=$('#ojd'+id);if(!x||!e)return;const r=rr(x),o=(S.oj||{})[id]||{u:'g',v:''},real=ojReal(r,o),sys=+((S.d.Pool.find(p=>p.id==id)||{}).g)||0;
if(real===null||Math.abs(real-sys)<.0005){e.innerHTML=real===null?'':'Sama dengan stok sistem.';return}
const c=rcalc(r.l.filter(l=>l.b),bmap()),cpg=c.G>0?c.bt/c.G:0,df=real-sys;e.innerHTML=`Stok nyata ${rd(real,100)} g, selisih <b class="${df<0?'neg':'pos'}">${df>0?'+':''}${rd(df,100)} g</b> &#183; nilai <b>${rp(-df*cpg)}</b> ${df<0?'(rugi)':'(koreksi naik)'}`}
function drawOpJadi(){S.oj=S.oj||{};const R=S.d.Resep||[],pl={};(S.d.Pool||[]).forEach(p=>pl[p.id]=+p.g||0);
$('#main').innerHTML=opTabs()+`<div class=bar><h2>Opname produk jadi</h2><button class=btn data-a=ojsave>Simpan opname</button></div><p class=mut>Stok produk jadi dihitung <b>gabungan per resep master</b> (dalam gram). Isi stok nyata dalam gram, atau dalam jumlah pcs salah satu produk / varian. Selisih dicatat sebagai <b>Material Loss</b> senilai biaya adonan per gram.</p>
${R.map(x=>{const r=rr(x),sys=pl[r.id]||0,o=S.oj[r.id]||{u:'g',v:''};
return `<div class=card><div class=bar style="margin:0 0 6px"><b>${esc(r.nama||'(tanpa nama)')}</b><span class=mut>Stok sistem <b>${rd(sys,100)} g</b></span></div><div class=mut style="margin-bottom:8px">${r.it.map(it=>esc(pvName(it.pid,it.vn))+' '+Math.floor(sys/(it.g||1))+' pcs').join(' &#183; ')||'Belum ada produk di resep ini'}</div>
<div class=row style="padding:0"><label>Hitung dalam<select data-oj=u data-rid=${r.id}><option value=g ${o.u=='g'?'selected':''}>Gram</option>${r.it.map(it=>`<option value="${esc(it.pid+'|'+it.vn)}" ${o.u==it.pid+'|'+it.vn?'selected':''}>pcs ${esc(pvName(it.pid,it.vn))}</option>`).join('')}</select></label><label>Stok nyata<input type=number min=0 step=any inputmode=decimal data-oj=v data-rid=${r.id} value="${esc(o.v)}"></label></div><div id=ojd${r.id} class=mut style="margin-top:6px"></div></div>`}).join('')||'<div class=card><p class=mut>Belum ada resep master. Buat di menu Resep.</p></div>'}`;
R.forEach(x=>ojOut(x.id))}
document.addEventListener('input',e=>{const t=e.target,D=t.dataset;if(D&&D.oj){const id=D.rid;S.oj=S.oj||{};const o=S.oj[id]=S.oj[id]||{u:'g',v:''};o[D.oj]=t.value;ojOut(id)}});
A.ojsave=async(d,b)=>{const items=[];(S.d.Resep||[]).forEach(x=>{const o=(S.oj||{})[x.id];if(!o)return;const g=ojReal(rr(x),o);if(g!==null)items.push({rid:x.id,fisik:rd(g,1000)})});
if(!items.length)return toast('Isi stok nyata minimal satu resep');b.disabled=true;try{const n=await call('opnameproduk',items);S.oj={};await Promise.all([ls('Pool'),ls('Produk')]);toast(n?n+' resep disesuaikan, selisih tercatat sebagai Material Loss':'Tidak ada selisih');drawOpname()}catch(e){b.disabled=false}};
/* ---------- R&D resep ---------- */
const rdNew=()=>({id:'',nama:'',l:[{b:'',q:''}],o:[],mode:'pcs',pcs:'',gpp:'',susut:'',harga:'',cat:'',rid:''});
const rdRec=x=>({id:x.id,nama:x.nama,l:J(x.bahan,[]).length?J(x.bahan,[]):[{b:'',q:''}],o:J(x.ops,[]),mode:(+x.gpp>0&&!(+x.pcs>0))?'gpp':'pcs',pcs:+x.pcs||'',gpp:+x.gpp||'',susut:+x.susut||'',harga:+x.harga||'',cat:x.cat||'',rid:x.rid||''});
function rdCalc(r){const bm=bmap(),c=rcalc(r.l.filter(x=>x.b&&+x.q>0).map(x=>({b:x.b,q:+x.q})),bm),sus=Math.max(0,Math.min(90,+r.susut||0)),fin=c.G*(1-sus/100);
let pcs=0,gpp=0;if(r.mode=='gpp'){gpp=+r.gpp||0;pcs=gpp>0?Math.floor(fin/gpp+1e-9):0}else{pcs=Math.floor(+r.pcs||0);gpp=pcs>0?fin/pcs:0}
const ops=sumA(r.o,x=>+x.p||0),P=+r.harga||0,bpp=pcs>0?c.bt/pcs:0,hpp=bpp+ops;
return{bm,bt:c.bt,G:c.G,sus,fin,pcs,gpp,ops,bpp,hpp,P,cpg:fin>0?c.bt/fin:0,mg:P>0?(P-hpp)/P*100:0,left:r.mode=='gpp'&&gpp>0?fin-pcs*gpp:0}}
async function vRnd(){if(!S.rdv)S.rdv='list';await swrView(['Bahan','Rnd','Produksi'],drawRnd)}
function drawRnd(){if(S.rdv=='edit'&&S.rd)return drawRdEdit();const L=[...(S.d.Rnd||[])].sort((a,b)=>String(b.tgl).localeCompare(String(a.tgl))),H=recent((S.d.Produksi||[]).filter(x=>x.rnd),'rndh',20);
$('#main').innerHTML=`<div class=bar><h2>R&amp;D resep</h2><span style="display:flex;gap:8px"><button class=btn data-a=rdnew>+ Resep R&amp;D</button></span></div>
<p class=mut>Tempat mengembangkan resep baru: catat pemakaian bahan, hitung biaya, gramasi akhir adonan dan per pcs, lalu uji coba produksi. Produksi R&amp;D <b>mengurangi stok bahan</b> dan tercatat di riwayat produksi, tetapi <b>tidak menambah stok produk</b>. Setelah cocok, tekan <b>Gunakan resep</b> untuk menjadikannya resep master.</p>
${L.map(x=>{const r=rdRec(x),c=rdCalc(r),rs=r.rid?(S.d.Resep||[]).find(z=>z.id==r.rid):null;
return `<div class="card rdc"><div class=bar style="margin:0 0 6px"><div><b>${esc(x.nama)}</b>${r.rid?` <span class="badge bp">${rs?'Resep: '+esc(rs.nama):'Sudah jadi resep'}</span>`:''}</div><span class=mut>${esc(fd(x.tgl))}</span></div>
<div class=mut>Biaya bahan ${rp(c.bt)} &#183; adonan akhir ${rd(c.fin,100)} g &#183; ${c.pcs?c.pcs+' pcs &#215; '+rd(c.gpp,10)+' g &#183; HPP '+rp(c.hpp)+' / pcs':'jumlah pcs belum diisi'}</div>${x.cat?`<div class=mut style="margin-top:4px">${esc(x.cat)}</div>`:''}
<div class=row style="padding:8px 0 0"><button class="btn g sm" data-a=rdopen data-id=${x.id}>Buka</button><button class="btn g sm" data-a=rdprod data-id=${x.id}>Produksi uji coba</button><button class="btn g sm" data-a=rduse data-id=${x.id}>Gunakan resep</button><button class="btn g sm" data-a=rddel data-id=${x.id}>Hapus</button></div></div>`}).join('')||'<div class=card><p class=mut>Belum ada resep R&amp;D. Tekan + Resep R&amp;D untuk mulai.</p></div>'}
<div class=card><h3 style="margin:0 0 8px">Riwayat produksi R&amp;D</h3>${sortBar('rndh')}<div class=tw><table><tr><th>Waktu</th><th>Resep</th><th class=num>Batch</th><th class=num>Adonan akhir</th><th class=num>Biaya bahan</th><th></th></tr>${H.map(x=>`<tr><td>${esc(fd(x.tgl,1))}</td><td>${esc(x.produk)}</td><td class=num>${x.batch}</td><td class=num>${rd(x.hasil,100)} g</td><td class=num>${rp(x.biaya)}</td><td class=ac><button class="btn g" data-a=rdlogdel data-id=${x.id}>Hapus</button></td></tr>`).join('')||'<tr><td class=mut colspan=6>Belum ada produksi R&amp;D</td></tr>'}</table></div><p class=mut style="margin-top:8px">Menghapus catatan mengembalikan stok bahan dan membatalkan biaya R&amp;D.</p></div>`}
SORTV.rndh=()=>drawRnd();
A.rdnew=()=>{S.rd=rdNew();S.rdv='edit';drawRnd()};
A.rdopen=d=>{const x=(S.d.Rnd||[]).find(z=>z.id==d.id);if(!x)return;S.rd=rdRec(x);S.rdv='edit';drawRnd()};
A.rdback=()=>{S.rdv='list';S.rd=null;drawRnd()};
function rdRows(r){return r.l.map((x,i)=>{const b=S.d.Bahan.find(z=>z.id==x.b);return `<div class=hsl><select data-rnd=b data-i=${i}><option value="">Pilih bahan</option>${bahanSel(x.b)}</select><input type=number min=0 step=any inputmode=decimal data-rnd=q data-i=${i} value="${esc(x.q)}" placeholder="Jumlah"><span class=mut id=rdu${i}>${esc(b?b.satuan:'')}</span><b class=num id=rdc${i}></b><button class="btn g sm" data-a=rdrowdel data-i=${i} title="Hapus">&#10005;</button></div>`}).join('')}
function drawRdEdit(){const r=S.rd,pm=r.mode=='pcs';
$('#main').innerHTML=`<div class=bar><h2>${r.id?'Edit resep R&amp;D':'Resep R&amp;D baru'}</h2><span style="display:flex;gap:8px"><button class="btn g sm" data-a=rdback>&#8592; Daftar</button></span></div>
<div class=card><label>Nama resep R&amp;D<input data-rnd=nama value="${esc(r.nama)}" maxlength=50 placeholder="Mis. Cookies matcha v2"></label>
<p class=mut style="margin-top:10px">Isi bahan untuk <b>1 batch uji coba</b>. Bahan bersatuan pcs ikut dihitung biayanya tetapi tidak masuk gramasi adonan.</p><div id=rdl>${rdRows(r)}</div><div class=row style="padding:0"><button class="btn g sm" data-a=rdadd>+ Bahan</button></div></div>
<div class=card><h3 style="margin:0 0 8px">Hasil &amp; gramasi</h3><div class="bar2 np" style="padding:0 0 8px"><button class="chip ${pm?'on':''}" data-a=rdmode data-k=pcs>Tentukan jumlah pcs</button><button class="chip ${pm?'':'on'}" data-a=rdmode data-k=gpp>Tentukan gramasi per pcs</button></div>
<div class=row>${pm?`<label>Jumlah pcs hasil<input type=number min=0 step=1 inputmode=numeric data-rnd=pcs value="${esc(r.pcs)}"></label>`:`<label>Gramasi per pcs (g)<input type=number min=0 step=any inputmode=decimal data-rnd=gpp value="${esc(r.gpp)}"></label>`}<label>Susut adonan (%)<input type=number min=0 max=90 step=any inputmode=decimal data-rnd=susut value="${esc(r.susut)}" placeholder="0"></label><label>Harga jual rencana (Rp)<input type=number min=0 inputmode=numeric data-rnd=harga value="${esc(r.harga)}"></label></div>
<h3 style="margin:14px 0 6px">Biaya per pcs lain <span class=mut>(packaging, stiker, upah)</span></h3>${r.o.map((x,i)=>`<div class=hsl2><input data-rnd=on data-i=${i} value="${esc(x.n)}" placeholder="Mis. Packaging" maxlength=30><input type=number min=0 step=any inputmode=decimal data-rnd=op data-i=${i} value="${esc(x.p)}" placeholder="Rp per pcs"><button class="btn g sm" data-a=rdodel data-i=${i}>&#10005;</button></div>`).join('')}<div class=row style="padding:0"><button class="btn g sm" data-a=rdoadd>+ Biaya per pcs</button></div>
<label>Catatan uji coba<textarea data-rnd=cat rows=3 maxlength=300 placeholder="Hasil rasa, tekstur, suhu dan waktu panggang...">${esc(r.cat)}</textarea></label></div>
<div id=rdsum class=card></div>
<div class=card><div class=row><button class=btn data-a=rdsave>Simpan</button><button class="btn g" data-a=rdprod data-id="${esc(r.id)}">Produksi uji coba</button><button class="btn g" data-a=rduse data-id="${esc(r.id)}">Gunakan resep</button></div></div>`;rdOut()}
function rdOut(){const r=S.rd;if(!r)return;const c=rdCalc(r),pm=r.mode=='pcs';
r.l.forEach((x,i)=>{const b=c.bm[x.b],e=$('#rdc'+i),u=$('#rdu'+i);if(e)e.textContent=b&&+x.q>0?rp(x.q*cps(b)):'';if(u)u.textContent=b?b.satuan:''});
const R=(l,v,k)=>`<div${k?` class="${k}"`:''}><span>${l}</span><span>${v}</span></div>`,tm=[30,40,50],short=r.l.filter(x=>x.b&&+x.q>0&&c.bm[x.b]&&+c.bm[x.b].stok<+x.q);
const e=$('#rdsum');if(!e)return;
e.innerHTML=`<h3 style="margin:0 0 8px">Perhitungan</h3><div class=tot>${R('Total biaya bahan (1 batch)',rp(c.bt))}${R('Total gramasi adonan (g/ml)',rd(c.G,100)+' g')}${c.sus?R('Susut adonan '+c.sus+'%','-'+rd(c.G-c.fin,100)+' g'):''}${R('Gramasi akhir adonan',rd(c.fin,100)+' g','gt')}${R('Biaya per gram adonan',rp(rd(c.cpg,100)))}
${R(pm?'Gramasi per pcs':'Jumlah pcs',c.pcs>0?(pm?rd(c.gpp,10)+' g':c.pcs+' pcs'+(c.left>0.05?' (sisa '+rd(c.left,10)+' g)':'')):'-')}${c.pcs>0?R('Biaya bahan per pcs',rp(Math.round(c.bpp)))+(c.ops?R('Biaya lain per pcs',rp(Math.round(c.ops))):'')+R('HPP per pcs',rp(Math.round(c.hpp)),'gt'):''}</div>
${c.pcs>0&&c.hpp>0?`<p class=mut style="margin:10px 0 4px">Saran harga jual (laba dari harga): ${tm.map(m=>'<b>'+m+'%</b> &#8594; '+rp(hsUp(c.hpp/(1-m/100)))).join(' &#183; ')}</p>`:''}${c.P>0&&c.pcs>0?`<p style="margin:6px 0 0">Harga rencana ${rp(c.P)}: laba <b class="${c.P-c.hpp<0?'neg':'pos'}">${rp(Math.round(c.P-c.hpp))}</b> per pcs (margin <b>${rd(c.mg,10)}%</b>)</p>`:''}
${short.length?`<div class=alert style="margin-top:10px">Stok kurang untuk 1 batch: ${short.map(x=>esc(c.bm[x.b].nama)+' (stok '+rd(c.bm[x.b].stok,100)+' '+esc(c.bm[x.b].satuan)+')').join(', ')}</div>`:''}`}
function rdIn(t){const D=t.dataset,k=D.rnd,r=S.rd;if(!r)return;const i=+D.i;
if(k=='b'){r.l[i].b=t.value;rdOut();return}if(k=='q'){r.l[i].q=t.value;rdOut();return}if(k=='on'){r.o[i].n=t.value;return}if(k=='op'){r.o[i].p=t.value;rdOut();return}r[k]=t.value;rdOut()}
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.rnd)rdIn(e.target)});
A.rdadd=()=>{S.rd.l.push({b:'',q:''});const e=$('#rdl');if(e)e.innerHTML=rdRows(S.rd);rdOut()};
A.rdrowdel=d=>{S.rd.l.splice(+d.i,1);if(!S.rd.l.length)S.rd.l.push({b:'',q:''});const e=$('#rdl');if(e)e.innerHTML=rdRows(S.rd);rdOut()};
A.rdoadd=()=>{S.rd.o.push({n:'',p:''});drawRdEdit()};A.rdodel=d=>{S.rd.o.splice(+d.i,1);drawRdEdit()};
A.rdmode=d=>{S.rd.mode=d.k;drawRdEdit()};
async function rdSave(){const r=S.rd;if(!r.nama.trim()){toast('Isi nama resep R&D');return null}
const l=r.l.filter(x=>x.b&&+x.q>0).map(x=>({b:x.b,q:+x.q}));if(!l.length){toast('Isi minimal satu bahan');return null}
const o=await call('save',{n:'Rnd',o:{id:r.id||undefined,nama:r.nama.trim(),bahan:JSON.stringify(l),ops:JSON.stringify(r.o.filter(x=>String(x.n).trim()&&+x.p>0)),pcs:r.mode=='pcs'?r.pcs:0,gpp:r.mode=='gpp'?r.gpp:0,susut:r.susut,harga:r.harga,cat:r.cat,rid:r.rid||''}});
r.id=o.id;S.d.Rnd=await call('list','Rnd');return o.id}
A.rdsave=async(d,b)=>{b.disabled=true;try{const id=await rdSave();if(id)toast('Resep R&D tersimpan')}catch(e){}finally{b.disabled=false}};
A.rddel=d=>ask('Hapus resep R&D ini? Riwayat produksi R&D yang sudah tercatat tidak ikut terhapus.',async()=>{try{await call('del',{n:'Rnd',id:d.id});S.d.Rnd=await call('list','Rnd');drawRnd()}catch(e){}});
const rdOf=async id=>{if(S.rdv=='edit'&&S.rd&&(!id||S.rd.id==id)){const x=await rdSave();return x?(S.d.Rnd||[]).find(z=>z.id==x):null}return (S.d.Rnd||[]).find(z=>z.id==id)||null};
A.rdprod=async d=>{const x=await rdOf(d.id);if(!x)return;const r=rdRec(x),c=rdCalc(r);
const body=b=>{b=+b||0;const L=r.l.filter(l=>l.b&&+l.q>0);return `<div class=tw><table><tr><th>Bahan</th><th class=num>Butuh</th><th class=num>Stok</th></tr>${L.map(l=>{const bb=c.bm[l.b];if(!bb)return '';const need=l.q*b,k=+bb.stok<need;return `<tr><td>${esc(bb.nama)}</td><td class=num>${rd(need,1000)} ${esc(bb.satuan)}</td><td class="num ${k?'neg':''}">${rd(bb.stok,1000)}${k?' (kurang)':''}</td></tr>`}).join('')}</table></div><p style="margin:8px 0 0">Biaya bahan <b>${rp(Math.round(c.bt*b))}</b> &#183; adonan akhir <b>${rd(c.fin*b,100)} g</b>${c.pcs?' &#183; &#177; '+Math.floor(c.pcs*b)+' pcs':''}</p>`};
modal(`<h2>Produksi uji coba: ${esc(x.nama)}</h2><p class=mut>Stok bahan berkurang dan tercatat di riwayat produksi, tetapi <b>tidak menambah stok produk</b>. Biayanya tercatat sebagai Biaya R&amp;D di Laba Rugi.</p><label>Jumlah batch<input id=rdb type=number min=0 step=any inputmode=decimal value=1></label><div id=rdd>${body(1)}</div><label>Catatan (opsional)<input id=rdn maxlength=80></label>
<div class=row style="margin-top:10px"><button class=btn data-a=rdprodok data-id=${x.id}>Produksi sekarang</button><button class="btn g" data-a=x>Batal</button></div>`);
$('#rdb').oninput=()=>{$('#rdd').innerHTML=body($('#rdb').value)}};
A.rdprodok=async(d,b)=>{const n=+$('#rdb').value;if(!(n>0))return toast('Isi jumlah batch');b.disabled=true;
try{const r=await call('rndprod',{id:d.id,batch:n,cat:$('#rdn').value});await Promise.all([ls('Bahan'),ls('Produksi')]);closeM();toast('Produksi R&D tercatat, biaya '+rp(r.biaya)+(r.kurang.length?'. Stok kurang: '+r.kurang.join(', '):''));drawRnd()}catch(e){b.disabled=false}};
A.rdlogdel=d=>ask('Hapus catatan produksi R&D ini? Stok bahan dikembalikan dan biaya R&D dibatalkan.',async()=>{try{await call('produksidel',{id:d.id});await Promise.all([ls('Bahan'),ls('Produksi')]);toast('Catatan dihapus, stok bahan dikembalikan');drawRnd()}catch(e){}});
A.rduse=async d=>{const x=await rdOf(d.id);if(!x)return;
const go1=async mode=>{try{const r=await call('rndtoresep',{id:x.id,mode});S.rsOpen=r.rid;S.d.Resep=null;S.ts.Resep=0;S.d.Rnd=await call('list','Rnd');closeM();toast(r.created?'Resep master dibuat. Hubungkan produk dan gramasinya, lalu simpan.':'Resep master diperbarui');go('resep')}catch(e){}};
A.rduse1=(dd,b)=>go1(dd.m);
if(x.rid)modal(`<h2>Gunakan resep</h2><p class=mut>Resep R&amp;D ini sudah pernah dijadikan resep master. Perbarui resep tersebut dengan bahan terbaru (produk dan gramasi di resep master tetap), atau buat resep master baru?</p><div class=row style="margin-top:10px"><button class=btn data-a=rduse1 data-m=update>Perbarui resep terhubung</button><button class="btn g" data-a=rduse1 data-m=baru>Buat resep baru</button><button class="btn g" data-a=x>Batal</button></div>`);
else ask('Jadikan "'+x.nama+'" sebagai resep master? Bahan dan biaya per pcs disalin. Setelah itu Anda menghubungkan produk dan gramasinya di menu Resep.',()=>go1('baru'))};
XL.rnd=()=>{const bm=bmap(),rows=[];(S.d.Rnd||[]).forEach(x=>{const r=rdRec(x),c=rdCalc(r);rows.push([x.nama,xd(x.tgl),Math.round(c.bt),rd(c.G,100),rd(c.fin,100),c.pcs,rd(c.gpp,10),Math.round(c.hpp),r.harga||'',x.cat||''])});
return[{name:'Resep R&D',head:['Nama','Tanggal','Biaya bahan','Gramasi adonan','Adonan akhir','Pcs','Gramasi/pcs','HPP/pcs','Harga rencana','Catatan'],rows},{name:'Bahan R&D',head:['Resep','Bahan','Jumlah','Satuan','Biaya'],rows:(S.d.Rnd||[]).flatMap(x=>J(x.bahan,[]).map(l=>{const b=bm[l.b];return[x.nama,b?b.nama:'?',l.q,b?b.satuan:'',b?Math.round(l.q*cps(b)):0]}))}]};
XM.add('rnd');

const NMF={checkout:'Bayar / simpan order',login:'Masuk',init:'Muat data',orders:'Riwayat order',list:'Muat daftar',multi:'Muat beberapa daftar',dash:'Dashboard',lr:'Laba rugi',save:'Simpan data',del:'Hapus data',qpoll:'Antrian',custs:'Daftar pelanggan',scan:'Baca struk',belanjam:'Belanja bahan'};
function spdCard(){const L=S.tm||[],sec=v=>v==null?'-':(v/1000).toFixed(1)+' dtk';
return `<div class=card style="max-width:420px"><h3>Kecepatan aplikasi</h3><p class=mut>Waktu respons permintaan terakhir di perangkat ini. Kolom Server adalah waktu kerja server, selisihnya dengan Total adalah jaringan dan start server.</p>${L.length?`<div class=tw><table><tr><th>Perintah</th><th class=num>Server</th><th class=num>Total</th></tr>${L.map(x=>`<tr><td>${esc(NMF[x.f]||x.f)}</td><td class=num>${sec(x.s)}</td><td class="num ${x.t>4000?'neg':''}">${sec(x.t)}</td></tr>`).join('')}</table></div>`:'<p class=mut>Belum ada data. Lakukan beberapa transaksi lalu buka lagi halaman ini.</p>'}</div>`}
/* ====================== v21: modul fitur (aktif/nonaktif), opsi & add-on menu, menu dikelompokkan ====================== */
const MODD={antrian:1,promo:1,crm:1,jadwal:1,rnd:1,hppsim:1,hutang:1,modifier:0};
const MODM={antrian:['antrian'],promo:['promo'],crm:['crm'],jadwal:['jadwal'],rnd:['rnd'],hppsim:['hppsim'],modifier:['opsi']};
const modOn=id=>{const m=J((S.cfg||{}).modul,{})||{};return id in m?!!+m[id]:!!MODD[id]};
const MODL=[['modifier','Opsi &amp; add-on menu','Pilihan pada order: tanpa stiker (white label), level gula, extra topping. Bisa mengatur harga dan pemakaian stok.'],['antrian','Antrian &amp; tiket dapur / bar','Nomor antrian, tipe pesanan, meja, catatan, dan cetak tiket dapur / bar.'],['promo','Promo &amp; deals','Diskon terjadwal, bundling, beli N gratis M.'],['crm','Pelanggan (CRM)','Riwayat dan produk favorit pelanggan, tombol WhatsApp.'],['jadwal','Jadwal produksi','Ramalan jumlah batch dari penjualan beberapa hari.'],['rnd','R&amp;D resep','Uji coba resep tanpa menambah stok produk.'],['hppsim','HPP Maker','Simulasi harga, titik impas, dan audit harga.'],['hutang','Hutang &amp; piutang','Pencatatan hutang dan piutang di menu Kas.']];
function modCard(){if(!adm())return '';
return `<div class=card style="max-width:420px"><h3>Fitur &amp; modul</h3><p class=mut>Matikan fitur yang jarang dipakai agar menu lebih ringkas dan aplikasi lebih ringan. Fitur yang dimatikan hilang dari menu semua pengguna (termasuk admin) dan tidak dimuat. Data tetap aman dan muncul lagi saat dinyalakan.</p><div class=chk style="grid-template-columns:1fr">${MODL.map(([k,l,d])=>`<label class=ck><input type=checkbox data-mod=${k} ${modOn(k)?'checked':''}><span><b>${l}</b><br><span class=mut>${d}</span></span></label>`).join('')}</div></div>`}
function modApply(k,on){(MODM[k]||[]).forEach(m=>{const i=S.u.menu.indexOf(m);if(on&&adm()&&i<0)S.u.menu.push(m);if(!on&&i>=0)S.u.menu.splice(i,1)});
if(!on&&k=='promo')S.d.Promo=[];if(!on&&k=='modifier')S.d.Opsi=[];
if(on&&k=='modifier')call('list','Opsi').then(r=>{S.d.Opsi=r}).catch(()=>{});if(on&&k=='promo')call('list','Promo').then(r=>{S.d.Promo=r}).catch(()=>{});
S.ck={};buildNav();toast((on?'Fitur dinyalakan: ':'Fitur dimatikan: ')+((MODL.find(x=>x[0]==k)||[0,k])[1]).replace(/&amp;/g,'&'))}
document.addEventListener('change',async e=>{const t=e.target,k=t.dataset&&t.dataset.mod;if(!k)return;
const m={...MODD,...(J((S.cfg||{}).modul,{})||{})};m[k]=t.checked?1:0;
try{S.cfg=await call('setcfg',{modul:JSON.stringify(m)});modApply(k,t.checked)}catch(x){t.checked=!t.checked}});
/* ---------- menu dikelompokkan ---------- */
const GRP=[['Penjualan',['kasir','antrian','promo','crm']],['Produksi &amp; stok',['produk','opsi','stok','opname','resep','produksi','jadwal','rnd','hpp','hppsim']],['Keuangan',['dash','pengeluaran','pemasukan','kas','rekening','lr']],['Sistem',['struk','akun','data']]];
const gOf=id=>{const i=GRP.findIndex(g=>g[1].includes(id));return i<0?9:i};
/* ---------- opsi & add-on di kasir ---------- */
const optFor=p=>modOn('modifier')?(S.d.Opsi||[]).filter(g=>{if(String(g.aktif)=='0')return false;const t=J(g.target,[]);return !t.length||t.includes('*')||t.includes(p.id)}):[];
const opKey=ops=>ops&&ops.length?'|'+ops.map(x=>x.o).sort().join('+'):'';
const cartItems=()=>S.cart.map(i=>({pid:i.pid,nama:i.nama,varian:i.varian,qty:i.qty,ops:(i.ops||[]).map(x=>({g:x.g,o:x.o}))}));
function pkOpen(p,v,G){const sel={};G.forEach(g=>{const os=J(g.opsi,[]),df=os.find(o=>o.d)||(String(g.wajib)=='1'&&g.tipe!='banyak'?os[0]:null);sel[g.id]=df?[df.id]:[]});S.pk={pid:p.id,v:v.length?0:-1,sel};pkDraw()}
function pkOps(){const k=S.pk,p=S.d.Produk.find(x=>x.id==k.pid),o=[];optFor(p).forEach(g=>{J(g.opsi,[]).forEach(x=>{if((k.sel[g.id]||[]).includes(x.id))o.push({g:g.id,o:x.id,n:x.n,h:+x.h||0})})});return o}
function pkTot(){const k=S.pk,p=S.d.Produk.find(x=>x.id==k.pid),v=J(p.varian,[]),e=$('#pkt');if(!e)return;e.textContent=rp(+p.harga+(k.v>=0&&v[k.v]?+v[k.v].p:0)+sumA(pkOps(),x=>x.h))}
function pkDraw(){const k=S.pk,p=S.d.Produk.find(x=>x.id==k.pid),v=J(p.varian,[]),G=optFor(p);
modal(`<h2>${esc(p.nama)}</h2>${v.length?`<label>Varian</label><div class="bar2 np pkc">${v.map((x,i)=>`<button class="chip ${k.v==i?'on':''}" data-a=pkv data-i=${i}>${esc(x.n)} &#183; ${rp(+p.harga+ +x.p)}</button>`).join('')}</div>`:''}${G.map(g=>`<label>${esc(g.nama)}${String(g.wajib)=='1'?' <span class=neg>*</span>':''} <span class=mut>${g.tipe=='banyak'?'(boleh lebih dari satu)':'(pilih satu)'}</span></label><div class="bar2 np pkc">${J(g.opsi,[]).map(o=>`<button class="chip ${(k.sel[g.id]||[]).includes(o.id)?'on':''}" data-a=pko data-g=${g.id} data-o=${o.id}>${esc(o.n)}${+o.h?' '+(o.h>0?'+':'-')+rp(Math.abs(o.h)):''}</button>`).join('')}</div>`).join('')}
<div class=row style="margin-top:14px;align-items:center"><b id=pkt style="font-size:18px"></b><button class=btn data-a=pkadd style="margin-left:auto">Tambah ke pesanan</button><button class="btn g" data-a=x>Batal</button></div>`);pkTot()}
A.pkv=d=>{S.pk.v=+d.i;pkDraw()};
A.pko=d=>{const k=S.pk,p=S.d.Produk.find(x=>x.id==k.pid),g=optFor(p).find(x=>x.id==d.g);if(!g)return;let a=k.sel[g.id]||[];
if(g.tipe=='banyak')a=a.includes(d.o)?a.filter(x=>x!=d.o):a.concat([d.o]);else a=a.includes(d.o)&&String(g.wajib)!='1'?[]:[d.o];k.sel[g.id]=a;pkDraw()};
A.pkadd=()=>{const k=S.pk,p=S.d.Produk.find(x=>x.id==k.pid),v=J(p.varian,[]),G=optFor(p);
const bad=G.find(g=>String(g.wajib)=='1'&&g.tipe!='banyak'&&!(k.sel[g.id]||[]).length);if(bad)return toast('Pilih '+bad.nama);
addCart(p,k.v>=0?v[k.v]:undefined,pkOps());closeM()};
/* ---------- menu Opsi & Add-on (admin) ---------- */
async function vOpsi(){await swrView(['Produk','Bahan','Opsi'],drawOpsi)}
function opsiEff(o){const bm=bmap(),a=[];(o.t||[]).forEach(l=>{const b=bm[l.b];if(b)a.push('memakai '+esc(b.nama)+' '+l.q+' '+esc(b.satuan))});(o.k||[]).forEach(x=>{a.push('tidak memakai '+(x.t=='o'?esc(x.v):esc((bm[x.v]||{}).nama||'?')))});return a.join(', ')}
function drawOpsi(){const L=[...(S.d.Opsi||[])].sort((a,b)=>(+a.ord||0)-(+b.ord||0));
$('#main').innerHTML=`<div class=bar><h2>Opsi &amp; add-on</h2><span style="display:flex;gap:8px"><button class=btn data-a=osnew>+ Grup opsi</button></span></div>
<p class=mut>Pilihan tambahan saat memesan, misalnya <b>tanpa stiker (white label)</b>, level gula, atau extra topping. Opsi bisa mengubah harga, menambah pemakaian bahan, atau membuat bahan tertentu <b>tidak dikurangi dari stok</b> (dan biayanya keluar dari HPP). Untuk efek stok pada stiker, stiker harus berupa bahan khusus varian di Resep.</p>
${L.map(g=>{const os=J(g.opsi,[]),t=J(g.target,[]);return `<div class="card pc ${String(g.aktif)=='0'?'off':'on'}"><div class=bar style="margin:0 0 6px"><div><b>${esc(g.nama)}</b> <span class=badge>${g.tipe=='banyak'?'Pilih banyak':'Pilih satu'}</span>${String(g.wajib)=='1'?' <span class="badge bp">Wajib</span>':''}${String(g.aktif)=='0'?' <span class=badge>Nonaktif</span>':''}</div><span class=mut>${!t.length||t.includes('*')?'Semua produk':t.length+' produk'}</span></div>
${os.map(o=>`<div class=mut style="padding:2px 0"><b style="color:var(--ink)">${esc(o.n)}</b>${o.d?' (default)':''}${+o.h?' &#183; '+(o.h>0?'+':'-')+rp(Math.abs(o.h)):''}${opsiEff(o)?' &#183; '+opsiEff(o):''}</div>`).join('')}
<div class=row style="padding:8px 0 0"><button class="btn g sm" data-a=osedit data-id=${g.id}>Edit</button><button class="btn g sm" data-a=ostog data-id=${g.id}>${String(g.aktif)=='0'?'Aktifkan':'Nonaktifkan'}</button><button class="btn g sm" data-a=osdel data-id=${g.id}>Hapus</button></div></div>`}).join('')||'<div class=card><p class=mut>Belum ada grup opsi. Tekan + Grup opsi, atau mulai dari template.</p></div>'}`}
const og0=()=>({id:'',nama:'',tipe:'satu',wajib:'',aktif:'1',all:true,target:{},q:'',opsi:[{id:'',n:'',h:'',d:1,t:[],k:[]}]});
A.osnew=()=>{S.og=og0();osModal()};
A.osedit=d=>{const g=(S.d.Opsi||[]).find(x=>x.id==d.id);if(!g)return;const t=J(g.target,[]),tg={};t.forEach(x=>{if(x!='*')tg[x]=1});
S.og={id:g.id,nama:g.nama,tipe:g.tipe,wajib:g.wajib,aktif:g.aktif,all:!t.length||t.includes('*'),target:tg,q:'',opsi:J(g.opsi,[]).map(o=>({id:o.id,n:o.n,h:o.h||'',d:o.d?1:0,t:(o.t||[]).map(l=>({b:l.b,q:l.q})),k:(o.k||[]).map(l=>({t:l.t,v:l.v}))}))};osModal()};
function osKOpts(sel){const bm=S.d.Bahan||[],ops={};(S.d.Resep||[]).forEach(x=>J(x.ops,[]).forEach(o=>{if(o.n)ops[String(o.n).trim().toLowerCase()]=o.n}));
return `<optgroup label="Bahan (stok)">${bm.map(b=>`<option value="b:${esc(b.id)}" ${sel=='b:'+b.id?'selected':''}>${esc(b.nama)}</option>`).join('')}</optgroup>${Object.keys(ops).length?`<optgroup label="Biaya per pcs (resep)">${Object.keys(ops).map(k=>`<option value="o:${esc(ops[k])}" ${sel=='o:'+ops[k]?'selected':''}>${esc(ops[k])}</option>`).join('')}</optgroup>`:''}`}
function osList(){const g=S.og,q=String(g.q||'').toLowerCase();return (S.d.Produk||[]).filter(p=>p.arsip!='1'&&(!q||String(p.nama).toLowerCase().includes(q))).map(p=>`<label class=ck><input type=checkbox data-a=ostg data-id=${p.id} ${g.target[p.id]?'checked':''}><span>${esc(p.nama)}</span></label>`).join('')||'<p class=mut>Produk tidak ditemukan</p>'}
function osModal(){const g=S.og;
modal(`<h2>${g.id?'Edit grup opsi':'Grup opsi baru'}</h2>${g.id?'':`<div class="bar2 np" style="padding:0 0 8px"><span class=mut style="align-self:center">Template:</span><button class="chip" data-a=ostpl data-k=label>Label (stiker)</button><button class="chip" data-a=ostpl data-k=topping>Extra topping</button><button class="chip" data-a=ostpl data-k=gula>Level gula</button></div>`}
<label>Nama grup<input data-og=nama value="${esc(g.nama)}" maxlength=40 placeholder="Mis. Label, Extra topping"></label>
<div class="bar2 np" style="padding:0">${[['satu','Pilih satu'],['banyak','Pilih banyak (add-on)']].map(([k,l])=>`<button class="chip ${g.tipe==k?'on':''}" data-a=ostype data-k=${k}>${l}</button>`).join('')}</div>
<div class=chk style="grid-template-columns:1fr;margin-top:8px"><label class=ck><input type=checkbox data-og=wajib ${String(g.wajib)=='1'?'checked':''}><span>Wajib dipilih saat memesan</span></label></div>
<h3 style="margin:14px 0 6px">Pilihan</h3>${g.opsi.map((o,i)=>`<div class="card" style="margin:0 0 8px;padding:10px"><div class=hsl2><input data-og=on data-i=${i} value="${esc(o.n)}" placeholder="Nama pilihan" maxlength=30><input type=number inputmode=numeric data-og=oh data-i=${i} value="${esc(o.h)}" placeholder="+/- Rp"><button class="btn g sm" data-a=osdelopt data-i=${i} title="Hapus pilihan">&#10005;</button></div>
<label class=ck style="margin:0 0 6px"><input type=checkbox data-og=od data-i=${i} ${o.d?'checked':''}><span>Pilihan bawaan</span></label>
${o.t.map((l,j)=>`<div class=hsl><select data-og=tb data-i=${i} data-j=${j}><option value="">Bahan tambahan</option>${bahanSel(l.b)}</select><input type=number min=0 step=any inputmode=decimal data-og=tq data-i=${i} data-j=${j} value="${esc(l.q)}" placeholder="Jumlah / pcs"><button class="btn g sm" data-a=osdele data-i=${i} data-j=${j} data-w=t>&#10005;</button></div>`).join('')}
${o.k.map((l,j)=>`<div class=hsl><span class=mut style="white-space:nowrap">Tidak memakai</span><select data-og=kv data-i=${i} data-j=${j}>${osKOpts(l.t+':'+l.v)}</select><button class="btn g sm" data-a=osdele data-i=${i} data-j=${j} data-w=k>&#10005;</button></div>`).join('')}
<div class=row style="padding:0"><button class="btn g sm" data-a=osadde data-i=${i} data-w=t>+ Pakai bahan</button><button class="btn g sm" data-a=osadde data-i=${i} data-w=k>+ Tidak memakai</button></div></div>`).join('')}
<div class=row style="padding:0"><button class="btn g sm" data-a=osadd>+ Pilihan</button></div>
<h3 style="margin:14px 0 6px">Berlaku untuk</h3><div class=chk style="grid-template-columns:1fr"><label class=ck><input type=checkbox data-og=all ${g.all?'checked':''}><span>Semua produk</span></label></div>
<div id=osp style="${g.all?'display:none':''}"><div class=srch><span class=si>&#128269;</span><input data-og=q placeholder="Cari produk" value="${esc(g.q)}"></div><div class="chk pfl" id=osl>${osList()}</div></div>
<div class=row style="margin-top:12px"><button class=btn data-a=ossave>Simpan</button><button class="btn g" data-a=x>Batal</button></div>`)}
function ogIn(t){const D=t.dataset,k=D.og,g=S.og;if(!g)return;const i=+D.i,j=+D.j,o=g.opsi[i];
if(k=='nama'){g.nama=t.value;return}if(k=='wajib'){g.wajib=t.checked?'1':'';return}
if(k=='all'){g.all=t.checked;const e=$('#osp');if(e)e.style.display=g.all?'none':'';return}
if(k=='q'){g.q=t.value;const e=$('#osl');if(e)e.innerHTML=osList();return}
if(!o)return;
if(k=='on')o.n=t.value;else if(k=='oh')o.h=t.value;
else if(k=='od'){if(t.checked&&g.tipe!='banyak')g.opsi.forEach(x=>x.d=0);o.d=t.checked?1:0;if(g.tipe!='banyak')osModal()}
else if(k=='tb')o.t[j].b=t.value;else if(k=='tq')o.t[j].q=t.value;
else if(k=='kv'){const p=t.value.split(':');o.k[j]={t:p[0],v:t.value.slice(2)}}}
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.og)ogIn(e.target)});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.og&&(t.type=='checkbox'||t.tagName=='SELECT'))ogIn(t)});
A.ostype=d=>{S.og.tipe=d.k;if(d.k=='banyak')S.og.wajib='';osModal()};
A.osadd=()=>{S.og.opsi.push({id:'',n:'',h:'',d:0,t:[],k:[]});osModal()};
A.osdelopt=d=>{S.og.opsi.splice(+d.i,1);if(!S.og.opsi.length)S.og.opsi.push({id:'',n:'',h:'',d:0,t:[],k:[]});osModal()};
A.osadde=d=>{const o=S.og.opsi[+d.i];if(d.w=='t')o.t.push({b:'',q:''});else{const f=(S.d.Bahan||[])[0];o.k.push({t:'b',v:f?f.id:''})}osModal()};
A.osdele=d=>{const o=S.og.opsi[+d.i];(d.w=='t'?o.t:o.k).splice(+d.j,1);osModal()};
A.ostg=d=>{const g=S.og;if(g.target[d.id])delete g.target[d.id];else g.target[d.id]=1};
A.ostpl=d=>{const g=S.og,N=(n,h,df)=>({id:'',n,h:h||'',d:df?1:0,t:[],k:[]});
if(d.k=='label'){g.nama='Label';g.tipe='satu';g.wajib='1';g.opsi=[N('Pakai stiker','',1),Object.assign(N('Tanpa stiker (white label)'),{k:[{t:'b',v:((S.d.Bahan||[]).find(b=>/stiker|label/i.test(b.nama))||(S.d.Bahan||[])[0]||{}).id||''}]})]}
else if(d.k=='topping'){g.nama='Extra topping';g.tipe='banyak';g.wajib='';g.opsi=[N('Extra topping',3000),N('Extra saus',2000)]}
else{g.nama='Level gula';g.tipe='satu';g.wajib='1';g.opsi=[N('Normal','',1),N('Kurang manis'),N('Tanpa gula')]}
osModal()};
A.ossave=async(d,b)=>{const g=S.og;b.disabled=true;
try{await call('save',{n:'Opsi',o:{id:g.id||undefined,nama:g.nama,tipe:g.tipe,wajib:g.wajib,aktif:g.aktif,target:JSON.stringify(g.all?['*']:Object.keys(g.target)),opsi:JSON.stringify(g.opsi.map(o=>({id:o.id||undefined,n:o.n,h:o.h,d:o.d,t:o.t,k:o.k})))}});
S.d.Opsi=await call('list','Opsi');closeM();toast('Grup opsi disimpan');drawOpsi()}catch(e){b.disabled=false}};
A.ostog=async d=>{const g=(S.d.Opsi||[]).find(x=>x.id==d.id);if(!g)return;try{await call('save',{n:'Opsi',o:{...g,aktif:String(g.aktif)=='0'?'1':'0'}});S.d.Opsi=await call('list','Opsi');drawOpsi()}catch(e){}};
A.osdel=d=>ask('Hapus grup opsi ini? Order yang sudah tercatat tetap menyimpan pilihannya.',async()=>{try{await call('del',{n:'Opsi',id:d.id});S.d.Opsi=await call('list','Opsi');drawOpsi()}catch(e){}});

/* ---------- Menu Struk ---------- */
const SK=['alamat','telp','footer','logo','showLogo','showKasir','lebar','autoPrint','prW','prX'];
function vStruk(){S.sd={};SK.forEach(k=>S.sd[k]=S.cfg[k]||'');
$('#main').innerHTML=`<div class=bar><h2>Pengaturan struk</h2><button class=btn data-a=ssave>Simpan struk</button></div><div class=cols><div class=card><label>Alamat<input data-sf=alamat value="${esc(S.sd.alamat)}"></label><label>No. telepon<input data-sf=telp type=tel inputmode=tel value="${esc(S.sd.telp)}"></label><label>Teks footer<textarea data-sf=footer rows=3 placeholder="Terima kasih">${esc(S.sd.footer)}</textarea></label>
<label>Lebar kertas struk<select data-sf=lebar><option value=58 ${S.sd.lebar==58?'selected':''}>58 mm</option><option value=80 ${S.sd.lebar!=58?'selected':''}>80 mm</option></select></label><div class=row><label>Lebar area cetak (mm)<input type=number step=any min=20 max=80 data-sf=prW value="${esc(S.sd.prW||'')}" placeholder="${prDim(S.sd).W} (otomatis)"></label><label>Geser dari kiri (mm)<input type=number step=any min=0 max=20 data-sf=prX value="${esc(S.sd.prX||'')}" placeholder="${prDim(S.sd).X} (otomatis)"></label></div><p class=mut>Jika sisi kanan struk masih terpotong, kecilkan lebar area cetak (mis. 40). Jika margin kiri terlalu besar, kecilkan geser dari kiri.</p><label>Logo (gambar otomatis dikecilkan)<input type=file id=lg accept="image/*"></label><div class=row><button class="btn g sm" data-a=lgdel>Hapus logo</button></div>
<div class=row><label class=ck style="display:flex;gap:8px;align-items:center;color:var(--ink);font-size:13px"><input type=checkbox data-sf=showLogo ${S.sd.showLogo!='0'?'checked':''}>Tampilkan logo</label><label class=ck style="display:flex;gap:8px;align-items:center;color:var(--ink);font-size:13px"><input type=checkbox data-sf=showKasir ${S.sd.showKasir!='0'?'checked':''}>Tampilkan nama kasir</label><label class=ck style="display:flex;gap:8px;align-items:center;color:var(--ink);font-size:13px"><input type=checkbox data-sf=autoPrint ${S.sd.autoPrint=='1'?'checked':''}>Cetak otomatis setelah bayar</label></div><p class=mut>Tombol Cetak membuka dialog printer: pilih printer yang terpasang (USB/Bluetooth/jaringan). Untuk cetak tanpa dialog, buka Chrome dengan opsi --kiosk-printing. Nama toko diubah di menu Akun.</p></div><div class=card><div class=mut style="margin-bottom:8px">Pratinjau</div><div id=sp></div></div></div>`;drawSp()}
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
${modCard()}${devCard()}${spdCard()}${scanCard()}<div class=card style="max-width:420px"><h3>Pasang di perangkat</h3><p class=mut>${installHint()}</p><div class=row>${S.bip?'<button class=btn data-a=install>Pasang aplikasi</button>':''}<button class=btn data-a=cplink>Salin link aplikasi</button><button class="btn g" data-a=dlurl>Unduh pintasan</button></div></div>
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