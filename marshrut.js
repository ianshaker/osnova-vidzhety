window.Marshrut=(M,c)=>{try{
const D=document,mr=c||D.getElementById('mr'),N={},Ls=a=>[].concat(a??[]).filter(x=>x!=null&&x!==''),o=typeof M.otTebya=='string'?{chto:M.otTebya}:M.otTebya||0,Z=M.zadacha,Q=(s,r=mr)=>r.querySelector(s),A=(s,r=mr)=>[...r.querySelectorAll(s)],rc=x=>x.getBoundingClientRect(),
e=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),
tk=(v,k='tekst')=>v&&typeof v=='object'?v[k]||'':v,
ic=n=>`<i class="ti ti-${n}"></i>`,
d=(c,x)=>`<div class="${c}">${x}</div>`,
ln=(i,t,c='',n='')=>t?d('ln '+c,ic(i)+`<span${n&&` title="${e(t)}"`}>${e(t)}</span>`):'',
bt=(a,i,t,x,g)=>`<button class="bn${g?' ok':''}" data-a=${a} data-t="${e(x)}">${i?ic(i):''}<span>${e(t)}</span></button>`,
R={sborshchik:'search',ispolnitel:'tool',mekhanik:'rocket',razvedchik:'world',proveryayushchiy:'eye',opus:'brain'},
T={sonnet:['Sonnet','sey'],opus:['Opus','zhdet'],haiku:['Haiku','da']},
CH={idet:['идёт','sey'],got:['готово','da'],zhd:['в очереди','']},
PO=/^\s*(по[\s-]+ходу|попутно|заодно)(\s+-|\s*[:：—–―])\s*/i,
V=Ls(M.vehi??M.shagi).map(v=>{v=v.map?{n:v[0],s:v[1],it:v[2],pr:v[3]}:v;return PO.test(v.n)||v.po?{...v,po:1,n:String(v.n??'').replace(PO,''),pr:v.s=='da'&&v.pr&&/^(string|number)$/.test(typeof v.pr)?String(v.pr).trim():''}:v}),BY=Array.isArray(M.bylo)&&typeof M.bylo[0]=='string'?[M.bylo]:Ls(M.bylo),
PH=V.filter(v=>v.po),PE=PH.filter(v=>!v.pr),NL=(a=>V.map(v=>v.po?'+'+ ++a[1]:''+ ++a[0]))([0,0]),PI=d('po',ic('corner-down-right')+'по ходу'),
nS=V.filter(v=>v.s=='sey').length,vs=V.find(v=>v.s=='sey'),sh=Ls(vs?.shagi);
let st=sh.findIndex(x=>x.s!='da');if(st<0)st=sh.length-1;
const vy=(b,t,f)=>{let r=b.r;if(!r){r=b.r=D.createElement('textarea');r.className='rn';r.readOnly=1;r.oncopy=()=>f('Скопировано ✓ — вставь (⌘V)',1);b.after(r)}r.value=t;r.focus();r.select();f('Выделено — нажми ⌘C',1)},
lc=l=>l?.map?l:l?.big?['','',l]:[l?.rol,l?.model,l?.chto||l?.tekst||'',l?.status,l?.resurs],
row=([r,m,t,s,z])=>{const b=T[m],c=CH[s];
return d('l',ic(R[r]||'user')+(b?`<b class="${b[1]}" title="${b[0]}">${b[0][0]}</b>`:'')+`<span>${e(t)}${z?`<small>${ic('lock')}${e(z)}</small>`:''}</span>`+(c?`<small class="${c[1]}">${c[0]}</small>`:''))},
hw=(o,k)=>Object.hasOwn(o,String(k))&&o[k],
lr=l=>{if(l?.map&&l[0]){const m=String(l[1]??'').toLowerCase();if(!hw(T,m)&&!(hw(R,l[0])&&l.length>3))return row(['','',l[0]+': '+l[1],l[2],l[3]]);if(hw(T,m))l=[l[0],m,...l.slice(2)]}return row(lc(l))},
SS={got:['circle-check','готово','da'],idet:['circle-dot','идёт','sey'],zhdet:['clock','ждёт тебя','zhdet'],err:['alert-circle','ошибка','no'],zhd:['circle','в очереди','q']},
RW={sborshchik:'собирает',ispolnitel:'делает',mekhanik:'запускает',razvedchik:'разведка',proveryayushchiy:'проверяет',opus:'главный',dizayner:'дизайн'},
lt=l=>{if(l&&!l.map&&typeof l=='object'&&l.t==null&&!(l.rol||l.model)&&['kto','k','ya','n','s','st','chto','tekst'].some(k=>l[k]!=null)){const q=hw({idet:'idet',da:'got',got:'got',q:'zhd',zhd:'zhd',zhdet:'zhdet',no:'err',err:'err'},l.s??l.status)||'',h=String((l.kto??l.k??(l.ya?l.n:''))||''),ch=l.ya&&!/^\s*я(?![а-яё])/i.test(h)?'Я'+(h?' · '+h:''):h,c=ch||l.n||'',x=[l.st,c==l.n?'':l.n,l.chto??l.tekst,q?'':l.s??l.status].filter(x=>x!=null&&x!=='').join(' — '),r=lt(c?[c,x]:[x]);if(ch&&!r.c&&r.dt)r.c=ch,r.t=r.dt,r.dt='';if(q)r.k=q;if(l.d!=null)r.v=String(l.d);if(l.resurs)r.tip+=' · '+l.resurs;return r}const o=l&&!l.map&&typeof l=='object',n=o&&['kto','ya','t','s','d'].some(k=>l[k]!=null),a=n?[]:o?[l.rol,l.model,l.chto||l.tekst,l.status,l.resurs]:l?.map?l:String(l??'').split(/:\s(.*)/s),u=!n&&(o||hw(T,String(a[1]??'').toLowerCase())||hw(R,a[0])&&a.length>3),[r,m,s0,s,z]=n?['','',l.t,hw({da:'got',q:'zhd',no:'err'},l.s)||l.s,l.resurs]:u?a:['','',a[0],a[2],a[3]],x=u||n?'':String(a[1]??''),
k=hw(SS,s)?s:/^\s*жд[её]т\s+(тебя|Яна|тво)/i.test(x)?'zhdet':/^\s*(ошибк|упал|завис|висит|сбой)/i.test(x)?'err':/^\s*(готов[оаы]?|сделан[оаы]?)(?![а-яё])(?!\s+к\s+\d)/i.test(x)?'got':/^\s*(ид[её]т|делает|работает|гоняет|собирает|правит|проверяет|чинит|чиню)(?![а-яё])/i.test(x)?'idet':/^\s*(в очереди|следом|в конце|потом|после|позже|жд[её]т)(?![а-яё])/i.test(x)?'zhd':'',
p=x.match(/(\d+)\s*(?:\/|из)\s*(\d+)(\s*мин[а-яё]*\.?)?/i),sm=x.match(/^\s*(?:готов[оаы]?|сделан[оаы]?|ид[её]т|в очереди|жд[её]т\s+(?:тебя|Яна))(?![а-яё])[\s:,—-]*/i),sp=sm?sm[0].length:-1,P=p&&(p[3]||p.index<=sp&&!/^\s*[а-яёa-z]/i.test(x.slice(p.index+p[0].length)))?p:null,
dt=x.replace(/^\s*(готов[оаы]?|сделан[оаы]?|ид[её]т|в очереди|жд[её]т\s+(тебя|Яна))(?![а-яё])[\s:,—-]*/i,'').replace(P?.[0]||'',' ').replace(/\s{2,}/g,' ').replace(/^[\s,;:—()-]+|[\s,;:—()-]+$/g,''),
w=String(s0??'').trim().match(/^(.*?)\s*\(([^()]*)\)$/),t=w?.[1]?w[1]:String(s0??'').trim(),Y=/^\s*я(?![а-яё])/i,
S=hw(SS,k),b=hw(T,String(m??'').toLowerCase()),v=n?String(l.d??'').trim():P?P[1]+(k=='got'||!P[3]?'/':' из ')+P[2]+(P[3]?' мин':''):'',
ya=n?!!l.ya:r=='opus'||!u&&Y.test(t),g=!u&&!n&&dt&&(ya||hw(T,t.toLowerCase())),
c=g?ya?t:hw(T,t.toLowerCase())[0]:n?String(l.kto??'').trim():u&&b?b[0]:'';
return{k,t:g?dt:t,c:ya&&!Y.test(c)?'Я'+(c?' · '+c:''):c,me:!!ya,v,dt:g?'':dt,tip:[g?dt:t,u&&hw(RW,r)&&RW[r],w?.[1]&&w[2],g?'':dt,S&&S[1],b&&b[0],z].filter(Boolean).join(' · ')}},
pu=()=>{const H=Ls(M.lyudi).map(lt).filter(x=>x.t),hs=H.filter(x=>!x.me),CL={got:'dn',idet:'ru',zhdet:'wa',err:'bd',zhd:'qd'},WD={got:'готово',idet:'идёт',zhdet:'ждёт тебя',err:'с ошибкой',zhd:'в очереди'},KK=Object.keys(WD),
rk=x=>{const i=['idet','zhdet','err'].indexOf(x.k);return i<0?9:i},
RA=H.filter(x=>x.me||rk(x)<9).sort((a,b)=>rk(a)-rk(b)),RQ=H.filter(x=>!x.me&&(x.k=='zhd'||!x.k)),RD=H.filter(x=>!x.me&&x.k=='got'),
hp=x=>{const f=x.k=='zhd'||!x.k&&!x.me,pl=x.k&&(x.k!='got'||x.me)?hw(SS,x.k)[1]+(x.v?' · '+e(x.v):''):'';
return`<div class="hp ${CL[x.k]||'qd'}${x.me?' me':''}${x.c?'':' xc'}${pl?'':' xp'}${f?'':' fu'}" title="${e(x.tip)}"><i class=mk></i>${x.c?`<b class="cp${x.me?' me':''}">${e(x.c)}</b>`:''}<div class=tn>${e(x.t)}${x.dt?`<small> — ${e(x.dt)}</small>`:''}</div>${pl?`<b class=ps>${pl}</b>`:''}</div>`},
nu=s=>{const m=String(s??'').trim().match(/^([≈~]?\s*\d+(?:[.,]\d+)?)(?:\s+(.+))?$/);return m?[m[1].replace(/\s+/g,''),m[2]||'мин']:[String(s??'').trim(),'']},
mi=s=>{let m=0,f=0;String(s??'').replace(/(\d+(?:[.,]\d+)?)\s*(ч(?:ас[а-яё]*)?|мин[а-яё]*|м)(?![а-яё])/gi,(_,n,u)=>{f=1;n=+n.replace(',','.');m+=/^ч/i.test(u)?n*60:n});return f?m:-1},
nt=(l,s,al)=>{const[v,u]=al?[String(s),'']:nu(s);return s?`<div class="nt${al?' al':''}${String(s).trim().length>32?' dl':''}">${al?ic('alarm'):''}<small>${l}</small><b>${e(v)}${u?`<small>${e(u)}</small>`:''}</b></div>`:''},
I=String(M.idet??'').trim(),O=String(M.ostalos??'').trim(),W=String(M.prosnus??'').trim(),a=mi(I),z=mi(O),qi=I.split(/\s+/).length,
cs=KK.map(k=>[k,hs.filter(x=>x.k==k).length]).filter(x=>x[1]),sg=KK.concat('').flatMap(k=>hs.filter(x=>x.k==k||!k&&!hw(WD,x.k)).map(x=>`<i class="${CL[x.k]||'qd'}"></i>`)).join(''),
ct=cs.map(([k,c])=>c+' '+WD[k]).join(', '),
q=RQ.length%2==0;
return(I||O||W?d('ns',nt('идёт',I)+nt('осталось',O)+nt('проснусь',W,1)):'')+(a>=0&&z>=0&&a+z>0?`<div class=pb role=img aria-label="${e('прошло '+I+', осталось '+O)}"><i style="flex:${a}"></i><i style="flex:${z}"></i></div>`:'')+
(hs.length?`<div class=cx><div class=tx><div>Помощники${cs.length?': '+cs.map(([k,c])=>`<b class="${CL[k]}">${c} ${WD[k]}</b>`).join(' · '):''}</div><b class=lf>осталось ${hs.length-hs.filter(x=>x.k=='got').length} из ${hs.length}</b></div><div class=sq role=img aria-label="${e(ct)}">${sg}</div></div>`:'')+
(H.length?d('hl',RA.concat(RQ).map(hp).join('')+(RD.length?`<div class="hp dn${q?' fu':''}" title="${e(RD.map(x=>x.tip).join('\n'))}"><div class=tn><b>готово <i class=ck>✓</i> ${RD.length}</b> — ${RD.map(x=>e(x.t)+(x.v?` (${e(x.v)})`:'')).join(', ')}</div></div>`:'')):'')+
(I?qi>5||qi>3&&!/\d/.test(I)?d('er','«идёт» — сколько идёт: «40 мин»; что делаешь — строкой в lyudi'):'':d('er','пульс без «идёт» — idet: сколько идёт, «40 мин»'))+(O?'':d('er','пульс без «осталось» — ostalos: сколько осталось, «≈10 мин»'))+(W?'':d('er','пульс без будильника — prosnus: ЧЧ:ММ'))},
card=()=>{const x=sh[st],K=x?.knopka;
return d('tp',d('tt',(vs.po?PI:'')+e(vs.n)+`<small>${e(x?.n||'делаю')}</small>`)+(sh.length>1?d('pn',sh.map((y,i)=>`<button data-a=s data-i=${i}${i==st?' class=bn':''}>${y.s=='da'?'✓':i+1}</button>`).join('')):''))+
d('sb',ln('flag',vs.it)+(x?(x.opus?row(['opus','opus',x.opus]):'')+(x.lyudi||[]).map(lr).join('')+ln('arrows-split',x.res)+ln('arrow-right',x.dalshe)+(K?bt('k','player-play',N[st]||tk(K)||'Делай',tk(K,'prompt')||tk(K)||'делай',N[st]):''):''))},
nd=(v,i)=>{const c=`<b class="c ${v==vs?'sey':''}">${ic({da:'check',sey:'circle-dot',zhdet:'hand-stop'}[v.s]||(i==V.length-1?'flag':''))}</b>`;
return v==vs?d('u w',c+d('cd',card())):d('u '+(v.s||''),c+d('pl',d('h',(v.po?PI:'')+e(v.n))+d('x',e(v.it)+(v.po?v.pr?d('pr da',ic('circle-check')+`<span title="${e(v.pr)}">проверено: ${e(v.pr)}</span>`):v.s=='da'?d('pr zhdet',ic('clipboard-list')+'<span>в проверку</span>'):'':''))))},
dl=ln('arrow-right',M.dalshe),C=tk(o.zapustit),P=tk(o.kopirovat),KD=o.kuda||o.kopirovat?.kuda,KB=Ls(o.knopki||o.knopka),SM=String(o.smotri??'').trim(),NC=/^нечего/i.test(SM),
OG=(v=>{if(!o||!v)return'';if(typeof v=='string')v=/^\s*(ты\s+не\s+просил|предлагаю)(?![а-яё])/i.test(v)?{predlagayu:v}:{slova:v};const w=typeof v=='object'&&!v.map?v:{},s=String(w.slova??'').trim().replace(/^[«"“„]+|[»"”“]+$/g,'').trim(),t=String(w.predlagayu??'').trim(),p=t.replace(/^\s*(ты\s+не\s+просил(?![а-яё])[\s,.:;—–-]*)?(предлагаю(?![а-яё]))?[\s,.:;—–-]*/i,'')||t,n=x=>x.split(/\s+/).filter(y=>/[\p{L}\p{N}]/u.test(y)).length;return s&&p||!s&&!p?d('er','otkuda — нужно одно: slova (слова Яна, с которых началось) или predlagayu (что нашёл сам)'):s?n(s)>16?d('er','otkuda.slova — '+n(s)+' слов, до 16: оставь слова Яна, с которых началось'):ln('quote','твои слова: «'+s+'»','og'):n(p)>12?d('er','otkuda.predlagayu — '+n(p)+' слов, до 12: что нашёл сам, коротко'):ln('bulb','ты не просил — предлагаю: '+p,'og')})(o.otkuda),
sw=SM?d('ln sw'+(NC?' nc':''),ic('eye')+`<span>${NC?e(SM.replace(/^нечего(\s+смотреть)?/i,'смотреть нечего')):`<b>Смотри:</b> ${e(SM)}`}</span>`):KB.length?d('er','не сказано, что смотреть: где на странице и было → стало (поле smotri)'):'',
ot=o?d('ot',ln('user','от тебя')+sw+d('ch',e(o.chto||o.tekst||o.vopros))+OG+(C?d('kop',d('km',e(C))+bt('run','player-play','Запустить','запускай: '+C)):'')+
(P?/^\s*(\.?\/|~\/|(sh|bash|zsh|npm|npx|node|python3?|git|gh|cd|brew|curl|make|open|cp|mv|rm)\s)/.test(P)?d('er','Это команда: её кладут в zapustit, не в kopirovat'):d('kop',d('fr',e(P))+bt('kop','corner-down-left','В поле ввода',P)+ln('arrow-right',KD&&(/этот чат/i.test(KD)?'встанет в поле ввода — отправь Enter':'встанет в поле ввода; '+KD+' — здесь ⌘A ⌘X, там ⌘V'))):'')+KB.map(k=>tk(k)?bt('kn','',tk(k),k.prompt||!KB[1]&&o.prompt||tk(k)):d('er','knopka без надписи')).join('')+dl):d('ot da',d('ch',ic('circle-check')+' От тебя ничего')+dl);
const PY=M.priyomka,PV=[['rabotaet','Работает'],['nravitsya','Нравится'],['novyj','Глазами нового'],['luchshe','Лучше, чем просили'],['slaboe','Слабое место'],['kostyl','Не костыль'],['vezde','Везде'],['ne_proveril','Не проверял']].map(([k,t])=>[k,t,String(PY?.[k]??'').trim()]),PM=PV.filter(x=>x[0]!='ne_proveril'&&!x[2]).map(x=>x[1]).join(', '),
pk=PY?d('pk',ln('clipboard-check','Моя приёмка')+PV.filter(x=>x[2]).map(([k,t,v])=>d('pq'+(k=='slaboe'?' sl':''),`<b>${t}</b><span>${e(v)}</span>`)).join('')+(PM?d('er','в приёмке нет: '+PM):'')):SM&&!NC?d('er','нет приёмки: что сам проверил, нравится ли, слабое место, не костыль, везде, глазами нового, лучше, чем просили (поле priyomka)'):'';
const mn=M.mini,zc=Z?'':' no',zt=Z?e(Z):'Задача Яна не записана — поле zadacha',
tg=x=>`<button class=tg data-a=m aria-expanded=${x}>${x?'Свернуть':'Весь маршрут'}${ic('chevron-'+(x?'up':'down'))}</button>`,
ec=PE.length&&(V.every(v=>v.s=='da')||V.some(v=>!v.po&&v.s=='da'&&/^\s*проверено/i.test(v.n))),
er=(nS>1?d('er',`вех «делаю»: ${nS} — оставь одну`):'')+(ec?d('er','по ходу не проверено: '+PE.map(v=>`«${e(v.n)}»`).join(', ')+' — проверь и впиши, чем проверено (pr)'):''),
F=d('zh',ln('target','задача')+d('zd'+zc,zt)+ln('corner-down-right',M.podzadacha&&'подзадача: '+M.podzadacha)+(M.blizko||M.zeleno!=null?d('ln bl',(M.zeleno==null?'':`<span class="zn ${M.zeleno?'da':'no'}">${ic(M.zeleno?'check':'x')}</span>`)+`<span>${e(M.blizko)}</span>`):'')+(PH.length?ln('clipboard-list',`в проверку: ${V.length-PH.length} по плану · ${PH.length} по ходу, проверено ${PH.length-PE.length}`):''))+(BY.length?d('bs',BY.slice(0,2).map(([b,s])=>`<span>было</span><span>${e(b)}</span><span>стало</span><span>${e(s)}</span>`).join('')):'')+er+(V.length?d('pt',`<svg class=sv></svg>`+V.map(nd).join('')):'')+ln('tool',M.seychas&&'сейчас: '+M.seychas),
ci=vs?V.indexOf(vs):V.findIndex(v=>v.s=='zhdet'),cu=V[ci],nz=V.filter(v=>v.s=='da').length,fin=V.length>0&&nz==V.length,cn=ci<0?V.findIndex(v=>!v.s):ci,
pd=V.findLastIndex((v,i)=>v.s=='da'&&i<(cn<0?V.length:cn)),nx=V.findIndex((v,i)=>!v.s&&i>cn),r=V.findIndex(v=>v.s!='da'),fa=(r<0?V.length:r)-1,
gm=w=>{const f=w&&fa>1&&w/(V.length+2)<26?fa:0,s=f&&f-1,c=w?w/(V.length+2-s):99,h=(ci+1-s+.5)*c;
return[f,c<24?Math.max(5,Math.min(14,~~(c-6))):Math.min(24,~~(c-8)),Math.ceil(19/c),ci<0||!w?0:h<22?~~(22-h):w-h<32?~~(w-h-32):0,c]},
sk=w=>{const[f,z,m,x,c]=gm(w),kp=V.slice(0,f).filter(v=>v.po).length,lp=f-kp,lb=k=>k==ci+1||k%m==0&&Math.abs(k-ci-1)>=m,U=[['da','player-play','','старт'],...f?[['da','check',(lp?lp>1?'1–'+lp:'1':'')+(kp?(lp?'<br>+':'+1–+')+kp:''),V.slice(0,f).map(v=>(v.po?'по ходу: ':'')+v.n).join('\n')]]:[],...V.slice(f).map((v,i)=>[e(v.s),{da:'check',sey:'circle-dot',zhdet:'player-pause'}[v.s],lb(i+f+1)?NL[i+f]:'',(v.po?'по ходу: ':'')+v.n,i+f==ci,v.po]),[fin?'da':'','flag','','цель']];
return`<div class="qs${ci<0?' np':''}${z<16?' sm':''}" data-k=${[f,z,m,x]} style="--n:${U.length};--z:${z}px;--g:${z<16?1:2}px">`+U.map(([s,i,n,t,p,q])=>`<div class="qu ${s}${q?' p':''}" title="${e(t)}">${p?`<div class=qp${x?` style="left:calc(50% + ${x}px)"`:''}>ты здесь</div>`:''}${d('c',i?ic(i):'')}${d('qm',n)}</div>`).join('')+'</div>'},
tl=(c,i,t,n,x)=>d('qt '+c,`<small>${ic(i)}${t}</small>`+(n?`<b>${e(n)}</b>`:'')+(x?d('qx',e(x)):'')),
pl=M.puls&&d('mc pu',d('mt',ic('activity')+`<span${zc&&' class=no'} title="${e(Z)}">${zt}</span>`)+pu()),
PJ=ec?PE:PH.filter(v=>v.s=='da'&&!v.pr),mc=mn&&d('mc',d('mt',ic('target')+`<span${zc&&' class=no'} title="${Z?e(Z):zt}">${zt}</span>`+(V.length?`<b class=mn>${nz}<small>/${V.length}</small></b>`:'')+(PH.length?d('po',ic('corner-down-right')+`по ходу ${PH.length}`+(PJ.length?` · в проверку ${PJ.length}`:'')):''))+(V.length?sk((mr.clientWidth||28)-28)+er+d('q3',fin?tl('da','circle-check',`готово: все ${nz} частей`):(pd<0?tl('','check','пока ничего не сделано'):tl('da','check','сделано · '+NL[pd],V[pd].n,V[pd].it))+
(cu?cu.s=='sey'?tl('sey','circle-dot','сейчас · '+NL[ci],cu.n,sh.length?`шаг ${st+1} из ${sh.length}${sh[st].n?' — '+sh[st].n:''}`:M.seychas||cu.it):tl('zhdet','player-pause','ждёт тебя · '+NL[ci],cu.n,cu.it):cn<0?'':tl('','arrow-right','дальше · '+NL[cn],V[cn].n))+
(nx<0?tl('','arrow-right','дальше · цель'):tl('','arrow-right','дальше · '+NL[nx],V[nx].n,V.length-nx-1?`потом ещё ${V.length-nx-1} и цель`:'потом цель'))):'')+tg(!1)),
MS=`
.mc{grid-template-columns:minmax(0,1fr) auto;gap:10px 8px;padding:12px 14px;line-height:1.35}
.qs,.q3,.mc>.er{grid-column:1/-1}
.mc>.tg{grid-area:1/2}
.mc .mt{font-size:14px}
.mc .mt i{font-size:16px;color:var(--text-secondary)}
.mc .no{white-space:normal}
.mn{flex:none;font-size:15px}
.mn small{font-size:12px;font-weight:400;color:var(--text-secondary)}
.qs{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));padding-top:20px}
.qu{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px}
.qs.np{padding-top:0}
.qu::after{content:"";position:absolute;top:calc(var(--z)/2 - .75px);left:calc(50% + var(--z)/2 + var(--g));right:calc(-50% + var(--z)/2 + var(--g));border-top:1.5px dashed var(--border-strong)}
.qu.da::after{top:calc(var(--z)/2 - 1px);border-top:2px solid var(--text-success)}
.qu:last-child::after{display:none}
.mc .c{width:var(--z);height:var(--z);overflow:hidden;font-size:calc(var(--z)*.55)}
.qs.sm .c i{display:none}
.qs.sm .c{border-style:solid}
.qs.sm .da .c,.qs.sm .sey .c,.qs.sm .zhdet .c{background:var(--c);border-color:var(--c)}
.qu.sey .c,.qu.zhdet .c{border-width:2px;outline:3px solid var(--b)}
.qm{font-size:11px;font-weight:400;line-height:14px;white-space:nowrap;color:var(--text-muted)}
.qu.sey .qm,.qu.zhdet .qm{font-weight:500;color:var(--c)}
.qp{position:absolute;top:-20px;left:50%;transform:translateX(-50%);padding:0 7px;border-radius:999px;white-space:nowrap;font-size:11px;line-height:16px;background:var(--b);color:var(--c);border:.5px solid var(--r)}
.q3{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr) minmax(0,1fr);gap:8px}
.qt{display:grid;gap:2px;align-content:start;min-width:0;padding:8px 10px;border-radius:10px;overflow-wrap:anywhere;border:.5px var(--d,dashed) var(--r,var(--border-strong));background:var(--b,none);color:var(--c,var(--text-secondary))}
.qt:only-child{grid-column:1/-1}
.qt.sey,.qt.zhdet{border-width:1.5px}
.qt:only-child small{font-size:13px;font-weight:500}
.qt small{display:flex;align-items:center;gap:4px;font-size:11px;white-space:nowrap}
.qt b,.qx{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}
.qt b{font-weight:500;color:var(--c,var(--text-primary))}
.qx{font-size:12px;-webkit-line-clamp:1}
.sey>.qx,.zhdet>.qx{-webkit-line-clamp:2}
@media(max-width:520px){
.mc{grid-template-columns:minmax(0,1fr)}
.mc>.tg{grid-area:auto/1/auto/-1;justify-self:end}
.q3{grid-template-columns:minmax(0,1fr)}
.qt:not(.sey):not(.zhdet){display:flex;align-items:center;gap:8px;padding:6px 10px}
.qt:not(.sey):not(.zhdet)>.qx{display:none}
.qt:not(.sey):not(.zhdet)>b{-webkit-line-clamp:1}
}`,
PS=`
.po{display:flex;flex:none;align-items:center;gap:3px;width:max-content;padding:0 7px;border-radius:999px;font-size:11px;font-weight:400;line-height:16px;background:var(--surface-2);color:var(--text-secondary);border:.5px solid var(--border-strong)}
.po i{margin:0;font-size:12px}
.h>.po,.tt>.po{margin-bottom:4px}
.pr{display:flex;gap:5px;margin-top:5px;padding:3px 7px;border-radius:6px;background:var(--surface-2);color:var(--c)}
.pr.zhdet{background:var(--b)}
.pr i{flex:none;margin-top:2px}
.qu.p .c{border-radius:min(7px,calc(var(--z)*.3))}
.mc:not(.pu) .mt>span{white-space:normal}
.pr span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
@media(max-width:520px){.mt{flex-wrap:wrap;row-gap:4px}.mt>span{flex-basis:60%}.mt>.po{margin-left:24px}}`;
const PZ=`
.pu{container-type:inline-size;gap:6px;padding:8px 10px 10px;line-height:17px}
.pu .mt{align-items:flex-start;gap:7px;font-size:14px;line-height:19px}
.pu .mt i{margin-top:2px;font-size:17px}
.pu .mt span{overflow:visible;text-overflow:clip;white-space:normal;overflow-wrap:anywhere}
.ns{display:flex;flex-wrap:wrap;gap:5px}
.nt{flex:1 1 auto;display:flex;align-items:baseline;justify-content:center;gap:6px;min-width:0;min-height:32px;padding:6px 10px;border-radius:9px;white-space:nowrap;background:var(--surface-2);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 70%,transparent)}
.nt small{font-size:12.5px;line-height:16px;color:var(--text-muted)}
.nt b{font-size:16px;line-height:20px;font-weight:650;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.nt b small{margin-left:3px;font-size:12px;line-height:1;font-weight:500;letter-spacing:0;color:var(--text-secondary)}
.nt i{align-self:center;font-size:14px;color:var(--text-accent)}
.nt.al{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--fill-accent) 55%,transparent)}
.nt.al b{color:var(--text-accent)}
.nt.dl{white-space:normal;justify-content:flex-start;text-align:left}
.nt.dl b{font-size:14px;line-height:19px;font-weight:550}
.nt b{white-space:normal;overflow-wrap:anywhere}
.pb{display:flex;gap:2px;height:4px;margin-top:-1px;border-radius:2px;overflow:hidden;background:color-mix(in srgb,var(--text-muted) 18%,transparent)}
.pb i{display:block;height:100%;min-width:0;background:var(--fill-accent)}
.pb i:last-child{background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--fill-accent) 50%,transparent) 0 3px,transparent 3px 6px)}
.cx{display:grid;gap:4px;margin-top:2px}
.tx{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 12px;font-size:12px;line-height:16px;color:var(--text-secondary)}
.tx b{font-weight:600;white-space:nowrap}
.tx .lf{font-weight:500;color:var(--text-primary)}
.tx .dn{color:var(--text-success)}
.tx .ru{color:var(--text-accent)}
.tx .wa{color:var(--text-warning)}
.tx .bd{color:var(--text-danger)}
.sq{display:flex;gap:3px;height:4px}
.sq i{flex:1 1 0;min-width:0;border:1px solid transparent;border-radius:2px}
.sq .dn{background:var(--text-success)}
.sq .ru{background:var(--fill-accent)}
.sq .wa{background:var(--text-warning)}
.sq .bd{background:var(--text-danger)}
.sq .qd{border-style:dashed;border-color:var(--text-muted)}
@container (max-width:280px){.tx{font-size:11px}}
.hl{display:grid;grid-template-columns:minmax(0,1fr);gap:4px}
.hp{display:flex;align-items:center;gap:7px;min-width:0;min-height:32px;padding:6px 10px;border-radius:8px;font-size:12.5px;line-height:16px;background:var(--surface-2);border:1px solid color-mix(in srgb,var(--border-strong) 80%,transparent)}
.mk{position:relative;flex:none;width:12px;height:12px;border-radius:50%}
.cp{flex:none;max-width:14em;overflow:hidden;text-overflow:ellipsis;padding:0 6px;border-radius:7px;font-size:10.5px;line-height:16px;font-weight:600;white-space:nowrap;color:var(--text-secondary);background:var(--surface-1);border:1px solid var(--border-strong)}
.cp.me{background:var(--text-primary);color:var(--surface-2);border-color:transparent}
.tn{flex:1;min-width:0;overflow-wrap:anywhere;font-weight:500;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}
.tn small{font-size:inherit;font-weight:400;color:var(--text-secondary)}
.ps{flex:none;padding:0 8px;border-radius:9px;font-size:11.5px;line-height:18px;font-weight:600;white-space:nowrap;color:var(--text-secondary)}
.hp.ru{box-shadow:inset 3px 0 0 var(--fill-accent)}
.hp.ru .mk::before{content:"";position:absolute;inset:2px;border-radius:50%;background:var(--fill-accent);animation:pu 1.6s ease-out -.6s infinite}
.hp.ru .mk::after{content:"";position:absolute;inset:2.5px;border-radius:50%;background:var(--fill-accent)}
.hp.ru .ps{background:var(--fill-accent);color:var(--on-accent)}
.hp.wa{box-shadow:inset 3px 0 0 var(--text-warning)}
.hp.wa .mk{border:2px solid var(--text-warning)}
.hp.wa .ps{background:var(--bg-warning);color:var(--text-warning)}
.hp.bd{box-shadow:inset 3px 0 0 var(--text-danger)}
.hp.bd .mk{border:2px solid var(--text-danger)}
.hp.bd .ps{background:var(--bg-danger);color:var(--text-danger)}
.hp.ok .mk{border:2px solid var(--text-success)}
.hp.ok .ps{color:var(--text-success)}
.hp.qd{background:none;border:1px dashed var(--text-muted)}
.hp.qd .mk{border:1.5px dashed var(--text-muted)}
.hp.qd .tn{font-weight:400;color:var(--text-secondary)}
.hp.qd .ps{padding:0}
.hp.dn{display:block;background:none}
.hp.dn .tn{display:block;overflow:visible;font-weight:400;color:var(--text-secondary)}
.hp.dn .tn b{font-weight:600;color:var(--text-primary)}
.ck{font-style:normal;font-weight:700;color:var(--text-success)}
@keyframes pu{0%{transform:scale(.7);opacity:.6}100%{transform:scale(2);opacity:0}}
@media(prefers-reduced-motion:reduce){.hp.ru .mk::before{animation:none;opacity:.25;transform:scale(1.7)}}
@container (min-width:461px){.hl{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)}.hl .fu{grid-column:1/-1}}
@container (max-width:460px){
.hp:not(.dn){display:grid;grid-template-columns:12px auto minmax(0,1fr) auto;align-items:center;gap:2px 7px}
.hp:not(.dn) .cp{grid-column:2;grid-row:1}
.hp:not(.dn) .ps{grid-column:4;grid-row:1}
.hp:not(.dn) .tn{grid-column:1/-1;grid-row:2;padding-left:19px}
.hp.xc:not(.dn) .tn{grid-column:2/4;grid-row:1;padding-left:0}
.hp.xc.xp:not(.dn) .tn{grid-column:2/-1}
}`;
mr.innerHTML=`<style>
#mr{display:grid;gap:20px;font-size:13px;line-height:1.4}
#mr *{box-sizing:border-box}
.ln{display:flex;gap:6px;color:var(--text-secondary)}
.ln i{margin-top:2px}
.zh{display:grid;gap:6px}
.zd{font-size:21px;font-weight:500;line-height:1.3}
.bl{font-size:15px}
.c,.zn,.l b{display:grid;place-items:center;border-radius:50%;background:var(--b,var(--surface-2));color:var(--c,var(--text-muted))}
.zn{width:22px;height:22px;flex:none}
.bs{display:grid;grid-template-columns:42px 1fr;gap:4px 10px;color:var(--text-secondary)}
.bs>:nth-child(odd){font-size:12px;color:var(--text-muted)}
.pt{position:relative;display:grid;grid-template-columns:repeat(var(--k,3),1fr);gap:24px 12px;padding:0 14px}
.sv{position:absolute;left:0;top:0;overflow:visible;pointer-events:none;fill:none;stroke:var(--border-strong);stroke-width:2;stroke-dasharray:5 4}
.sp{stroke:var(--text-success);stroke-dasharray:0}
.u{position:relative;z-index:1;display:grid;grid-template:subgrid/minmax(0,1fr);row-gap:7px;justify-items:center;min-width:0}
.c{width:30px;height:30px;font-size:15px;border:1.5px var(--d,dashed) var(--r,var(--border-strong))}
.pl{grid-row:2/span 2;width:100%;padding:7px 9px;display:grid;grid-template:subgrid/minmax(0,1fr);border:1px var(--d,dashed) var(--r,var(--border-strong));border-radius:8px;background:var(--b,none);color:var(--c,var(--text-muted))}
.h,.x{min-width:0;overflow-wrap:break-word}
.h{font-weight:500;line-height:18px}
.x{margin-top:3px;font-size:12px;line-height:17px}
.x:empty{display:none}
.pn button,.tg{cursor:pointer;height:20px;padding:0 8px;line-height:1;font-size:11px;border-radius:10px}
.w{display:flex;align-items:start;gap:10px}
.w .c{margin-top:9px;flex:none}
.cd{flex:1;min-width:0;display:grid;grid-template-columns:minmax(0,1fr);gap:9px;padding:12px 14px;border:2px solid var(--border-accent);border-radius:12px;background:var(--surface-2)}
.tp{display:flex;gap:10px}
.tt{flex:1;font-size:16px;font-weight:500;line-height:1.3;color:var(--text-accent)}
.tt small{display:block;font-weight:400}
.pn{display:flex;flex-wrap:wrap;justify-content:end;gap:4px;max-width:60%}
.pn button{min-width:28px;height:28px;border-radius:14px;font-size:12px}
.sb{display:grid;grid-template-columns:minmax(0,1fr);gap:7px}
.l{display:flex;gap:6px;align-items:start;padding:6px 8px;border-radius:8px;background:var(--surface-1)}
.l>i{font-size:15px;margin-top:1px}
.l>span{flex:1;min-width:0}
.l b{flex:none;width:18px;height:18px;font-size:10.5px}
.l span small{display:inline-flex;gap:3px;margin-left:6px;padding:0 6px;border-radius:9px;border:.5px solid var(--border-strong);color:var(--text-secondary);white-space:nowrap}
.l>small{padding:1px 8px;border-radius:10px;white-space:nowrap;background:var(--b,none);color:var(--c,var(--text-muted))}
.bn{cursor:pointer;display:inline-flex;gap:6px;align-items:center;justify-self:start;padding:0 18px;background:var(--fill-accent);color:var(--on-accent);border-color:transparent}
.bn.ok{background:var(--fill-success);color:var(--on-success)}
.ot{display:grid;gap:10px;justify-items:start;padding:14px 16px;border:2px solid var(--border-accent);border-radius:12px}
.ot.da{border:0;background:var(--b);color:var(--c)}
.ch{font-size:16px;font-weight:500}
.sw{font-size:14px;color:var(--text-primary)}
.sw i{margin-top:1px;font-size:16px;color:var(--text-accent)}
.sw b{font-weight:500;color:var(--text-accent)}
.sw.nc,.sw.nc i{color:var(--text-muted)}${OG?'.og{margin:14px 0 8px;max-width:100%}.og span{overflow-wrap:anywhere}':''}
.kop{display:grid;gap:8px;justify-self:stretch}
.fr,.km,.er{padding:10px 12px;border-radius:var(--radius);overflow-wrap:anywhere;background:var(--surface-1);border:.5px solid var(--border-strong)}
.km{font:13px/1.45 var(--font-mono)}
.rn{width:100%;min-height:56px}
.rn:focus-visible{outline-offset:-2px}
.er{background:var(--bg-danger);color:var(--text-danger);border:0;font-weight:500}
${['da:success','sey:accent','zhdet:warning'].map(x=>{const[k,t]=x.split(':');return`.${k}{--c:var(--text-${t});--b:var(--bg-${t});--r:var(--border-${t});--d:solid}`}).join('\n')}
.no{--c:var(--text-danger);--b:var(--bg-danger);color:var(--c)}
.mc{display:grid;gap:6px;padding:10px 14px;border-radius:12px;background:var(--surface-1);box-shadow:inset 0 0 0 .5px var(--border-strong);line-height:18px}
.mc>*{min-width:0}
.mc span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pu .ln span{white-space:normal}
.pu .mt i{color:var(--text-accent)}
.pu .l{background:var(--surface-2)}
.mt{display:flex;gap:8px;align-items:center;font-size:15px;font-weight:500}
.tg{display:inline-flex;align-items:center;gap:4px;flex:none;height:28px;margin-left:auto;padding:0 8px 0 12px;font-size:12px;border:.5px solid var(--border-accent);border-radius:14px;white-space:nowrap;background:var(--bg-accent);color:var(--text-accent)}
.tg i{margin:0;font-size:14px}
.tg:focus-visible{outline-offset:-2px}
.bx{align-items:center}
.bx i{margin:0}
.sg .tg{margin-left:8px}
.sg{display:flex;gap:3px}
.sg>i{flex:1;height:6px;border-radius:3px;background:var(--c,var(--border-strong))}
.sg .sey{flex:2}
.ln.sey{color:var(--text-accent)}
.pk{display:grid;gap:4px;padding:2px 0 2px 12px;border-left:2px solid var(--border-strong);container-type:inline-size}
.pk>.ln{font-weight:500}
.pq{display:grid;grid-template-columns:112px minmax(0,1fr);gap:0 10px}
.pq b{font-weight:400;color:var(--text-muted)}
.pq.sl b{color:var(--text-warning)}
.pq span{overflow-wrap:anywhere}
@container (max-width:380px){.pq{grid-template-columns:minmax(0,1fr)}.pq+.pq{margin-top:3px}}
.fv{display:none;gap:20px}
.mo .fv{display:grid}
.mo .mc{display:none}${mn&&!M.puls?MS:''}${PH.length?PS:''}${M.puls?PZ:''}
</style>`+(pl?pl+pk+(o?ot:''):mn?mc+(o?d('fv',F)+pk+ot:pk?d('fv',F)+pk+d('fv',ot):d('fv',F+ot))+d('fv',tg(!0)):F+pk+ot);
const qy=()=>{const s=Q('.qs'),w=s?.clientWidth;if(w&&gm(w).slice(0,4)+''!=s.dataset.k)s.outerHTML=sk(w)},
lay=()=>{qy();const box=Q('.pt');if(!box||!box.clientWidth)return;
const U=A('.u',box),k=Math.min(3,U.length,~~((box.clientWidth-28)/150)||1);
box.style.setProperty('--k',k);
let r=1,c=0,f=1;
U.forEach(u=>{const w=u.classList.contains('w');if(w&&c){r++;c=0;f=!f}
u.style.gridRow=r*3-2+'/span 3';u.style.gridColumn=w?'1/-1':f?c+1:k-c;if(w)u.style.flexDirection=f?'row':'row-reverse';u.f=f;
if(w){r++;c=0}else if(++c==k){r++;c=0;f=!f}});
const br=rc(box),P=U.map(u=>{const b=rc(Q('.c',u));return[b.left+b.width/2-br.left,b.top+b.height/2-br.top]});
Q('.sv').outerHTML=`<svg class=sv style="width:${br.width}px;height:${br.height}px">${P.slice(1).map(([X,Y],j)=>{const[x,y]=P[j],v=!U[j+1].f,E=v?br.width-7:7,s=v?1:-1;
return`<path class="${V[j].s=='da'?'sp':''}" d="M${x} ${y}${Math.abs(y-Y)<2?'':`H${E-s*10}Q${E} ${y} ${E} ${y+10}V${Y-10}Q${E} ${Y} ${E-s*10} ${Y}`}H${X}"/>`}).join('')}</svg>`};
mr.onclick=async ev=>{const b=ev.target.closest('[data-a]'),a=b?.dataset.a;if(!a)return;
if(a=='m'){const x=mr.classList.toggle('mo');lay();Q(x?'.fv .tg':'.mc .tg').focus({preventScroll:1});return}
if(a=='s'){st=+b.dataset.i;const c=Q('.cd');c.innerHTML=card();lay();Q(`[data-i="${st}"]`,c).focus();return}
if(Date.now()-(b.t||0)<1500)return;b.t=Date.now();
const t=b.dataset.t,fin=(x,v)=>{b.classList.add('ok');b.lastChild.textContent=x;if(a=='k'&&!v)N[st]=x};
if(window.sendPrompt){setTimeout(()=>sendPrompt(t),300);return fin('Нажато ✓ — не дошло? Нажми ещё раз')}
vy(b,t,fin)};
lay();D.fonts?.ready.then(lay);const ro=window.ResizeObserver&&new ResizeObserver(lay);A('.pt,.mc').forEach(x=>ro?.observe(x));Marshrut.lay=lay}catch(x){const m=c||document.getElementById('mr');if(m)m.innerHTML='<p style="color:var(--text-danger);font-size:14px">Виджет маршрута не нарисовался: '+String(x?.message??x).replace(/[<&]/g,'')+'. Скажи чату «виджет не нарисовался» — он перерисует.</p>'}};
