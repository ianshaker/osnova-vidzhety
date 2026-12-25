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
dl=ln('arrow-right',M.dalshe),C=tk(o.zapustit),P=tk(o.kopirovat),KD=o.kuda||o.kopirovat?.kuda,KB=Ls(o.knopki||o.knopka),SM=String(o.smotri??'').trim(),NC=/^нечего/i.test(SM),IKM={pravilo:'book-2',storozh:'shield-check',proverka:'checklist',tekst:'message-2',pismo:'mail',ekran:'layout-dashboard',knopka:'hand-click',dannye:'database',udalit:'trash',pochinka:'tool',nastrojka:'adjustments',vremya:'clock',dengi:'coin',telefon:'device-mobile',komp:'device-laptop',papka:'folder',poisk:'search',zapusk:'rocket',smotri:'eye',da:'thumb-up',vhod:'key',foto:'photo',kod:'code',ssylka:'link'},PNK=Ls(o&&o.punkty).filter(x=>x&&typeof x=='object'),pnk=PNK.length?d('op',PNK.slice(0,4).map(x=>x.t?d('opq',d('opz',ic(IKM[x.i]||(Object.values(IKM).includes(x.i)?x.i:'circle-check')))+'<div>'+d('opt',e(x.t))+(x.u?d('opu','<b>У тебя:</b> '+e(x.u)):d('er','punkty — у пункта «'+e(x.t)+'» нет u: что изменится у тебя'))+'</div>'):d('er','punkty — у каждого пункта t: что именно делаю')).join('')):KB.length?d('er','под вопросом нет пунктов: что именно делаю и «У тебя: …» (поле punkty)'):'',
OG=(v=>{if(!o||!v)return'';if(typeof v=='string')v=/^\s*(ты\s+не\s+просил|предлагаю)(?![а-яё])/i.test(v)?{predlagayu:v}:{slova:v};const w=typeof v=='object'&&!v.map?v:{},s=String(w.slova??'').trim().replace(/^[«"“„]+|[»"”“]+$/g,'').trim(),t=String(w.predlagayu??'').trim(),p=t.replace(/^\s*(ты\s+не\s+просил(?![а-яё])[\s,.:;—–-]*)?(предлагаю(?![а-яё]))?[\s,.:;—–-]*/i,'')||t,n=x=>x.split(/\s+/).filter(y=>/[\p{L}\p{N}]/u.test(y)).length;return s&&p||!s&&!p?d('er','otkuda — нужно одно: slova (слова Яна, с которых началось) или predlagayu (что нашёл сам)'):s?n(s)>16?d('er','otkuda.slova — '+n(s)+' слов, до 16: оставь слова Яна, с которых началось'):ln('quote','твои слова: «'+s+'»','og'):n(p)>12?d('er','otkuda.predlagayu — '+n(p)+' слов, до 12: что нашёл сам, коротко'):ln('bulb','ты не просил — предлагаю: '+p,'og')})(o.otkuda),
sw=NC&&PNK.length?'':SM?d('ln sw'+(NC?' nc':''),ic('eye')+`<span>${NC?e(SM.replace(/^нечего(\s+смотреть)?/i,'смотреть нечего')):`<b>Смотри:</b> ${e(SM)}`}</span>`):KB.length?d('er','не сказано, что смотреть: где на странице и было → стало (поле smotri)'):'',
ot=o?d('ot',ln('user','от тебя')+sw+d('ch',e(o.chto||o.tekst||o.vopros))+pnk+OG+(C?d('kop',d('km',e(C))+bt('run','player-play','Запустить','запускай: '+C)):'')+
(P?/^\s*(\.?\/|~\/|(sh|bash|zsh|npm|npx|node|python3?|git|gh|cd|brew|curl|make|open|cp|mv|rm)\s)/.test(P)?d('er','Это команда: её кладут в zapustit, не в kopirovat'):d('kop',d('fr',e(P))+bt('kop','corner-down-left','В поле ввода',P)+ln('arrow-right',KD&&(/этот чат/i.test(KD)?'встанет в поле ввода — отправь Enter':'встанет в поле ввода; '+KD+' — здесь ⌘A ⌘X, там ⌘V'))):'')+KB.map(k=>tk(k)?bt('kn','',tk(k),k.prompt||!KB[1]&&o.prompt||tk(k)):d('er','knopka без надписи')).join('')+dl):d('ot da',d('ch',ic('circle-check')+' От тебя ничего')+dl);
const PY=M.priyomka,PV=[['rabotaet','Работает'],['nravitsya','Нравится'],['novyj','Глазами нового'],['luchshe','Лучше, чем просили'],['slaboe','Слабое место'],['kostyl','Не костыль'],['vezde','Везде'],['ne_proveril','Не проверял']].map(([k,t])=>[k,t,String(PY?.[k]??'').trim()]),PM=PV.filter(x=>x[0]!='ne_proveril'&&!x[2]).map(x=>x[1]).join(', '),
pk=PY?d('pk',ln('clipboard-check','Моя приёмка')+PV.filter(x=>x[2]).map(([k,t,v])=>d('pq'+(k=='slaboe'?' sl':''),`<b>${t}</b><span>${e(v)}</span>`)).join('')+(PM?d('er','в приёмке нет: '+PM):'')):SM&&!NC?d('er','нет приёмки: что сам проверил, нравится ли, слабое место, не костыль, везде, глазами нового, лучше, чем просили (поле priyomka)'):'';
const VZ=M.vsya&&!M.puls?VsyaZadacha(M.vsya,0,'er'):['',''],VM=M.vsya&&M.mini&&!M.puls?VsyaZadacha(M.vsya,1,'er'):['',''];
const SZ=M.szhatie&&typeof M.szhatie=='object'?M.szhatie:0,sz=(()=>{const cf=x=>/^\d+$/.test(String(x??''));if(!SZ||!SZ.ne&&!(cf(SZ.iz)&&cf(SZ.n)))return'';const n=x=>Math.max(0,Math.floor(+x)||0),iz=n(SZ.iz),k=Math.min(n(SZ.n),iz),v=String(SZ.v??'').trim(),r=n(SZ.raz),NT=Ls(SZ.net),y=SZ.ne||k<iz,os=Math.max(iz-k,NT.length)-Math.min(3,NT.length),w=k<iz?(iz%10==1&&iz%100!=11?'сообщения':'сообщений')+' записано':iz%10==1&&iz%100!=11?'сообщение записано':iz%10>1&&iz%10<5&&(iz%100<12||iz%100>14)?'сообщения записаны':'сообщений записаны',t=v?/^\d/.test(v)&&!/\sв\s/.test(v)?'в '+v:v:'сам';
return`<div class="sz${y?' sz-y':''}" role=status><b class=szi>${ic(y?'alert-triangle':'check')}</b><div class=szt><b>${SZ.ne?'Контекст собран, сверить не вышло':y?'Контекст собран, записано не всё':'Контекст собран'}</b><span>Чат сжался ${r>1?r+(r%10>1&&r%10<5&&(r%100<12||r%100>14)?' раза':' раз')+', последний '+e(t):e(t)}, работает дальше</span></div><div class=szn>${SZ.ne?'<span>твои слова сохранены отдельно</span>':iz?`<b>${k} из ${iz}</b><span>${w}</span>`:'<span>новых поручений не было</span>'}</div>${y&&NT.length?`<div class=szw>${NT.slice(0,3).map(x=>`<span>Не нашёл: «${e(x)}»</span>`).join('')}${os?`<span>и ещё ${os}</span>`:''}</div>`:''}</div>`})(),
SC=sz?`
.sz{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;padding:12px 16px;border-radius:12px;background:var(--text-success);color:var(--surface-2);line-height:1.3}
.sz *{min-width:0;overflow-wrap:anywhere}
.szi{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;font-size:20px;background:var(--surface-2);color:var(--text-success)}
.szt{flex:1 1 170px;display:grid;gap:1px}
.szt b{font-size:18px;font-weight:600}
.szt span{font-size:13.5px}
.szn{flex:0 1 auto;margin-left:auto;display:grid;text-align:right}
.szn b{font-size:23px;line-height:26px;font-weight:600;white-space:nowrap}
.szn span{font-size:12.5px}
.szw{flex:1 0 100%;display:grid;gap:3px;padding-top:7px;border-top:1px solid var(--border-warning);font-size:14px}
.sz.sz-y{background:var(--bg-warning);color:var(--text-warning);box-shadow:inset 0 0 0 1.5px var(--border-warning)}
.sz-y .szi{background:var(--text-warning);color:var(--bg-warning)}`:'';
const mn=M.mini,zc=Z?'':' no',zt=Z?e(Z):'Задача Яна не записана — поле zadacha',
tg=x=>`<button class=tg data-a=m aria-expanded=${x}>${x?'Свернуть':'Весь маршрут'}${ic('chevron-'+(x?'up':'down'))}</button>`,
ec=PE.length&&(V.every(v=>v.s=='da')||V.some(v=>!v.po&&v.s=='da'&&/^\s*проверено/i.test(v.n))),
er=(nS>1?d('er',`вех «делаю»: ${nS} — оставь одну`):'')+(ec?d('er','по ходу не проверено: '+PE.map(v=>`«${e(v.n)}»`).join(', ')+' — проверь и впиши, чем проверено (pr)'):''),
F=d('zh',ln('target','задача')+d('zd'+zc,zt)+ln('corner-down-right',M.podzadacha&&'подзадача: '+M.podzadacha)+(M.blizko||M.zeleno!=null?d('ln bl',(M.zeleno==null?'':`<span class="zn ${M.zeleno?'da':'no'}">${ic(M.zeleno?'check':'x')}</span>`)+`<span>${e(M.blizko)}</span>`):'')+(PH.length?ln('clipboard-list',`в проверку: ${V.length-PH.length} по плану · ${PH.length} по ходу, проверено ${PH.length-PE.length}`):''))+(BY.length?d('bs',BY.slice(0,2).map(([b,s])=>`<span>было</span><span>${e(b)}</span><span>стало</span><span>${e(s)}</span>`).join('')):'')+er+VZ[0]+(V.length?d('pt',`<svg class=sv></svg>`+V.map(nd).join('')):'')+ln('tool',M.seychas&&'сейчас: '+M.seychas),
ci=vs?V.indexOf(vs):V.findIndex(v=>v.s=='zhdet'),cu=V[ci],nz=V.filter(v=>v.s=='da').length,fin=V.length>0&&nz==V.length,cn=ci<0?V.findIndex(v=>!v.s):ci,
pd=V.findLastIndex((v,i)=>v.s=='da'&&i<(cn<0?V.length:cn)),nx=V.findIndex((v,i)=>!v.s&&i>cn),r=V.findIndex(v=>v.s!='da'),fa=(r<0?V.length:r)-1,
gm=w=>{const f=w&&fa>1&&w/(V.length+2)<26?fa:0,s=f&&f-1,c=w?w/(V.length+2-s):99,h=(ci+1-s+.5)*c;
return[f,c<24?Math.max(5,Math.min(14,~~(c-6))):Math.min(24,~~(c-8)),Math.ceil(19/c),ci<0||!w?0:h<22?~~(22-h):w-h<32?~~(w-h-32):0,c]},
sk=w=>{const[f,z,m,x,c]=gm(w),kp=V.slice(0,f).filter(v=>v.po).length,lp=f-kp,lb=k=>k==ci+1||k%m==0&&Math.abs(k-ci-1)>=m,U=[['da','player-play','','старт'],...f?[['da','check',(lp?lp>1?'1–'+lp:'1':'')+(kp?(lp?'<br>+':'+1–+')+kp:''),V.slice(0,f).map(v=>(v.po?'по ходу: ':'')+v.n).join('\n')]]:[],...V.slice(f).map((v,i)=>[e(v.s),{da:'check',sey:'circle-dot',zhdet:'player-pause'}[v.s],lb(i+f+1)?NL[i+f]:'',(v.po?'по ходу: ':'')+v.n,i+f==ci,v.po]),[fin?'da':'','flag','','цель']];
return`<div class="qs${ci<0?' np':''}${z<16?' sm':''}" data-k=${[f,z,m,x]} style="--n:${U.length};--z:${z}px;--g:${z<16?1:2}px">`+U.map(([s,i,n,t,p,q])=>`<div class="qu ${s}${q?' p':''}" title="${e(t)}">${p?`<div class=qp${x?` style="left:calc(50% + ${x}px)"`:''}>ты здесь</div>`:''}${d('c',i?ic(i):'')}${d('qm',n)}</div>`).join('')+'</div>'},
tl=(c,i,t,n,x)=>d('qt '+c,`<small>${ic(i)}${t}</small>`+(n?`<b>${e(n)}</b>`:'')+(x?d('qx',e(x)):'')),
pl=M.puls&&d('mc pu',d('mt',ic('activity')+`<span${zc&&' class=no'} title="${e(Z)}">${zt}</span>`)+pu()),
PJ=ec?PE:PH.filter(v=>v.s=='da'&&!v.pr),mc=mn&&d('mc',d('mt',ic('target')+`<span${zc&&' class=no'} title="${Z?e(Z):zt}">${zt}</span>`+(VM[1]===null?'':VM[1]?`<b class=mn>${VM[1]}</b>`:V.length?`<b class=mn>${nz}<small>/${V.length}</small></b>`:'')+(PH.length?d('po',ic('corner-down-right')+`по ходу ${PH.length}`+(PJ.length?` · в проверку ${PJ.length}`:'')):''))+VM[0]+(V.length?sk((mr.clientWidth||28)-28)+er+d('q3',fin?tl('da','circle-check',`готово: все ${nz} частей`):(pd<0?tl('','check','пока ничего не сделано'):tl('da','check','сделано · '+NL[pd],V[pd].n,V[pd].it))+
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
.sw.nc,.sw.nc i{color:var(--text-muted)}${OG?'.og{margin:14px 0 8px;max-width:100%}.og span{overflow-wrap:anywhere}':''}${PNK.length?'.op{display:grid;gap:10px;justify-self:stretch;margin:6px 0 4px}.opq{display:flex;gap:10px;align-items:flex-start}.opq>div{min-width:0}.opt,.opu{overflow-wrap:anywhere}.opz{flex:0 0 30px;height:30px;border-radius:9px;background:var(--bg-accent);color:var(--text-accent);display:flex;align-items:center;justify-content:center;font-size:18px}.opt{font-weight:600;font-size:15px;line-height:1.3}.opu{font-size:14px;color:var(--text-secondary);line-height:1.35;margin-top:2px}.opu b{color:var(--text-accent);font-weight:600}':''}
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
.mo .mc{display:none}${mn&&!M.puls?MS:''}${PH.length?PS:''}${M.puls?PZ:''}${SC}
</style>`+(pl?pl+pk+(o?ot:''):mn?mc+(o?d('fv',F)+pk+ot:pk?d('fv',F)+pk+d('fv',ot):d('fv',F+ot))+d('fv',tg(!0)):F+pk+ot)+sz;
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
window.VsyaZadacha=(v,mini,ec)=>{const e=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),d=(c,x)=>`<div class="${c}">${x}</div>`,
T=x=>typeof x=='string'||typeof x=='number'?String(x).trim():'',N=x=>Math.max(0,Math.floor(+T(x).replace(/\s/g,'').replace(',','.'))||0),
nb=s=>e(s).replace(/([≈~])\s+/g,'$1\u00a0').replace(/ из (?=\d)/g,'\u00a0из\u00a0').replace(/(\d)\s+(?=[а-яё])/gi,'$1\u00a0'),
pl=n=>n%100>10&&n%100<20?'шагов':n%10==1?'шаг':n%10>1&&n%10<5?'шага':'шагов',
w=v&&typeof v=='object'?v:{},t=T(w.t),o=T(w.ostalos),net=T(w.net),z=T(w.note),R=[].concat(w.etapy??[]),L=R.filter(x=>x&&typeof x=='object'),E=[],
CSS=`<style>
.vz{display:grid;grid-template-columns:minmax(0,1fr);gap:9px;min-width:0;padding:12px 14px;border:2px solid var(--border-accent);border-radius:14px;background:var(--surface-2);color:var(--text-primary);line-height:18px;text-align:left;overflow-wrap:anywhere}
.vz>*{min-width:0}
.vz-t{font-size:15px;line-height:20px;font-weight:700}
.vz-o{font-size:16px;line-height:21px;font-weight:700;color:var(--text-accent)}
.vz-s{display:grid;grid-template-columns:minmax(0,1fr);gap:5px}
.vz-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:2px 12px;font-size:13.5px}
.vz-h>div{flex:1 1 150px;min-width:0}
.vz-h>b{max-width:100%;margin-left:auto;text-align:right;font-weight:700;font-variant-numeric:tabular-nums}
.vz-r{display:flex;gap:3px;height:11px;min-width:0}
.vz-r i{flex:1 1 0;min-width:0;border-radius:3px;background:var(--border-strong)}
.vz-r.vz-m{gap:1px}
.vz-r.vz-q{gap:1px}
.vz-r.vz-q i{min-width:3px;border-radius:2px}
.vz-r .vz-d{background:var(--fill-success)}
.vz-r .vz-i{background:var(--fill-accent)}
.vz-r .vz-n{background:var(--border-warning)}
.vz-r .vz-p{background:none;border:1px dashed var(--border-strong)}
.vz-a{font-size:12px;line-height:15px;font-weight:600;text-align:right;color:var(--text-warning)}
.vz-l{font-size:13px}
.vz-l b{font-weight:700}
.vz-l em{font-style:normal;font-weight:600;color:var(--text-warning)}
.vz-z{font-size:12.5px;line-height:17px;color:var(--text-muted)}
.vz-net{font-size:13px;line-height:18px;overflow-wrap:anywhere;color:var(--text-muted)}
.mc>.vz,.mc>.vz-net{grid-column:1/-1}
.vz.vz-mini{gap:7px;padding:10px 12px}
.vz-mini .vz-h>div{flex:1 1 auto}
.vz-mini .vz-o{font-size:15px}
</style>`;
if(net)return[CSS+d('vz-net','Вся задача: объём не посчитан — '+e(net)),''];
if(!t)E.push('vsya — нет t: «Вся задача: что делаем»');
if(!o)E.push('vsya — нет ostalos: сколько ещё и до чего');
if(!L.length)E.push('vsya — нет etapy: от 1 до 6 этапов {t, k, gotovo, vsego}');
if(L.length>6)E.push('vsya — этапов '+L.length+', показаны первые 6');
if(R.length>L.length)E.push('vsya — в etapy пустой этап: каждый — {t, gotovo, vsego}');
const S=L.slice(0,6).map((x,i)=>{const n=T(x.t),vs=N(x.vsego),g0=N(x.gotovo),i0=N(x.idet===true?+(g0<vs):x.idet),g=Math.min(g0,vs),id=Math.min(i0,vs-g),nv=Math.min(N(x.novoe),vs),ny=Math.min(nv,vs-g-id),bz=!!x.bez_sroka,h='vsya — у этапа '+(i+1);
if(!n)E.push(h+' нет t: что это за этап');
for(const f of['gotovo','vsego','idet','novoe']){const v=x[f],s=T(v)||(v&&typeof v=='object'||typeof v=='boolean'&&f!='idet'?JSON.stringify(v):'');if(s&&!/^\d+$/.test(s))E.push(h+': '+f+' — нужно целое число, а пришло «'+s+'»')}
if(!vs)E.push(h+' нет vsego: сколько всего штук, от 1');
else if(g0>vs)E.push(h+': gotovo '+g0+' больше vsego '+vs);
else if(g0+i0>vs)E.push(h+': gotovo + idet = '+(g0+i0)+' больше vsego '+vs);
return{n,k:T(x.k)||n,vs,g,nv,bz,P:[['vz-d',g],['vz-i',id],[bz?'vz-p':'',vs-g-id-ny],['vz-n',ny]],c:bz?vs+' '+(T(x.ed)||pl(vs))+', срок не считали':g+' из '+vs,pc:!bz&&vs>=5?' · '+Math.floor(g*100/vs)+'%':''}}),
C=S.filter(s=>!s.bz&&s.vs),cur=C.find(s=>s.g<s.vs)||C.at(-1),
bar=(P,max,al)=>{const n=P.reduce((a,p)=>a+p[1],0),q=n>max;return n?`<div class="vz-r${q?' vz-q':n>(mini?30:20)?' vz-m':''}" role=img aria-label="${e(al)}">`+P.map(([c,k])=>!k?'':q?`<i class="${c}" style="flex-grow:${k}"></i>`:`<i class="${c}"></i>`.repeat(k)).join('')+'</div>':''},
er=E.map(x=>d(ec,e(x))).join(''),sch=!E.length&&cur?cur.vs>1?cur.g+' из '+cur.vs:null:'';
if(mini)return[CSS+d('vz vz-mini',d('vz-h',d('vz-t','Вся задача')+(o?`<b class="vz-o">${nb(o)}</b>`:''))+bar(S.flatMap(s=>s.P),60,S.map(s=>s.k+' '+s.c).join(', '))
+(S.length?d('vz-l',S.map(s=>e(s.k)+' '+(s==cur?`<b>${nb(s.c)}</b>`:nb(s.c))+(s.nv?` <em>+${s.nv} добавилось</em>`:'')).join(' · ')):'')+er),sch];
return[CSS+d('vz',(t?d('vz-t',e(t)):'')+(o?d('vz-o',nb(o)):'')+S.map((s,i)=>d('vz-s',d('vz-h',d('vz-nm',i+1+'. '+e(s.n))+`<b>${nb(s.c+s.pc)}</b>`)+bar(s.P,40,s.c)+(s.nv?d('vz-a','+'+s.nv+' добавилось'):''))).join('')+(z?d('vz-z',nb(z)):'')+er),sch]};
window.Vybor=V=>{try{
const D=document,vb=D.getElementById('vb'),Q=s=>vb.querySelector(s),A=s=>[...vb.querySelectorAll(s)],Ls=a=>[].concat(a??[]).filter(x=>x!=null&&x!==''),Vs=Ls(V.voprosy).map(v=>({...v,varianty:Ls(v.varianty)})),S=Vs.map(()=>[]),
e=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),
ic=n=>`<i class="ti ti-${n}"></i>`,
d=(c,x,a='')=>`<div class="${c}"${a}>${x}</div>`,
bt=(c,i,t)=>`<button type="button" class="${c}" id="${c}">${ic(i)}<span>${t}</span></button>`,
no=i=>Vs[i].no??i+1,
SM=String(V.smotri??'').trim(),NC=/^нечего/i.test(SM),
sw=SM?d('vb-sw'+(NC?' vb-nc':''),ic('eye')+`<span>${NC?e(SM.replace(/^нечего(\s+смотреть)?/i,'смотреть нечего')):`<b>Смотри:</b> ${e(SM)}`}</span>`):d('vb-er','не сказано, что смотреть: где на странице и было → стало (поле smotri)'),
ans=i=>S[i].length?no(i)+S[i].map(j=>Vs[i].varianty[j].b).join(''):'',
otvet=()=>S.map((_,i)=>ans(i)).filter(Boolean).join(' '),
bez=()=>S.flatMap((s,i)=>s.length?[]:[no(i)]),
P0=(V.pered||'').trim(),
sobrat=()=>otvet()?[V.pered,otvet(),bez().length?`(без ответа: ${bez().join(', ')})`:V.posle].filter(Boolean).join(' ').trim():P0,
vp=(v,i)=>d('vb-v',d('vb-vz',`<span>${e(no(i))}</span>${e(v.zag)}`)+d('vb-pl'+(v.mnogo?' vb-m':''),v.varianty.map((x,j)=>`<button type="button" class="vb-p" aria-pressed="false" data-v="${i}" data-j="${j}"><span class="vb-kr"></span><span class="vb-t"><span><b>${e(x.b)}</b> · ${e(x.chto)}${x.sovet?'<span class="vb-sv">советую</span>':''}</span>${x.poyasn?`<span class="vb-pz">${e(x.poyasn)}</span>`:''}</span></button>`).join(''),` role="group" aria-label="${e(no(i)+'. '+v.zag+(v.mnogo?' — можно несколько':''))}"`));
vb.innerHTML=`<style>
#vb,.vb-v,.vb-otv{display:grid;grid-template-columns:minmax(0,1fr)}
#vb{gap:14px;font-size:13px;line-height:1.4;overflow-wrap:anywhere}
#vb *{box-sizing:border-box}
#vb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
.vb-zag,.vb-sam,.vb-pod{display:flex;gap:6px}
.vb-zag{gap:8px;font-size:16px;font-weight:500;line-height:1.3}
.vb-zag i{color:var(--text-accent)}
.vb-zag i,.vb-sam i,.vb-pod i{margin-top:1px}
.vb-sam,.vb-pod{font-size:12px;line-height:1.45;color:var(--text-secondary)}
.vb-sw{display:flex;gap:6px;font-size:14px;line-height:1.4;color:var(--text-primary)}
.vb-sw i{margin-top:1px;font-size:16px;color:var(--text-accent)}
.vb-sw b{font-weight:500;color:var(--text-accent)}
.vb-sw.vb-nc,.vb-sw.vb-nc i{color:var(--text-muted)}
.vb-er{padding:10px 12px;border-radius:var(--radius,8px);background:var(--bg-danger);color:var(--text-danger);font-weight:500}
.vb-v{gap:10px;padding:12px 14px;border:.5px solid var(--border-strong);border-radius:12px}
.vb-vz{font-size:15px;font-weight:500;line-height:1.35}
.vb-vz span{margin-right:6px;font-weight:400;color:var(--text-muted)}
.vb-pl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:8px}
.vb-p{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:10px;align-items:flex-start;min-width:0;padding:9px 14px 9px 11px;border:1.5px solid var(--border-strong);border-radius:20px;line-height:1.35;transition:background .12s,border-color .12s}
.vb-p:only-child{max-width:340px}
.vb-p:hover{border-color:var(--text-accent)}
.vb-p:focus-visible{outline:2px solid var(--text-accent);outline-offset:2px}
.vb-kr{flex:none;display:grid;place-items:center;width:18px;height:18px;margin-top:1px;border:1.5px solid var(--border-stronger,var(--text-muted));border-radius:50%}
.vb-m .vb-kr{border-radius:5px}
.vb-p[aria-pressed=true]{background:var(--bg-accent);border-color:var(--text-accent)}
.vb-p[aria-pressed=true] .vb-kr{background:var(--fill-accent);border-color:var(--fill-accent)}
.vb-p[aria-pressed=true] .vb-kr::after{content:'';width:7px;height:7px;border-radius:50%;background:var(--on-accent)}
.vb-m .vb-p[aria-pressed=true] .vb-kr::after{width:4px;height:8px;border:solid var(--on-accent);border-width:0 2px 2px 0;border-radius:0;background:none;transform:translateY(-1px) rotate(45deg)}
.vb-p[aria-pressed=true] .vb-t{color:var(--text-accent)}
.vb-t{display:flex;flex-direction:column;gap:2px;min-width:0}
.vb-t b{font-weight:500}
.vb-pz{font-size:12px;color:var(--text-secondary)}
.vb-sv{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;font-size:11px;font-weight:500;vertical-align:1px;color:var(--text-success);background:var(--bg-success)}
.vb-otv{gap:10px;padding:14px 16px;border:2px solid var(--border-accent);border-radius:12px}
.vb-chipy{display:flex;flex-wrap:wrap;gap:6px}
.vb-ch{padding:3px 11px;border:1.5px dashed var(--border-strong);border-radius:999px;font-size:14px;font-weight:500;color:var(--text-muted)}
.vb-ch.on{border-style:solid;border-color:var(--text-accent);background:var(--bg-accent);color:var(--text-accent)}
.vb-pole{width:100%;resize:none;overflow:hidden;padding:10px 12px;border:.5px solid var(--border-strong);border-radius:var(--radius,8px);background:var(--surface-1);color:var(--text-primary);font:13px/1.45 var(--font-mono,monospace);overflow-wrap:anywhere}
.vb-ryad{display:flex;flex-wrap:wrap;gap:8px}
.vb-ryad button{cursor:pointer;display:inline-flex;gap:6px;align-items:center;min-height:36px;padding:0 16px;border:1.5px solid var(--text-accent);border-radius:var(--radius,8px);background:none;color:var(--text-accent);font:inherit;font-size:14px}
.vb-ryad .vb-otp{background:var(--fill-accent);border-color:var(--fill-accent);color:var(--on-accent);font-weight:500}
.vb-ryad .vb-otp.gotovo{background:var(--fill-success);border-color:var(--fill-success);color:var(--on-success)}
.vb-ryad .vb-kop.gotovo{border-color:var(--text-success);color:var(--text-success)}
.vb-ryad .vb-zanovo{display:none}
.vb-osh{color:var(--text-danger)}
.vb-osh:empty{display:none}
</style><h2 id="vb-sr">Выбор ответов</h2>`+
d('vb-zag',ic('list-check')+`<span>${e(V.zag)}</span>`)+sw+Vs.map(vp).join('')+
((V.reshilSam||[]).length?d('vb-sam',ic('bulb')+`<span>Решил сам: ${V.reshilSam.map(e).join(' · ')}</span>`):'')+
d('vb-otv',d('vb-chipy','',' id="vb-chipy" aria-live="polite"')+
`<textarea class="vb-pole" id="vb-pole" rows="1" aria-label="Строка ответа — можно править и копировать"></textarea>`+
d('vb-ryad',bt('vb-otp','send','Отправить')+(window.sendPrompt?'':bt('vb-kop','copy','Скопировать'))+(Vs.some(v=>v.varianty.some(x=>x.sovet))?bt('vb-vse','checks','Все — как советую'):'')+bt('vb-zanovo','refresh','Собрать строку заново'))+
d('vb-osh','',' id="vb-osh" role="alert"')+d('vb-pod',ic('arrow-right')+`<span>${e(V.chtoBudet)}</span>`,' id="vb-pod"'));
const pole=Q('#vb-pole'),osh=Q('#vb-osh'),zan=Q('#vb-zanovo'),pod=t=>Q('#vb-pod span').textContent=t,
fin=(b,t)=>{b.classList.add('gotovo');b.lastChild.textContent=t},
vys=()=>{pole.style.height='auto';pole.style.height=pole.scrollHeight+'px'},
vy=b=>{pole.focus();pole.select();fin(b,'Выделено — нажми ⌘C');pod('Строка выделена — нажми ⌘C, потом ⌘V в поле ввода чата и Enter.')},
sbros=()=>{osh.textContent='';[['otp','Отправить'],['kop','Скопировать']].forEach(([k,t])=>{const b=Q('#vb-'+k);if(b){b.classList.remove('gotovo');b.lastChild.textContent=t}});pod(V.chtoBudet??'')};
let pv=0,ps=0,K={t:0,i:-1,j:-1},w0=0;
const pokazat=()=>{
A('.vb-p').forEach(p=>p.setAttribute('aria-pressed',S[p.dataset.v].includes(+p.dataset.j)));
Q('#vb-chipy').innerHTML=S.map((s,i)=>s.length?`<span class="vb-ch on">${e(ans(i))}</span>`:`<span class="vb-ch">${e(no(i))} ?</span>`).join('');
if(!pv)pole.value=sobrat();
zan.style.display=pv?'inline-flex':'none';
vys();
Q('#vb-sr').textContent=`${V.zag}. Выбрано ${S.filter(s=>s.length).length} из ${S.length}: ${otvet()||'ничего'}.`;
sbros()};
vb.onclick=async ev=>{const b=ev.target.closest('button');if(!b)return;const c=b.id;
if(b.classList.contains('vb-p')){const i=+b.dataset.v,j=+b.dataset.j;
if(K.i==i&&K.j==j&&Date.now()-K.t<400)return;K={t:Date.now(),i,j};
const s=S[i],k=s.indexOf(j);
if(Vs[i].mnogo){k<0?s.push(j):s.splice(k,1);s.sort((a,b)=>a-b)}else S[i]=k<0?[j]:[];
pokazat();if(pv)osh.textContent='Поле поправлено руками — новый выбор в него не попал. «Собрать строку заново» — взять выбор.'}
else if(c=='vb-vse'){Vs.forEach((v,i)=>{const r=v.varianty.flatMap((x,j)=>x.sovet?[j]:[]);if(r.length)S[i]=v.mnogo?r:r.slice(0,1)});pokazat()}
else if(c=='vb-zanovo'){pv=0;pokazat()}
else if(c=='vb-kop')vy(b)
else if(c=='vb-otp'){const t=pole.value.trim();
if(!t||!otvet()&&t==P0){osh.textContent='Выбери хотя бы один ответ — или впиши свой в поле.';return}
if(Date.now()-ps<1500)return;ps=Date.now();
if(window.sendPrompt){setTimeout(()=>window.sendPrompt(t),300);fin(b,'Нажато ✓ — не дошло? Нажми ещё раз');
const n=!pv&&otvet()?bez().length:0;
pod(`В поле ввода должно встать «${t}» — нажми Enter.`+(n?` Без ответа ${n} — они подождут.`:'')+' Не встало — нажми «Отправить» ещё раз.')}
else vy(b)}};
pole.oncopy=()=>{const k=Q('#vb-kop');k&&fin(k,'Скопировано ✓');pod('Скопировано — вставь в поле ввода чата (⌘V) и нажми Enter.')};
pole.oninput=()=>{pv=pole.value.trim()!=sobrat();zan.style.display=pv?'inline-flex':'none';sbros();vys()};
window.ResizeObserver&&new ResizeObserver(([z])=>{const w=Math.round(z.contentRect.width);if(w!=w0){w0=w;requestAnimationFrame(vys)}}).observe(vb);
pokazat()}catch(x){const c=document.getElementById('vb');if(c)c.innerHTML='<p style="color:var(--text-danger);font-size:14px">Виджет выбора не нарисовался: '+String(x?.message??x).replace(/[<&]/g,'')+'. Скажи чату «виджет не нарисовался» — он перерисует.</p>'}};
window.Proverki=P=>{try{
const D=document,pr=D.getElementById('pr'),Ls=a=>[].concat(a??[]).filter(x=>x!=null&&x!==''),T=s=>String(s??'').trim(),
e=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),
d=(c,x,a='')=>`<div class="${c}"${a}>${x}</div>`,
G=[['nado','Обязательно','chem','чем проверяем'],['sovet','Советую','chem','чем проверяем'],['mozhno','Можно не делать','pochemu','почему можно не делать']],
R=G.flatMap(([g,,f,z])=>Ls(P[g]).map(x=>({g,f,z,chto:T(x.chto),pod:T(x[f]),min:x.min,on:g!='mozhno'}))),
E=R.flatMap((r,i)=>{const h=`Строка ${i+1}${r.chto?` «${r.chto}»`:''}: нет `;return[!r.chto&&h+'chto — что проверяем',!r.pod&&h+r.f+' — '+r.z,!(Number.isInteger(r.min)&&r.min>=1)&&h+'min — целое число минут, от 1'].filter(Boolean)}),
ne=Ls(P.nado).length?'':T(P.ne_nado),pc=T(P.porciya),zg=T(P.zag),
pl=(n,a,b,c)=>n%100>10&&n%100<15?c:n%10==1?a:n%10>1&&n%10<5?b:c;
if(!R.length)E.push('Нет ни одной проверки — заполни nado, sovet или mozhno');
if(R.length>9)E.push(`Проверок ${R.length} — сократи до 9`);
if(!Ls(P.nado).length&&!ne)E.push('nado пуст — напиши ne_nado: почему обязательного нет');
const row=(r,i)=>`<button type="button" class="pr-r" role="checkbox" aria-checked="${r.on}"${r.g=='nado'?' aria-disabled="true"':''} data-i="${i}"><span class="pr-n">${i+1}</span><span class="pr-g" aria-hidden="true"></span><span class="pr-t"><span class="pr-c">${e(r.chto)}</span><span class="pr-p">${e(r.pod)}</span></span><span class="pr-m">${r.min} мин</span></button>`+(r.g=='nado'?d('pr-h','',' role="status"'):''),
sec=([g,t])=>{const x=R.map((r,i)=>r.g==g?row(r,i):'').join(''),h=t+(g=='nado'&&T(P.opasno)?': '+T(P.opasno):'');return x?d('pr-s pr-'+g,d('pr-z',e(h))+x,` role="group" aria-label="${e(h)}"`):''};
pr.innerHTML=`<style>
#pr{font-size:13px;line-height:1.4;text-align:left;overflow-wrap:anywhere}
#pr *{box-sizing:border-box}
.pr-k,.pr-s{display:grid;grid-template-columns:minmax(0,1fr)}
.pr-k{gap:14px;padding:16px 16px 14px;border:.5px solid var(--border-strong);border-radius:16px;background:var(--surface-2);color:var(--text-primary)}
.pr-zag{margin:0;font-size:16px;font-weight:600;line-height:1.35;color:var(--text-primary)}
.pr-ne{font-size:12.5px;color:var(--text-secondary)}
.pr-er{padding:10px 12px;border-radius:var(--radius,8px);background:var(--bg-danger);color:var(--text-danger);font-weight:500}
.pr-z{padding-bottom:7px;font-size:13px;font-weight:600;color:var(--text-secondary)}
.pr-sovet .pr-z{color:var(--text-success)}
.pr-mozhno .pr-z{color:var(--text-muted)}
.pr-r{all:unset;box-sizing:border-box;cursor:pointer;display:grid;grid-template-columns:10px 22px minmax(0,1fr) auto;align-items:center;column-gap:8px;min-height:48px;padding:7px 0;border-top:.5px solid color-mix(in srgb,var(--border-strong) 55%,transparent)}
.pr-r[aria-disabled=true]{cursor:default}
.pr-r:focus-visible,.pr-b:focus-visible{outline:2px solid var(--text-accent);outline-offset:2px}
.pr-n{font-size:11px;text-align:right;color:var(--text-muted);font-variant-numeric:tabular-nums}
.pr-g{display:grid;place-items:center;width:22px;height:22px;border:1.5px solid var(--border-stronger,var(--text-muted));border-radius:6px}
.pr-r[aria-checked=true] .pr-g{background:var(--fill-success);border-color:var(--fill-success)}
.pr-r[aria-checked=true] .pr-g::after{content:'';width:6px;height:11px;border:solid var(--on-success);border-width:0 2.5px 2.5px 0;transform:translateY(-1.5px) rotate(45deg)}
.pr-r[aria-disabled=true] .pr-g{background:var(--text-secondary);border-color:var(--text-secondary)}
.pr-r[aria-disabled=true] .pr-g::after{border-color:var(--surface-2)}
.pr-t{display:grid;min-width:0;margin-left:4px}
.pr-c{font-size:14px;line-height:1.35}
.pr-p,.pr-m{font-size:12.5px;line-height:1.35;color:var(--text-muted)}
.pr-m{white-space:nowrap;font-variant-numeric:tabular-nums}
.pr-h{padding:0 0 8px 52px;font-size:12.5px;color:var(--text-warning)}
.pr-h:empty{display:none}
.pr-f{display:flex;flex-wrap:wrap;align-items:center;gap:10px 12px}
.pr-i{flex:1 1 150px;min-width:0;font-size:14px}
.pr-i b{font-weight:600}
.pr-v{font-size:12.5px;color:var(--text-muted)}
.pr-b{all:unset;box-sizing:border-box;cursor:pointer;margin-left:auto;display:inline-flex;align-items:center;justify-content:center;min-height:44px;max-width:100%;padding:6px 20px;border:1.5px solid var(--fill-success);border-radius:var(--radius,8px);background:var(--fill-success);color:var(--on-success);font-size:15px;font-weight:600;text-align:center}
.pr-b.pr-da{background:var(--bg-success);border-color:var(--text-success);color:var(--text-success)}
.pr-rn{width:100%;resize:none;overflow:hidden;padding:10px 12px;border:.5px solid var(--border-strong);border-radius:var(--radius,8px);background:var(--surface-1);color:var(--text-primary);font:13px/1.45 var(--font-mono,monospace)}
</style>`+d('pr-k',`<h2 class="pr-zag">${e((pc?`Порция ${pc} — проверки`:'Проверки')+(zg?'. '+zg:''))}</h2>`+
(E.length?E.map(x=>d('pr-er',e(x),' role="alert"')).join(''):(ne?d('pr-ne',e('Обязательного нет: '+ne)):'')+G.map(sec).join('')+
d('pr-f',d('pr-i','',' aria-live="polite"')+'<button type="button" class="pr-b">Проверяй так</button>')));
if(E.length)return;
const b=pr.querySelector('.pr-b'),st=()=>{const on=[],off=[],no=[];let m=0;R.forEach((r,i)=>{if(r.on){on.push(i+1);m+=r.min}else{off.push(r.chto);no.push(i+1)}});return{on,off,no,m}},
itog=()=>{const{off,m}=st(),n=off.length,N=off.map(c=>/[а-яё]/i.test(c)&&!c.includes('«')?`«${c}»`:c),l=n>1?N.slice(0,-1).join(', ')+' и '+N[n-1]:N[0]||'';
pr.querySelector('.pr-i').innerHTML=`<b>${m} ${pl(m,'минута','минуты','минут')}</b>`+(n?e(', без '+(n>3||l.length>40?n+' '+(n%10==1&&n%100!=11?'проверки':'проверок'):l)):'')+(P.vmeste&&m?d('pr-v','часть идёт одновременно, ждать меньше'):'')};
let ps=0,K={i:-1,t:0},rn;
const fin=t=>{b.classList.add('pr-da');b.textContent=t},
sbros=()=>{ps=0;b.classList.remove('pr-da');b.textContent='Проверяй так';rn?.remove();rn=null};
pr.onclick=ev=>{const x=ev.target.closest('button');if(!x)return;
if(x==b){if(Date.now()-ps<1500)return;ps=Date.now();
const{on,no,m}=st(),t=`Проверяй так: ${on.join(', ')||'ничего'} (${m} мин)`+(no.length?'. Не проверяй: '+no.join(', '):'');
if(window.sendPrompt){setTimeout(()=>window.sendPrompt(t),300);return fin('В поле ввода, нажми Enter')}
if(!rn){rn=D.createElement('textarea');rn.className='pr-rn';rn.readOnly=1;rn.setAttribute('aria-label','Строка ответа');rn.oncopy=()=>fin('Скопировано ✓ — вставь в чат (⌘V)');b.parentNode.after(rn)}
rn.value=t;rn.style.height='auto';rn.style.height=rn.scrollHeight+2+'px';rn.focus();rn.select();return fin('Выделено — нажми ⌘C')}
const i=+x.dataset.i,r=R[i];
pr.querySelectorAll('.pr-h').forEach(h=>h.textContent='');
if(r.g=='nado'){x.nextElementSibling.textContent='Снять можно только словами в чате';return}
if(K.i==i&&Date.now()-K.t<400)return;K={i,t:Date.now()};
r.on=!r.on;x.setAttribute('aria-checked',r.on);sbros();itog()};
itog()}catch(x){const c=document.getElementById('pr');if(c)c.innerHTML='<p style="color:var(--text-danger);font-size:14px">Виджет проверок не нарисовался: '+String(x?.message??x).replace(/[<&]/g,'')+'. Скажи чату «виджет не нарисовался» — он перерисует.</p>'}};
window.Otvet=D=>{try{
const dc=document,ot=dc.getElementById('ot'),Ls=a=>[].concat(a??[]).filter(x=>x!=null&&x!==''),
e=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),
ic=(n,c='')=>`<i class="ti ti-${e(n)} ${c}" aria-hidden="true"></i>`,
d=(c,x)=>`<div class="${c}">${x}</div>`,
cl=n=>n==4?2:Math.min(n,3)||1,
ln=(i,t,c='')=>t?d('o-ln o-sl '+c,ic(i)+`<span>${e(t)}</span>`):'',
bt=(t,p,c='')=>`<div class="o-bw"><button class="o-b ${c}" data-a=b data-t="${e(p||t)}">${ic('player-play')}<span>${e(t)}</span></button></div>`,
TN={krasnyj:'rd',zhyoltyj:'yl',zelenyj:'gr',sinij:'bl'},tn=t=>TN[t]?'o-'+TN[t]:'',
MD={opus:['Opus','yl'],sonnet:['Sonnet','bl'],haiku:['Haiku','gr']},
ZT={beda:['rd','alert-triangle'],da:['gr','check'],vopros:['bl','bulb']},
nm=s=>+(String(s).replace(/\s/g,'').replace(',','.').replace('−','-').match(/-?\d+\.?\d*/)||NaN),
vy=(b,t,f)=>{let r=b.r;if(!r){r=b.r=dc.createElement('textarea');r.className='o-rn';r.readOnly=1;r.oncopy=()=>f('Скопировано ✓ — вставь в чат (⌘V)');b.after(r)}r.value=t;r.focus();r.select();f('Выделено — нажми ⌘C')},
nz=q=>/^[A-ZА-ЯЁ0-9]/.test(q)&&/[A-Za-zА-Яа-яЁё]/.test(q)&&!/[.!?…]$/.test(q)&&q.split(' ').length<5,
tx=s=>String(s??'').split(/(«[^«»\n]{1,28}»)/).map((p,k)=>k%2&&nz(p.slice(1,-1))?`<span class="o-im">${e(p.slice(1,-1))}</span>`:e(p)).join(''),
sx=h=>{if(h==null||h===''||h===false)return'';let x;const mc=(l,t,g)=>d('o-mc'+(g?' o-mg':''),`<span class="o-ml">${e(l)}</span>`+tx(t));
if(typeof h!='object'||Array.isArray(h)){const S=Ls(h);if(!S.length)return'';x=d('o-pt',S.map(v=>`<span class="o-pc">${tx(v)}</span>`).join(ic('arrow-right','o-pa')))}
else if(h.varianty){const V=Ls(h.varianty).slice(0,3);if(!V.length)return'';x=d('o-mv',V.map(v=>{const[n,p,s]=v&&v.constructor==Object?[v.n,v.d??v.p??v.t,v.sovet]:[].concat(v);return mc((n??'')+(s?' · мой совет':''),p,s)}).join(''))}
else if('seychas'in h||'budet'in h)x=d('o-mb',mc('сейчас',h.seychas)+ic('arrow-right','o-pa')+mc('будет',h.budet,1));
else if('bylo'in h||'stalo'in h)x=d('o-mb',mc('было',h.bylo)+ic('arrow-right','o-pa')+mc('стало',h.stalo,1));
else if(h.dolya!=null){const D=[].concat(h.dolya),[n,z]=D,w=z>0?Math.max(0,Math.min(100,n/z*100))||0:0,t=h.t?' · '+tx(h.t):'';x=d('o-dl',D.length==2?`<div class="o-dk"><i style="width:${w}%"></i></div><span><b class="o-nm">${e(n)} из ${e(z)}</b>${t}</span>`:`<span>${tx(D.join(' '))}${t}</span>`)}
else x=d('o-er','схема «'+e(Object.keys(h)[0]??'')+'» не из списка');
return d('o-mx',x)},
Y=v=>typeof v=='string'||typeof v=='number'?String(v).trim():'',
YO=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:{},
ty=s=>e(s).replace(/(?<![A-Za-zА-Яа-яЁё])([A-Za-zА-Яа-яЁё]{1,3})\s(?=\S)/g,'$1 ').replace(/(\d)\s(?=[A-Za-zА-Яа-яЁё«])/g,'$1 ').replace(/\s+—/g,' —').replace(/«[^«»]{1,22}»/g,m=>`<span class="o-nv-w">${m}</span>`),
ak=s=>{const P=ty(s).split('**');return P.length%2?P.map((p,k)=>k%2?`<em>${p}</em>`:p).join(''):P.join('')},
VT={da:['gr','check'],net:['rd','x'],sporno:['yl','exclamation-mark'],vopros:['bl','question-mark']},
IK={pravilo:'book-2',storozh:'shield-check',proverka:'checklist',tekst:'message-2',pismo:'mail',ekran:'layout-dashboard',knopka:'hand-click',dannye:'database',udalit:'trash',pochinka:'tool',nastrojka:'adjustments',vremya:'clock',dengi:'coin',telefon:'device-mobile',komp:'device-laptop',papka:'folder',poisk:'search',zapusk:'rocket',smotri:'eye',da:'thumb-up',vhod:'key',foto:'photo',kod:'code',ssylka:'link'},IV=Object.values(IK),IL=Object.keys(IK).join(', '),
PG=(L,sm)=>{const I=Ls(L).map(v=>Array.isArray(v)?{t:v[0],p:v[1]}:v&&typeof v=='object'?v:{t:v}).filter(v=>Y(v.t)||Y(v.p)).slice(0,3);
const pl=I.some(v=>Y(v.bylo)||Y(v.stalo)||Y(v.kadr)),gl=s=>s.replace(/^([^\s<>]{1,10}) (?=[^\s<>]{1,10}(?: |$))/,'$1&nbsp;');
return I.length?d('o-nv-s o-nv-sg',d('o-nv-sh',`<i class="o-nv-si">${ic('sparkles')}</i><span class="o-nv-sn">Ты не просил — предлагаю${sm?`<small>${e(sm)}</small>`:''}</span>`)+(pl?'<ul>':'<ul class="o-nv-ul">')+I.map(v=>{const bl=Y(v.bylo),st=Y(v.stalo),kd=Y(v.kadr).slice(0,6),ds=Y(v.p)||bl||st;
return`<li${kd?' class="o-nv-lk"':''}><div class="o-nv-it">`+(Y(v.t)?`<b>${ty(v.t)}</b>`:'')+(ds?`<span>${Y(v.p)?ty(v.p)+(bl||st?' ':''):''}${bl||st?ty(bl)+(bl&&st?' ':'')+(st?`<span class="o-nv-sa${st.length>18?'':' o-nv-w'}"><i>→</i>&nbsp;<em>${st.length>18?gl(ty(st)):ty(st)}</em></span>`:''):''}</span>`:'')+'</div>'+(kd?`<span class="o-nv-kd">кадр ${e(kd)} выше${ic('arrow-up')}</span>`:'')+'</li>'}).join('')+'</ul>'):''},
NR=B=>{const ER=t=>d('o-er',e(t));try{
const V=YO(B.verdikt),vt=Y(V.t),vp=Y(V.p),K=Array.isArray(VT[V.ton])?VT[V.ton]:0,kz=K||VT.vopros,
Fa=Ls(B.fakty).map(YO).slice(0,4),Fk=Fa.filter(f=>Y(f.n)&&Y(f.t)),
Da=Ls(B.delaem).map(YO).slice(0,3),Dk=Da.filter(v=>Y(v.kto)&&Y(v.t)),
PU=v=>typeof v=='string'?{t:v}:YO(v),
PP=Ls(B.problema_punkty).map(PU).slice(0,6),PK=PP.filter(v=>Y(v.t)),
DA=Ls(B.delayu).map(PU),N3=!!(Ls(B.kto).length||Y(B.dalshe)||PP.some(v=>Ls(v.scena).length||Y(v.itog))||DA.some(v=>Ls(v.scena).length||Y(v.itog))),
DY=DA.slice(0,N3?5:4),DK=DY.filter(v=>Y(v.t)),OT=Ls(B.ot_tebya).map(PU).slice(0,3),OK=OT.filter(v=>Y(v.t)),NP=DY.length||OT.length||PP.length&&!Da.length,
pn=(a,c)=>d('o-nv-x o-nv-xp '+c,a.map((v,i)=>d('o-nv-f o-nv-fp',`<b class="o-nv-pn">${i+1}</b>`+d('o-nv-q',`<span class="o-nv-pt">${ty(v.t)}</span>`+(Y(v.p)?`<span class="o-nv-r">${ty(v.p)}</span>`:'')))).join('')),
nvv=a=>a.some(v=>Y(v.i)||Y(v.u)||Ls(v.z).length),
pv=(S,sec,lab)=>{const er=[],dl=sec=='delayu',zk=dl?PK.length:0,K=S.filter(v=>Y(v.t));let lv=0;const LI=()=>lv++?' списка выше':': '+IL,
L=S.map((v,j)=>{if(!Y(v.t))return'';const n=sec+'['+(j+1)+']',ii=Y(v.i),ik={}.hasOwnProperty.call(IK,ii)?IK[ii]:IV.includes(ii)?ii:'',zr=Ls(v.z);let zs=[];
if(!ii)er.push(n+'.i — значок из'+LI());else if(!ik)er.push(n+'.i — значок «'+ii+'» не знаю — бери из'+LI());
if(!Y(v.u))er.push(n+'.u — '+(dl?'что изменится у тебя':'зачем это тебе'));
if(zr.length&&!dl)er.push(n+'.z — «закрывает» бывает только у delayu');
else if(zr.length&&!zk)er.push(n+'.z — в «Проблеме» нет пунктов (problema_punkty)');
else if(zr.length){const nu=[];let bd=0;zr.forEach(x=>{const k=typeof x=='number'?x:/^\s*\d+\s*$/.test(String(x))?+x:NaN;if(!Number.isInteger(k))bd=1;else if(!nu.includes(k))nu.push(k)});
if(bd)er.push(n+'.z — номера пунктов проблемы числами: z:[1,2]');nu.filter(k=>k<1||k>zk).forEach(k=>er.push(n+'.z — нет пункта проблемы '+k));zs=nu.filter(k=>k>=1&&k<=zk).slice(0,6)}
return d('o-nv-f o-nv-fp o-nv-fv',`<b class="o-nv-vi">${ic(ik||'circle-check')}</b>`+d('o-nv-q',`<span class="o-nv-pt">${ty(v.t)}</span>`+(Y(v.u)?`<span class="o-nv-vu"><b>${lab}</b> ${ty(v.u)}</span>`:Y(v.p)?`<span class="o-nv-r">${ty(v.p)}</span>`:'')+(zs.length?`<span class="o-nv-vz">закрывает ${zs.map(k=>`<b>${k}</b>`).join('')}</span>`:'')))});
return(K.length?d('o-nv-x o-nv-xp o-nv-pg o-nv-pv',L.join('')):'')+(S.length>K.length?ER(sec+' — у каждого пункта t (заголовок), i (значок) и u («'+lab.slice(0,-1)+'»)'):'')+er.map(ER).join('')},
KT=Ls(B.kto).map(YO).slice(0,4),KK=KT.filter(v=>Y(v.imya)&&Y(v.chto)),eB=[],eR=[],LB={seychas:'Сейчас',budet:'Будет, если не менять',bylo:'Было'},
KS=KK.length?d('o-nv-kt','<small>Кто есть кто</small>'+KK.map(v=>d('o-nv-kr',`<b>${e(Y(v.imya))}</b> — ${ty(v.chto)}`)).join('')):'',
Sk=n=>{const m=n%100,l=m%10;return m>10&&m<20||!l||l>4?'правил':l==1?'правило':'правила'},
ZQ=(v,n)=>{const zr=Ls(v.z),er=[];let zs=[];
if(zr.length&&!PK.length)er.push(n+'.z — в «Проблеме» нет пунктов (problema_punkty)');
else if(zr.length){const nu=[];let bd=0;zr.forEach(x=>{const k=typeof x=='number'?x:/^\s*\d+\s*$/.test(String(x))?+x:NaN;if(!Number.isInteger(k))bd=1;else if(!nu.includes(k))nu.push(k)});
if(bd)er.push(n+'.z — номера пунктов проблемы числами: z:[1,2]');nu.filter(k=>k<1||k>PK.length).forEach(k=>er.push(n+'.z — нет пункта проблемы '+k));zs=nu.filter(k=>k>=1&&k<=PK.length)}
return[zs,er]},
SN=(a,n,E)=>{const S=Ls(a).map(YO),w=[];let h='',i=0,bd=0;
while(i<S.length){const s=S[i],t=Y(s.t),p=Y(s.pishet),v=Y(s.vnutri),x=Y(s.ekran),k=Y(s.tekst),c=Y(s.chislo);
if(!t||!(p||v||x||k||c)){bd++;i++}
else if(p){const q=Ls(s.knopki).map(Y).filter(Boolean);w.includes(p)||w.push(p);h+=d('o-nv-m3 o-nv-m3'+(w.indexOf(p)%2?2:1),`<small>${e(p)}</small>${ty(t)}`+(q.length?d('o-nv-k3',q.map(y=>`<span>${e(y)}</span>`).join('')):''));i++}
else if(v){const g=[];while(i<S.length&&Y(S[i].vnutri)===v){Y(S[i].t)?g.push(Y(S[i].t)):bd++;i++}h+=d('o-nv-t3a',`<small>${e(v)} · внутри, людям не видно</small>`+g.map(y=>`<span>${ty(y)}</span>`).join(''))}
else{h+=x?d('o-nv-t3e',`<small>на экране: ${e(x)}</small>${ty(t)}`):k?d('o-nv-t3d',`<small>написано в: ${e(k)}</small>${ty(t)}`):d('o-nv-t3z',`<b>${e(c)}</b><span>${ty(t)}`+(Y(s.iz)?`<small>откуда: ${e(Y(s.iz))}</small>`:'')+'</span>');i++}}
if(bd)E.push(n+'.scena — у каждого шага pishet, vnutri, ekran, tekst или chislo и t');
return h},
TB=(b,k)=>{const sc=Ls(b.scena).length||Y(b.itog),kg=Y(b.kogda),n='problema_punkty['+(k+1)+']',rl=DK.filter(r=>ZQ(r,'')[0].includes(k+1)),lb={}.hasOwnProperty.call(LB,kg)?LB[kg]:LB.seychas;
if(kg&&!{}.hasOwnProperty.call(LB,kg))eB.push(n+'.kogda — seychas, budet или bylo');
return d('o-nv-t3 '+(sc?'o-nv-t3b':'o-nv-t3f'),d('o-nv-t3h',`<b class="o-nv-t3n">${k+1}</b><span>${ty(b.t)}</span>`)
+(sc||Y(b.p)?d('o-nv-t3g',(sc?`<span class="o-nv-t3l">${lb}</span>`+d('o-nv-t3s',SN(b.scena,n,eB)+(Y(b.itog)?d('o-nv-t3i','✗ '+ty(b.itog)):'')):'')+(Y(b.p)?`<span class="o-nv-t3l">${sc?'Чем плохо':'Суть'}</span>`+d('o-nv-t3x',ty(b.p)):'')):'')
+(rl.length?d('o-nv-t3w',rl.map(r=>`<span>→ правило ${DK.indexOf(r)+1}: ${ty(r.t)}</span>`).join('')):Y(b.ne_chinyu)?d('o-nv-t3q','<b>Не чиню:</b> '+ty(b.ne_chinyu)):sc?d('o-nv-t3y','нет правила на эту беду — допиши правило или «не чиню, потому что…»'):''))},
TR=(r,j)=>{const k=DK.indexOf(r),os=!!r.ostayotsya,n='delayu['+(j+1)+']',[z,ze]=ZQ(r,n),sc=Ls(r.scena).length||Y(r.itog),po=Y(r.poch)||Y(r.inache);
eR.push(...ze);
return d('o-nv-t3 '+(os?'o-nv-t3o':'o-nv-t3r'),d('o-nv-t3h',`<b class="o-nv-t3n">${k+1}</b><span>${ty(r.t)}</span>`)
+(z.length?d('o-nv-t3c',z.map(m=>`<span>← беда ${m}: ${ty(PK[m-1].t)}</span>`).join('')):'')
+(sc||po?d('o-nv-t3g',(sc?`<span class="o-nv-t3l">${os?'Как и сейчас':'Как будет'}</span>`+d('o-nv-t3s',SN(r.scena,n,eR)+(Y(r.itog)?d('o-nv-t3i','✓ '+ty(r.itog)):'')):'')+(po?'<span class="o-nv-t3l">Почему</span>'+d('o-nv-t3x',ty(r.poch)+(Y(r.inache)?d('o-nv-t3v','Иначе: '+ty(r.inache)):'')):'')):''))},
TS=N3?PK.map(TB).join(''):'',NG=DK.filter(v=>!v.ostayotsya).length,
RH=N3&&DY.length?`<h3 class="o-nv-h3">Что меняем — ${NG} ${Sk(NG)}${DK.length>NG?' · оставляю как есть — '+(DK.length-NG):''}</h3>`+DY.map((r,j)=>Y(r.t)?TR(r,j):'').join('')+eR.map(ER).join('')+(DY.length>DK.length?ER('delayu — у каждого пункта t: что меняем, одной фразой'):''):'',
pnw=(DY.length?(N3?RH:'<h3 class="o-nv-j">Делаю я</h3>'+(nvv(DY)?pv(DY,'delayu','У тебя:'):pn(DK,'o-nv-pg')+(DY.length>DK.length?ER('delayu — у каждого пункта t (заголовок) и p (пояснение)'):''))):ER('нет delayu — что делаю я: delayu:[{t, p}], от 1 до 4'))+(N3&&Y(B.dalshe)?d('o-nv-t3p','<b>Дальше делаю:</b> '+ty(B.dalshe)):'')+(OT.length?'<h3 class="o-nv-j">Нужно от тебя</h3>'+(nvv(OT)?pv(OT,'ot_tebya','Зачем:'):pn(OK,'o-nv-pg')+(OT.length>OK.length?ER('ot_tebya — у каждого пункта t (заголовок) и p (пояснение)'):'')):''),
Pc=Ls(B.pochemu).map(YO),WQ=['Лечит причину?','Не костыль?','Лучше других путей?'],
Bd=Ls(B.budet).map(v=>{const o=typeof v=='string'?{ok:v}:YO(v),bl=Y(o.bylo),st=Y(o.stalo),ok=Y(o.ok);
return ok?`<span class="o-nv-ch">${ic('check')}<span>${ty(ok)}</span></span>`:bl||st?`<span class="o-nv-ch o-nv-cb">${Y(o.t)?`<span class="o-nv-ct">${ty(o.t)}</span> `:''}<b>${bl?`<span class="o-nv-c1">${e(bl)}</span>`:''}${bl&&st?'<span class="o-nv-c2">→</span>':''}${st?`<span class="o-nv-c3">${e(st)}</span>`:''}</b></span>`:''}).filter(Boolean).slice(0,4),
hd=d('o-nv-h o-'+kz[0],(vt?d('o-nv-k',`<span class="o-nv-v"><i class="o-nv-c">${ic(kz[1])}</i>${ty(vt)}</span>`+(vp?`<span class="o-nv-u"><span class="o-nv-d">—&nbsp;</span>${ty(vp)}</span>`:'')):ER('нет verdikt.t — вердикт, до 4 слов: verdikt:{ton, t, p}'))+(K?'':ER('verdikt.ton — da, net, sporno или vopros'))+(Y(B.vopros)?`<p class="o-nv-a"><b>Ты спросил:</b> ${ty(B.vopros)}</p>`:'')),
pb=d('o-nv-s o-nv-p',`<span class="o-nv-t">${ic('alert-circle')}Проблема${Y(B.src)?` <span class="o-nv-tz">${ty(B.src)}</span>`:''}</span>`+(Y(B.problema)?`<p class="o-nv-n">${ty(B.problema)}</p>`:ER('нет problema — что не так, одной строкой до 12 слов'))
+(N3?KS+TS+eB.map(ER).join('')+(KT.length>KK.length?ER('kto — у каждого пункта imya (кто это) и chto (что делает)'):''):PK.length?pn(PK,'o-nv-pr'):'')+(PP.length>PK.length?ER('problema_punkty — у каждого пункта t (заголовок) и p (пояснение)'):'')
+(Fk.length?d('o-nv-x',Fk.map(f=>{const n=Y(f.n),m=n.match(/^([0-9][0-9.,%+]*(?:\s[0-9]{3})*)\s+([\p{L}₽$€].*)$/u);
return d('o-nv-f',`<b class="o-nv-g">${m?`<span class="o-nv-gv">${e(m[1])}</span> <span class="o-nv-gu">${e(m[2])}</span>`:e(n)}</b>`+d('o-nv-q',`<span class="o-nv-l">${ty(f.t)}</span>`+(Y(f.p)?`<span class="o-nv-r">${ty(f.p)}</span>`:'')))}).join('')):'')
+(Fa.length>Fk.length?ER('fakty — у каждого n (число) и t (что это)'):'')),
dm='delaem — у каждого пункта kto («Ты» или «Я») и t',
sl=d('o-nv-s o-nv-b',`<span class="o-nv-t">${ic('bulb')}Лучшее решение — предлагаю</span>`+(Y(B.sut)?`<h2 class="o-nv-e">${ak(B.sut)}</h2>`:ER('нет sut — суть решения до 14 слов, главное — в **двух звёздочках**'))
+(NP?pnw:'<h3 class="o-nv-j">Что делаем</h3>'+(Dk.length?d('o-nv-dl',Dk.map(v=>{const pt=Ls(v.put).map(Y).filter(Boolean).slice(0,6),pp=Y(v.p);
return d('o-nv-y',`<p class="o-nv-i"><span class="o-nv-wh">${e(Y(v.kto))}</span><span class="o-nv-dx">— ${ty(v.t)}${pt.length||pp?':':''}</span></p>`+(pt.length?d('o-nv-ph',pt.map((s,i)=>`<span class="o-nv-st">${i?'<i>→</i> ':''}<span class="o-nv-sx${s.length<=40?' o-nv-w':''}">${i==pt.length-1?`<b>${e(s)}</b>`:e(s)}</span></span>`).join('')):'')+(pp?`<p class="o-nv-dt">${ty(pp)}</p>`:''))}).join('')):ER(Da.length?dm:'нет delaem — что делаем: delaem:[{kto, t, put, p}], от 1 до 3'))
+(Dk.length&&Da.length>Dk.length?ER(dm):''))+(Bd.length?'<h3 class="o-nv-j">Что будет у тебя</h3>'+d('o-nv-cs'+(Ls(B.budet).some(v=>v&&typeof v=='object'&&(String(Y(v.bylo)||'')+String(Y(v.stalo)||'')).replace(/[^A-Za-zА-Яа-яЁё]/g,'').length>6)?' o-nv-cw':''),Bd.join('')):'')),
wy=d('o-nv-s o-nv-m','<h3>Почему это лучшее</h3>'+(Pc.length!=3?ER(Pc.length?'pochemu — ровно три, сейчас '+Pc.length:'нет pochemu — ровно три: pochemu:[{o, inache}]'):'')+(Pc.slice(0,3).some(r=>!Y(r.o)||!Y(r.inache))?ER('pochemu — у каждого o (ответ) и inache (чем хуже другой путь)'):'')
+Pc.slice(0,3).map((r,i)=>d('o-nv-rw',`<i class="o-nv-rc">${ic('check')}</i>`+d('o-nv-rb',`<b class="o-nv-rq">${e(Y(r.v)||WQ[i])}</b>`+(Y(r.o)?`<p class="o-nv-ra"><b>Да</b>&nbsp;— ${ty(r.o)}</p>`:'')+(Y(r.inache)?`<p class="o-nv-rn">Иначе: ${ty(r.inache)}</p>`:'')))).join(''));
return`<article class="o-nv-o">${hd+pb+sl+wy+PG(B.predlagayu)}</article>`}catch(x){return ER('Решение не нарисовалось: '+(x?.message??x))}},
SD=B=>{const ER=t=>d('o-er',e(t));try{
const P=Ls(B.punkty).map(YO).filter(v=>Y(v.bylo)||Y(v.stalo)).slice(0,8),ok=v=>v.ok!==0&&v.ok!==false,iz=nm(B.iz)>0?Math.round(nm(B.iz)):P.length,
n=Math.max(0,Math.min(iz,B.n!=null&&nm(B.n)>=0?Math.round(nm(B.n)):P.filter(ok).length)),K=iz&&n>=iz?VT.da:n?VT.sporno:VT.net,tt=Y(B.t),
hd=d('o-nv-h o-'+K[0],(Y(B.zadacha)?d('o-nv-tn',ic('target')+`<span>${ty(B.zadacha)}</span>`):'')+(tt?d('o-nv-k2',`<span class="o-nv-v"><i class="o-nv-c">${ic(K[1])}</i><span>${ty(tt)}${iz?` — <span class="o-nv-nb">${n} из ${iz}</span>`:''}</span></span>`+(iz&&iz<=12?`<span class="o-nv-sgm" role="img" aria-label="сделано ${n} из ${iz}">`+Array.from({length:iz},(_,i)=>`<i${i<n?' class="o-nv-on"':''}></i>`).join('')+'</span>':'')):ER('нет t — что сказать, до 5 слов: «Твои правки сделаны»'))+(Y(B.list)?d('o-nv-ls',ic('photo')+`<span>${ty(B.list)}</span>`+ic('arrow-up')):'')),
tl=d('o-nv-s o-nv-b2',`<span class="o-nv-t">${ic('message-circle')}По твоим словам</span>`+(P.length?d('o-nv-tls',P.map((v,i)=>`<article class="o-nv-tl${ok(v)?'':' o-nv-no'}"><span class="o-nv-ok" role="img" aria-label="${ok(v)?'сделано':'не сделано'}">${ic(ok(v)?'check':'x')}</span><i class="o-nv-nn">${i+1}</i>`
+d('o-nv-bf',`<span class="o-nv-lb">Было</span><p>${ty(v.bylo)}</p>`)+d('o-nv-sl',ic('arrow-down','o-nv-ar')+`<span class="o-nv-lb">Стало</span><p>${ty(v.stalo)}${Y(v.p)?' — '+ty(v.p):''}</p>`)+'</article>').join('')):ER('нет punkty — что сделано: punkty:[{bylo, stalo, p}], от 1 до 8'))
+(P.length&&P.some(v=>!Y(v.bylo)||!Y(v.stalo))?ER('punkty — у каждого bylo и stalo'):''));
return`<article class="o-nv-o">${hd+tl+PG(B.predlagayu,'нашёл по ходу')}</article>`}catch(x){return ER('Отчёт не нарисовался: '+(x?.message??x))}},
SC=B=>{const ER=t=>d('o-er',e(t));try{
const T=Y,O=YO,mn=s=>{const m=T(s).match(/^(\d{1,2})[:.](\d{2})$/);return m?+m[1]*60+ +m[2]:NaN},
mi=n=>{const a=Math.abs(n)%100,k=a%10;return n+' '+(a>10&&a<20?'минут':k==1?'минута':k>1&&k<5?'минуты':'минут')},
S=Ls(B.shagi).map(v=>Array.isArray(v)?{t:T(v[0]),s:T(v[1])}:v&&typeof v=='object'?{t:T(v.t),s:T(v.s)}:{t:T(v),s:''}).filter(v=>v.t),S8=S.length>8,ns=S.filter(v=>v.s=='sey').length,
tt=T(B.t),vr=T(B.vremya),id=nm(B.idet),pc=T(B.porciya),
P=Ls(B.pryamo).map(v=>typeof v=='string'?{t:v}:O(v)).filter(v=>T(v.t)).slice(0,4),
G=O(B.gotovo),gv=T(G.vremya),gt=T(G.t),TB=Ls(G.tablica).filter(Array.isArray).slice(0,6),CH=Ls(G.chisla).slice(0,4),kd=T(G.kadr),
L=O(B.dalshe),lv=T(L.vremya),lt=T(L.t),gp=(mn(lv)-mn(vr)+1440)%1440,
hd=d('o-sj-h',(tt?`<b class="o-sj-t">${ty(tt)}</b>`:ER('нет t — что делаю прямо сейчас, до 8 слов: «Сейчас пишу цикл на сервере»'))
+(vr||id>=0?`<span class="o-sj-m${id>45?' o-sj-rd':id>30?' o-sj-yl':''}">${e(vr)}${vr&&id>=0?' · ':''}${id>=0?'порция идёт '+Math.round(id)+' мин':''}</span>`:'')),
cv=S.length?`<ol class="o-sj-cv">`+S.slice(0,8).map((v,i)=>{const k=v.s=='da'?'ok':v.s=='sey'?'now':'nx';
return`<li class="o-sj-st o-sj-${k}" aria-label="${k=='ok'?'сделано':k=='now'?'сейчас':'впереди'}"><i class="o-sj-c">${k=='ok'?'✓':k=='now'?'':i+1}</i><span class="o-sj-sn">${e(v.t)}${k=='now'?' — сейчас':''}</span></li>`}).join('')+'</ol>':'',
pr=P.map(v=>{const k=T(v.kto)||'Я',a=nm(v.min),z=nm(v.iz),ov=a>z&&z>0,w=a>=0&&z>0?Math.min(100,a/z*100):-1,g=T(v.gde),M=MD[T(v.model).toLowerCase()];
return d('o-sj-p'+(ov?' o-sj-ov':''),`<i class="o-sj-av">${e(M?M[0][0]:k[0].toUpperCase())}</i>`+d('o-sj-pb',`<p><b>${e(k)}:</b> ${ty(v.t)}</p>`
+(a>=0||g?`<small>${a>=0?mi(Math.round(a))+(z>0?' из '+Math.round(z):''):''}${a>=0&&g?' · ':''}${e(g)}${ov?' · дольше обещанного':''}</small>`:'')
+(w>=0?`<span class="o-sj-bar" role="img" aria-label="${Math.round(a)} из ${Math.round(z)} минут"><i style="width:${w.toFixed(1)}%"></i></span>`:'')))}).join(''),
gx=(TB.length?`<table class="o-sj-tb">`+TB.map((r,i)=>'<tr>'+r.slice(0,4).map(c=>i?`<td>${e(T(c))}</td>`:`<th>${e(T(c))}</th>`).join('')+'</tr>').join('')+'</table>':'')
+(CH.length?d('o-sj-ch',CH.map(v=>{const[n,p]=Array.isArray(v)?v:[O(v).n,O(v).p];return d('o-sj-cn',`<b>${e(T(n))}</b><span>${e(T(p))}</span>`)}).join('')):'')
+(kd?d('o-sj-kd',ic('photo')+`<span>${ty(kd)}</span>`+ic('arrow-up')):''),
lb=t=>d('o-sj-l',e(t));
return`<article class="o-sj">`+hd+(vr?'':ER('нет vremya — время сейчас командой date: «17:41»'))
+lb(pc?`Порция «${pc}»: где мы`:'Порция: где мы')+(cv||ER('нет shagi — шаги порции: [[«что», «da» | «sey»], …], от 1 до 8'))+(S.length&&ns!=1?ER('в shagi ровно один шаг «sey» — что делается сейчас; сейчас их '+ns):'')+(S8?ER('шагов '+S.length+' — показаны первые 8: раздели порцию'):'')
+lb('Прямо сейчас')+(pr?d('o-sj-ps',pr):ER('нет pryamo — кто что делает прямо сейчас: pryamo:[{kto, t, min, iz, gde}]'))
+lb('Последнее готовое'+(gv?' · '+gv:''))+(B.gotovo==null?ER('нет gotovo — последнее готовое: {vremya, t, tablica | chisla | kadr}'):d('o-sj-g',(gx?d('o-sj-gv',gx):'')+(gt?d('o-sj-gt',ty(gt)):''))+(gx?'':ER('gotovo без кадра и чисел — покажи таблицей (tablica), числами (chisla) или кадром выше (kadr)')))
+lb('Дальше')+(lt?d('o-sj-d',(lv?`<b>${e(lv)}</b>`:'')+`<span>${ty(lt)}</span>`):ER('нет dalshe — когда следующий показ и что покажу: {vremya:«17:50», t}'))
+(lv&&!isNaN(gp)&&gp>720?ER('следующий показ в '+lv+' — раньше «сейчас» ('+vr+'): обещанное время прошло, назови новое'):lv&&!isNaN(gp)&&gp>30?ER('следующий показ через '+gp+' мин — дальше 30 минут от «сейчас»: порция длиннее правила'):'')
+(lt&&!lv?ER('dalshe без vremya — во сколько покажу: «17:50»'):'')+'</article>'}catch(x){return ER('Ответ «Сейчас» не нарисовался: '+(x?.message??x))}},
CR=s=>{const t=dc.createElement('template');t.innerHTML=s;t.content.querySelectorAll('script,iframe,object,embed,link,meta,base,form,style,noscript,animate[attributeName*=href i],set[attributeName*=href i]').forEach(x=>x.remove());
t.content.querySelectorAll('*').forEach(x=>[...x.attributes].forEach(a=>{const n=a.name.toLowerCase();(/^on/.test(n)||/^(href|src|xlink:href|action|formaction)$/.test(n)&&/^javascript:/i.test(a.value.replace(/[\s\u0000-\u001f\u007f-\u009f]/g,'')))&&x.removeAttribute(a.name)}));return t.innerHTML},
SF=B=>{const ER=t=>d('o-er',e(t));try{
const T=Y,O=YO,own=(m,k)=>({}).hasOwnProperty.call(m,k),
nw=h=>h.split(/(<[^>]*>)/).map((s,i)=>i%2?s:s.replace(/([^\s]*[-–][^\s]*)(\u00a0)?/g,(m,w,g)=>w.length>10?m:`<span class="o-sf-nw">${w}</span>`+(g?w.length>6?' ':g:''))).join(''),
tt=s=>nw(ty(s)),
g=(w,h,x,c,a='aria-hidden="true"')=>`<svg class="o-sf-i ${c}" viewBox="0 0 ${w} ${h}" ${a}>${x}</svg>`,
p=(q,c)=>`<path${c?` class="${c}"`:''} d="${q}"/>`,
r=(x,y,w,h,n,c='o-sf-p')=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${n}"/>`,
o=(x,y,n,c='o-sf-p')=>`<circle class="${c}" cx="${x}" cy="${y}" r="${n}"/>`,
lap=c=>r(8,3,32,24,4)+p('M2 30h44l-3 4H5z','o-sf-f')+(c||''),
Z={chat:r(5,3,38,30,6)+p('M5 12h38M12 19h17M12 26h24M11 7.5h.1M16 7.5h.1'),
finder:'<g transform="translate(6 0) scale(.6)">'+r(0,0,60,60,13,'o-sf-fb')+p('M32 0H47Q60 0 60 13V47Q60 60 47 60H33C30 52 29 44 29 36H36C35 24 34 14 32 0Z','o-sf-fl')+p('M32 0C28 14 27 25 27 36H35M14 17v7M45 17v7M13 41Q30 53 48 41','o-sf-fc')+'</g>',
chasy:o(24,18,15.5)+p('M24 18V8.5A9.5 9.5 0 1 1 15.8 22.7Z','o-sf-q')+p('M24 9v9l-7 4'),
noutbuk:lap(p('M15 11h18M15 18h12')),
'noutbuk-raduga':lap(['M24 15V6a9 9 0 0 1 7.8 4.5z','M24 15l7.8-4.5a9 9 0 0 1 0 9z','M24 15l7.8 4.5A9 9 0 0 1 24 24z','M24 15v9a9 9 0 0 1-7.8-4.5z','M24 15l-7.8 4.5a9 9 0 0 1 0-9z','M24 15l-7.8-4.5A9 9 0 0 1 24 6z'].map((q,i)=>p(q,'o-sf-c'+(i+1))).join('')),
kursor:lap(p('M20 7v17l4.3-4 2.8 6 3.6-1.7-2.8-5.9H34z','o-sf-f')),
fajl:p('M12 2h17l9 9v23H12z','o-sf-p')+p('M29 2v9h9')+p('M16 29l6-9 5 6 3-3 4 6z','o-sf-f'),
korzina:p('M13 10h22l-2 23H15z','o-sf-p')+p('M9 10h30M19 10V4h10v6M20 16v11M28 16v11'),
pravila:r(10,4,28,30,4)+p('M19 4h10M16 14l2.5 2.5 4-4M27 15h6M16 25l2.5 2.5 4-4M27 26h6'),
chelovek:o(24,11,8)+p('M9 34c0-9 6.7-13 15-13s15 4 15 13z','o-sf-p')},
dot=o(9,9,9,'o-sf-f'),
M={x:dot+p('M5.5 5.5l7 7M12.5 5.5l-7 7','o-sf-w'),ok:dot+p('M4.8 9.3l2.9 2.9 5.5-6','o-sf-w'),soon:o(9,9,7.9,'o-sf-dash')+p('M5.2 9.3l2.7 2.7 5-5.6'),off:dot+p('M5 9h8','o-sf-w'),
chk:p('M3 9.5l4 4 8.5-9'),next:o(9,9,7.5,'o-sf-dash')+p('M9 5v4l2.8 1.8'),minus:p('M4 9h10')},
mk=k=>g(18,18,M[k],'o-sf-m'),
ar=g(20,14,p('M2 7h15M11 1.5L17 7l-6 5.5'),'o-sf-a'),
flag=g(30,32,p('M6 3v27')+p('M7.5 4h20v15h-20z','o-sf-p')+p('M7.5 4h5v5h-5zM17.5 4h5v5h-5zM12.5 9h5v5h-5zM22.5 9h5v5h-5zM7.5 14h5v5h-5zM17.5 14h5v5h-5z','o-sf-f'),'o-sf-flag'),
kol=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),
dr=x=>g(200,80,x,'o-sf-dr'),
pic=x=>r(x,10,74,60,7)+o(x+20,27,6,'o-sf-q')+p(`M${x+8} 62l20-24 14 15 9-9 15 18z`,'o-sf-f'),
no=x=>r(x,10,74,60,7,'o-sf-dash')+p(`M${x+22} 25l30 30M${x+52} 25l-30 30`),
rows=(m,a,b)=>dr(r(20,6,160,19,5)+p('M32 15.5h90')+m+r(20,55,160,19,5)+p(a)+b),
duo=(a,b)=>d('o-sf-duo',d('o-sf-rr',a)+d('o-sf-gg',b)),
ln3=(w,x)=>g(220,20,x,w),
bx=x=>r(x,2,34,16,5),sar=x=>p(`M${x} 10h14M${x+9} 5.5l5 4.5-5 4.5`),
wn=x=>g(64,26,r(1,1,62,24,4)+p('M1 8h62M6 4.5h.1M11 4.5h.1M16 4.5h.1')+x,'o-sf-wm'),
W={puzyri:t=>d('o-sf-talk'+(t?' o-sf-to':''),kol(5,()=>'<i></i>')+(t?'<s></s>':'')),
polosy:()=>d('o-sf-mix',duo(ln3('o-sf-l',kol(9,i=>o(10+i*22,10,7))+o(210,10,9,'o-sf-f')+p('M207 7.6a3 3 0 1 1 4.3 2.7c-.9.5-1.3 1-1.3 2M210 15.4v.1','o-sf-w')),ln3('o-sf-l',kol(6,i=>o(10+i*22,10,7,'o-sf-f'))+kol(3,i=>o(142+i*22,10,7,'o-sf-dash'))+p('M204 2v16M205 3h12v9h-12z')))
+duo(ln3('o-sf-l',kol(4,i=>bx(3+i*60))+kol(3,i=>sar(43+i*60))),ln3('o-sf-l',bx(63)+sar(103)+bx(123)))
+duo(wn(r(12,13,30,7,3,'o-sf-q')+r(28,10,24,7,2,'o-sf-f')),wn(r(12,11,40,4,2,'o-sf-f')+r(17,17,30,6,3,'o-sf-q')))),
'plitki-nerovno':()=>dr(r(14,8,62,30,6)+r(84,16,40,48,6)+r(132,6,52,22,6)+r(26,46,48,28,6)+r(136,36,44,38,6)),
'plitki-rovno':()=>dr(kol(6,i=>r(14+i%3*60,8+(i>2?36:0),52,28,6))),
nalozhenie:()=>dr(r(30,8,100,44,8)+r(82,30,90,42,8,'o-sf-q')+p('M106 35v7M106 47.5v.5')),
rovno:()=>dr(kol(3,i=>r(24,6+i*25,152,19,6)+p(`M36 ${15.5+i*25}h${[96,70,112][i]}`))),
'kartinki-net':()=>dr(no(18)+no(108)),
'kartinki-est':()=>dr(pic(18)+pic(108)),
'stroka-pusto':()=>rows(r(20,31,160,18,5,'o-sf-dash'),'M32 64.5h70',''),
'stroka-est':()=>rows(r(20,30.5,160,19,5,'o-sf-f')+p('M32 40h108','o-sf-w'),'M32 64.5h70','')},
AL={puzyri:'пузыри переписки один под другим',polosy:'красные и зелёные полосы по очереди','plitki-nerovno':'плитки вразнобой','plitki-rovno':'плитки ровными рядами',nalozhenie:'одно налезло на другое',rovno:'строки ровно одна под другой','kartinki-net':'пустые рамки вместо картинок','kartinki-est':'картинки на месте','stroka-pusto':'средней строки нет','stroka-est':'средняя строка на месте'},
NZ=Object.keys(Z).join(', '),
znak=(z,n,E)=>own(Z,z)?g(48,36,Z[z],'o-sf-z'):(E.push(n+' — значок «'+T(z)+'» не знаю: '+NZ),''),
SH={ryad:(s,n,E)=>{const v=Math.round(nm(s.vsego)),N=v>=1?Math.min(v,30):0,G=Math.max(0,Math.min(N,Math.round(nm(s.gotovo))||0)),k=s.konec,P=O(s.puzyr),pp=T(s.podpis);
if(!(v>=1&&v<=30))E.push(n+'.vsego — число от 1 до 30');
else if(s.gotovo!=null&&!(nm(s.gotovo)>=0&&nm(s.gotovo)<=v))E.push(n+'.gotovo — число от 0 до '+v);
if(k!='vopros'&&k!='flag')E.push(n+'.konec — vopros или flag');
const no1=i=>`<i${i<G?' class="o-sf-on"':''}>${i+1}</i>`;
return(T(P.t)?d('o-sf-say',(T(P.kto)?`<small>${e(T(P.kto))}:</small>`:'')+tt(P.t)):'')+(N?`<div class="o-sf-run" role="img" aria-label="готово ${G} из ${N}">`+kol(N-1,no1)+d('o-sf-tl',no1(N-1)+(k=='vopros'?'<b>?</b>':k=='flag'?flag:''))+'</div>':'')+(pp?`<p class="o-sf-pod${k=='flag'?' o-sf-of':''}">${tt(pp)}</p>`:'')},
cepochka:(s,n,E)=>{const U=Ls(s.uzly).map(O);
if(!U.length)E.push(n+'.uzly — узлы: [{z, t}], от 1 до 5');
if(U.length>5)E.push(n+'.uzly — узлов '+U.length+', показаны первые 5');
return d('o-sf-chain',U.slice(0,5).map((u,i)=>{if(!T(u.t))E.push(n+'.uzly['+(i+1)+'] — нет t');return d('o-sf-node'+(u.novyj?' o-sf-new':u.bleklyj?' o-sf-pale':''),znak(u.z,n+'.uzly['+(i+1)+'].z',E)+`<span>${tt(u.t)}</span>`)}).join(`<span class="o-sf-link">${ar}</span>`))},
chislo:(s,n,E)=>{const c=T(s.chislo),pp=T(s.podpis),z=s.zapolnit,q=z==null?null:nm(z);
if(!c||!pp)E.push(n+' — у chislo нужны chislo и podpis');
if(q!=null&&!(q>=0&&q<=1))E.push(n+'.zapolnit — доля от 0 до 1');
return d('o-sf-num',znak(s.z,n+'.z',E)+d('o-sf-nv',`<b>${e(c)}</b><span>${tt(pp)}</span>`+(q>=0&&q<=1?`<div class="o-sf-bar"><i style="width:${(q*100).toFixed(1)}%"></i></div>`:'')))},
okna:(s,n,E)=>{const U=Ls(s.okna).map(O);
if(!U.length)E.push(n+'.okna — окна: [{imya, chto}], 1 или 2');
if(U.length>2)E.push(n+'.okna — окон '+U.length+', показаны первые 2');
return d('o-sf-wins',U.slice(0,2).map((u,i)=>{const c=T(u.chto),t=T(u.t),m=n+'.okna['+(i+1)+']';
if(!own(W,c))E.push(m+'.chto — «'+c+'» не знаю: '+Object.keys(W).join(', '));
return d('o-sf-win',d('o-sf-wt','<i></i><i></i><i></i>'+(T(u.imya)?`<span>${tt(u.imya)}</span>`:''))+(own(W,c)?`<div role="img" aria-label="${AL[c]}${t?': '+e(t):''}">${W[c](t)}</div>`:'')+(t?d('o-sf-chip',tt(t)):''))}).join(''))},
razgovor:(s,n,E)=>{const A=Ls(s.repliki).map(O),V=A.filter(v=>T(v.kto)&&T(v.t)),K=[];
if(!V.length||V.length<A.length)E.push(n+'.repliki — у каждой реплики kto и t');
return d('o-sf-chat',V.map(v=>{const k=T(v.kto);K.includes(k)||K.push(k);return d('o-sf-msg'+(K.indexOf(k)%2?' o-sf-rt':''),`<small>${e(k)}</small>${tt(v.t)}`)}).join(''))}},
sh=(x,n,only)=>{const s=O(x),v=T(s.vid),E=[],h=own(SH,v)?SH[v](s,n,E):(E.push(n+' — вид «'+v+'» не знаю: '+Object.keys(SH).join(', ')),'');return(only?'':h)+E.map(ER).join('')},
ST={budet:['plan','будет','next','soon'],sdelano:['done','уже сделано','chk','ok'],snyata:['off','снята','minus','off']},
P=Ls(B.pary).map(O),L=P.slice(0,10),S=L.map(v=>{const k=T(O(v.reshenie).sostoyanie);return own(ST,k)?k:'budet'}),
tile=(x,c,n,i,badge,m,E,min)=>{const miss=['t','shema','itog'].filter(k=>k=='shema'?!x.shema&&!T(x.ris):!T(x[k]));
const h=`<b class="o-sf-n">${i}</b><h3>${tt(x.t)}</h3>`,res=T(x.itog)?d('o-sf-res',mk(m)+`<span>${tt(x.itog)}</span>`):'';
return d('o-sf-t o-sf-'+c+(min?' o-sf-min':''),d('o-sf-hd',h+(min?res:'')+badge)+(T(x.ris)?min?'':d('o-sf-ris',CR(T(x.ris))):x.shema?sh(x.shema,n+'.shema',min):'')+(min?'':(T(x.pod)?`<p class="o-sf-pod">${tt(x.pod)}</p>`:'')+res)+(miss.length?ER(n+' — нет '+miss.map(k=>k=='shema'?'ris (свой рисунок) или shema':k).join(', ')):'')+E)},
pary=L.map((v,j)=>{const b=O(v.beda),x=O(v.reshenie),i=j+1,k=S[j],[c,word,bi,ri]=ST[k],raw=T(x.sostoyanie),min=L.length>5&&k!='budet';
return`<section class="o-sf-pair${min?' o-sf-mini':''}" aria-label="Беда ${i}">`+tile(b,'bad','pary['+i+'].beda',i,'','x','',min)
+(min?'':d('o-sf-jt o-sf-j'+c,k=='budet'?g(26,26,o(13,13,11.5,'o-sf-dash o-sf-p')+p('M13 7.5v10M8.5 13.5L13 18l4.5-4.5'),'o-sf-j'):g(26,26,o(13,13,13,'o-sf-f')+p('M13 7v11M8 13.5l5 5 5-5','o-sf-w'),'o-sf-j')))
+tile(x,c,'pary['+i+'].reshenie',i,`<span class="o-sf-badge">${mk(bi)}${word}</span>`,ri,own(ST,raw)?'':ER('pary['+i+'].reshenie.sostoyanie — budet, sdelano или snyata'),min)+'</section>'}).join(''),
V=O(B.verdikt),vt=T(V.t),vp=T(V.p),
opn=S.filter(k=>k=='budet').length,
N=L.length,cols=N>5?Math.ceil(N/2):N,wd=N?Math.min(15,(60-(cols-1)*2.5)/cols):0,ht=N>5?15:24,
lp=S.map((k,i)=>{const rw=N>5&&i>=cols?1:0,n=rw?N-cols:cols,x=42-(n*wd+(n-1)*2.5)/2+(i-(rw?cols:0))*(wd+2.5),y=N>5?10+rw*18:14,cx=x+wd/2,cy=y+ht/2,u=Math.min(1,wd/13);
return r(x.toFixed(2),y,wd.toFixed(2),ht,3,'o-sf-s'+(k=='budet'?'o':k=='sdelano'?'d':'g'))+p(k=='budet'?`M${cx.toFixed(2)} ${cy-5}v5.5M${cx.toFixed(2)} ${cy+4.5}v.5`:`M${(cx-4.5*u).toFixed(2)} ${cy}l${(3*u).toFixed(2)} 3 ${(5.5*u).toFixed(2)}-6`,k=='budet'?'o-sf-mo':'o-sf-w')}).join(''),
ikn=T(V.ikona),ikx=ikn?`<div class="o-sf-ik o-sf-ik${own(VT,V.ton)?V.ton:'vopros'}" role="img" aria-label="открыто ${opn} из ${N}"${ikn[0]=='<'?'':` data-i="${e(ikn)}"`}>${ikn[0]=='<'?CR(ikn):ic(ikn)}${opn?`<b>${opn}</b>`:''}</div>`:'',
top=d('o-sf-top',(ikn?ikx:g(84,66,r(9,3,66,47,6,'o-sf-ls')+p('M1 55h82l-5 8H6z','o-sf-lb')+lp,'o-sf-lap',`role="img" aria-label="ноутбук: открыто ${opn}, закрыто ${N-opn}"`))
+d('o-sf-tx',(vt?`<h2 class="o-sf-h">${nw(ak(vt))}</h2>`:ER('нет verdikt.t — заголовок: verdikt:{ton, t, p}'))+(vp?`<p class="o-sf-sub o-sf-v${own(VT,V.ton)?V.ton:'vopros'}">${tt(vp)}</p>`:'')+(T(B.vopros)?`<p class="o-sf-q2"><b>Ты спросил:</b> ${tt(B.vopros)}</p>`:'')))+(own(VT,V.ton)?'':ER('verdikt.ton — da, net, sporno или vopros')),
OA=Ls(B.ot_tebya),OT=OA.slice(0,3).map(v=>typeof v=='string'?{t:v}:O(v)),oe=OA.length>3?['ot_tebya — пунктов '+OA.length+', показаны первые 3']:[],
EX=Object.keys(B).filter(k=>!'b tip n e reshenie verdikt vopros pary ot_tebya pochemu'.split(' ').includes(k)&&Ls(B[k]).length),
you=OT.length?d('o-sf-you',g(30,30,p('M4 5h22a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H14l-7 6v-6H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z','o-sf-p')+p('M8 13.5h.1M15 13.5h.1M22 13.5h.1'),'o-sf-bb')+d('o-sf-yl',OT.map((v,j)=>{const ii=T(v.i),ik=own(IK,ii)?IK[ii]:IV.includes(ii)?ii:'',n='ot_tebya['+(j+1)+']';
if(!T(v.t))oe.push(n+'.t — что сделать тебе');
if(!ik)oe.push(n+'.i — значок из: '+IL);
if(!T(v.u))oe.push(n+'.u — зачем это тебе');
return d('o-sf-yi',ic(ik||'circle-check')+`<span>${j?'':'<em>От тебя:</em> '}${tt(v.t)}${T(v.u)?`<small>${tt(v.u)}</small>`:''}</span>`)}).join(''))):'',
Pc=Ls(B.pochemu),
trust=d('o-sf-trust',['Лечит причину','Не костыль','Лучше других'].map((w,i)=>{const v=Pc[i],ok=v!=null&&(typeof v!='object'||!!T(v.o));return`<span${ok?'':' class="o-sf-un"'}>${mk(ok?'ok':'off')}${w}</span>`}).join(''));
return SFC+`<article class="o-sf">`+top+(N?'':ER('нет pary — пары беда → решение: pary:[{beda, reshenie}], от 1 до 10'))+(P.length>10?ER('pary — пар '+P.length+', показаны первые 10'):'')+pary+you+oe.map(ER).join('')+(EX.length?ER('в карточке с pary не рисуется: '+EX.join(', ')+' — убери или дай своим блоком'):'')+trust+(Pc.length==3?'':ER('pochemu — ровно три, сейчас '+Pc.length))+'</article>'}catch(x){return ER('Светофор не нарисовался: '+(x?.message??x))}},
SFC=`<style>
.o-sf{min-width:0;padding:16px;border-radius:20px;background:var(--surface-1);box-shadow:inset 0 0 0 1px var(--border-strong);color:var(--text-primary)}
.o-sf h2,.o-sf h3,.o-sf p{margin:0}
.o-sf svg{display:block;flex:none}
.o-sf-i{fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.o-sf-i .o-sf-p{fill:var(--surface-2)}
.o-sf-i .o-sf-q{fill:color-mix(in srgb,currentColor 24%,var(--surface-2))}
.o-sf-i .o-sf-f{fill:currentColor;stroke:none}
.o-sf-i .o-sf-w{fill:none;stroke:var(--surface-2)}
.o-sf-i .o-sf-dash{stroke-dasharray:4 3}
.o-sf-i .o-sf-fb{fill:var(--fill-accent);stroke:none}
.o-sf-i .o-sf-fl{fill:var(--bg-accent);stroke:none}
.o-sf-i .o-sf-fc{fill:none;stroke:var(--text-primary);stroke-width:3.8}
.o-sf-i .o-sf-c1,.o-sf-i .o-sf-c2,.o-sf-i .o-sf-c3,.o-sf-i .o-sf-c4,.o-sf-i .o-sf-c5,.o-sf-i .o-sf-c6{stroke:none}
.o-sf-i .o-sf-c1{fill:var(--text-danger)}
.o-sf-i .o-sf-c2{fill:var(--text-warning)}
.o-sf-i .o-sf-c3{fill:var(--border-warning)}
.o-sf-i .o-sf-c4{fill:var(--fill-success)}
.o-sf-i .o-sf-c5{fill:var(--fill-accent)}
.o-sf-i .o-sf-c6{fill:var(--border-accent)}
.o-sf-top{display:flex;gap:16px;align-items:center;padding:12px 16px;border-radius:16px;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--border-strong)}
.o-sf-tx{min-width:0;flex:1}
.o-sf-lap{width:84px;height:66px;color:var(--text-primary)}
.o-sf-lap .o-sf-ls{fill:var(--surface-1);stroke-width:3.5}
.o-sf-lap .o-sf-lb{fill:currentColor;stroke:none}
.o-sf-lap .o-sf-so{fill:var(--border-warning);stroke:none}
.o-sf-lap .o-sf-sd{fill:var(--text-success);stroke:none}
.o-sf-lap .o-sf-sg{fill:var(--text-muted);stroke:none}
.o-sf-lap .o-sf-mo{stroke:var(--text-primary);stroke-width:2.8}
.o-sf-h{font-size:26px;line-height:30px;font-weight:700;letter-spacing:-.4px;text-wrap:balance}
.o-sf-h em{font-style:normal;color:var(--text-success)}
.o-sf .o-sf-sub{margin-top:3px;font-size:17px;line-height:22px;font-weight:600}
.o-sf-vda{color:var(--text-success)}
.o-sf-vnet{color:var(--text-danger)}
.o-sf-vsporno{color:var(--text-warning)}
.o-sf-vvopros{color:var(--text-accent)}
.o-sf .o-sf-q2{margin-top:4px;font-size:13px;line-height:17px;color:var(--text-secondary)}
.o-sf-pair{margin-top:16px}
.o-sf-t{--k:var(--text-danger);min-width:0;padding:11px 13px 12px}
.o-sf-bad{padding-bottom:14px;border:1.5px solid color-mix(in srgb,var(--text-danger) 40%,transparent);border-bottom:0;border-radius:16px 16px 0 0;background:var(--bg-danger)}
.o-sf-plan,.o-sf-done,.o-sf-off{--k:var(--text-success);padding-top:17px;border-radius:0 0 16px 16px}
.o-sf-plan{border:2px dashed color-mix(in srgb,var(--text-success) 70%,transparent);background:color-mix(in srgb,var(--bg-success) 45%,var(--surface-2))}
.o-sf-done{border:2.5px solid var(--text-success);background:var(--bg-success)}
.o-sf-off{--k:var(--text-muted);border:1.5px solid var(--border-strong);background:var(--surface-1)}
.o-sf-hd{display:flex;gap:10px;align-items:center;min-height:28px;margin-bottom:9px}
.o-sf-n{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;background:var(--k);color:var(--surface-2);font-size:15px;font-weight:700}
.o-sf-plan .o-sf-n{border:2px dashed var(--k);background:var(--surface-2);color:var(--k)}
.o-sf h3{flex:1;min-width:0;font-size:17px;line-height:21px;font-weight:700;text-wrap:balance}
.o-sf-badge{display:flex;gap:6px;align-items:center;flex:none;padding:3px 12px 3px 9px;border:1.5px solid var(--k);border-radius:999px;background:var(--surface-2);color:var(--k);font-size:14px;line-height:18px;font-weight:700;white-space:nowrap}
.o-sf-plan .o-sf-badge{border-style:dashed}
.o-sf-done .o-sf-badge{background:var(--k);color:var(--surface-2)}
.o-sf-badge .o-sf-m{width:16px;height:16px}
.o-sf-m{width:18px;height:18px}
.o-sf-res{display:flex;gap:7px;align-items:center;margin-top:8px;color:var(--k);font-size:15px;line-height:19px;font-weight:700}
.o-sf-res span{min-width:0}
.o-sf .o-sf-pod{margin-top:7px;font-size:13px;line-height:17px;color:var(--text-secondary)}
.o-sf .o-er{margin-top:8px}
.o-sf-jt{position:relative;z-index:2;height:0;color:var(--text-success)}
.o-sf-joff{color:var(--text-muted)}
.o-sf .o-sf-j{position:absolute;left:50%;top:-13px;width:26px;height:26px;margin-left:-13px}
.o-sf-say{width:fit-content;max-width:100%;margin:0 0 8px auto;padding:4px 11px;border-radius:14px 14px 4px 14px;background:var(--surface-2);box-shadow:inset 0 0 0 1.5px var(--border-strong);font-size:14px;line-height:19px}
.o-sf-say small{margin-right:6px;font-size:13px;color:var(--text-muted)}
.o-sf-run{display:flex;flex-wrap:wrap;gap:5px 3px;align-items:center}
.o-sf-run i,.o-sf-run b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;font-style:normal;font-size:13px;line-height:1;font-weight:700;font-variant-numeric:tabular-nums}
.o-sf-run i{border:1.5px solid color-mix(in srgb,var(--k) 55%,transparent);background:var(--surface-2);color:var(--k)}
.o-sf-plan .o-sf-run i,.o-sf-done .o-sf-run i{border-style:dashed}
.o-sf-run i.o-sf-on{border:1.5px solid var(--k);background:var(--k);color:var(--surface-2)}
.o-sf-run b{width:30px;height:30px;background:var(--k);color:var(--surface-2);font-size:17px}
.o-sf-tl{display:flex;gap:3px;align-items:center}
.o-sf-flag{width:28px;height:30px;color:var(--text-primary)}
.o-sf-chain{display:flex;align-items:stretch}
.o-sf-node{display:flex;flex:1 1 0;flex-direction:column;gap:5px;align-items:center;justify-content:center;min-width:0;padding:7px 4px 8px;border:1.5px solid color-mix(in srgb,var(--k) 40%,transparent);border-radius:12px;background:var(--surface-2);font-size:13px;line-height:16px;font-weight:600;text-align:center}
.o-sf-node span{min-width:0;max-width:100%}
.o-sf-node .o-sf-z{width:48px;height:36px;color:var(--k)}
.o-sf-new{border:2.5px solid var(--k);color:var(--k);font-weight:700}
.o-sf-pale{border-color:var(--border-strong);color:var(--text-muted);font-weight:500}
.o-sf-node.o-sf-pale .o-sf-z{color:var(--text-muted)}
.o-sf-link{display:flex;flex:0 0 24px;align-items:center;justify-content:center;color:var(--k)}
.o-sf-a{width:20px;height:14px}
.o-sf-num{display:flex;gap:14px;align-items:center;padding:10px 14px;border-radius:12px;background:var(--surface-2);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--k) 40%,transparent)}
.o-sf-num .o-sf-z{width:56px;height:42px;color:var(--k)}
.o-sf-nv{display:flex;flex:1;flex-wrap:wrap;gap:2px 10px;align-items:baseline;min-width:0}
.o-sf-nv b{min-width:0;max-width:100%;color:var(--k);font-size:34px;line-height:38px;font-weight:700}
.o-sf-nv span{min-width:0;font-size:14px;line-height:18px;color:var(--text-secondary)}
.o-sf-bar{flex:1 0 100%;height:9px;margin-top:3px;overflow:hidden;border-radius:5px;background:color-mix(in srgb,var(--k) 18%,transparent)}
.o-sf-bar i{display:block;height:100%;background:var(--k)}
.o-sf-wins{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:8px}
.o-sf-win{display:flex;flex-direction:column;min-width:0;overflow:hidden;border:1.5px solid color-mix(in srgb,var(--k) 40%,transparent);border-radius:11px;background:var(--surface-2)}
.o-sf-wt{display:flex;gap:5px;align-items:center;padding:3px 9px;border-bottom:1px solid var(--border-strong);font-size:12px;line-height:15px;color:var(--text-secondary)}
.o-sf-wt i{flex:none;width:7px;height:7px;border-radius:50%;background:var(--border-strong)}
.o-sf-wt span{min-width:0;margin-left:3px}
.o-sf-dr{width:100%;height:88px;padding:4px 0;color:var(--k)}
.o-sf-talk{position:relative;display:flex;flex-direction:column;gap:5px;align-items:flex-start;padding:8px 9px 9px}
.o-sf-talk i{position:relative;width:42%;height:18px;border:1.5px solid var(--border-strong);border-radius:10px;background:var(--surface-1)}
.o-sf-talk i::after{content:"";position:absolute;left:10px;right:28%;top:5.5px;height:4px;border-radius:2px;background:var(--border-strong)}
.o-sf-talk i:nth-of-type(even){align-self:flex-end}
.o-sf-talk s{position:absolute;left:50%;top:10px;bottom:6px;margin-left:-1.5px;border-left:3px dashed var(--k)}
.o-sf-talk s::after{content:"";position:absolute;left:-8px;bottom:-5px;border:6.5px solid transparent;border-top:9px solid var(--k);border-bottom:0}
.o-sf-chip{align-self:center;max-width:calc(100% - 16px);margin:auto 8px 8px;padding:1px 22px;border:1.5px solid var(--text-success);border-radius:8px;background:var(--bg-success);color:var(--text-success);font-size:13px;line-height:18px;font-weight:700;text-align:center}
.o-sf-mix{display:flex;flex-direction:column;gap:6px;padding:8px 9px}
.o-sf-duo{overflow:hidden;border-radius:8px}
.o-sf-rr,.o-sf-gg{display:flex;align-items:center;justify-content:center;min-height:28px;padding:1px 6px}
.o-sf-rr{background:var(--bg-danger);color:var(--text-danger)}
.o-sf-gg{background:var(--bg-success);color:var(--text-success)}
.o-sf .o-sf-l{width:220px;max-width:100%;height:20px;stroke-width:1.8}
.o-sf .o-sf-wm{width:64px;height:26px;margin:2px 0;stroke-width:1.8}
.o-sf-chat{display:flex;flex-direction:column;gap:6px}
.o-sf-msg{align-self:flex-start;max-width:85%;padding:6px 11px;border-radius:14px 14px 14px 4px;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--border-strong);font-size:14px;line-height:19px}
.o-sf-msg small{display:block;font-size:11.5px;line-height:14px;color:var(--text-muted)}
.o-sf-rt{align-self:flex-end;border-radius:14px 14px 4px 14px;box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--k) 45%,transparent)}
.o-sf-you{display:flex;gap:12px;align-items:center;margin-top:16px;padding:11px 14px;border:2px solid var(--border-warning);border-radius:16px;background:var(--bg-warning)}
.o-sf .o-sf-bb{width:30px;height:30px;color:var(--text-warning)}
.o-sf-yl{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;flex:1;min-width:0}
.o-sf-yi{display:flex;gap:8px;align-items:flex-start;font-size:18px;line-height:23px;font-weight:700}
.o-sf-yi .ti{flex:none;margin-top:3px;color:var(--text-warning)}
.o-sf-yi>span{min-width:0}
.o-sf-yi em{font-style:normal;color:var(--text-warning)}
.o-sf-yi small{display:block;font-size:13px;line-height:17px;font-weight:500;color:var(--text-secondary)}
.o-sf-trust{display:flex;flex-wrap:wrap;gap:6px 20px;justify-content:center;margin-top:10px;color:var(--text-success);font-size:13px;line-height:17px;font-weight:600}
.o-sf-trust>span{display:flex;gap:6px;align-items:center;white-space:nowrap}
.o-sf-trust .o-sf-m{width:16px;height:16px}
.o-sf-trust>.o-sf-un{color:var(--text-muted)}
.o-sf-nw{white-space:nowrap}
.o-sf-yi:only-child .ti{display:none}
.o-sf-off .o-sf-res{color:var(--text-secondary)}
.o-sf-plan .o-sf-of,.o-sf-done .o-sf-of,.o-sf-off .o-sf-of{color:var(--k);font-size:18px;line-height:23px;font-weight:800;text-align:center}
.o-sf .o-sf-off .o-sf-of{color:var(--text-secondary)}
.o-sf-done .o-sf-run,.o-sf-off .o-sf-run{justify-content:center}
.o-sf-done .o-sf-run i,.o-sf-off .o-sf-run i{width:18px;height:18px;font-size:0}
.o-sf-done .o-sf-run i.o-sf-on,.o-sf-off .o-sf-run i.o-sf-on{width:11px;height:11px}
.o-sf-mini{margin-top:8px}
.o-sf-t.o-sf-min{padding-top:8px;padding-bottom:8px}
.o-sf-min .o-sf-hd{flex-wrap:wrap;row-gap:4px;margin:0}
.o-sf .o-sf-min h3{flex:0 1 auto;font-size:15px;line-height:19px}
.o-sf-min .o-sf-n{width:22px;height:22px;font-size:13px}
.o-sf-min .o-sf-res{flex:1 1 auto;margin:0;font-size:13px;line-height:17px}
.o-sf-min .o-sf-badge{margin-left:auto}
@container (min-width:481px){.o-sf-min .o-sf-hd{flex-wrap:nowrap}.o-sf-min .o-sf-res{flex:1 1 0}.o-sf-plan.o-sf-min .o-sf-res .o-sf-m,.o-sf-done.o-sf-min .o-sf-res .o-sf-m,.o-sf-off.o-sf-min .o-sf-res .o-sf-m{display:none}}
@container (max-width:480px){.o-sf{padding:10px;border-radius:16px}.o-sf-top{gap:10px;padding:10px}.o-sf-lap{width:58px;height:47px}.o-sf-h{font-size:21px;line-height:25px}.o-sf .o-sf-sub{font-size:15px;line-height:19px}.o-sf-t{padding-left:9px;padding-right:9px}.o-sf-hd{flex-wrap:wrap;row-gap:7px}.o-sf h3{flex:1 1 calc(100% - 38px);font-size:16px}.o-sf-badge{margin-left:38px}.o-sf-chain{flex-direction:column}.o-sf-node{flex:none;flex-direction:row;gap:12px;justify-content:flex-start;padding:6px 12px;font-size:14px;line-height:18px;text-align:left}.o-sf-node .o-sf-z{width:44px;height:34px}.o-sf-link{flex:none;height:16px}.o-sf-a{width:16px;height:10px;transform:rotate(90deg)}.o-sf-you{gap:9px;padding:10px}.o-sf-yi{font-size:16px;line-height:21px}}
.o-sf{--o-bad:var(--text-danger);--o-bad-bg:var(--bg-danger);--o-good:var(--text-success);--o-good-bg:var(--bg-success);--o-warn:var(--text-warning);--o-warn-bg:var(--bg-warning);--o-info:var(--text-accent);--o-info-bg:var(--bg-accent);--o-ink:var(--text-primary);--o-mut:var(--text-secondary);--o-line:var(--border-strong);--o-paper:var(--surface-2)}
.o-sf-ris{min-width:0;max-width:100%;overflow-wrap:anywhere;font-size:14px;line-height:1.4;color:var(--text-primary)}
.o-sf-ris img,.o-sf-ris svg{max-width:100%;height:auto}
.o-sf-ik{position:relative;display:grid;place-items:center;flex:none;width:64px;height:64px;border-radius:50%;background:var(--bg-accent);color:var(--text-accent);font-size:34px;line-height:1}
.o-sf-ikda{background:var(--bg-success);color:var(--text-success)}
.o-sf-iknet{background:var(--bg-danger);color:var(--text-danger)}
.o-sf-iksporno{background:var(--bg-warning);color:var(--text-warning)}
.o-sf-ik .ti{font-size:34px}
.o-sf .o-sf-ik>svg{width:34px;height:34px}
.o-sf-ik b{position:absolute;top:-4px;right:-4px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;background:var(--text-danger);color:var(--surface-2);font-size:12px;line-height:22px;font-weight:700;text-align:center}
.o-sf-ris{container-type:inline-size}
.o-sf-ris .o-ryad{display:flex;gap:10px;align-items:stretch}
.o-sf-ris .o-ryad>*{flex:1 1 0;min-width:0}
.o-sf-ris .o-ryad>.o-strelka{flex:none}
.o-sf-ris .o-strelka{display:flex;flex-direction:column;gap:2px;align-items:center;justify-content:center;max-width:110px;font-size:12px;line-height:1.3;text-align:center}
.o-sf-ris .o-strelka>.ti{font-size:28px}
.o-sf-ris .o-okno{overflow:hidden;border:1px solid var(--o-line);border-radius:12px;background:var(--o-paper)}
.o-sf-ris .o-okno-z{display:flex;gap:6px;align-items:center;padding:6px 10px;background:color-mix(in srgb,var(--o-line) 25%,var(--o-paper));font-size:13px;color:var(--o-mut)}
.o-sf-ris .o-okno-t{display:flex;flex-direction:column;gap:7px;padding:10px}
.o-sf-ris .o-puz{align-self:flex-start;max-width:85%;padding:6px 10px;border-radius:12px;background:var(--o-info-bg)}
.o-sf-ris .o-puz small{display:block;font-size:11px;color:var(--o-mut)}
.o-sf-ris .o-sprava{align-self:flex-end;margin-left:auto}
.o-sf-ris .o-plashka{display:inline-flex;gap:5px;align-items:center;width:fit-content;max-width:100%;padding:3px 10px;border-radius:12px;font-size:13px}
.o-sf-ris .o-stroka{display:flex;gap:8px;align-items:flex-start;padding:3px 0}
.o-sf-ris .o-stroka>.ti{flex:none;margin-top:1px;font-size:18px}
.o-sf-ris .o-ramka{border:1.5px dashed currentColor}
.o-sf-ris .o-zach{opacity:.6;text-decoration:line-through}
.o-sf-ris .o-shtrih{background:repeating-linear-gradient(135deg,var(--o-paper) 0 8px,color-mix(in srgb,var(--o-line) 25%,var(--o-paper)) 8px 16px)}
.o-sf-ris .o-bad{color:var(--o-bad)}.o-sf-ris .o-good{color:var(--o-good)}.o-sf-ris .o-warn{color:var(--o-warn)}.o-sf-ris .o-info{color:var(--o-info)}.o-sf-ris .o-mut{color:var(--o-mut)}
.o-sf-ris .o-fon-bad{background:var(--o-bad-bg)}.o-sf-ris .o-fon-good{background:var(--o-good-bg)}.o-sf-ris .o-fon-warn{background:var(--o-warn-bg)}.o-sf-ris .o-fon-info{background:var(--o-info-bg)}
@container (max-width:420px){.o-sf-ris .o-ryad{flex-direction:column}.o-sf-ris .o-ryad>*{flex:none}.o-sf-ris .o-ryad>.o-strelka{max-width:none;flex-direction:row;gap:6px}.o-sf-ris .o-strelka>.ti{transform:rotate(90deg)}}
@container (max-width:480px){.o-sf-ik{width:52px;height:52px}.o-sf-ik .ti{font-size:28px}.o-sf .o-sf-ik>svg{width:28px;height:28px}}
</style>`,
PC=B=>{const ER=t=>d('o-er',e(t));try{
const T=Y,O=YO,k=Math.floor(nm(B.k)),k1=k>=1?k+1:0,pst=[true,1,'1','true'].includes(B.poslednyaya),tt=T(B.t),zd=T(B.zadacha),
LN=Ls(B.lenta).slice(0,8).map((v,i)=>{const a=Array.isArray(v)?v:v&&typeof v=='object'?[v.t,v.s]:[v,''];return{t:T(a[0]),s:T(a[1]),i:i+1}}).filter(v=>v.t),
SO=O(B.sdelano),ST=Ls(SO.t).map(T).filter(Boolean).slice(0,3),GA=Array.isArray(SO.glavnoe)?SO.glavnoe:[SO.glavnoe],gn=T(GA[0]),gc=T(GA[1]),kd=T(SO.kadr),cn=T(SO.cena)||T(B.cena),
DO=O(B.dalshe),PN=Ls(DO.punkty).map(T).filter(Boolean).slice(0,3),PO=T(DO.poluchish),VR=T(DO.vremya),DL=T(DO.dlit),
lb=t=>d('o-sj-l',e(t)),av='<i class="o-sj-av o-pc-av" aria-hidden="true">✓</i>',
hd=d('o-sj-h',`<b class="o-sj-t o-pc-tt"><i class="o-sj-c o-pc-ck" aria-hidden="true">✓</i><span>${e(k>=1?'Порция '+k+' готова':'Порция готова')}${tt?': '+ty(tt):''}</span></b>`+(cn?`<span class="o-sj-m o-pc-m">${e(cn)}</span>`:'')),
cv=LN.length?`<ol class="o-sj-cv">`+LN.map(v=>{const c=v.s=='da'?'ok':v.s=='dalshe'?'now':'nx';
return`<li class="o-sj-st o-sj-${c}" aria-label="${c=='ok'?'сделано':c=='now'?'дальше':'впереди'}"><i class="o-sj-c">${c=='ok'?'✓':c=='now'?'':v.i}</i><span class="o-sj-sn">${e(v.t)}${c=='now'?' — дальше':''}</span></li>`}).join('')+'</ol>':ER('нет lenta — все порции задачи по порядку: [[«название», «da» | «dalshe» | «»], …], от 1 до 8'),
sd=d('o-sj-p o-pc-gr',av+d('o-sj-pb',(ST.length?ST.map(s=>`<p>${ty(s)}</p>`).join(''):ER('нет sdelano.t — что сделал, одной строкой: «Сверил счёт и договор у всех 185 заказов»'))
+(gn?d('o-sj-ch',d('o-sj-cn',`<b>${ty(gn)}</b>`+(gc?`<span>${ty(gc)}</span>`:''))):'')+(kd?d('o-sj-kd',ic('photo')+`<span>${ty(kd)}</span>`):''))),
tx=PN.map(ty).join('<br>')+(PO?(PN.length?'<br>':'')+`<strong class="o-pc-pl">Ты получишь:</strong> ${ty(PO)}`:''),
dl=pst?d('o-sj-p o-pc-gr o-pc-fin',av+d('o-sj-pb','<p>Все порции готовы</p>'))
:lb(k1?'Дальше — порция '+k1:'Дальше — следующая порция')+(B.dalshe==null?ER('нет dalshe — что сделаю в следующей порции: {punkty, poluchish, vremya, dlit}')
:(VR||tx?d('o-sj-d',(VR?DL?d('o-pc-vt',`<b>${e(VR)}</b><small>${e(DL)}</small>`):`<b>${e(VR)}</b>`:'')+(tx?`<span>${tx}</span>`:'')):'')
+(PN.length?'':ER('нет dalshe.punkty — что сделаю дальше, от 1 до 3 пунктов'))+(PO?'':ER('нет dalshe.poluchish — что получит Ян: «сразу видно, какие заказы перепроверить»'))
+(VR?'':ER('нет dalshe.vremya — к какому часу покажу следующую порцию: «09:00»')));
return`<article class="o-sj">`+hd+(k>=1?'':ER('нет k — номер готовой порции: k:1'))+(B.vsya?VsyaZadacha(B.vsya,0,'o-er')[0]:lb(zd?`Порции задачи «${zd}»: где мы`:'Порции задачи: где мы')+cv)
+lb(k>=1?'Сделано в порции '+k:'Сделано в порции')+sd+dl+'</article>'}catch(x){return ER('Ответ «Порция» не нарисовался: '+(x?.message??x))}},
RN=B=>{const ER=t=>d('o-er',e(t));try{
const O=v=>v&&typeof v=='object'&&!Array.isArray(v)?v:{},T=v=>typeof v=='string'||typeof v=='number'?String(v).trim():'',
ce=(c,r)=>{c=O(c);const n=T(c.n),b=O(c.bar),a=nm(b.a),z=nm(b.b),q=O(c.dots),N=Math.round(nm(q.n)),k=Math.min(N,92),g=Math.round(N>92?nm(q.ok)/N*92:nm(q.ok))||0;
return d('o-wce'+(['beda','warn','new','wait','ok'].includes(c.ton)?' o-wt-'+c.ton:'')+(r?' o-wr':''),d('o-wtq',`<b class="o-wn${/\d/.test(n)?'':' o-wnw'}">${e(n||'—')}</b>`+(T(c.src)?`<em class="o-wsc">${e(T(c.src))}</em>`:''))+(T(c.p)?d('o-wp',e(T(c.p))):'')
+(a>=0&&z>0?`<div class="o-wbr" title="${e(a)} из ${e(z)}"><i style="width:${Math.min(100,a/z*100).toFixed(1)}%"></i></div>`:'')+(k>0?`<div class="o-wdt" aria-hidden="true">`+Array.from({length:k},(_,i)=>`<i${i<g?' class="o-wy"':''}></i>`).join('')+'</div>':''))},
st=(s,i)=>d('o-wsr',d('o-wsl',`<i>${i+1}</i>`+e(T(s.t)))+d('o-wbd',ce(s.now)+`<span class="o-wa">${ic('arrow-right')}</span>`+ce(s.next,1))),
sl=(t,x)=>d('o-wsp'+(x?'':' o-wno'),`<i class="o-wck">${x?ic('check'):'?'}</i><b class="o-wsn">${t}</b><p>${x?e(x):'не доказано'}</p>`),
rw=(h,t)=>T(t)?`<div><b>${h}</b> ${e(T(t))}</div>`:'',
S=Ls(B.shema).filter(s=>s&&typeof s=='object'&&!Array.isArray(s)&&(s.now||s.next||s.t)).slice(0,3),P=O(B.pechati),Pd=O(B.podrobnee),V=B.proveril&&typeof B.proveril=='object'&&!Array.isArray(B.proveril)?B.proveril:{t:B.proveril},
pb=T(B.problema),rs=T(B.reshenie),kn=T(B.knopka),vt=T(V.t),C=typeof B.cena=='object'&&B.cena&&!Array.isArray(B.cena)?B.cena:{v:B.cena},cv=T(C.v),
nv=/^не\s+(провер|смотр)/i.test(vt),vr=nv?vt.includes(':')&&vt.slice(vt.indexOf(':')+1).trim()||vt:vt,
M=Ls(B.menyayu).slice(0,4).map(v=>{const[g,c]=v&&v.constructor==Object?[v.gde,v.chto]:[].concat(v),a=T(g),b=T(c);return a&&b?`<b>${e(a)}</b> — ${e(b)}`:e(a||b)}).filter(Boolean),
R=Ls(B.otbros).map(v=>{const[a,b]=v&&v.constructor==Object?[v.put,v.pochemu]:[].concat(v),x=T(a),y=T(b);return x||y?d('o-wrc',ic('x')+`<span>${x?`<s>${e(x)}</s>`:''}${x&&y?' — ':''}${e(y)}</span>`):''}).filter(Boolean).slice(0,2),
k=[P.pr,P.nk,P.lu].filter(x=>T(x)).length,
ss=(x,c)=>{const v=[].concat(x??[]),z=nm(v[0]);return z>0?`<i class="o-wx${c}" style="flex:${Math.min(z,1e6)}">${e(T(v[0]))} ${e(T(v[1]))}</i>`:''},
sp=ss(O(V.strip).a,'a')+ss(O(V.strip).b,'b'),
cz=Ls(V.chips).map(c=>{c=typeof c=='string'?{t:c}:O(c);return T(c.ok)?`<span class="o-wnc">${ic('check')}${e(T(c.ok))}</span>`:T(c.b)||T(c.t)?`<span class="o-wnc">${T(c.b)?`<b>${e(T(c.b))}</b>`:''}${e(T(c.t))}</span>`:''}).join(''),
lu=Ls(Pd.luchshe).map(v=>{const[a,b]=v&&v.constructor==Object?[v.put,v.pochemu]:[].concat(v),x=T(a),y=T(b);return x||y?`<li>${ic('x')}<span>${x?`<b>${e(x)}</b>`:''}${x&&y?' — ':''}${e(y)}</span></li>`:''}).join(''),
mo=rw('Чем грозит:',Pd.grozit)+rw('Решение полностью:',Pd.reshenie)+rw('Замеры:',Pd.zamery)+rw('Исхожу из:',Pd.ishozhu)+rw('Правильное:',Pd.pr)+rw('Не костыль:',Pd.nk)+(lu?`<div><b>Лучше других — почему хуже:</b><ul>${lu}</ul></div>`:'')+rw('Проверил:',Pd.proveril),
pt=d('o-wpt'+(!vt||nv?' o-wnv':''),ic(!vt||nv?'alert-circle':'clipboard-check')+`<span>${!vt?'Не проверено — доводы на словах':nv?'<b>Не проверено:</b> '+e(vr):'<b>Проверил:</b> '+e(vt)}</span>`+(mo?`<em>подробнее${ic('chevron-down')}</em>`:'')),
vz=pt+(sp?`<div class="o-wms"><div class="o-wmt">${sp}</div>${T(O(V.strip).sum)?`<b>= ${e(T(O(V.strip).sum))}</b>`:''}</div>`:'')+(cz?d('o-wcp',cz):'');
return d('o-wc',(T(B.zadacha)?d('o-wk',`<b>Задача:</b> ${e(T(B.zadacha))}`):'')
+d('o-wd',d('o-wsq',d('o-wsh',d('o-wha',`<span class="o-wtg">${ic('alert-circle')}Проблема</span>`+d('o-whn',e(pb||'—')))+'<i></i>'+d('o-whb',`<span class="o-wtg">${ic('bulb')}Решение</span>`+d('o-whn',e(rs||'—'))))
+[!pb&&'нет problema — что не так, до 3 слов',!rs&&'нет reshenie — что делаем, до 3 слов',!S.length&&'нет shema — шаги «было → будет», от 1 до 3'].filter(Boolean).map(ER).join('')+S.map(st).join('')))
+d('o-wd',d('o-whh',`<span class="o-whl">${ic('pencil')}Что меняю</span>`+(cv?`<span class="o-wpr"><b>${e(cv)}</b>${T(C.s)?`<small>${e(T(C.s))}</small>`:''}</span>`:''))
+(cv?'':ER('нет cena — сколько это стоит: cena:{v, s}'))+(kn&&!M.length?ER('нет «Что меняю» — menyayu: где и что правишь'):'')
+(M.length?d('o-wch',M.map(h=>`<span class="o-wcc">${ic('pencil')}<span>${h}</span></span>`).join('')):'')+(T(B.risk)?`<div class="o-wrk">${ic('alert-triangle')}<span>${e(T(B.risk))}</span></div>`:''))
+d('o-wd',d('o-wh2',`<h3 class="o-wh3">Почему не костыль</h3><span class="o-wcn${k<3?' o-wcw':''}">${ic('shield-check')}${k} из 3 доказано</span>`)
+d('o-wsg',sl('Правильное',T(P.pr))+sl('Не костыль',T(P.nk))+sl('Лучше других',T(P.lu)))
+(R.length?d('o-wrj',d('o-wrl',ic('x')+'отбросил '+R.length)+d('o-wrcs',R.join(''))):'')
+(mo?`<details class="o-wpv"><summary class="o-wsm">${vz}</summary><div class="o-wmb">${mo}</div></details>`:d('o-wpv',d('o-wsm',vz))))
+(T(B.otTebya)?d('o-wot',ic('user')+`<span><b>от тебя:</b> ${e(T(B.otTebya))}</span>`):'')
+d('o-wct',(kn?bt(kn,T(B.prompt),'o-wb'):B.knopka&&typeof B.knopka!='string'&&typeof B.knopka!='number'?ER('кнопка — строкой: knopka:\'Да, …\''):'')+d('o-wnt',ic('pencil')+'<span>Не так — напиши словами, что поменять</span>'))
+(T(B.predlagayu)?d('o-wpf',ic('bulb')+`<span><b>Ты не просил — предлагаю:</b> ${e(T(B.predlagayu))}</span>`):''))}catch(x){return ER('Проблема → Решение не нарисовалось: '+(x?.message??x))}},
BL={
chisla:B=>{const E=B.e||[];return`<div class="o-cs" style="--c:${cl(E.length)};--r:2">`+E.map(([t,a,b,h])=>{const p=nm(a),q=nm(b);
return d('o-k',d('o-cp',e(t))+d('o-v o-'+(h==null||p==q||isNaN(p+q)?'bl':(q>p)==!!h?'gr':'rd'),`<span>${e(a)}</span>${ic('arrow-right')}<b>${e(b)}</b>`))}).join('')+'</div>'},
'bylo-stalo':B=>d('o-ls o-pr',(B.e||[]).map(([a,b,h])=>d('o-bs o-'+(h==null||h?'gr':'rd'),d('o-bc',e(a))+ic('arrow-right','o-ar')+d('o-bc o-af',e(b)))).join('')),
spisok:B=>d('o-ls',(B.e||[]).map((s,i)=>{const o=s&&s.constructor==Object?s:(([t,p,c])=>({t,p,ton:c}))([].concat(s));
const P=o.p??o.d,F=v=>v===1||v===true?'':v,sv=F(o.sovet),ina=F(o.inache);
return d('o-r '+tn(o.ton),(o.i&&!/-filled$/.test(o.i)?`<b class="o-c o-ci">${ic(o.i)}</b>`:`<b class="o-c">${i+1}</b>`)+'<div>'+d('o-t',tx(o.t??o.n))+(P?d('o-p',tx(P)):'')+sx(o.sh)+(sv?d('o-sv',ic('thumb-up')+`<span><b>Мой совет</b> — ${tx(sv)}</span>`):'')+(ina?d('o-in',ic('corner-down-right')+`<span>Если иначе: ${tx(ina)}</span>`):'')+'</div>')}).join('')),
'vybor-puti':B=>{const V=(B.e||[]).slice(0,3),h=k=>V.some(v=>v[k]),
pm=(v,k,c)=>h(k)?d('o-ln '+c,(v[k]?ic(k):'')+`<span>${e(v[k])}</span>`):'';
return`<div class="o-cs" style="--c:${cl(V.length)};--r:${1+h('d')+h('plus')+h('minus')+h('knopka')}${h('sovet')?';padding-top:10px':''}">`+V.map(v=>d('o-k'+(v.sovet?' o-s':''),(v.sovet?`<span class="o-bd">${ic('thumb-up')}советую</span>`:'')+d('o-t',e(v.n))+(h('d')?d('',e(v.d)):'')+pm(v,'plus','o-gr')+pm(v,'minus','o-rd')+(v.knopka?bt(v.knopka.tekst||v.knopka,v.knopka.prompt||v.prompt,v.sovet?'':'o-q'):''))).join('')+'</div>'},
shagi:B=>{const S=(B.e||[]).map(s=>[].concat(s)),h=S.some(s=>s[1]),c=cl(S.length);
return`<div class="o-cs o-sh" style="--c:${c};--r:${2+h}">`+S.map(([t,p,m],i)=>d('o-k'+(i%c?'':' o-f'),(i?ic('arrow-right','o-ar'):'')+d('o-st',`<b class="o-c">${i+1}</b>`+(MD[m]?`<b class="o-md o-${MD[m][1]}" title="${MD[m][0]}">${MD[m][0][0]}</b>`:''))+d('o-t',e(t))+(h?d('',e(p)):''))).join('')+'</div>'},
stroka:B=>ln(B.i||'info-circle',B.t,tn(B.ton)),
reshenie:B=>'pary'in B?SF(B):('verdikt'in B||'sut'in B)?NR(B):(B.shema||B.pechati)?RN(B):(()=>{const L=Ls(B.luchshe).slice(0,2),
hd=(i,t,c)=>d('o-ph '+c,`<b class="o-pi">${ic(i)}</b><span>${t}</span>`),
lb=(i,t,x,c)=>x?d('o-ln '+c,ic(i)+`<span><b class="o-nm">${t}</b> ${tx(x)}</span>`):'',
pr=B.pravilno?d('o-sx',tx(B.pravilno)):'',nk=B.ne_kostyl?d('o-sx',tx(B.ne_kostyl)):'',
lu=L.length?d('o-sx',L.map(v=>{const[n,p]=[].concat(v);return d('o-ot',ic('x')+`<span><b>${tx(n)}</b>${p?' — '+tx(p):''}</span>`)}).join('')):'',
k=[pr,nk,lu].filter(Boolean).length,
M=Ls(B.menyayu).slice(0,5).map(v=>{const[g,c]=v&&v.constructor==Object?[v.gde,v.chto]:[].concat(v);return g&&c?`<b class="o-nm">${tx(g)}</b> — ${tx(c)}`:tx(g||c)}).filter(Boolean),
pv=String(B.proveril??'').trim(),nv=/^не\s+(провер|смотр)/i.test(pv)?pv.includes(':')&&pv.slice(pv.indexOf(':')+1).trim()||pv:'',
st=(t,c,x)=>d('o-st2'+(x?'':' o-no'),d('o-sh2',`<b class="o-ok2">${x?ic('check'):'?'}</b><span><b>${t}</b><small>${c}</small></span>`)+(x||'<span class="o-nd">не доказано</span>'));
return d('o-rs',d('o-pl',hd('alert-circle','Проблема','o-hp')+(B.problema?d('o-pz',tx(B.problema)):d('o-er','нет проблемы'))+sx(B.psh)+lb('flame','Чем грозит:',B.grozit,'o-cn'))
+d('o-ay',ic('arrow-down'))
+d('o-pl o-pr2',hd('bulb','Решение','o-hr')+(B.reshenie?d('o-pz',tx(B.reshenie)):d('o-er','нет решения'))
+(B.sh&&B.sh.varianty?d('o-er','в решении — одно решение, варианты только на вкус'):sx(B.sh&&Object.keys(B.sh).length?B.sh:'')||d('o-er','нет схемы решения'))
+(M.length?d('o-me',d('o-pq2','Что меняю')+M.map(s=>d('o-ln o-mi',ic('pencil')+`<span>${s}</span>`)).join('')):B.knopka?d('o-er','нет «Что меняю» — где и что правишь'):'')
+d('o-pf',d('o-pq2',`<span>Почему это лучшее</span><b class="o-sc${k<3?' o-sc-w':''}">${k} из 3 доказано</b>`)
+d('o-sg',st('Правильное','лечит причину, а не прячет',pr)+st('Не костыль','без обходов, выдержит рост',nk)+st('Лучше других','сравнил с другими путями',lu))
+(nv?d('o-ln o-pv o-pv-n',ic('alert-circle')+`<span>Не проверено: ${tx(nv)}</span>`):B.proveril?lb('clipboard-check','Проверил:',B.proveril,'o-pv'):d('o-ln o-pv o-pv-n',ic('alert-circle')+'<span>Не проверено — доводы на словах</span>')))
+lb('info-circle','Исхожу из:',B.ishozhu,'o-cn')+lb('coin','Цена:',B.cena,'o-cn')
+d('o-ac',(B.knopka?bt(B.knopka,B.prompt):'')+d('o-ln o-nt',ic('pencil')+'<span>Не так — напиши словами, что поменять: пришлю новое решение</span>'))))})(),
sdelano:SD,
seychas:SC,
predlagayu:B=>{try{return PG(B.e,Y(B.n))||d('o-er','нет e — пункты: e:[{t, p}], до 3')}catch(x){return d('o-er','Предлагаю не нарисовалось: '+(x?.message??x))}},
porciya:PC
},
bk=B=>{const k=B.b||B.tip||Object.keys(BL).find(x=>B[x]),X={...B,b:k,e:Ls(B.b?B.e:B.e||B[k]||B.strok||B.punkty||B.stroki)};
return d('o-bk',(X.n&&!/^(sdelano|predlagayu)$/.test(X.b)?d('o-n',e(X.n)):'')+(BL[X.b]?BL[X.b](X):d('o-er','блок «'+e(X.b)+'» не из списка')))},
Z=ZT[D.ton],F0=YO(Ls(D.bloki).filter(Boolean)[0]),nv1=(F0.b||F0.tip)=='reshenie'&&('verdikt'in F0||'sut'in F0||'pary'in F0);
ot.innerHTML=`<style>
#ot{display:grid;gap:14px;font-size:13px;line-height:18px;overflow-wrap:break-word;hyphens:manual;container-type:inline-size}
#ot *{box-sizing:border-box}
.o-z{display:flex;gap:10px;align-items:start;font-size:20px;line-height:28px;font-weight:500}
.o-zn,.o-c,.o-md{display:grid;place-items:center;flex:none;border-radius:50%;background:var(--b,var(--surface-2));color:var(--c,var(--text-muted))}
.o-zn{width:28px;height:28px;font-size:16px}
.o-c{width:22px;height:22px;font-size:12px}
.o-md{width:18px;height:18px;font-size:10.5px}
.o-bk{display:grid;gap:7px}
.o-bk:empty{display:none}
.o-n{font-size:12px;color:var(--text-muted)}
.o-cs{display:grid;grid-template-columns:repeat(var(--c,3),minmax(0,1fr));gap:14px 10px}
.o-k{position:relative;min-width:0;display:grid;grid-row:span var(--r,2);grid-template:subgrid/minmax(0,1fr);row-gap:7px;padding:10px 12px;border:2px solid transparent;border-radius:12px;background:var(--surface-1)}
.o-s{border-color:var(--border-accent)}
.o-t{font-size:14px;font-weight:500}
.o-cp,.o-p{color:var(--text-secondary)}
.o-v{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 6px;margin-top:auto}
.o-v span{font-size:14px;color:var(--text-muted)}
.o-v i{align-self:center;color:var(--text-muted)}
.o-v b{font-size:22px;line-height:28px;font-weight:500;color:var(--c)}
.o-bd{position:absolute;top:-10px;left:10px;display:inline-flex;gap:4px;align-items:center;height:20px;padding:0 8px;border-radius:10px;font-size:11px;background:var(--fill-accent);color:var(--on-accent)}
.o-ln{display:flex;gap:6px;align-items:start;color:var(--text-secondary)}
.o-ln i{flex:none;margin-top:2px;color:var(--c,var(--text-secondary))}
.o-ln span,.o-r>div{flex:1;min-width:0}
.o-r>div{margin-top:2px}
.o-im{white-space:nowrap;padding:0 5px;border-radius:5px;background:var(--surface-2);box-shadow:inset 0 0 0 .5px var(--border-strong);color:var(--text-primary)}
.o-nm{font-weight:500;color:var(--text-primary)}
.o-ci{font-size:13px}
.o-mx{margin-top:8px}
.o-pt{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.o-pc{min-width:0;overflow-wrap:anywhere;padding:3px 8px;border-radius:6px;background:var(--surface-2);box-shadow:inset 0 0 0 .5px var(--border-strong);color:var(--text-primary);font-size:12px;line-height:16px}
.o-pa{flex:none;color:var(--text-muted)}
.o-mb{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:8px;align-items:center}
.o-mv{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.o-mc{min-width:0;align-self:stretch;padding:7px 9px;border-radius:8px;background:var(--surface-2);box-shadow:inset 0 0 0 .5px var(--border-strong);color:var(--text-secondary);font-size:12px;line-height:16px}
.o-mg{box-shadow:inset 0 0 0 1.5px var(--border-success)}
.o-ml{display:block;font-size:11px;color:var(--text-muted);margin-bottom:2px}
.o-mg .o-ml{color:var(--text-success)}
.o-dl{display:flex;gap:8px;align-items:center;color:var(--text-secondary)}
.o-dk{flex:0 1 120px;min-width:48px;height:6px;border-radius:3px;background:var(--surface-2);box-shadow:inset 0 0 0 .5px var(--border-strong);overflow:hidden}
.o-dk i{display:block;height:100%;background:var(--c,var(--fill-accent))}
.o-sv{display:flex;gap:6px;align-items:start;margin-top:8px;padding:7px 9px;border-radius:8px;background:var(--bg-success);color:var(--text-success)}
.o-sv b{font-weight:500}
.o-in{display:flex;gap:6px;align-items:start;margin-top:6px;color:var(--text-muted);font-size:12px}
.o-sv i,.o-in i{flex:none;margin-top:2px}
.o-sv>span,.o-in>span,.o-dl>span{flex:1;min-width:0}
.o-mc .o-im,.o-pc .o-im{white-space:normal}
.o-sl{color:var(--c,var(--text-secondary))}
.o-st{display:flex;gap:6px;align-items:center}
.o-sh{column-gap:28px}
.o-ar{flex:none;align-self:center;color:var(--text-muted)}
.o-k>.o-ar{position:absolute;left:-30px;top:calc(50% - 14px);width:28px;height:28px;display:grid;place-items:center}
.o-f>.o-ar{display:none}
.o-ls{display:grid;gap:8px}
.o-pr{gap:14px}
.o-r{display:flex;gap:10px;align-items:start;padding:8px 10px;border-radius:8px;background:var(--surface-1)}
.o-bs{display:grid;grid-template-columns:1fr auto 1fr;gap:8px}
.o-bc{min-width:0;padding:8px 10px;border-radius:8px;background:var(--surface-1);color:var(--text-secondary)}
.o-af{background:var(--b);color:var(--c)}
.o-bw{display:flex;flex-direction:column;align-items:flex-start;gap:7px;align-self:end}
.o-b{cursor:pointer;display:inline-flex;gap:6px;align-items:center;padding:0 18px;background:var(--fill-accent);color:var(--on-accent);border-color:transparent}
.o-b.o-q{background:none;color:var(--text-primary);border-color:var(--border-strong)}
.o-b.o-ok{background:var(--fill-success);color:var(--on-success);border-color:transparent}
.o-rn{width:100%;min-height:56px}
.o-rn:focus-visible{outline-offset:-2px}
.o-er{padding:10px 12px;border-radius:var(--radius);background:var(--bg-danger);color:var(--text-danger);font-weight:500}
.o-rs{display:grid}
.o-pl{display:grid;gap:10px;min-width:0;padding:14px 16px;border-radius:14px;background:var(--surface-2);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 45%,transparent)}
.o-pr2{box-shadow:inset 0 0 0 1.5px var(--border-accent)}
.o-pl .o-mx{margin-top:0}
.o-pl .o-er{background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--text-danger)}
.o-ph{display:flex;gap:8px;align-items:center;font-size:12.5px;line-height:16px;font-weight:600;color:var(--text-secondary)}
.o-pi{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:8px;font-size:15px}
.o-hp .o-pi{background:var(--bg-danger);color:var(--text-danger)}
.o-hr{color:var(--text-accent)}
.o-hr .o-pi{background:var(--bg-accent);color:var(--text-accent)}
.o-pz{font-size:16px;line-height:23px;font-weight:600;color:var(--text-primary)}
.o-pl .o-pc,.o-pl .o-mc{background:var(--surface-1);box-shadow:none}
.o-pr2 .o-mg{background:var(--surface-2);box-shadow:inset 0 0 0 1.5px var(--border-accent)}
.o-pr2 .o-mg .o-ml{color:var(--text-accent)}
.o-ay{display:grid;place-items:center;height:30px}
.o-ay i{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--surface-2);box-shadow:0 0 0 1px color-mix(in srgb,var(--border-strong) 45%,transparent);color:var(--text-muted);font-size:13px}
.o-pf{display:grid;gap:8px;padding-top:12px;border-top:1px solid color-mix(in srgb,var(--border-strong) 35%,transparent)}
.o-pq2{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;line-height:18px;font-weight:600;color:var(--text-primary)}
.o-sc{flex:none;padding:2px 9px;border-radius:999px;background:var(--bg-accent);color:var(--text-accent);font-size:11.5px;line-height:16px;font-weight:600}
.o-sc-w{background:var(--bg-warning);color:var(--text-warning)}
.o-sg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.o-st2{display:grid;grid-row:span 2;grid-template-rows:subgrid;align-content:start;row-gap:6px;min-width:0;padding:10px 11px;border-radius:10px;background:var(--surface-1)}
.o-sh2{display:flex;gap:8px;align-items:start}
.o-sh2>span{display:grid;min-width:0}
.o-sh2 b{font-weight:600;font-size:13px;line-height:17px;color:var(--text-primary)}
.o-sh2 small{font-size:11.5px;line-height:15px;color:var(--text-muted)}
.o-sh2 .o-ok2{display:grid;place-items:center;flex:none;width:20px;height:20px;border-radius:50%;background:var(--fill-accent);color:var(--on-accent);font-size:12px}
.o-no .o-ok2{background:none;box-shadow:inset 0 0 0 1.5px var(--border-strong);color:var(--text-muted)}
.o-sx{display:grid;gap:4px;font-size:12.5px;line-height:17px;color:var(--text-secondary)}
.o-nd{font-size:12px;line-height:16px;color:var(--text-warning)}
.o-ot{display:flex;gap:5px;align-items:start}
.o-ot i{flex:none;margin-top:2px;color:var(--text-danger)}
.o-ot>span{flex:1;min-width:0}
.o-ot b{font-weight:500;color:var(--text-primary)}
.o-pv{--c:var(--text-accent);font-size:12.5px;line-height:17px}
.o-pv-n{--c:var(--text-warning);color:var(--text-warning)}
.o-cn{--c:var(--text-secondary)}
.o-ac{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}
.o-ac>.o-bw{align-self:center}
.o-nt{--c:var(--text-secondary);flex:1 1 220px;font-size:12px;line-height:16px}
.o-me{display:grid;gap:7px}
.o-mi{--c:var(--text-accent);font-size:12.5px;line-height:17px}
.o-nv-o{display:grid;gap:10px;min-width:0;padding:12px;border-radius:16px;background:var(--surface-2);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 70%,transparent)}
:where(.o-nv-o) :is(p,h2,h3){margin:0}
.o-nv-s{min-width:0;padding:14px;border-radius:14px;border:1px solid transparent}
.o-nv-s .o-er{margin:6px 0}
.o-nv-o,.o-nv-h,.o-nv-y,.o-nv-q,.o-nv-dl,.o-nv-rb,.o-nv-bf,.o-nv-it,.o-nv-sg ul{grid-template-columns:minmax(0,1fr)}
.o-nv-t{display:flex;gap:5px;align-items:center;font-size:11px;line-height:14px;font-weight:700;letter-spacing:.07em;text-transform:uppercase}
.o-nv-t i{flex:none;font-size:14px}
.o-nv-w{white-space:nowrap}
.o-nv-h{--vf:clamp(23px,6.8cqi,31px);display:grid;gap:6px;padding:8px 4px 6px}
.o-nv-k{display:flex;flex-wrap:wrap;align-items:baseline;gap:3px 10px}
.o-nv-v{min-width:0;overflow-wrap:anywhere;display:inline-flex;gap:9px;align-items:baseline;font-size:var(--vf);line-height:1.15;font-weight:700;letter-spacing:-.018em;color:var(--c)}
.o-nv-c{flex:none;align-self:center;width:1.02em;height:1.02em;border-radius:50%;display:grid;place-items:center;background:var(--c);color:var(--b)}
.o-nv-c i{font-size:.66em;line-height:1;-webkit-text-stroke:.6px}
.o-nv-u{font-size:13.5px;line-height:19px;font-weight:500;color:var(--text-secondary);text-wrap:balance}
.o-nv-a{font-size:13.5px;line-height:19px;color:var(--text-secondary);text-wrap:balance}
.o-nv-a b{font-weight:600}
.o-nv-p{background:color-mix(in srgb,var(--bg-danger) 72%,var(--surface-2));border-color:color-mix(in srgb,var(--text-danger) 38%,transparent)}
.o-nv-p .o-nv-t{color:var(--text-danger)}
.o-nv-n{margin:5px 0 12px;font-size:16px;line-height:22px;font-weight:650;letter-spacing:-.005em;text-wrap:balance}
.o-nv-p>.o-nv-t{flex-wrap:wrap;row-gap:3px}
.o-nv-tz{margin-left:auto;padding-left:12px;font-size:12px;line-height:16px;font-weight:400;letter-spacing:0;text-transform:none;color:var(--text-secondary)}
.o-nv-x{display:grid;grid-template-columns:max-content minmax(0,1fr);column-gap:16px;border-radius:12px;background:var(--surface-2);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-danger) 30%,transparent)}
.o-nv-f{grid-column:1/-1;min-width:0;display:grid;grid-template-columns:subgrid;align-items:center;padding:10px 16px}
@supports not (grid-template-columns:subgrid){.o-nv-f{grid-template-columns:minmax(3.4em,max-content) minmax(0,1fr);column-gap:16px}}
.o-nv-f+.o-nv-f{border-top:1px solid color-mix(in srgb,var(--text-danger) 14%,transparent)}
.o-nv-g{align-self:center;display:grid;justify-items:center;row-gap:1px;min-width:2ch;font-size:22px;line-height:24px;font-weight:750;letter-spacing:-.02em;text-align:center;color:var(--text-danger);font-variant-numeric:tabular-nums}
.o-nv-gv,.o-nv-gu{white-space:nowrap}
.o-nv-gu{font-size:12px;line-height:14px;font-weight:600;letter-spacing:0;color:color-mix(in srgb,var(--text-danger) 78%,var(--text-secondary))}
.o-nv-q{min-width:0;display:grid;gap:2px;align-self:center}
.o-nv-l{font-size:14px;line-height:20px;font-weight:500;text-wrap:pretty}
.o-nv-r{font-size:12.5px;line-height:17px;color:var(--text-secondary);text-wrap:pretty}
.o-nv-xp{column-gap:12px}
.o-nv-xp+.o-nv-x{margin-top:8px}
.o-nv-pg+.o-nv-x,.o-nv-pg+.o-nv-j{margin-top:14px}
.o-nv-fp{align-items:start;padding:11px 14px}
.o-nv-pn{align-self:start;display:grid;place-items:center;width:24px;height:24px;margin-top:-1px;border-radius:50%;font-size:13px;line-height:1;font-weight:750;font-variant-numeric:tabular-nums;background:var(--c);color:var(--b)}
.o-nv-pr{--c:var(--text-danger);--b:var(--bg-danger)}
.o-nv-pg{--c:var(--text-success);--b:var(--bg-success);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-success) 28%,transparent)}
.o-nv-pg .o-nv-f+.o-nv-f{border-top-color:color-mix(in srgb,var(--text-success) 20%,transparent)}
.o-nv-pt{font-size:14.5px;line-height:20px;font-weight:700;text-wrap:pretty}
.o-nv-xp .o-nv-r{font-size:13px;line-height:18px}
.o-nv-pv .o-nv-fv{grid-template-columns:30px minmax(0,1fr);column-gap:12px}
.o-nv-pv .o-nv-vi{align-self:start;display:grid;place-items:center;width:30px;height:30px;margin-top:-4px;border-radius:9px;background:var(--bg-success);color:var(--text-success);font-size:18px;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-success) 25%,transparent)}
.o-nv-pv .o-nv-vu{font-size:13.5px;line-height:19px;color:var(--text-primary);text-wrap:pretty}
.o-nv-pv .o-nv-vu b{color:var(--text-success);font-weight:700}
.o-nv-pv .o-nv-vz{display:flex;flex-wrap:wrap;align-items:center;gap:4px;margin-top:5px;font-size:12px;line-height:16px;color:var(--text-secondary)}
.o-nv-pv .o-nv-vz b{display:grid;place-items:center;width:18px;height:18px;border-radius:50%;font-size:11px;line-height:1;font-weight:750;background:var(--text-danger);color:var(--bg-danger)}
.o-nv-b{padding:13px;background:color-mix(in srgb,var(--bg-success) 78%,var(--surface-2));border:2px solid color-mix(in srgb,var(--text-success) 60%,transparent);box-shadow:0 2px 8px color-mix(in srgb,var(--text-success) 14%,transparent)}
.o-nv-b .o-nv-t{color:var(--text-success)}
.o-nv-e{margin:7px 0 14px;font-size:clamp(21px,5.6cqi,28px);line-height:1.2;font-weight:750;letter-spacing:-.018em;text-wrap:balance}
.o-nv-e em{font-style:normal;color:var(--text-success)}
.o-nv-j{margin:0 0 7px;font-size:12px;line-height:16px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:var(--text-secondary)}
.o-nv-dl{display:grid;gap:8px;margin-bottom:14px}
.o-nv-y{display:grid;gap:5px;padding:11px 13px;border-radius:12px;background:var(--surface-2);border:1px solid color-mix(in srgb,var(--text-success) 25%,transparent)}
.o-nv-i{display:flex;gap:6px;align-items:first baseline;font-size:15px;line-height:24px;font-weight:700}
.o-nv-dx{min-width:0;text-wrap:balance}
.o-nv-wh{flex:none;display:inline-block;padding:0 10px;border-radius:999px;background:var(--text-success);color:var(--bg-success);font-size:14px;line-height:22px;font-weight:750;vertical-align:1px}
.o-nv-ph{padding:7px 10px;border-radius:9px;background:var(--surface-1);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 55%,transparent);font-size:13.5px;line-height:20px;overflow-wrap:anywhere}
.o-nv-ph i{font-style:normal;margin:0 3px 0 6px;color:var(--text-success);font-weight:700}
.o-nv-ph b{font-weight:700}
.o-nv-dt{font-size:14px;line-height:20px;color:var(--text-secondary);text-wrap:balance}
.o-nv-cs{display:flex;flex-wrap:wrap;gap:7px}
.o-nv-ch{display:inline-flex;gap:6px;align-items:center;padding:6px 11px;border-radius:14px;background:var(--surface-2);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--text-success) 50%,transparent);font-size:13.5px;line-height:20px;font-weight:600}
.o-nv-ch b{display:inline-flex;gap:5px;align-items:baseline;font-size:16px;line-height:20px;font-weight:750;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
.o-nv-ch{max-width:100%;min-width:0}
.o-nv-cb{flex-wrap:wrap;column-gap:6px;row-gap:1px}
.o-nv-cb b{display:block;min-width:0}
.o-nv-cb .o-nv-c2{margin:0 5px}
.o-nv-c1{color:var(--text-danger)}
.o-nv-c2{color:var(--text-muted);font-weight:600}
.o-nv-c3{color:var(--text-success)}
.o-nv-ch>i{align-self:flex-start;margin-top:2px;font-size:15px;color:var(--text-success)}
.o-nv-m{background:var(--surface-2);border-color:color-mix(in srgb,var(--border-strong) 70%,transparent)}
.o-nv-m h3{margin:0 0 4px;font-size:15px;line-height:21px;font-weight:700}
.o-nv-rw{display:grid;grid-template-columns:22px minmax(0,1fr);gap:11px;align-items:start;padding:11px 0}
.o-nv-rw~.o-nv-rw{border-top:1px solid color-mix(in srgb,var(--border-strong) 38%,transparent)}
.o-nv-rc{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--bg-success);color:var(--text-success);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--text-success) 55%,transparent)}
.o-nv-rc i{font-size:13px;line-height:1;-webkit-text-stroke:.5px}
.o-nv-rb{min-width:0;display:grid;gap:3px}
.o-nv-rq{font-size:15px;line-height:22px;font-weight:700}
.o-nv-ra{font-size:14.5px;line-height:21px;text-wrap:balance}
.o-nv-ra b{font-weight:750;color:var(--text-success)}
.o-nv-rn{font-size:13px;line-height:18px;color:var(--text-muted);text-wrap:balance}
.o-nv-sg{background:var(--bg-accent);border:1.5px solid var(--border-accent);box-shadow:0 2px 8px color-mix(in srgb,var(--fill-accent) 14%,transparent)}
:not(.o-nv-o)>.o-nv-sg{box-shadow:none}
.o-nv-sh{display:flex;gap:9px;align-items:center;margin-bottom:10px;font-size:15.5px;line-height:22px;font-weight:700;color:var(--text-accent)}
.o-nv-sn{min-width:0;display:flex;flex-wrap:wrap;gap:0 9px;align-items:baseline}
.o-nv-sn small{font-size:13px;font-weight:500;color:var(--text-secondary)}
.o-nv-si{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--fill-accent);color:var(--on-accent)}
.o-nv-si i{font-size:16px}
.o-nv-sg ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}
.o-nv-sg li{display:grid;grid-template-columns:minmax(0,1fr);align-items:center;gap:7px 12px;padding:10px 12px;border-radius:10px;background:color-mix(in srgb,var(--surface-2) 72%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-accent) 55%,transparent)}
.o-nv-sg ul.o-nv-ul{gap:11px}
.o-nv-ul li{grid-template-columns:8px minmax(0,1fr);align-items:start;gap:0 10px;padding:0;border-radius:0;background:none;box-shadow:none}
.o-nv-ul li::before{content:"";width:6px;height:6px;margin-top:7px;border-radius:50%;background:var(--fill-accent)}
.o-nv-ul .o-nv-it>span{font-size:14px;line-height:20px;color:var(--text-primary)}
.o-nv-it{min-width:0;display:grid;gap:1px}
.o-nv-it b{font-size:14.5px;line-height:20px;font-weight:700;color:var(--text-accent);text-wrap:pretty}
.o-nv-it>span{font-size:13.5px;line-height:19px;color:var(--text-secondary)}
.o-nv-it i{font-style:normal;font-weight:700;color:var(--text-accent);padding:0 3px}
.o-nv-it em{font-style:normal;font-weight:650;color:var(--text-primary)}
.o-nv-kd{justify-self:start;display:inline-flex;gap:4px;align-items:center;justify-content:center;min-width:132px;height:26px;padding:0 10px 0 9px;border-radius:13px;font-size:12px;line-height:1;font-weight:600;white-space:nowrap;color:var(--text-accent);background:var(--bg-accent);border:.5px solid var(--border-accent)}
.o-nv-kd i{font-size:13px}
.o-nv-tn{display:flex;gap:6px;align-items:flex-start;font-size:12.5px;line-height:17px;font-weight:500;color:var(--text-secondary);text-wrap:balance}
.o-nv-tn i{margin-top:1px;font-size:14px;color:var(--text-muted)}
.o-nv-k2{display:grid;grid-template-columns:minmax(0,1fr);align-items:center;gap:8px 18px}
.o-nv-k2 .o-nv-v{align-items:center;text-wrap:balance}
.o-nv-nb{white-space:nowrap}
.o-nv-sgm{display:flex;gap:4px;flex:none;padding-left:calc(var(--vf)*1.02 + 9px)}
.o-nv-sgm i{width:26px;height:8px;border-radius:4px;background:color-mix(in srgb,var(--border-strong) 80%,transparent)}
.o-nv-sgm i.o-nv-on{background:var(--c)}
.o-nv-ls{display:flex;gap:6px;align-items:center;font-size:12.5px;line-height:17px;color:var(--text-secondary)}
.o-nv-ls i{flex:none;font-size:14px;color:var(--text-muted)}
.o-nv-b2{padding:13px;background:color-mix(in srgb,var(--bg-success) 42%,var(--surface-2));border:1.5px solid color-mix(in srgb,var(--text-success) 36%,transparent)}
.o-nv-b2 .o-nv-t{margin-bottom:11px;color:var(--text-success)}
.o-nv-tls{display:grid;grid-template-columns:minmax(0,1fr);gap:8px}
.o-nv-tl{min-width:0;display:grid;grid-template-columns:24px minmax(0,1fr) 18px;gap:9px 10px;align-items:center;align-content:start;padding:12px;border-radius:12px;background:var(--surface-2);border:1px solid color-mix(in srgb,var(--border-strong) 85%,transparent)}
.o-nv-nn{grid-column:1;grid-row:1/3;align-self:center;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--surface-1);box-shadow:inset 0 0 0 1px var(--border-strong);color:var(--text-secondary);font-size:13px;line-height:1;font-weight:700;font-style:normal}
.o-nv-ok{grid-column:3;grid-row:1/3;align-self:center;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:var(--bg-success);color:var(--text-success);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-success) 45%,transparent)}
.o-nv-ok i{font-size:11px;line-height:1;-webkit-text-stroke:.5px}
.o-nv-no .o-nv-ok{background:var(--bg-danger);color:var(--text-danger);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-danger) 45%,transparent)}
.o-nv-bf{grid-column:2;grid-row:1;min-width:0;display:grid;gap:1px;align-content:center}
.o-nv-sl{grid-column:2;grid-row:2;min-width:0;display:grid;grid-template-columns:16px minmax(0,1fr);gap:1px 6px;align-content:center}
.o-nv-lb{font-size:12.5px;line-height:16px;font-weight:650}
.o-nv-bf .o-nv-lb,.o-nv-bf p{color:color-mix(in srgb,var(--text-secondary) 85%,var(--surface-2))}
.o-nv-sl .o-nv-lb{grid-column:2;grid-row:1;color:var(--text-success)}
.o-nv-tl p{text-wrap:pretty;overflow-wrap:break-word}
.o-nv-bf p{font-size:14px;line-height:19px;font-weight:450}
.o-nv-sl p{grid-column:1/-1;grid-row:2;font-size:15.5px;line-height:21px;font-weight:750;letter-spacing:-.008em;color:var(--text-primary)}
.o-nv-ar{grid-column:1;grid-row:1;align-self:center;justify-self:start;font-size:16px;line-height:1;color:var(--text-muted)}
@container (min-width:520px){.o-nv-tl{grid-template-columns:24px minmax(0,.8fr) minmax(0,1.7fr) 18px;column-gap:14px}.o-nv-sl{grid-column:3;grid-row:1;grid-template-columns:24px minmax(0,1fr);column-gap:10px}.o-nv-sl p{grid-column:2}.o-nv-ar{grid-row:1/3;justify-self:center;font-size:18px;transform:rotate(-90deg)}.o-nv-nn{grid-row:1}.o-nv-ok{grid-column:4;grid-row:1}.o-nv-sg li.o-nv-lk{grid-template-columns:minmax(0,1fr) auto}}
@container (max-width:519px){.o-nv-sa{display:block}}
@container (max-width:279px){.o-nv-tl .o-nv-w{white-space:normal}}
@container (min-width:580px){.o-nv-k2{grid-template-columns:minmax(0,1fr) auto}.o-nv-sgm{padding-left:0}}
@container (max-width:559px){.o-nv-u{flex-basis:100%}.o-nv-d{display:none}}
@container (max-width:439px){.o-nv-e{font-size:clamp(19px,5.4cqi,21px)}.o-nv-o{padding:10px;gap:9px}.o-nv-s{padding:12px}.o-nv-b,.o-nv-b2{padding:11px}.o-nv-x{column-gap:12px}.o-nv-f{padding:9px 12px}.o-nv-tz{flex-basis:100%;margin-left:0;padding-left:0}.o-nv-y{padding:10px 11px}.o-nv-tl{padding:11px}.o-nv-cs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.o-nv-ch{padding:6px 8px;gap:5px;justify-content:center;font-size:13px}.o-nv-ch b{font-size:15.5px;gap:4px}.o-nv-ch:last-child:nth-child(odd){grid-column:1/-1;justify-content:flex-start;padding:6px 12px}.o-nv-n{font-size:15.5px}.o-nv-ph{display:grid;gap:3px}.o-nv-st{display:flex;gap:6px;align-items:baseline}.o-nv-st i{flex:none;margin:0}.o-nv-sx{min-width:0;white-space:normal;text-wrap:balance}}
@container (max-width:439px){.o-nv-cw{grid-template-columns:minmax(0,1fr)}.o-nv-cw .o-nv-ch{justify-content:flex-start;padding:6px 11px}}
@container (max-width:339px){.o-nv-cs{grid-template-columns:minmax(0,1fr)}.o-nv-ch,.o-nv-ch:last-child:nth-child(odd){justify-content:flex-start;padding:6px 11px;font-size:13.5px}.o-nv-ch b{font-size:16px;gap:5px}}
@container (max-width:299px){.o-nv-t{font-size:10.5px;letter-spacing:.04em}.o-nv-h{--vf:21px}.o-nv-g{font-size:20px;line-height:22px}.o-nv-e{font-size:19px}}
.o-nv-h3{margin:6px 0 10px;font-size:12px;line-height:16px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--text-muted)}
.o-nv-t3{min-width:0;overflow-wrap:anywhere;margin-bottom:12px;padding:14px 16px 16px;border:1px solid var(--border-strong);border-left-width:4px;border-radius:14px;background:var(--surface-1)}
.o-nv-t3b{border-left-color:var(--text-danger)}
.o-nv-t3r{border-left-color:var(--fill-success)}
.o-nv-t3f,.o-nv-t3o{background:var(--surface-2)}
.o-nv-t3h>span{min-width:0}
.o-nv-t3h{display:flex;gap:10px;align-items:flex-start;font-size:16px;line-height:22px;font-weight:600;color:var(--text-primary)}
.o-nv-t3n{flex:none;display:grid;place-items:center;width:24px;height:24px;margin-top:-1px;border-radius:50%;font-size:13px;line-height:1;font-weight:700;background:var(--text-muted);color:var(--surface-1)}
.o-nv-t3b .o-nv-t3n{background:var(--text-danger);color:var(--bg-danger)}
.o-nv-t3r .o-nv-t3n{background:var(--fill-success);color:var(--bg-success)}
.o-nv-t3c,.o-nv-t3w{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0 34px}
.o-nv-t3w{margin-top:10px}
.o-nv-t3c>span,.o-nv-t3w>span{max-width:100%;padding:3px 10px;border-radius:999px;font-size:12.5px;font-weight:500;background:var(--bg-danger);color:var(--text-danger)}
.o-nv-t3w>span{background:var(--bg-success);color:var(--text-success)}
.o-nv-t3g{display:grid;grid-template-columns:86px minmax(0,1fr);gap:12px;align-items:start;margin:12px 0 0 34px}
.o-nv-t3l{font-size:12px;line-height:20px;font-weight:600;color:var(--text-muted)}
.o-nv-t3x{font-size:14px;line-height:20px;color:var(--text-secondary)}
.o-nv-t3v{margin-top:3px;font-size:13px;color:var(--text-muted)}
.o-nv-t3s{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;min-width:0}
.o-nv-m3{max-width:88%;padding:7px 11px;border-radius:12px;font-size:13.5px;line-height:19px;color:var(--text-primary)}
.o-nv-m3 small,.o-nv-t3a small,.o-nv-t3e small,.o-nv-t3d small{display:block;margin-bottom:1px;font-size:11px;font-weight:600;color:var(--text-muted)}
.o-nv-m31{justify-self:start;border-top-left-radius:4px;background:var(--surface-2)}
.o-nv-m32{justify-self:end;border-top-right-radius:4px}
.o-nv-t3b .o-nv-m32{background:var(--bg-accent)}
.o-nv-t3r .o-nv-m32{background:var(--bg-success)}
.o-nv-t3o .o-nv-m3{background:var(--surface-1)}
.o-nv-k3{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.o-nv-k3>span{max-width:100%;padding:2px 10px;border-radius:8px;border:1px solid var(--border-success);background:var(--surface-1);font-size:12.5px;color:var(--text-success)}
.o-nv-t3a{padding:3px 0 3px 10px;border-left:3px solid var(--border-strong);font-size:13.5px;line-height:19px;color:var(--text-secondary)}
.o-nv-t3a>span{display:block}
.o-nv-t3a>span+span{margin-top:3px}
.o-nv-t3e{padding:7px 11px;border:1px dashed var(--border-strong);border-radius:10px;font-size:13.5px;line-height:19px;color:var(--text-primary)}
.o-nv-t3d{padding:7px 11px;border-left:3px solid var(--text-accent);border-radius:0 10px 10px 0;background:var(--bg-accent);font-size:13.5px;line-height:19px;color:var(--text-primary)}
.o-nv-t3r .o-nv-t3d{border-left-color:var(--fill-success);background:var(--bg-success)}
.o-nv-t3o .o-nv-t3d{border-left-color:var(--border-strong);background:var(--surface-1)}
.o-nv-t3z{display:flex;gap:10px;align-items:baseline;font-size:13.5px;line-height:19px;color:var(--text-secondary)}
.o-nv-t3z>span{min-width:0;overflow-wrap:anywhere}
.o-nv-t3z b{flex:none;max-width:55%;font-size:20px;line-height:24px;font-weight:700;color:var(--text-primary)}
.o-nv-t3z small{display:block;font-size:11.5px;color:var(--text-muted)}
.o-nv-t3i{font-size:13.5px;line-height:19px;font-weight:600}
.o-nv-t3b .o-nv-t3i{color:var(--text-danger)}
.o-nv-t3r .o-nv-t3i{color:var(--text-success)}
.o-nv-t3q{margin:10px 0 0 34px;font-size:13px;line-height:18px;color:var(--text-muted)}
.o-nv-t3q b{color:var(--text-secondary)}
.o-nv-t3y{display:inline-block;margin:10px 0 0 34px;padding:4px 10px;border-radius:8px;font-size:12.5px;background:var(--text-danger);color:var(--bg-danger)}
.o-nv-t3p{margin:4px 0 6px;padding:10px 12px;border-radius:10px;background:var(--surface-1);font-size:13.5px;line-height:19px;color:var(--text-secondary)}
.o-nv-t3p b{color:var(--text-primary)}
.o-nv-t3p+.o-nv-j{margin-top:10px}
.o-nv-kt{display:grid;gap:4px;margin:4px 0 12px;padding:10px 12px;border:1px solid var(--border-strong);border-radius:12px;background:var(--surface-1)}
.o-nv-kt small{margin-bottom:2px;font-size:11px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:var(--text-muted)}
.o-nv-kr{min-width:0;overflow-wrap:anywhere;font-size:13.5px;line-height:19px;color:var(--text-secondary)}
.o-nv-kr b{color:var(--text-primary)}
@container (max-width:520px){.o-nv-t3{padding:12px}.o-nv-t3g{grid-template-columns:minmax(0,1fr);gap:4px;margin-left:0}.o-nv-t3l{margin-top:8px}.o-nv-t3c,.o-nv-t3w,.o-nv-t3q,.o-nv-t3y{margin-left:0}.o-nv-m3{max-width:100%}}
@container (max-width:299px){.o-nv-t3 .o-nv-w{white-space:normal}}
.o-wc{display:grid;gap:7px;min-width:0}
.o-wk{margin-top:-2px;color:var(--text-secondary)}
.o-wk b{font-weight:600;color:var(--text-primary)}
.o-wd{min-width:0;padding:12px;border-radius:14px;background:var(--surface-2);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 55%,transparent)}
.o-wsq{display:grid;gap:7px}
.o-wsh{display:grid;grid-template-columns:minmax(0,1fr) 24px minmax(0,1fr);align-items:end}
.o-wsh>div{display:grid;gap:1px;padding:0 4px;min-width:0}
.o-wtg{display:inline-flex;gap:4px;align-items:center;font-size:11px;line-height:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}
.o-wha .o-wtg{color:var(--text-danger)}
.o-whb .o-wtg{color:var(--text-accent)}
.o-whn{font-size:14px;line-height:18px;font-weight:650;letter-spacing:-.005em}
.o-wsr{display:grid;gap:3px}
.o-wsl{display:flex;gap:6px;align-items:center;padding-left:2px;font-size:11.5px;line-height:15px;font-weight:600;color:var(--text-secondary)}
.o-wsl i{flex:none;width:16px;height:16px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:10px;line-height:1;font-weight:700;background:var(--surface-1);box-shadow:inset 0 0 0 1px var(--border-strong);color:var(--text-secondary)}
.o-wbd{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);border-radius:12px;overflow:hidden;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 70%,transparent)}
.o-wce{position:relative;min-width:0;display:grid;gap:2px;align-content:center;padding:8px 17px 9px 10px;--c:var(--text-secondary)}
.o-wce.o-wr{padding:8px 10px 9px 17px}
.o-wt-beda{--c:var(--text-danger);background:var(--bg-danger)}
.o-wt-warn,.o-wt-wait{--c:var(--text-warning);background:var(--bg-warning)}
.o-wt-new,.o-wt-ok{--c:var(--text-success);background:var(--bg-success)}
.o-wt-wait::after{content:"";position:absolute;inset:3px;border:1.5px dashed var(--c);border-radius:9px;pointer-events:none}
.o-wtq{position:relative;min-width:0}
.o-wn{display:block;font-size:clamp(19px,6cqi,30px);line-height:1.1;font-weight:700;letter-spacing:-.02em;color:var(--c);font-variant-numeric:tabular-nums;min-width:0}
.o-wnw{font-size:clamp(15px,4.3cqi,21px);line-height:1.15;font-weight:650;letter-spacing:-.01em;overflow-wrap:anywhere}
.o-wsc{position:absolute;top:-3px;right:-8px;padding:1px 5px;border-radius:4px;font-size:10px;line-height:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;font-style:normal;color:var(--text-secondary);background:color-mix(in srgb,var(--c) 12%,transparent)}
.o-wp{font-size:11.5px;line-height:15px;color:var(--text-secondary)}
.o-wa{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:13px;background:var(--surface-2);box-shadow:0 0 0 1.5px var(--border-strong);color:var(--text-secondary)}
.o-wbr{height:6px;margin-top:3px;border-radius:3px;overflow:hidden;background:color-mix(in srgb,var(--text-secondary) 25%,transparent)}
.o-wbr i{display:block;height:100%;background:var(--text-danger)}
.o-wdt{display:grid;grid-template-columns:repeat(23,minmax(0,1fr));gap:1.5px;margin-top:4px}
.o-wdt i{aspect-ratio:1;border-radius:1.5px;background:var(--text-danger)}
.o-wdt i.o-wy{background:var(--text-success)}
.o-wmb{display:grid;gap:8px;margin-top:8px;padding:10px 12px;border-radius:10px;background:var(--surface-1);font-size:12.5px;line-height:17px;color:var(--text-secondary)}
.o-wmb b{font-weight:600;color:var(--text-primary)}
.o-wmb ul{margin:3px 0 0;padding:0;list-style:none;display:grid;gap:3px}
.o-wmb li{display:flex;gap:6px}
.o-wmb li i{flex:none;margin-top:2px;color:var(--text-danger)}
.o-wmb li span{flex:1;min-width:0}
.o-whh{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;justify-content:space-between;margin-bottom:7px;font-size:13px;line-height:18px;font-weight:600}
.o-whl{display:flex;gap:6px;align-items:center;min-width:0}
.o-whl i{color:var(--text-accent);font-size:15px}
.o-wpr{flex:0 1 auto;display:flex;gap:6px;align-items:baseline;max-width:100%;padding:3px 12px;border-radius:10px;background:var(--bg-accent);color:var(--text-accent)}
.o-wpr b{min-width:0;font-size:17px;line-height:22px;font-weight:700;letter-spacing:-.01em;overflow-wrap:anywhere}
.o-wpr small{flex:0 1 auto;min-width:0;overflow-wrap:anywhere;font-size:10px;line-height:12px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:var(--text-secondary)}
.o-wd>.o-er{margin-bottom:7px}
.o-wch{display:flex;flex-wrap:wrap;gap:6px}
.o-wcc{display:inline-flex;gap:6px;align-items:flex-start;max-width:100%;padding:4px 10px 4px 8px;border-radius:10px;background:var(--surface-1);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 45%,transparent);font-size:12.5px;line-height:17px;color:var(--text-secondary)}
.o-wcc i{flex:none;margin-top:2px;font-size:13px;color:var(--text-accent)}
.o-wcc>span{min-width:0}
.o-wcc b{font-weight:650;color:var(--text-primary)}
.o-wrk{display:flex;gap:6px;align-items:flex-start;margin-top:6px;font-size:12.5px;line-height:17px;font-weight:500;color:var(--text-warning)}
.o-wrk i{flex:none;margin-top:1.5px;font-size:15px}
.o-wrk span{flex:1;min-width:0}
.o-wh2{display:flex;gap:8px;align-items:center;justify-content:space-between;margin-bottom:9px}
.o-wh3{margin:0;font-size:15px;line-height:20px;font-weight:650;color:var(--text-primary)}
.o-wcn{flex:none;display:inline-flex;gap:5px;align-items:center;padding:3px 12px 3px 8px;border-radius:999px;background:var(--fill-accent);color:var(--on-accent);font-size:14px;line-height:20px;font-weight:700;white-space:nowrap}
.o-wcn i{font-size:16px}
.o-wcw{background:var(--bg-warning);color:var(--text-warning)}
.o-wsg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.o-wsp{display:grid;grid-template-columns:20px minmax(0,1fr);grid-template-areas:"ok nm" "fm fm";gap:6px 8px;align-content:start;align-items:center;padding:10px;border-radius:10px;background:color-mix(in srgb,var(--bg-accent) 55%,transparent);box-shadow:inset 0 0 0 1px var(--border-accent)}
.o-wck{grid-area:ok;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;background:var(--fill-accent);color:var(--on-accent)}
.o-wsn{grid-area:nm;font-size:14px;line-height:18px;font-weight:700;color:var(--text-primary)}
.o-wsp p{grid-area:fm;margin:0;font-size:13px;line-height:17px;font-weight:450;color:var(--text-primary)}
.o-wno{background:var(--surface-1);box-shadow:inset 0 0 0 1px var(--border-strong)}
.o-wno .o-wck{background:none;box-shadow:inset 0 0 0 1.5px var(--border-strong);color:var(--text-muted)}
.o-wno p{color:var(--text-warning)}
.o-wrj{display:grid;gap:5px;margin-top:8px}
.o-wrl{display:flex;gap:5px;align-items:center;font-size:12px;line-height:16px;font-weight:700;color:var(--text-danger)}
.o-wrcs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.o-wrc{display:flex;gap:6px;align-items:flex-start;min-width:0;padding:5px 9px;border-radius:9px;border:1px dashed color-mix(in srgb,var(--text-danger) 45%,transparent);background:color-mix(in srgb,var(--bg-danger) 45%,transparent);font-size:12.5px;line-height:16px;color:var(--text-secondary)}
.o-wrc:only-child{grid-column:1/-1}
.o-wrc i{flex:none;margin-top:1.5px;color:var(--text-danger)}
.o-wrc span{flex:1;min-width:0}
.o-wrc s{font-weight:600;color:var(--text-primary);text-decoration-color:var(--text-danger);text-decoration-thickness:1px}
.o-wpv{margin-top:10px;padding-top:9px;border-top:1px solid color-mix(in srgb,var(--border-strong) 40%,transparent)}
.o-wsm{display:grid;grid-template-columns:minmax(0,1fr);gap:7px}
summary.o-wsm{list-style:none;cursor:pointer;-webkit-user-select:none;user-select:none}
summary.o-wsm::-webkit-details-marker{display:none}
.o-wpt{display:flex;gap:6px;align-items:flex-start;font-size:12.5px;line-height:17px;color:var(--text-secondary)}
.o-wpt>i{flex:none;margin-top:1.5px;font-size:14px;color:var(--text-success)}
.o-wpt b{font-weight:650;color:var(--text-primary)}
.o-wpt>span{flex:1;min-width:0}
.o-wpt em{flex:none;display:inline-flex;gap:2px;align-items:center;font-style:normal;font-size:12px;color:var(--text-accent)}
.o-wpt em i{font-size:13px;transition:transform .15s}
.o-wpv[open] .o-wpt em i{transform:rotate(180deg)}
.o-wnv,.o-wnv>i,.o-wnv b{color:var(--text-warning)}
.o-wms{display:flex;gap:8px;align-items:center}
.o-wmt{flex:1;display:flex;height:20px;min-width:0;border-radius:6px;overflow:hidden}
.o-wmt i{display:flex;align-items:center;padding:0 6px;font-style:normal;font-size:10.5px;line-height:1;font-weight:600;white-space:nowrap;overflow:hidden;font-variant-numeric:tabular-nums}
.o-wxa{background:var(--fill-accent);color:var(--on-accent)}
.o-wxb{background:color-mix(in srgb,var(--border-strong) 60%,var(--surface-2));color:var(--text-primary);border-left:2px solid var(--surface-2)}
.o-wms b{flex:none;font-size:13px;line-height:18px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--text-primary)}
.o-wcp{display:flex;flex-wrap:wrap;gap:6px}
.o-wnc{display:inline-flex;gap:4px;align-items:center;padding:2px 9px;border-radius:8px;background:var(--surface-1);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 40%,transparent);font-size:12px;line-height:18px;color:var(--text-secondary)}
.o-wnc b{font-size:14px;font-weight:700;color:var(--text-primary);font-variant-numeric:tabular-nums}
.o-wnc i{font-size:12px;color:var(--text-success)}
.o-wot{display:flex;gap:7px;align-items:flex-start;padding:7px 10px;border-radius:10px;background:var(--bg-warning);color:var(--text-primary);font-size:13px;line-height:17px}
.o-wot i{flex:none;margin-top:1px;font-size:15px;color:var(--text-warning)}
.o-wot span{flex:1;min-width:0}
.o-wot b{font-weight:700;color:var(--text-warning)}
.o-wct{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
.o-wct .o-bw{align-self:auto}
.o-wct .o-b{min-height:44px;padding:6px 22px;border-radius:22px;font-size:15px;font-weight:650}
.o-wct .o-b:focus-visible{outline:2px solid var(--on-accent);outline-offset:-4px}
summary.o-wsm:focus-visible{outline:2px solid var(--text-accent);outline-offset:2px}
.o-wnt{display:flex;gap:6px;align-items:center;font-size:12px;line-height:16px;color:var(--text-secondary)}
.o-wnt i{flex:none;font-size:13px}
.o-wpf{display:flex;gap:7px;align-items:flex-start;padding:7px 10px;border-radius:10px;border:1px dashed var(--border-accent);font-size:12.5px;line-height:17px;color:var(--text-secondary)}
.o-wpf i{flex:none;margin-top:1px;font-size:15px;color:var(--text-accent)}
.o-wpf span{flex:1;min-width:0}
.o-wpf b{font-weight:650;color:var(--text-accent)}
@media (prefers-reduced-motion:reduce){.o-wpt em i{transition:none}}
${['gr:success','rd:danger','yl:warning','bl:accent'].map(x=>{const[k,t]=x.split(':');return`.o-${k}{--c:var(--text-${t});--b:var(--bg-${t})}`}).join('\n')}
@container (max-width:460px){.o-z{font-size:18px}.o-mb{grid-template-columns:minmax(0,1fr)}.o-mb>.o-pa{transform:rotate(90deg);justify-self:center}.o-bs{grid-template-columns:1fr}.o-bs>.o-ar{transform:rotate(90deg);justify-self:center}}
@container (max-width:559px){.o-cs{grid-template-columns:minmax(0,1fr)}.o-sh{row-gap:28px}.o-k>.o-ar{left:calc(50% - 14px);top:-30px;transform:rotate(90deg)}.o-f>.o-ar{display:grid}}
@container (max-width:520px){.o-sg{grid-template-columns:minmax(0,1fr)}}
@container (max-width:460px){.o-ac{flex-direction:column;align-items:flex-start}.o-ac>.o-bw{align-self:flex-start}.o-nt{flex:none}}
@container (max-width:440px){.o-wd{padding:9px 10px}.o-wce{padding:7px 16px 8px 9px}.o-wce.o-wr{padding:7px 9px 8px 16px}.o-wct .o-bw,.o-wct .o-b{width:100%;justify-content:center}.o-wrcs{grid-template-columns:minmax(0,1fr)}}
@container (max-width:419px){.o-wsg{grid-template-columns:minmax(0,1fr);gap:6px}.o-wsp{grid-template-columns:18px 92px minmax(0,1fr);grid-template-areas:"ok nm fm";gap:6px;align-items:start;padding:5px 8px}.o-wck{width:18px;height:18px}.o-wsn{font-size:12.5px;line-height:18px;white-space:nowrap}.o-wsp p{font-size:13px}}
@container (max-width:300px){.o-wsp{grid-template-columns:20px minmax(0,1fr);grid-template-areas:"ok nm" "fm fm"}.o-wn{font-size:17px}.o-wnw{font-size:14px}.o-wp{font-size:11.5px;line-height:14px}}
@container (max-width:339px){.o-wtq{display:flex;flex-direction:column;align-items:flex-start}.o-wsc{position:static;order:-1;margin-bottom:2px}}
.o-sj{display:grid;gap:8px;min-width:0;overflow-wrap:anywhere;padding:14px 14px 12px;border-radius:16px;background:var(--surface-2);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 70%,transparent)}
.o-sj-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:2px 12px;min-width:0}
.o-sj-t{font-size:18px;line-height:24px;font-weight:600;min-width:0}
.o-sj-m{font-size:12.5px;line-height:16px;color:var(--text-secondary);font-variant-numeric:tabular-nums;white-space:nowrap}
.o-sj-m.o-sj-yl{color:var(--text-warning);font-weight:600}
.o-sj-m.o-sj-rd{color:var(--text-danger);font-weight:600}
.o-sj-l{margin-top:6px;font-size:11px;line-height:14px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:var(--text-muted)}
.o-sj-cv{display:flex;margin:0;padding:2px 0 0;list-style:none;min-width:0}
.o-sj-st{position:relative;flex:1 1 0;min-width:0;display:grid;justify-items:center;align-content:start;gap:6px;padding:0 3px;text-align:center;font-size:12px;line-height:15px;color:var(--text-secondary)}
.o-sj-st::before{content:"";position:absolute;top:11.5px;right:50%;width:100%;height:3px;background:var(--text-success)}
.o-sj-st:first-child::before{display:none}
.o-sj-nx::before{background:repeating-linear-gradient(90deg,var(--border-strong) 0 5px,transparent 5px 9px)}
.o-sj-c{position:relative;z-index:1;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;border:2px solid;font-style:normal;font-size:12px;font-weight:700}
.o-sj-ok .o-sj-c{background:var(--bg-success);border-color:var(--text-success);color:var(--text-success)}
.o-sj-now .o-sj-c{background:var(--fill-accent);border-color:var(--fill-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fill-accent) 28%,transparent)}
.o-sj-now .o-sj-c::after{content:"";width:8px;height:8px;border-radius:50%;background:var(--on-accent)}
.o-sj-nx .o-sj-c{background:var(--surface-1);border-style:dashed;border-color:var(--border-strong);color:var(--text-muted)}
.o-sj-sn{min-width:0;max-width:100%;overflow-wrap:anywhere;hyphens:manual}
.o-sj-now .o-sj-sn{color:var(--text-accent);font-weight:600}
.o-sj-ps{display:grid;gap:8px}
.o-sj-p{display:flex;gap:10px;align-items:flex-start;min-width:0;padding:10px 12px;border-radius:12px;background:var(--bg-accent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-accent) 60%,transparent)}
.o-sj-av{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--fill-accent);color:var(--on-accent);font-style:normal;font-size:13px;font-weight:700}
.o-sj-pb{flex:1;min-width:0;display:grid;gap:3px}
.o-sj-pb p{margin:0;font-size:13.5px;line-height:19px}
.o-sj-pb small{font-size:12px;line-height:16px;color:var(--text-accent)}
.o-sj-bar{display:block;height:6px;margin-top:3px;border-radius:3px;background:color-mix(in srgb,var(--fill-accent) 18%,transparent);overflow:hidden}
.o-sj-bar i{display:block;height:100%;border-radius:3px;background:var(--fill-accent)}
.o-sj-ov .o-sj-pb small{color:var(--text-danger)}
.o-sj-ov .o-sj-bar i{background:var(--text-danger)}
.o-sj-g{display:flex;gap:12px;align-items:center;min-width:0}
.o-sj-gv{flex:0 1 auto;min-width:0;max-width:62%;display:grid;gap:8px}
.o-sj-gt{flex:1 1 0;min-width:0;font-size:13.5px;line-height:19px}
.o-sj-tb{border-collapse:separate;border-spacing:0;border-radius:8px;overflow:hidden;background:var(--surface-1);box-shadow:inset 0 0 0 1px var(--border-strong);font-size:12px;line-height:16px;font-variant-numeric:tabular-nums}
.o-sj-tb th,.o-sj-tb td{padding:4px 8px;text-align:left;vertical-align:top;overflow-wrap:anywhere;border-top:1px solid color-mix(in srgb,var(--border-strong) 60%,transparent)}
.o-sj-tb th{border-top:0;font-weight:600;color:var(--text-secondary);background:color-mix(in srgb,var(--border-strong) 22%,transparent)}
.o-sj-ch{display:flex;flex-wrap:wrap;gap:8px}
.o-sj-cn{display:grid;min-width:0;max-width:100%;padding:6px 10px;border-radius:10px;background:var(--surface-1);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-strong) 60%,transparent)}
.o-sj-cn b{font-size:18px;line-height:22px;font-variant-numeric:tabular-nums}
.o-sj-cn span{font-size:11.5px;line-height:14px;color:var(--text-secondary)}
.o-sj-kd{display:flex;gap:6px;align-items:center;min-width:0;padding:6px 10px;border-radius:10px;border:1px dashed var(--border-accent);font-size:12.5px;line-height:17px;color:var(--text-secondary)}
.o-sj-kd span{min-width:0}
.o-sj-d{display:flex;gap:12px;align-items:center;min-width:0;padding:10px 14px;border-radius:12px;background:var(--bg-warning);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--text-warning) 35%,transparent)}
.o-sj-d b{flex:none;font-size:18px;line-height:22px;color:var(--text-warning);font-variant-numeric:tabular-nums}
.o-sj-d span{min-width:0;font-size:13.5px;line-height:19px}
@container (max-width:519px){.o-sj{padding:12px 10px 10px}.o-sj-t{font-size:17px;line-height:22px}.o-sj-cv{flex-direction:column}.o-sj-st{display:grid;grid-template-columns:26px minmax(0,1fr);justify-items:start;align-items:start;gap:10px;padding:0 0 8px;text-align:left;font-size:12.5px;line-height:16px}.o-sj-st:last-child{padding-bottom:0}.o-sj-st .o-sj-sn{padding-top:5px}.o-sj-st::before{display:none}.o-sj-st:not(:last-child)::after{content:"";position:absolute;left:11.5px;top:13px;bottom:-13px;width:3px;background:var(--text-success)}.o-sj-st:has(+.o-sj-nx)::after{background:repeating-linear-gradient(180deg,var(--border-strong) 0 5px,transparent 5px 9px)}.o-sj-g{flex-direction:column;align-items:stretch}.o-sj-gv{max-width:none}.o-sj-tb{width:100%;table-layout:fixed}.o-sj-d{gap:10px;padding:9px 12px}}
.o-pc-tt{display:flex;gap:8px;align-items:center;min-width:0}
.o-pc-tt span{min-width:0}
.o-pc-ck{flex:none;background:var(--bg-success);border-color:var(--text-success);color:var(--text-success);font-size:13px}
.o-pc-gr{background:var(--bg-success);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--border-success) 60%,transparent)}
.o-pc-av{background:var(--fill-success)}
.o-pc-gr .o-sj-ch,.o-pc-gr .o-sj-kd{margin-top:4px}
.o-pc-fin{align-items:center;margin-top:6px}
.o-pc-fin p{font-weight:600}
.o-pc-m{white-space:normal}
.o-pc-vt{flex:0 1 auto;min-width:0;max-width:40%;display:grid;justify-items:start}
.o-pc-vt small{font-size:11.5px;line-height:14px;color:var(--text-warning)}
.o-pc-pl{font-weight:700;color:var(--text-warning)}
</style>`+(D.zag&&!nv1?d('o-z',(Z?`<span class="o-zn o-${Z[0]}">${ic(Z[1])}</span>`:'')+`<span>${e(D.zag)}</span>`):'')+Ls(D.bloki).filter(Boolean).map(bk).join('');
ot.role='region';ot.lang='ru';ot.ariaLabel=D.zag||'Ответ';
ot.querySelector('.o-sf-ik[data-i]')&&(ot.dataset.ik='0')&&(dc.fonts?.ready??Promise.resolve()).then(()=>setTimeout(()=>{const q=dc.createElement('i');q.className='ti ti-check';q.style.position='absolute';ot.append(q);const k=getComputedStyle(q,'::before').content!='none';q.remove();
k&&ot.querySelectorAll('.o-sf-ik[data-i]').forEach(c=>{const i=c.querySelector('i');i&&getComputedStyle(i,'::before').content=='none'&&c.closest('.o-sf-top').querySelector('.o-sf-tx').insertAdjacentHTML('beforeend',d('o-er',e('verdikt.ikona — значок «'+c.dataset.i+'» не нашёлся: имя с tabler.io/icons без ti-')))});ot.dataset.ik='1'},1200));
ot.onclick=async ev=>{const b=ev.target.closest('[data-a]');if(!b)return;
if(Date.now()-(b.t||0)<1500)return;b.t=Date.now();
const t=b.dataset.t,fin=s=>{b.classList.add('o-ok');b.lastChild.textContent=s};
if(window.sendPrompt){setTimeout(()=>sendPrompt(t),300);return fin('Нажато ✓ — не дошло? Нажми ещё раз')}
vy(b,t,fin)}}catch(x){const c=document.getElementById('ot');if(c)c.innerHTML='<p style="color:var(--text-danger);font-size:14px">Виджет ответа не нарисовался: '+String(x?.message??x).replace(/[<&]/g,'')+'. Скажи чату «виджет не нарисовался» — он перерисует.</p>'}};
window.Status=D=>{try{
const W=document,st=W.getElementById('st'),Z=D.zadacha,L=D.sovet,Ls=a=>[].concat(a??[]).filter(x=>x!=null&&x!==''),
e=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),
ic=n=>`<i class="ti ti-${n}"></i>`,
d=(c,x)=>`<div class="${c}">${x}</div>`,
ln=(i,t,c='')=>t?d('sln '+c,ic(i)+`<span>${e(t)}</span>`):'',
bt=(i,o,k=o.knopka?.tekst||o.knopka)=>`<button class=sbn data-t="${e(o.knopka?.prompt||o.prompt||k)}">${ic(i)}<span>${e(k)}</span></button>`,
sc=(i,t,x)=>x?d('',d('skp',ic(i)+t)+x):'',
X={sey:'idet',zhdet:'stoit'},
G={papka:['folder','в папке','не записано','stoit'],vetka:['git-branch','в ветке','не влито','idet'],dom:['world','на домене','','da']},
PO=/^\s*(по[\s-]+ходу|попутно|заодно)(\s+-|\s*[:：—–―])\s*/i,
V=(a=>Ls(D.shagi??D.vehi).map(v=>{v=v.map?{n:v[0],s:v[1],it:v[2]}:v;const p=v.po||PO.test(v.n);return{...v,s:X[v.s]||v.s||'',...p&&{po:++a,n:String(v.n??'').replace(PO,'')}}}))(0),
AC=V.filter(v=>v.s=='idet'||v.s=='stoit'),cu=AC[0],nd=V.filter(v=>v.s=='da').length,fin=nd&&nd==V.length,lk=V.at(-1)?.k,
pi=cu?V.indexOf(cu)+1:fin?V.length+1:V.findIndex(v=>!v.s)+1,
row=v=>{const g=G[v.gde];
return d('sr s'+v.s+(v.po?' spo':''),`<span class=sic>${v.s?ic('check'):V.indexOf(v)+1}</span>`+d('',`<b>${e(v.n)}</b>`+(v.it?d('sml',e(v.it)):''))+(g?`<span class="sm s${g[3]}">${v.po?'+'+v.po+' · ':''}${g[1]}${v.d?' · '+e(v.d):''}</span>`:v.k||v.po?`<span class=sm>${e(v.k||'+'+v.po)}</span>`:''))},
card=u=>d('scd s'+u.s,d('stp',`<span>${ic(u.s=='idet'?'circle-dot':'player-pause')}сейчас · ${u.s=='idet'?'идёт':'стоит'}</span>`+(u.k||u.po?`<span>${e(u.k||'+'+u.po)}</span>`:''))+d('sh2',e(u.n))+(u.it?d('stx',e(u.it)):'')+(u.zhd?d('szh','Ждёт: '+e(u.zhd)):'')+
(u.pod?d('spd',Ls(u.pod).map((p,i)=>{p=p.map?p:[p];return`<span class="s${p[1]||''}">${i+1} · ${e(p[0])}</span>`}).join('')):'')),
gd=V.filter(v=>G[v.gde]),
tr=gd.length?d('sst',['papka','vetka','dom'].map((k,i)=>{const g=G[k],l=gd.filter(v=>v.gde==k);
return(i?ic('arrow-right'):'')+d('ssn'+(l.length?' s'+g[3]:''),d('sml',ic(g[0])+' '+g[1]+(g[2]?', '+g[2]:''))+d('snu',l.length)+(l.length?d('sml',l.map(v=>e(v.k||v.n)).join(' · ')):''))}).join('')):'',
fk=Ls(D.fakty).map(([i,t,s])=>ln(i,t,'sfk s'+(s||''))).join(''),
IL=Ls(D.ili),sv=L?d('sol',d('ssv',`<span class=szn>${ic('bulb')}советую</span>`+d('sh2',e(L.n))+(L.it?d('stx',e(L.it)):'')+ln('arrow-right',L.dalshe)+bt('arrow-up-right',L))+
(IL.length?d('sml','или')+d('sil',IL.slice(0,2).map(o=>d('sit',`<b>${e(o.n)}</b>`+(o.it?d('sml',e(o.it)):'')+bt('arrow-up-right',o))).join('')):'')):'',
vy=(b,t,f)=>{let r=b.r;if(!r){r=b.r=W.createElement('textarea');r.className='srn';r.readOnly=1;r.oncopy=()=>f('Скопировано ✓ — вставь в чат (⌘V)');b.after(r)}r.value=t;r.focus();r.select();f('Выделено — нажми ⌘C')};
st.innerHTML=`<style>
#st{display:grid;gap:20px;font-size:13px;line-height:1.4;overflow-wrap:break-word}
#st *{box-sizing:border-box}
.ssr{position:absolute;left:-9999px}
.sln{display:flex;gap:6px;color:var(--text-secondary)}
.sln i{margin-top:2px}
.sfk i{color:var(--c)}
.sml{font-size:12px;color:var(--text-secondary)}
.skp{display:flex;align-items:center;gap:6px;margin-bottom:8px;font-size:12px;color:var(--text-secondary)}
.shd{display:flex;justify-content:space-between;align-items:flex-end;gap:16px}
.szd{font-size:21px;font-weight:500;line-height:1.3}
.sno{color:var(--text-danger)}
.scn{flex:none;text-align:right;line-height:1}
.scn b{font-size:30px;font-weight:500}
.scn small{font-size:18px;font-weight:400;color:var(--text-secondary)}
.ser{padding:10px 12px;border-radius:var(--radius);background:var(--bg-danger);color:var(--text-danger);font-weight:500}
.spu{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));padding-top:30px}
.su{position:relative;display:flex;flex-direction:column;align-items:center;gap:5px;padding:0 2px;text-align:center}
.su::after{content:"";position:absolute;top:17px;left:calc(50% + 22px);right:calc(-50% + 22px);border-top:2px dashed var(--border-strong)}
.su.sda::after{top:16.5px;border-top:3px solid var(--text-success)}
.su:last-child::after{display:none}
.sk,.sic{display:grid;place-items:center;border-radius:50%;background:var(--b,var(--surface-2));color:var(--c,var(--text-muted))}
.sk{width:36px;height:36px;font-size:17px;border:1.5px var(--d,dashed) var(--r,var(--border-strong))}
.sidet .sk,.sstoit .sk{border:2px solid var(--c);outline:5px solid var(--b)}
.snm{font-size:12px;line-height:1.3;color:var(--text-secondary)}
.sda .snm{color:var(--text-primary)}
.sidet .snm,.sstoit .snm{font-weight:500;color:var(--c)}
.smn .snm{display:none}
.spn{position:absolute;top:-30px;left:50%;transform:translateX(-50%);padding:2px 9px;border-radius:999px;white-space:nowrap;font-size:11px;background:var(--b,var(--surface-1));color:var(--c,var(--text-secondary));border:.5px solid var(--r,var(--border-strong))}
@supports (width:1cqw){#st{container-type:inline-size}.sk{width:min(36px,calc(100cqw/var(--n) - 4px));height:auto;aspect-ratio:1;font-size:min(17px,calc(100cqw/var(--n)*.5))}.spn{left:0;transform:translateX(clamp(calc(var(--j)*-100cqw/var(--n)),calc(50cqw/var(--n) - 50%),calc((var(--n) - var(--j))*100cqw/var(--n) - 100%)))}}
.scd{display:grid;gap:6px;padding:12px 14px;border:2px solid var(--r);border-radius:12px;background:var(--b);color:var(--c)}
.stp{display:flex;justify-content:space-between;gap:8px;font-size:12px}
.stp span{display:inline-flex;align-items:center;gap:5px}
.sh2{font-size:17px;font-weight:500;line-height:1.3}
.stx{line-height:1.5}
.szh{font-weight:500}
.spd{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.spd span{padding:3px 10px;border-radius:999px;font-size:12px;background:var(--surface-2);color:var(--text-secondary);border:.5px solid var(--border)}
.spd .sda,.spd .sidet,.spd .sstoit{background:var(--b);color:var(--c);border-color:var(--r)}
.sls{border:.5px solid var(--border);border-radius:12px}
.sq{border-style:dashed}
.sr{display:grid;grid-template-columns:24px minmax(0,1fr) auto;gap:10px;align-items:start;padding:10px 14px;border-top:.5px solid var(--border)}
.sr:first-child{border-top:0}
.sic{width:24px;height:24px;font-size:14px}
.sr b,.sit b{font-weight:500;font-size:14px}
.sm{padding:2px 9px;border-radius:999px;white-space:nowrap;font-size:11px;background:var(--b,var(--surface-1));color:var(--c,var(--text-secondary))}
.sst{display:grid;grid-template-columns:minmax(0,1fr) 18px minmax(0,1fr) 18px minmax(0,1fr);gap:6px}
.sst>i{align-self:center;font-size:16px;color:var(--text-muted)}
.ssn{padding:10px 12px;border-radius:var(--radius);background:var(--b,var(--surface-1));color:var(--c,inherit)}
.ssn .sml{color:var(--c,var(--text-secondary))}
.snu{font-size:24px;font-weight:500;line-height:1.2}
.sfs{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:10px}
.sol{display:grid;gap:8px}
.ssv{display:grid;gap:6px;justify-items:start;padding:12px 14px;border:2px solid var(--border-accent);border-radius:12px}
.szn{display:inline-flex;align-items:center;gap:4px;padding:2px 10px;border-radius:var(--radius);font-size:12px;background:var(--bg-accent);color:var(--text-accent)}
.sil{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}
.sit{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:10px 14px;border:.5px solid var(--border);border-radius:12px}
.sbn{cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:0 18px}
.ssv .sbn{background:var(--fill-accent);color:var(--on-accent);border-color:transparent}
.sit .sbn{margin-top:auto}
.sbn.sok{background:var(--fill-success);color:var(--on-success);border-color:transparent}
.sbn.spg{opacity:.45;pointer-events:none}
.srn{width:100%;min-height:56px}
.srn:focus-visible{outline-offset:-2px}
.spt{display:flex;gap:8px;padding:3px 0;line-height:1.5}
.spt i{margin-top:2px;font-size:16px;color:var(--text-secondary)}
.spt~.sln{margin-top:8px}
${['da:success','idet:accent','stoit:warning'].map(x=>{const[k,t]=x.split(':');return`.s${k}{--c:var(--text-${t});--b:var(--bg-${t});--r:var(--border-${t});--d:solid}`}).join('\n')}${V.some(v=>v.po)?'\n.spo .sk,.spo .sic{border-radius:7px}':''}
</style>`+`<h2 class=ssr>${e(Z)}: сделано ${nd} из ${V.length}</h2>`+
d('shd',d('',ln('calendar',D.kogda)+d('szd'+(Z?'':' sno'),Z?e(Z):'Задача Яна не записана — поле zadacha')+ln('flag',D.cel))+(V.length?d('scn',`<b>${nd}<small>/${V.length}</small></b>`+d('sml','сделано')):''))+
(AC.length>1?d('ser',`шагов «сейчас»: ${AC.length} — оставь один`):'')+
`<div class="spu${V.length>7?' smn':''}" style="--n:${V.length+2}">`+[['da','player-play',D.start],...V.map(v=>[v.s,{da:'check',idet:'circle-dot',stoit:'player-pause'}[v.s],v.n,v.k||v.po&&'+'+v.po,v.po]),[fin?'da':'','flag',D.finish||'цель']]
.map(([s,i,n,k,p],j)=>`<div class="su s${s}${p?' spo':''}">${j==pi?`<span class=spn style=--j:${j}>ты здесь</span>`:''}<span class=sk>${i?ic(i):j}</span>${n?d('snm',e(n)):''}${k?d('sml',e(k)):''}</div>`).join('')+'</div>'+
(cu?card(cu):fin?d('scd sda',d('stp',`<span>${ic('circle-check')}блок пройден</span>`)):'')+
sc('circle-check','сделано',nd?d('sls',V.filter(v=>v.s=='da').map(row).join('')):'')+
(fin?'':sc('route','дальше',d('sls sq',V.filter(v=>!v.s).map(row).join('')+d('sr',`<span class=sic>${ic('flag')}</span>`+d('',`<b>${e(D.finish||'цель')}</b>`)+(lk?`<span class=sm>после ${e(lk)}</span>`:'')))))+
sc('git-merge','где лежит работа',tr+(fk?d('sfs',fk):''))+sv+
sc('user-check','за тобой',Ls(D.tebe).map(t=>d('spt',ic('square')+`<span>${e(t)}</span>`)).join('')+ln('list',D.drugie&&'ещё в этом чате: '+D.drugie));
let T=0;
st.onclick=async ev=>{const b=ev.target.closest('[data-t]');if(!b||b.classList.contains('spg')||Date.now()-T<1500)return;T=Date.now();
const t=b.dataset.t,ok=x=>{b.classList.add('sok');b.lastChild.textContent=x;st.querySelectorAll('[data-t]').forEach(y=>y!=b&&y.classList.add('spg'))};
if(window.sendPrompt){setTimeout(()=>sendPrompt(t),300);return ok('Нажато ✓ — не дошло? Нажми ещё раз')}
vy(b,t,ok)}}catch(x){const c=document.getElementById('st');if(c)c.innerHTML='<p style="color:var(--text-danger);font-size:14px">Виджет статуса не нарисовался: '+String(x?.message??x).replace(/[<&]/g,'')+'. Скажи чату «виджет не нарисовался» — он перерисует.</p>'}};
window.Uborka=U=>{try{
const D=document,c=D.getElementById('ub'),Q=(s,r=c)=>r.querySelector(s),
e=s=>String(s??'').replace(/[&<>"]/g,x=>'&#'+x.charCodeAt()+';'),
ic=n=>`<i class="ti ti-${n}"></i>`,
d=(k,x)=>`<div class="${k}">${x}</div>`,
ln=(i,t,k='')=>d('ub-ln '+k,ic(i)+`<span>${t}</span>`),
bl=(i,t,a,f)=>(a=[].concat(a??[]).filter(x=>x!=null&&x!=='')).length?d('ub-bl',d('ub-kp',ic(i)+t)+f(a)):'',
st=(a,i,x)=>`<button id=ub-${i} class=ub-b data-u=${a}><span class=ub-c>${ic('check')}</span>${x}</button>`,
po=a=>`<div class=ub-pod id=ub-p${a}></div>`,
s=v=>typeof v=='string'&&v.trim(),
tr=v=>v.trim().replace(/[.;:,\s]+$/,''),
pt=x=>x+(/[?!…]$/.test(x)?'':'.'),
dv=(k,v)=>d('ub-ot',`<span class=ub-ol>${k}</span> ${e(v)}`),
M=U.marshrut,sa=s(U.ostanovilis),nw=sa&&s(U.dalshe),old=sa&&!nw&&s(U.prodolzhit),
zd=s(M?.zadacha)&&tr(M.zadacha),pz=s(M?.podzadacha)&&tr(M.podzadacha),pr=s(U.prinyal)&&tr(U.prinyal),
G=[].concat(U.gde).filter(s).map(tr).filter(Boolean),gj=G.join('; '),ps=pz&&pz!==zd,
H=ps?`Продолжаем: ${pz}${zd?` (задача — «${zd}»)`:''}`:`Продолжаем${zd?` «${zd}»`:''}`,hd=ps&&!zd?pt(H):H+'.',
nu=[!pr&&['«Ты принял»','prinyal — что Ян принял последним, его словами и время («13:00 «Годится» — …»; не принимал — «ещё ничего: ждёт твоего взгляда на …»)'],!gj&&['«Лежит»','gde — файлы, кадры, ветка, id фона']].filter(Boolean),
F=nw?`${hd}${pr?` Ты принял: ${pt(pr)}`:''} Перед сжатием: ${pt(tr(U.ostanovilis))}${gj?` Лежит: ${pt(gj)}`:''} Следующий шаг: ${pt(tr(U.dalshe))}`:old?U.prodolzhit:'',
ost=!!F,ok=s(U.zhurnal)&&ost,ra=ok&&s(U.rano),
T=!ok?'Уборка не закончена — сжимать рано':ra?'Всё разложено — сжимать пока рано':'Уборка перед сжатием — всё разложено',
B={k:['/compact','«/compact» выделен: нажми ⌘C, потом вставь в поле и Enter.'],
f:[F,'Фраза выделена: нажми ⌘C, после /compact вставь её первым сообщением.']},
cp=async t=>{try{await Promise.race([navigator.clipboard.writeText(t),new Promise((_,n)=>setTimeout(n,500))]);return 1}catch{}
try{const a=D.createElement('textarea');a.value=t;a.readOnly=1;a.style.cssText='position:absolute;left:-9999px';D.body.append(a);a.select();const k=D.execCommand('copy');a.remove();return k}catch{}};
c.innerHTML=`<style>
#ub,.ub-niz{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}
#ub{--o:var(--bg-tint-orange);--ot:var(--text-tint-orange);--of:var(--orange-450,var(--text-tint-orange));padding:.25rem 0 .5rem;font-size:13px;line-height:1.45;container-type:inline-size}
#ub *{box-sizing:border-box}
.ub-sr{position:absolute;left:-9999px}
.ub-sh{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:12px;background:var(--o);color:var(--ot)}
.ub-sh>i{font-size:24px}
.ub-z{margin-bottom:3px;font-size:19px;font-weight:500;line-height:1.35}
.ub-bl{display:grid;gap:6px}
.ub-kp{display:flex;gap:5px;align-items:center;font-size:12px;color:var(--text-muted)}
.ub-sp{margin:0;padding-left:22px;font-size:14px;line-height:1.5}
.ub-sp li::marker{color:var(--ot);font-weight:500}
.ub-kd,.ub-ost,.ub-ln,.ub-sp,.ub-t{overflow-wrap:anywhere}
.ub-kd{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 14px}
.ub-f{font:12px var(--font-mono);color:var(--text-secondary)}
.ub-pr{display:flex;flex-wrap:wrap;gap:6px}
.ub-pr span{display:inline-flex;gap:4px;align-items:center;padding:4px 9px;border-radius:999px;font-size:12px;background:var(--bg-success);color:var(--text-success)}
.ub-ln{display:flex;gap:8px;align-items:flex-start;padding:9px 12px;border-radius:8px;background:var(--surface-1)}
.ub-ln>i{margin-top:2px}
.ub-ln code{font:12px var(--font-mono)}
.ub-no{background:var(--bg-danger);color:var(--text-danger);font-weight:500}
.ub-ra{background:var(--o);color:var(--ot)}
.ub-ra{font-weight:500}
.ub-mr{padding:14px;border:.5px solid var(--border-strong);border-radius:12px;background:var(--surface-2)}
.ub-niz{padding-top:14px;border-top:.5px solid var(--border)}
.ub-ost{padding:12px 14px;border:1.5px solid var(--of);border-radius:12px}
.ub-ot{font-size:16px;font-weight:500;line-height:1.4}
.ub-gd{display:grid;gap:2px;margin-top:2px}
.ub-ol{font-weight:400;color:var(--text-secondary)}
.ub-kak{gap:8px;padding:10px 12px;border:.5px solid var(--border-strong);border-radius:12px;background:var(--surface-2)}
.ub-rw{display:flex;flex-wrap:wrap;gap:8px}
.ub-b{display:flex;gap:8px;align-items:center;min-width:0;height:32px;padding:0 12px 0 8px;border:1px solid var(--of);border-radius:8px;background:var(--o);color:var(--ot);font-size:13px;font-weight:500;line-height:1;text-align:left;cursor:pointer}
#ub-kn{font-family:var(--font-mono)}
#ub-kf{flex:1 1 300px}
.ub-b>i{flex:none;font-size:14px}
.ub-c{display:grid;place-items:center;flex:none;width:16px;height:16px;border:1.5px dashed var(--of);border-radius:50%;font-size:11px;opacity:.6}
.gotovo .ub-c{border-style:solid;border-color:var(--fill-success);background:var(--fill-success);color:var(--on-success);opacity:1}
.ub-l{flex:none;white-space:nowrap}
.ub-t{flex:1;min-width:0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:12px;font-weight:400;line-height:14px;color:var(--text-secondary)}
.ub-pod{font-size:12px;color:var(--text-secondary)}
.ub-pod:empty{display:none}
.ub-rn{width:100%;min-height:56px;font-size:14px}
@container (max-width:480px){.ub-kd{grid-template-columns:1fr}}
</style><h2 class=ub-sr>${T}. ${e(U.povod)}</h2>`+
d('ub-sh',ic('archive')+`<div>${d('ub-z',T)}${e(U.povod)}</div>`)+
bl('notes','собрал из чата',U.sobral,a=>`<ol class=ub-sp>${a.map(x=>`<li>${e(x)}</li>`).join('')}</ol>`)+
bl('folder','куда легло',U.kuda,a=>d('ub-kd',a.map(k=>{const[x,y]=[].concat(k);return`<span>${e(x)}</span><span class=ub-f>${e(y)}</span>`}).join('')))+
bl('shield-check','проверил машиной',U.proveril,a=>d('ub-pr',a.map(x=>`<span>${ic('check')}${e(x)}</span>`).join('')))+
(s(U.zhurnal)?ln('file-check',`Строка журнала уборок: <code>${e(U.zhurnal)}</code>`):ln('alert-triangle','Строки в журнале уборок нет — значит, уборка не доведена. Не сжимай: спроси «где строка журнала?»','ub-no'))+
d('ub-niz',
(M?.zadacha?d('ub-mr','<div id=mr></div>'):ln('alert-triangle','Маршрута нет — заполни marshrut: задача и вехи из последнего маршрута «где мы»','ub-no'))+
(ost?d('ub-bl ub-ost',d('ub-kp',ic('map-pin')+'где остановились')+(nw?(pr?dv('ты принял:',U.prinyal):'')+dv('сделано перед сжатием:',U.ostanovilis)+(gj?d('ub-ot',`<span class=ub-ol>лежит:</span>`+d('ub-gd',G.map(x=>d('ub-f',e(x))).join(''))):'')+dv('следующий шаг:',U.dalshe):d('ub-ot',e(U.ostanovilis))))+d('ub-bl ub-kak',d('ub-kp',ic('list-numbers')+'как сжать')+(ra?ln('clock','Сжимать пока рано: '+e(U.rano),'ub-ra'):'')+(old?ln('alert-triangle','Фраза по-старому: напиши ostanovilis — что сделали прямо перед сжатием, и dalshe — что дальше по маршруту; фразу виджет соберёт сам','ub-no'):'')+(nw&&nu.length?ln('alert-triangle',`Фраза без ${nu.map(x=>x[0]).join(' и ')}: допиши ${nu.map(x=>x[1]).join(', и ')}`,'ub-no'):'')+(nw&&zd&&!pz?ln('info-circle','Нет podzadacha в marshrut — первым во фразе встанет общий заголовок задачи','ub-ra'):'')+d('ub-rw',(ok&&!ra?st('k','kn','<span>/compact</span>'):'')+st('f','kf',`<span class=ub-l>после сжатия</span><span class=ub-t title="${e(F)}">${e(F)}</span>${ic('copy')}`))+(ok&&!ra?po('k'):'')+po('f')):ln('alert-triangle','Не написано, где остановились — заполни ostanovilis (что сделали перед сжатием) и dalshe (что дальше по маршруту). Без них сжимать рано','ub-no')));
c.onclick=async v=>{const b=v.target.closest('[data-u]');if(!b||Date.now()-(b.t||0)<1500)return;b.t=Date.now();
const k=b.dataset.u,[t,m]=B[k],h=Q('#ub-p'+k),g=()=>b.classList.add('gotovo'),sp=k=='f'&&window.sendPrompt?()=>setTimeout(()=>sendPrompt(t),300):0;
if(await cp(t)){g();if(sp){sp();h.textContent='Фраза в буфере и ставлю её в поле ввода: встала — Enter, не встала — ⌘V.'}return}
let r=b.r;if(!r){r=b.r=D.createElement('textarea');r.className='ub-rn';r.readOnly=1;r.oncopy=g;h.before(r)}
r.value=t;r.focus();r.select();h.textContent=m+(sp?' Ещё ставлю её в поле ввода — встала, жми Enter.':'');sp&&sp()};
if(M?.zadacha&&window.Marshrut){const m=Q('#mr');Marshrut(M,m);Q('.ot',m)?.remove()}
}catch(x){const c=document.getElementById('ub');if(c)c.innerHTML='<p style="color:var(--text-danger);font-size:14px">Виджет уборки не нарисовался: '+String(x?.message??x).replace(/[<&]/g,'')+'. Скажи чату «уборка не нарисовалась» — он перерисует (поля — шаблоны/uborka/README.md).</p>'}};
window.Generaciya=G=>{try{
const D=document,g=D.getElementById('gn'),Ls=a=>[].concat(a??[]).filter(x=>x!=null&&x!==''),e=s=>String(s??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),
ic=n=>`<i class="ti ti-${n}" aria-hidden="true"></i>`,d=(c,x)=>`<div class="${c}">${x}</div>`,
ch=x=>Number(x).toLocaleString('ru-RU'),er=t=>d('gn-er',ic('alert-triangle')+e(t)),
S={da:['gn-da','circle-check','принято'],net:['gn-net','circle-x','не вышло'],zhdet:['gn-zh','hand-stop','ждёт тебя']},
s=S[G.itog]||S.zhdet,B=G.balans||[],
pl=(i,k,v,m,x)=>d('gn-pl',d('gn-k',ic(i)+k)+d('gn-v',v?e(v):x||'')+(m?d('gn-m',e(m)):'')),
cena=G.cena!=null?ch(G.cena)+' '+(G.cena%1?'кредита':G.cena%10==1&&G.cena%100!=11?'кредит':G.cena%10>1&&G.cena%10<5&&(G.cena%100<12||G.cena%100>14)?'кредита':'кредитов'):'',
kn=Ls(G.knopki),VH=Ls(G.vhod),PR=Ls(G.proverka);
g.innerHTML=`<style>
#gn{display:grid;gap:14px;font-size:13px;line-height:1.45}
#gn *{box-sizing:border-box}
.gn-t{display:flex;gap:10px;align-items:flex-start;justify-content:space-between}
.gn-l{display:flex;gap:6px;align-items:center;color:var(--text-secondary);font-size:12px}
.gn-z{font-size:17px;font-weight:500;margin-top:2px;overflow-wrap:anywhere}
.gn-s{flex:none;display:inline-flex;gap:5px;align-items:center;padding:3px 10px;border-radius:12px;font-size:12px}
.gn-da{background:var(--bg-success);color:var(--text-success)}
.gn-net{background:var(--bg-danger);color:var(--text-danger)}
.gn-zh{background:var(--bg-warning);color:var(--text-warning)}
.gn-r{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px}
.gn-pl{padding:10px 12px;border-radius:10px;background:var(--surface-1);min-width:0}
.gn-k{display:flex;gap:5px;align-items:center;color:var(--text-secondary);font-size:12px}
.gn-v{font-size:16px;font-weight:500;margin-top:3px;overflow-wrap:anywhere}
.gn-m{color:var(--text-secondary);font-size:12px;margin-top:1px;overflow-wrap:anywhere}
.gn-su{display:flex;gap:8px;align-items:flex-start;padding:10px 12px;border-radius:10px;background:var(--bg-accent);color:var(--text-accent)}
.gn-su i{margin-top:2px;flex:none}
.gn-h{color:var(--text-secondary);font-size:12px;margin-bottom:5px}
.gn-st{display:grid;grid-template-columns:auto 1fr;gap:4px 10px}
.gn-st b{font-weight:500;white-space:nowrap}
.gn-st span{overflow-wrap:anywhere;min-width:0}
.gn-p{display:flex;gap:7px;align-items:flex-start;padding:2px 0}
.gn-p i{margin-top:2px;flex:none}
.gn-ok i{color:var(--text-success)}
.gn-no i{color:var(--text-danger)}
.gn-nw i{color:var(--text-secondary)}
.gn-f{color:var(--text-secondary);font-size:11.5px;font-family:var(--font-mono);overflow-wrap:anywhere;border-top:.5px solid var(--border);padding-top:9px}
.gn-er{display:flex;gap:6px;align-items:center;color:var(--text-danger);font-size:12px}
.gn-b{display:flex;gap:8px;flex-wrap:wrap}
.gn-b button{padding:7px 14px;border-radius:8px;border:.5px solid var(--border-strong);background:transparent;color:inherit;font:inherit;cursor:pointer}
.gn-b button:first-child{background:var(--fill-accent);color:var(--on-accent);border-color:transparent}
.gn-b button.ok{background:var(--bg-success);color:var(--text-success);border-color:transparent}
.gn-b button:focus-visible,#gn textarea:focus-visible{outline-offset:-2px}
</style>`+
d('gn-t',`<div>${d('gn-l',ic('sparkles')+'готовая генерация')}${d('gn-z',e(G.zag))}</div><span class="gn-s ${s[0]}">${ic(s[1])}${e(G.itogTekst||s[2])}</span>`)+
(G.kto?'':er('Не сказано, кто нарисовал — поле kto'))+(G.cena==null?er('Не сказана цена — поле cena'):'')+(B.length==2?'':er('Не сказан баланс до и после — поле balans'))+
d('gn-r',pl('brush','кто нарисовал',G.kto,G.gde)+pl('photo','что вышло',G.vyshlo,G.razmer)+pl('coin','цена',cena,B.length==2?`баланс ${ch(B[0])} → ${ch(B[1])}`:''))+
(VH.length?`<div>${d('gn-h','что подали на вход')}${d('gn-st',VH.map(([k,v])=>`<b>${e(k)}</b><span>${e(v)}</span>`).join(''))}</div>`:'')+
(G.sut?d('gn-su',ic('eye')+`<span>${e(G.sut)}</span>`):'')+(PR.length?`<div>${d('gn-h','проверка качества')}${PR.map(([o,t])=>d('gn-p '+(o===1?'gn-ok':o===0?'gn-no':'gn-nw'),ic(o===1?'check':o===0?'x':'info-circle')+`<span>${e(t)}</span>`)).join('')}</div>`:'')+
(G.dalshe?d('gn-p gn-nw',ic('arrow-right')+`<span>${e(G.dalshe)}</span>`):'')+((G.nomer||G.lezhit)?d('gn-f',(G.nomer?'№ '+e(G.nomer):'')+(G.nomer&&G.lezhit?'<br>':'')+e(G.lezhit)):'')+
(kn.length?d('gn-b',kn.map(k=>`<button data-t="${e(k.prompt||k.tekst)}">${e(k.tekst)}</button>`).join('')):'');
g.onclick=ev=>{const b=ev.target.closest('button[data-t]');if(!b||Date.now()-(b.t||0)<1500)return;b.t=Date.now();b.classList.add('ok');const t=b.dataset.t;if(window.sendPrompt){b.textContent='Нажато ✓ — не дошло? Нажми ещё раз';setTimeout(()=>sendPrompt(t),300)}else{b.textContent='Выделено — нажми ⌘C';let r=b.r;if(!r){r=b.r=D.createElement('textarea');r.readOnly=1;r.style.cssText='width:100%;min-height:56px';r.oncopy=()=>b.textContent='Скопировано ✓ — вставь в чат (⌘V)';b.parentNode.after(r)}r.value=t;r.focus();r.select()}}}catch(x){const c=document.getElementById('gn');if(c)c.innerHTML='<p style="color:var(--text-danger);font-size:14px">Виджет генерации не нарисовался: '+String(x?.message??x).replace(/[<&]/g,'')+'. Скажи чату «виджет не нарисовался» — он перерисует.</p>'}};
