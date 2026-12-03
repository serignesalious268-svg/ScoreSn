/* ====== CONFIGURATION (mode direct) ======
 API_URL : '' = démo. Recommandé : l’adresse de votre proxy (ex. '/api'), qui ajoute la clé côté serveur.
 API_KEY : à remplir seulement pour un test local (la clé serait visible publiquement).
 Source : API-Football v3 (https://v3.football.api-sports.io). LEAGUES : identifiants des compétitions (0 = non suivie). */
const CONFIG={API_URL:'https://rapid-snowflake-a038.serignesalious268.workers.dev',API_KEY:'',SEASON:2026,REFRESH:300000,LEAGUES:{l1:61,pl:39,liga:140,sa:135,bl:78,ldc:2,el:3,sn:0}};
const LIVE=!!CONFIG.API_URL;
let DM=LIVE,MSG='';
const Q=new URLSearchParams(location.search);
const T={PSG:['Paris SG','#1c3f94'],OM:['Marseille','#1ea0dc'],OL:['Lyon','#c8102e'],LIL:['Lille','#d6001c'],ASM:['Monaco','#d3202f'],RCL:['Lens','#e1a800'],
MCI:['Man. City','#6cabdd'],ARS:['Arsenal','#d8232a'],LIV:['Liverpool','#c8102e'],CHE:['Chelsea','#034694'],MUN:['Man. United','#da291c'],TOT:['Tottenham','#132257'],
RMA:['Real Madrid','#6b6b6b'],FCB:['Barcelone','#a50044'],ATM:['Atlético','#cb3524'],VIL:['Villarreal','#c9a800'],RSO:['Real Sociedad','#1b5fb0'],ATH:['Athletic','#c8102e'],
INT:['Inter','#0a3a8a'],MIL:['Milan AC','#c8102e'],JUV:['Juventus','#333'],NAP:['Naples','#1a7fc4'],ROM:['Roma','#8e1f2f'],ATA:['Atalanta','#1d5aa8'],
BAY:['Bayern','#d6001c'],BVB:['Dortmund','#b8a000'],LEV:['Leverkusen','#c8102e'],RBL:['RB Leipzig','#cf1b2d'],VFB:['Stuttgart','#c8102e'],SGE:['Francfort','#222'],
JAR:['Jaraaf','#0a7a3a'],GEN:['Génération Foot','#e8a400'],TEU:['Teungueth FC','#1b6bb0'],CAS:['Casa Sports','#2a9d4a'],PIK:['AS Pikine','#b3262b'],GUE:['Guédiawaye FC','#6a2a8a'],
BEN:['Benfica','#d4202c'],POR:['Porto','#1a4a9a'],SPO:['Sporting','#0b7a3b'],DOR:['Dortmund','#b8a000'],AJX:['Ajax','#d2122e'],GAL:['Galatasaray','#e8a000']};
const C={l1:'Ligue 1',pl:'Premier League',liga:'LaLiga',sa:'Serie A',bl:'Bundesliga',sn:'Ligue 1 Sénégal',ldc:'Ligue des champions',el:'Ligue Europa'};
const ST={l1:['PSG',13,9,3,1,31,12,'Ligue 1 · Journée 13/34'],pl:0,liga:0,sa:0,bl:0,sn:0};
const TB={l1:[['PSG',12,9,2,1,28,10],['OM',12,8,2,2,24,12],['LIL',12,7,3,2,21,11],['ASM',12,6,3,3,22,15],['OL',12,6,2,4,20,16],['RCL',12,5,4,3,17,14]],
pl:[['ARS',12,9,2,1,25,8],['MCI',12,8,2,2,26,11],['LIV',12,8,1,3,24,13],['CHE',12,6,3,3,19,14],['TOT',12,5,3,4,18,16],['MUN',12,4,3,5,15,17]],
liga:[['RMA',13,10,2,1,29,10],['FCB',13,10,1,2,34,14],['ATM',13,7,4,2,20,11],['VIL',13,7,2,4,22,16],['ATH',13,5,4,4,16,14],['RSO',13,5,3,5,15,15]],
sa:[['INT',12,9,1,2,27,11],['NAP',12,8,2,2,20,9],['MIL',12,7,3,2,19,10],['JUV',12,6,5,1,18,9],['ATA',12,6,3,3,21,13],['ROM',12,5,2,5,14,13]],
bl:[['BAY',11,10,1,0,38,8],['LEV',11,7,2,2,24,13],['BVB',11,6,3,2,23,14],['RBL',11,6,2,3,19,13],['VFB',11,5,3,3,17,15],['SGE',11,4,3,4,16,17]],
sn:[['JAR',9,6,2,1,15,5],['GEN',9,5,3,1,13,6],['TEU',9,5,2,2,12,7],['CAS',9,4,3,2,10,7],['PIK',9,3,3,3,8,9],['GUE',9,2,2,5,6,11]],
ldc:[['PSG',5,4,1,0,13,4],['ARS',5,4,0,1,10,3],['BAY',5,4,0,1,12,5],['INT',5,3,2,0,9,3],['FCB',5,3,1,1,11,6],['MCI',5,3,1,1,9,5],['LIV',5,3,0,2,8,6],['RMA',5,2,2,1,8,6]],
el:[['ROM',5,4,0,1,9,3],['OL',5,3,2,0,8,3],['SPO',5,3,1,1,7,4],['AJX',5,3,0,2,8,6],['GAL',5,2,2,1,7,6],['POR',5,2,1,2,6,6]]};
const MX=[ // comp,home,away,status(L/F/N),min,hs,as,heure,jour
['l1','PSG','OL','L',63,2,1,'21:00',0],['sn','JAR','GEN','L',34,1,0,'18:00',0],['pl','ARS','CHE','L',78,1,1,'16:00',0],['liga','FCB','VIL','L',12,0,0,'21:00',0],
['sa','INT','MIL','F',90,2,2,'18:00',0],['bl','BAY','BVB','F',90,3,1,'15:30',0],['l1','OM','LIL','N',0,0,0,'20:45',1],['pl','MCI','LIV','N',0,0,0,'17:30',1],
['liga','RMA','ATM','N',0,0,0,'21:00',1],['sn','TEU','CAS','N',0,0,0,'17:00',1],['sa','NAP','JUV','N',0,0,0,'20:45',1],['bl','LEV','RBL','N',0,0,0,'18:30',2],
['ldc','PSG','BAY','N',0,0,0,'21:00',3],['ldc','ARS','INT','N',0,0,0,'21:00',3],['ldc','RMA','MCI','N',0,0,0,'18:45',3],['ldc','FCB','LIV','N',0,0,0,'21:00',4],
['el','OL','ROM','N',0,0,0,'18:45',2],['el','SPO','AJX','N',0,0,0,'21:00',2],['l1','ASM','RCL','F',90,1,0,'20:45',-1],['pl','TOT','MUN','F',90,0,2,'17:30',-1],['sn','PIK','GUE','F',90,2,2,'17:00',-1]
].map((a,i)=>({id:i,c:a[0],h:a[1],a:a[2],s:a[3],m:a[4],hs:a[5],as:a[6],t:a[7],d:a[8],ev:[]}));
const NM=['Diallo','Sarr','Mendy','Ndiaye','Fall','Camara','Silva','Martin','Costa','Haidara'];
MX.forEach(m=>{const n=m.hs+m.as;let k=0,h=m.hs,a=m.as;for(let i=0;i<n;i++){const side=h>0&&(a==0||i%2==0)?(h--,'h'):(a--,'a');m.ev.push({m:Math.max(3,Math.floor((m.m||90)/(n+1)*(i+1))),y:'g',s:side,x:NM[(m.id+i)%10]})}
if(m.s!='N'){m.ev.push({m:Math.min(m.m,55),y:'y',s:'a',x:NM[(m.id+3)%10]});if(m.m>60)m.ev.push({m:Math.min(m.m,70),y:'s',s:'h',x:NM[(m.id+5)%10]+' ↔ '+NM[(m.id+7)%10]})}m.ev.sort((x,y)=>x.m-y.m)});
const $=s=>document.querySelector(s),app=$('#app');
const TID={PSG:85,OM:81,OL:80,LIL:79,ASM:91,RCL:116,MCI:50,ARS:42,LIV:40,CHE:49,MUN:33,TOT:47,RMA:541,FCB:529,ATM:530,VIL:533,RSO:548,ATH:531,INT:505,MIL:489,JUV:496,NAP:492,ROM:497,ATA:499,BAY:157,BVB:165,DOR:165,LEV:168,RBL:173,VFB:172,SGE:169,BEN:211,POR:212,SPO:228,AJX:194,GAL:645};
const lg=k=>CONFIG.LEAGUES[k]?`<img class="lg" alt="" loading="lazy" src="https://media.api-sports.io/football/leagues/${CONFIG.LEAGUES[k]}.png" onerror="this.remove()">`:'';
const cr=c=>{const u=T[c][3]||(TID[c]?`https://media.api-sports.io/football/teams/${TID[c]}.png`:'');return`<span class="cr" style="background:${T[c][1]}">${T[c][2]||c.slice(0,3)}${u?`<img alt="" loading="lazy" src="${u}" onload="this.parentNode.classList.add('ok')" onerror="this.remove()">`:''}</span>`};
const lbl=m=>m.s=='L'?m.m+'’':m.s=='F'?'Fin':m.t;
const row=m=>`<a class="m" href="match.html?id=${m.id}"><span class="st ${m.s=='L'?'l':''}">${lbl(m)}</span><span><span class="tm">${cr(m.h)}<span>${T[m.h][0]}</span></span><span class="tm" style="margin-top:6px">${cr(m.a)}<span>${T[m.a][0]}</span></span></span><span class="sc">${m.s=='N'?'<i>–</i><i>–</i>':`<i>${m.hs}</i><i>${m.as}</i>`}</span></a>`;
const grp=l=>{if(FILT)l=l.filter(ff);const g={};l.forEach(m=>(g[m.c]=g[m.c]||[]).push(m));return Object.keys(g).map(c=>`<div class="card"><div class="comp">${lg(c)}${C[c]}</div>${g[c].map(row).join('')}</div>`).join('')||'<p class="note">Aucun match pour cette sélection.</p>'};
const form=id=>{const s=[...String(id)].reduce((a,c)=>a+c.charCodeAt(0),0);return[...Array(5)].map((_,i)=>'WWDLW'[(s+i*3)%5]||'D')};
const tbl=k=>`<div class="card tw"><table><thead><tr><th>#</th><th>Équipe</th><th>J</th><th>G</th><th>N</th><th>P</th><th>Diff</th><th>Pts</th>${TB[k].live?'':'<th>Forme</th>'}</tr></thead><tbody>${TB[k].map((r,i)=>{const n=TB[k].length,E=k=='ldc'||k=='el',z=n>8?(E?(i<8?1:i<24?2:3):(i<4?1:i<6?2:i>=n-3?3:0)):k=='sn'||E?(i<2?1:i>4&&k=='sn'?3:0):i<2?1:i==2||i==3?2:i==5?3:0;return`<tr class="${z?'z'+z:''}"><td>${i+1}</td><td><span class="tm">${cr(r[0])}<span>${T[r[0]][0]}</span></span></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]-r[6]>0?'+':''}${r[5]-r[6]}</td><td class="p">${r[2]*3+r[3]}</td>${TB[k].live?'':`<td><span class="f">${form(r[0]+k).map(x=>`<u class="${x}">${x=='W'?'V':x=='D'?'N':'D'}</u>`).join('')}</span></td>`}</tr>`}).join('')}</tbody></table></div><p class="note">${TB[k].src?'Source : '+TB[k].src+'. ':'Extrait du classement. '}Vert : qualification directe · Or : barrages · Rouge : zone dangereuse.</p>`;
const chips=(arr,cur,fn)=>`<div class="chips">${arr.map(([k,v])=>`<button class="chip ${k==cur?'on':''}" onclick="${fn}('${k}')">${v}</button>`).join('')}</div>`;
let calD=0,calC='all',clK='l1',euK='ldc';
if(C[Q.get('k')])clK=euK=Q.get('k');
const live=()=>MX.filter(m=>m.s=='L');
const hero=()=>`<div class="hero"><svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#030b08"/><stop offset=".6" stop-color="#0b3d2e"/></linearGradient><radialGradient id="fl"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" stop-color="#ffe9a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f8a52"/><stop offset="1" stop-color="#0a4a2c"/></linearGradient><linearGradient id="ov" x1="0" x2="1"><stop offset="0" stop-color="#030b08" stop-opacity=".85"/><stop offset=".7" stop-color="#030b08" stop-opacity=".1"/></linearGradient></defs>
<rect width="1200" height="600" fill="url(#sk)"/><circle cx="170" cy="120" r="210" fill="url(#fl)"/><circle cx="1030" cy="110" r="230" fill="url(#fl)"/><circle cx="600" cy="70" r="160" fill="url(#fl)" opacity=".6"/>
<path d="M0 330 L0 250 Q300 215 600 210 Q900 215 1200 250 L1200 330Z" fill="#05110c"/><path d="M0 330 Q300 300 600 296 Q900 300 1200 330" stroke="#f5b70066" stroke-width="3" fill="none"/>
<g fill="#f5b700" opacity=".55">${Array.from({length:90},(_,i)=>`<circle cx="${(i*131)%1200}" cy="${235+(i*47)%60}" r="2"/>`).join('')}</g>
<polygon points="0,600 1200,600 1200,330 0,330" fill="url(#gs)"/>${[0,1,2,3,4,5].map(i=>`<polygon points="${i*200},330 ${i*200+200},330 ${i*400-400+560},600 ${i*400-400+160},600" fill="#fff" opacity="${i%2?0:.05}"/>`).join('')}
<ellipse cx="600" cy="460" rx="190" ry="50" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><line x1="40" y1="460" x2="1160" y2="460" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><circle cx="600" cy="460" r="5" fill="#fff" fill-opacity=".7"/>
<rect width="1200" height="600" fill="url(#ov)"/></svg>
<div class="in"><h1>Le foot, minute par minute.</h1><p>Scores en direct, compositions, calendrier et classements des grands championnats, des soirées européennes et du football sénégalais.</p><a class="btn" href="direct.html">Voir le direct</a><a class="btn g" href="calendrier.html">Matchs à venir</a><div class="kp">${[['En direct',live().length],['Buts aujourd’hui',MX.filter(m=>m.d==0).reduce((a,m)=>a+m.hs+m.as,0)],['Compétitions',Object.keys(C).length],['Équipes suivies',Object.keys(T).length]].map(([l,n])=>`<div><b data-k="${l}" data-n="${n}">0</b><span>${l}</span></div>`).join('')}</div></div></div>`;
const V={
accueil:()=>hero()+`<main>${fb()}<section style="margin-top:0"><h2>En direct maintenant <a href="direct.html">Tout le direct</a></h2><div class="grid">${grp(live())}</div></section>
<section><h2>Soirées européennes <a href="europe.html">Voir l’Europe</a></h2><div class="grid">${grp(MX.filter(m=>m.c=='ldc'||m.c=='el'))}</div></section>
<section><h2>Prochains matchs <a href="calendrier.html">Calendrier</a></h2><div class="grid">${grp(MX.filter(m=>m.s=='N'&&m.d==1&&m.c!='ldc'))}</div></section>
<section><h2>Compétitions</h2><div class="grid">${Object.keys(C).map(k=>`<a class="card cp" href="${k=='ldc'||k=='el'?'europe':'classements'}.html?k=${k}">${lg(k)}<h3>${C[k]}</h3><small>Classement, résultats et calendrier</small></a>`).join('')}</div></section></main>`,
direct:()=>`<main>${fb()}<h2>Direct <span class="st l" style="font-size:16px">${live().length} matchs</span></h2><div class="grid">${grp(live())}</div><h2 style="margin-top:36px">Terminés aujourd’hui</h2><div class="grid">${grp(MX.filter(m=>m.s=='F'&&m.d==0))}</div><p class="note">Les scores et minutes se mettent à jour automatiquement.</p></main>`,
calendrier:()=>{const D=[-1,0,1,2,3,4,5].map(k=>[k,k==-1?'Hier':k==0?'Aujourd’hui':k==1?'Demain':new Date(iso(k)+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'})]);return`<main><h2>Calendrier et résultats</h2>${chips(D,calD,'setD')}${chips([['all','Tout'],...Object.entries(C)],calC,'setC')}<div class="grid">${grp(MX.filter(m=>m.d==calD&&(calC=='all'||m.c==calC)))}</div>${LIVE&&calD>=2?`<p class="note">${FDE?'Matchs indisponibles : '+FDE:'Au-delà de demain (plan gratuit) : Premier League, LaLiga, Serie A, Bundesliga, Ligue 1 et Ligue des champions seulement.'}</p>`:''}</main>`},
classements:()=>{const k=clK;if(LIVE&&!TB[k].live)return`<main><h2>Classements</h2>${chips(Object.entries(C).filter(e=>!['ldc','el'].includes(e[0])),k,'setK')}<p class="note">${tbs[k]==2?'Classement indisponible. Détail : '+TBE[k]:'Chargement du classement…'}</p></main>`;return`<main><h2>Classements</h2>${chips(Object.entries(C).filter(e=>!['ldc','el'].includes(e[0])),k,'setK')}<div class="card" style="padding:16px;margin-bottom:14px"><b>Évolution de la saison</b><div class="pg"><i style="width:${Math.round(TB[k][0][1]/(k=='bl'?34:k=='sn'?26:k=='sa'||k=='pl'||k=='liga'?38:34)*100)}%"></i></div><small style="color:var(--mu)">${TB[k][0][1]} journées jouées</small></div>${tbl(k)}</main>`},
europe:()=>{const st=['Phase de ligue','Barrages','Huitièmes','Quarts','Demies','Finale'];return`<main><h2>Soirées européennes</h2>${chips([['ldc',C.ldc],['el',C.el]],euK,'setE')}<div class="card steps">${st.map((s,i)=>`<div class="${i<0?'d':i==0?'c':''}">${s}${i==0?'<br><small>en cours</small>':''}</div>`).join('')}</div>
<section><h2>Prochaines affiches</h2><div class="grid">${grp(MX.filter(m=>m.c==euK))}</div></section><section><h2>Classement phase de ligue</h2>${!LIVE||TB[euK].live?tbl(euK):'<p class="note">'+(tbs[euK]==2?'Classement indisponible. Détail : '+TBE[euK]:'Chargement du classement…')+'</p>'}</section></main>`},
competitions:()=>`<main><h2>Compétitions</h2><div class="grid">${Object.keys(C).map(k=>{const n=MX.filter(m=>m.c==k).length;return`<a class="card cp" href="${k=='ldc'||k=='el'?'europe':'classements'}.html?k=${k}">${lg(k)}<h3>${C[k]}</h3><small>${n} matchs à suivre ${!LIVE||TB[k].live?' · Leader : '+T[TB[k][0][0]][0]:''}</small></a>`}).join('')}</div></main>`,
match:id=>{const m=MX.find(x=>x.id==id);if(!m)return'<main><h2>Match introuvable</h2><a class="btn" href="index.html">Retour à l’accueil</a></main>';
const evs=m.ev.map(e=>{const ic={g:'⚽',y:'🟨',r:'🟥',s:'🔁'}[e.y],a=e.s=='a';return`<li><b>${e.m}’</b><span>${a?'':ic}</span><span class="${a?'a':''}">${a?ic+' ':''}${e.x}</span></li>`}).join('')||`<li><span></span><span></span><span>${m.ld?'Chargement des évènements…':m.err?'Évènements indisponibles : '+m.err:LIVE&&!DM&&m.fd?'Évènements disponibles seulement de la veille à demain (plan gratuit).':m.s=='N'?'Le match n’a pas encore commencé.':'Aucun évènement pour le moment.'}</span></li>`;
const p=m.id*7%12;const stats=(m.st||(LIVE&&!DM?[]:[['Possession',45+p,55-p,'%'],['Tirs',8+p%5,7+p%4,''],['Tirs cadrés',3+p%3,2+p%4,''],['Corners',4+p%4,3+p%5,'']])).map(([l,a,b,u])=>`<div class="bar2"><div><span>${a}${u}</span><span>${l}</span><span>${b}${u}</span></div><p><i style="width:${a/(a+b)*100}%"></i></p></div>`).join('');
const rows=(c,rev,i)=>{let r=[[1],[2,5,4,3],[6,8,10],[7,9,11]].map(x=>x.map(n=>({number:n})));if(m.lu&&m.lu[i]){const g={};m.lu[i].forEach(p=>{const q=(p.grid||'1:1').split(':')[0];(g[q]=g[q]||[]).push(p)});r=Object.keys(g).sort().map(q=>g[q])}return(rev?[...r].reverse():r).map(x=>`<div class="pr">${x.map(p=>`<span style="text-align:center"><span class="pl" style="background:${T[c][1]}">${p.number}</span>${p.name?`<small class="pn">${p.name.split(' ').pop()}</small>`:''}</span>`).join('')}</div>`).join('')};
const subs=m.sub?`<div class="card" style="padding:12px 16px;margin-top:12px"><b>Remplaçants</b><p class="note" style="margin:6px 0 0">${[0,1].map(i=>T[i?m.a:m.h][0]+' : '+(m.sub[i]||[]).map(p=>p.number+' '+(p.name||'').split(' ').pop()).join(', ')).join('<br>')}</p></div>`:'';return`<main><a href="direct.html" style="color:var(--gold);font-weight:600">← Retour</a><div class="mh" style="margin-top:12px"><div class="comp" style="background:none;justify-content:center;color:#BFD3C8">${C[m.c]}</div><div class="row"><div>${cr(m.h)}<div class="tn">${T[m.h][0]}</div></div><div><h1>${m.s=='N'?'–':m.hs+' – '+m.as}</h1><div class="st ${m.s=='L'?'l':''}" style="color:${m.s=='L'?'#ff7a7a':'#BFD3C8'}">${m.s=='N'?'Coup d’envoi '+m.t:lbl(m)}</div></div><div>${cr(m.a)}<div class="tn">${T[m.a][0]}</div></div></div></div>
<div class="two" style="margin-top:16px"><div><section style="margin-top:0"><h2>Évènements</h2><div class="card"><ul class="tl">${evs}</ul></div></section><section><h2>Statistiques</h2><div class="card" style="padding:6px 0">${stats||'<p class="note" style="margin:10px 16px">Statistiques non disponibles pour le moment.</p>'}</div></section></div>
<section style="margin-top:0"><h2>Compositions</h2>${LIVE&&!DM&&!m.lu?`<div class="card" style="padding:16px"><p class="note" style="margin:0">${m.fd?'Détails disponibles seulement de la veille à demain (plan gratuit).':'Les compositions sont publiées environ une heure avant le coup d’envoi.'}</p></div>`:`<div class="pitch">${rows(m.h,0,0)}${rows(m.a,1,1)}</div>${m.lu?(m.lf?`<p class="note">${T[m.h][0]} ${m.lf[0]||''} · ${T[m.a][0]} ${m.lf[1]||''}</p>`:'')+subs:'<p class="note">Schéma tactique indicatif de démonstration.</p>'}`}</section></div></main>`}};
let cat='all',stt='all',FILT=0;try{cat=sessionStorage.getItem('cat')||'all';stt=sessionStorage.getItem('stt')||'all'}catch(e){}
const CAT={all:['Tout',null],top5:['Top 5 européen',['l1','pl','liga','sa','bl']],eu:['Coupes d’Europe',['ldc','el']],sn:['Sénégal',['sn']]};
const STT={all:['Tous',null],L:['En direct','L'],F:['Terminés','F'],N:['À venir','N']};
if(!CAT[cat])cat='all';if(!STT[stt])stt='all';
const inC=(m,k)=>!CAT[k][1]||CAT[k][1].includes(m.c),inS=(m,k)=>!STT[k][1]||m.s==STT[k][1];
const ff=m=>inC(m,cat)&&inS(m,stt);
const chipB=(o,k,cur,fn,n,id)=>`<button class="chip ${k==cur?'on':''}" onclick="${fn}('${k}')">${o[0]} <b class="cn" data-k="${id}${k}" data-n="${n}">0</b></button>`;
const fb=()=>`<div class="fbw"><div class="chips">${Object.entries(CAT).map(([k,v])=>chipB(v,k,cat,'setCat',MX.filter(m=>inC(m,k)&&inS(m,stt)).length,'c')).join('')}</div><div class="chips">${Object.entries(STT).map(([k,v])=>chipB(v,k,stt,'setStt',MX.filter(m=>inC(m,cat)&&inS(m,k)).length,'s')).join('')}</div></div>`;
const sv=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
function setCat(k){cat=k;sv('cat',k);go()}
function setStt(k){stt=k;sv('stt',k);go()}
const shown={},rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function run(el){const k=el.dataset.k,to=+el.dataset.n,from=shown[k]||0;shown[k]=to;if(from==to||rm){el.textContent=to;return}const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);run(e.target)}}),{threshold:.3}):null;
function counters(){document.querySelectorAll('[data-n]').forEach(el=>{el.textContent=shown[el.dataset.k]||0;io?io.observe(el):run(el)})}
const setStatus=s=>{$('#ft').textContent='ScoreSn · '+(!LIVE?'Mode démonstration : données simulées, non officielles.':s=='err'?'Source indisponible, nouvel essai en cours…':s=='ok'?'Données en direct · mises à jour à '+new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'Chargement des données…')};
/* ---- Données réelles (API-Football) ---- */
const SM={NS:'N',TBD:'N',PST:'N','1H':'L','2H':'L',HT:'L',ET:'L',BT:'L',P:'L',LIVE:'L',INT:'L',FT:'F',AET:'F',PEN:'F'};
const LK=Object.fromEntries(Object.entries(CONFIG.LEAGUES).filter(e=>e[1]).map(([k,v])=>[v,k]));
const iso=d=>{const x=new Date();x.setDate(x.getDate()+d);return x.toISOString().slice(0,10)};
const dOff=s=>Math.round((new Date(s.slice(0,10))-new Date(iso(0)))/864e5);
async function api(p){const r=await fetch(CONFIG.API_URL+p,{headers:CONFIG.API_KEY?{'x-apisports-key':CONFIG.API_KEY}:{}});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json(),e=j.errors,m=Array.isArray(e)?e.join(' '):e&&Object.keys(e).length?Object.values(e).join(' '):'';if(m)throw new Error(m);return j.response}
const reg=t=>{const k='t'+t.id;if(!T[k])T[k]=[t.name,`hsl(${t.id*47%360} 55% 35%)`,t.name.slice(0,3).toUpperCase(),t.logo];return k};
const mp=f=>{const c=LK[f.league.id];if(!c)return null;return{id:f.fixture.id,c,h:reg(f.teams.home),a:reg(f.teams.away),s:SM[f.fixture.status.short]||'N',m:f.fixture.status.elapsed||0,hs:f.goals.home??0,as:f.goals.away??0,t:new Date(f.fixture.date).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}),d:dOff(f.fixture.date),ev:evOf(f.events,[f.teams.home.id,f.teams.away.id]),ids:[f.teams.home.id,f.teams.away.id]}};
const loaded={},tbs={},TBE={},retry={};
function merge(list){if(DM){MX.length=0;DM=0}list.forEach(n=>{const x=MX.find(y=>y.id==n.id);x?(Object.assign(x,{s:n.s,m:n.m,hs:n.hs,as:n.as,t:n.t,d:n.d}),n.ev.length&&(x.ev=n.ev)):MX.push(n)})}
function fail(e){MSG=e instanceof TypeError?'Connexion impossible (réseau, CORS ou page ouverte en file://). Lancez un serveur local ou vérifiez le relais.':(/Too many|rateLimit/i.test(e.message)?'La source limite le nombre de requêtes par minute. Nouvel essai automatique dans une minute.':'Erreur API : '+e.message);setStatus('err')}
async function loadDay(d){const k=iso(d);if(loaded[k])return;loaded[k]=1;try{merge((await api('/fixtures?date='+k)).map(mp).filter(Boolean));MSG='';setStatus('ok')}catch(e){delete loaded[k];fail(e);retry[k]=(retry[k]||0)+1;if(retry[k]<=5)setTimeout(()=>loadDay(d),/Too many|rateLimit/i.test(e.message)?70000:30000)}go()}
async function liveTick(){if(document.hidden||DM)return;try{const lv=(await api('/fixtures?live=all')).map(mp).filter(Boolean);merge(lv);if(MX.some(x=>x.s=='L'&&!lv.some(n=>n.id==x.id))){loaded[iso(0)]=0;await loadDay(0)}MSG='';setStatus('ok')}catch(e){fail(e)}go()}
/* Classements : football-data.org (gratuit) via le relais, car API-Football gratuit n'a pas la saison en cours */
const FD={l1:'FL1',pl:'PL',liga:'PD',sa:'SA',bl:'BL1',ldc:'CL'};
const regF=t=>{const k='f'+t.id;if(!T[k])T[k]=[t.shortName||t.name,`hsl(${t.id*47%360} 55% 35%)`,t.tla||t.name.slice(0,3).toUpperCase(),t.crest];return k};
async function fdApi(p){const r=await fetch(CONFIG.API_URL+p),j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.message||'HTTP '+r.status);return j}
async function findSn(){if(!LIVE||CONFIG.LEAGUES.sn)return;let id=0;try{id=+localStorage.getItem('scoresn_sn')||0}catch(e){}
if(!id){try{const r=await api('/leagues?country=Senegal'),L=r.filter(x=>x.league&&x.league.type=='League'),p=L.find(x=>/ligue\s*(professionnelle\s*)?1|premier league/i.test(x.league.name))||L[0];id=p?p.league.id:0;if(id)try{localStorage.setItem('scoresn_sn',id)}catch(e){}}catch(e){}}
if(id){CONFIG.LEAGUES.sn=id;LK[id]='sn'}}
const FC={PL:'pl',PD:'liga',SA:'sa',BL1:'bl',FL1:'l1',CL:'ldc'};
let fdLoaded=0,FDE='';
const mf=m=>{const c=FC[m.competition&&m.competition.code];if(!c)return null;const st={SCHEDULED:'N',TIMED:'N',POSTPONED:'N',SUSPENDED:'N',CANCELLED:'N',IN_PLAY:'L',PAUSED:'L',FINISHED:'F',AWARDED:'F'}[m.status]||'N';return{id:'f'+m.id,c,h:regF(m.homeTeam),a:regF(m.awayTeam),s:st,m:0,hs:m.score.fullTime.home??0,as:m.score.fullTime.away??0,t:new Date(m.utcDate).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}),d:dOff(m.utcDate),ev:[],fd:1}};
async function loadFD(){if(!LIVE||fdLoaded)return;fdLoaded=1;try{const r=await fdApi(`/fd/matches?dateFrom=${iso(2)}&dateTo=${iso(9)}`);merge((r.matches||[]).map(mf).filter(Boolean));FDE='';setStatus('ok')}catch(e){fdLoaded=0;FDE=e&&e.message||'erreur inconnue'}go()}
const TS={sn:4754,el:4481};
const regT=x=>{const k='ts'+x.idTeam;if(!T[k])T[k]=[x.strTeam,`hsl(${x.idTeam*47%360} 55% 35%)`,(x.strTeam||'?').slice(0,3).toUpperCase(),x.strBadge?x.strBadge+'/tiny':''];return k};
async function loadTB(k){if(!LIVE||tbs[k])return;tbs[k]=1;try{
if(FD[k]){const r=await fdApi('/fd/standings/'+FD[k]),st=(r.standings||[]).find(x=>x.type=='TOTAL')||r.standings[0];TB[k]=st.table.map(x=>[regF(x.team),x.playedGames,x.won,x.draw,x.lost,x.goalsFor,x.goalsAgainst]);TB[k].src='football-data.org'}
else if(TS[k]){let rows=null;for(const se of ['2026-2027','2026','2025-2026']){const r=await fdApi(`/tsdb/table?l=${TS[k]}&s=${se}`);if(r.table&&r.table.length){rows=r.table;break}}if(!rows)throw new Error('Classement non disponible pour le moment (source gratuite incomplète).');TB[k]=rows.map(x=>[regT(x),+x.intPlayed||0,+x.intWin||0,+x.intDraw||0,+x.intLoss||0,+x.intGoalsFor||0,+x.intGoalsAgainst||0]);TB[k].src='TheSportsDB (communautaire, peut être incomplète)'}
else throw new Error('Classement non disponible gratuitement pour cette compétition.');
TB[k].live=1;MSG='';setStatus('ok')}catch(e){tbs[k]=2;TBE[k]=e&&e.message||'erreur inconnue';setStatus(e instanceof TypeError?'err':'ok')}go()}
const evOf=(arr,ids)=>(arr||[]).filter(e=>['Goal','Card','subst'].includes(e.type)&&e.time&&e.time.elapsed!=null).map(e=>({m:e.time.elapsed,y:e.type=='Goal'?'g':e.type=='subst'?'s':(e.detail||'').includes('Red')?'r':'y',s:e.team.id==ids[0]?'h':'a',x:((e.player&&e.player.name)||'')+(e.type=='subst'&&e.assist&&e.assist.name?' ↔ '+e.assist.name:'')}));
async function detail(id){const m=MX.find(x=>x.id==id);if(!m||!LIVE||DM||m.fd||m.ld)return;m.ld=1;m.err='';go();
const[ev,lu,st]=await Promise.allSettled([api('/fixtures/events?fixture='+id),api('/fixtures/lineups?fixture='+id),api('/fixtures/statistics?fixture='+id)]);
if(ev.status=='fulfilled')m.ev=evOf(ev.value,m.ids);else m.err=ev.reason&&ev.reason.message||'erreur';
if(lu.status=='fulfilled'&&lu.value.length>=2){const LT=i=>lu.value.find(q=>q.team.id==m.ids[i])||lu.value[i];m.lu=[0,1].map(i=>LT(i).startXI.map(x=>x.player));m.lf=[0,1].map(i=>LT(i).formation);m.sub=[0,1].map(i=>(LT(i).substitutes||[]).map(x=>x.player))}
if(st.status=='fulfilled'&&st.value.length==2){const g=(i,t)=>parseInt((st.value[i].statistics.find(q=>q.type==t)||{}).value)||0;m.st=[['Possession','Ball Possession','%'],['Tirs','Total Shots',''],['Tirs cadrés','Shots on Goal',''],['Corners','Corner Kicks','']].map(([l,t,u])=>[l,g(0,t),g(1,t),u])}
m.ld=0;go()}
function setD(k){calD=+k;go();if(LIVE){if(calD>=2)loadFD();else loadDay(calD)}}function setC(k){calC=k;go()}function setK(k){clK=k;go();loadTB(k)}function setE(k){euK=k;go();loadTB(k)}
function go(){const r=document.body.dataset.page,id=new URLSearchParams(location.search).get('id');FILT=r=='accueil'||r=='direct';let v=V[r];const bn=LIVE&&(DM||MSG)?`<div class="bn">${MSG?MSG+(DM?' Données de démonstration affichées.':''):'Chargement des données réelles…'}</div>`:'';app.innerHTML=bn+(r=='match'?V.match(id):v?v():V.accueil());
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.r==(r=='match'?'direct':r)));$('#nav').classList.remove('open');counters();
}
if(LIVE){setStatus();const pg=document.body.dataset.page,need={accueil:[0,1],direct:[0],calendrier:[0],europe:[0,1],match:[0,-1,1],competitions:[0],classements:[]}[pg]||[0];
if(!need.length){MX.length=0;DM=0}
(async()=>{await findSn();if(pg=='match'&&/^f/.test(Q.get('id')||''))await loadFD();else for(const d of need){await loadDay(d);if(pg=='match'&&MX.some(x=>x.id==Q.get('id')))break}if(['accueil','calendrier','europe'].includes(pg))loadFD();if(pg=='classements')loadTB(clK);if(pg=='europe')loadTB(euK);if(pg=='match')detail(Q.get('id'))})();
setInterval(()=>{liveTick();if(pg=='match')detail(Q.get('id'))},CONFIG.REFRESH)}
$('#bg').onclick=()=>$('#nav').classList.toggle('open');
setInterval(()=>{if(LIVE)return;MX.forEach(m=>{if(m.s!='L')return;m.m++;if(Math.random()<.07){const s=Math.random()<.5?'h':'a';s=='h'?m.hs++:m.as++;m.ev.push({m:m.m,y:'g',s,x:NM[Math.floor(Math.random()*10)]})}if(m.m>=90){m.s='F';m.m=90}});go()},5000);
go();
