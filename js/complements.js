if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();var b=document.createElement('button');b.id='inst';b.className='btn sm';b.textContent='📥 Installer l’appli';b.onclick=function(){e.prompt();b.remove()};document.body.appendChild(b)});

/* ===== APPRENDRE v16 ===== */
var A2={sk:null,tab:'prog',q:'',rd:null,read:{},ed:null,sel:null};
var LANGS={fr:'Français',en:'English',mg:'Malagasy'},LANG='fr';try{LANG=localStorage.getItem('sq_lang')||'fr'}catch(e){}
var ICP={back:'<path d="M15 5l-7 7 7 7"/>',chev:'<path d="M9 5l7 7-7 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M5 12.5l4.5 4.5L19 7"/>',search:'<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>',lock:'<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',edit:'<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',trash:'<path d="M5 7h14M9 7V4.5h6V7M7 7l1 13h8l1-13"/>',image:'<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-5 4 4 3-3 4 4"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',play:'<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M10.5 9.5v5l4.5-2.5z"/>',type:'<path d="M5 6V4.5h14V6M12 4.5V20M9 20h6"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',steps:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 5.5h2v3M4 11h2l-2 3h2M4 17h2v2H4"/>',head:'<path d="M5 6v12M19 6v12M5 12h14"/>',up:'<path d="M6 14l6-6 6 6"/>',down:'<path d="M6 10l6 6 6-6"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3.5 3 13.5 0 17M12 3.5c-3 3.5-3 13.5 0 17"/>',star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9 6.8 19.7l1-5.9L3.5 9.7l5.9-.8z"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5M16 5a3.5 3.5 0 0 1 0 6.5M18.5 15c2 .8 3 2.5 3 5"/>',cap:'<path d="M3 9l9-5 9 5-9 5zM7 11.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5"/>',more:'<path d="M5 12h.01M12 12h.01M19 12h.01"/>'};
function ic(n,s,c){s=s||18;return '<svg class="ic" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="'+(c||'currentColor')+'" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ICP[n]+'</svg>'}
function a2Ring(p,s,w){s=s||56;w=w||6;var r=(s-w)/2,c=2*Math.PI*r;return '<span style="position:relative;display:inline-block;width:'+s+'px;height:'+s+'px;flex:none"><svg width="'+s+'" height="'+s+'" style="transform:rotate(-90deg)"><circle cx="'+s/2+'" cy="'+s/2+'" r="'+r+'" fill="none" stroke="#252931" stroke-width="'+w+'"/><circle cx="'+s/2+'" cy="'+s/2+'" r="'+r+'" fill="none" stroke="#ff5a1f" stroke-width="'+w+'" stroke-linecap="round" stroke-dasharray="'+(c*p/100)+' '+c+'"/></svg><span style="position:absolute;inset:0;display:grid;place-items:center;font:800 '+Math.round(s*.27)+'px var(--fb)">'+p+'%</span></span>'}
function a2SupOf(sk){var c=ME&&CACHE['sup:'+ME.uid];return !!(c&&c.v.skills&&c.v.skills.some(function(x){return norm(x)===norm(sk)}))}
function a2CanEdit(sk){return !!ME&&(ADMIN||a2SupOf(sk))}
function a2T(m,f){var t=LANG!=='fr'&&m.tr&&m.tr[LANG];return(t&&t[f])?t[f]:(m[f]||'')}
function a2BT(m,i,f){var t=LANG!=='fr'&&m.tr&&m.tr[LANG]&&m.tr[LANG].bl&&m.tr[LANG].bl[i];return(t&&t[f])?t[f]:((m.bl||[])[i]||{})[f]||''}
function a2St(m,pid){return m.done[pid]?'ok':m.req[pid]?'td':'new'}
function a2Url(u){u=String(u||'').trim();if(!u)return '';if(/^javascript:|^data:/i.test(u))return '';if(!/^https?:\/\//i.test(u))u='https://'+u;return u}
function a2Yt(u){var m=/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(u||'');return m?m[1]:''}
function a2Host(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return u}}
function a2AvB(p,cls){return '<span class="awi a2av '+(cls||'')+'" data-pf="'+p.id+'">'+av(p)+'</span>'}
function a2Mods(x){return x?x.modules.slice().sort(function(a,b){return a.at-b.at}):[]}
function a2Pend(){return ADMIN?pendKeys().length:0}
function renderA2(){var el=$('v_acad');if(!el)return;
 if(!people.length){el.innerHTML='<div class="empty">Ajoutez d’abord des personnes pour utiliser l’Académie.</div>';return}
 var names=aSkills();if(A2.sk&&!names.some(function(n){return norm(n)===norm(A2.sk)}))A2.sk=null;
 el.innerHTML='<div class="a2">'+(A2.sk?a2SkillView():a2Home(names))+'</div>';
 try{supBoxA()}catch(e){}
 if(A2.rd)a2RefreshReader()}
function a2Home(names){var me=myP(),tot=0,got=0,todo=0,q=norm(A2.q||'');
 Object.keys(acad.skills).forEach(function(k){var x=acad.skills[k];tot+=aTot(x);if(me){got+=aEarn(x,me.id);x.modules.forEach(function(m){if(!m.done[me.id])todo++})}});
 var pct=tot?Math.round(got/tot*100):0,pend=a2Pend(),canNew=ADMIN||(ME&&!!CACHE['sup:'+ME.uid]);
 var cards=names.filter(function(n){return !q||norm(n).indexOf(q)>=0}).map(function(n){var x=aGet(n),t=aTot(x),m=x?x.modules.length:0,e=(me&&x)?aEarn(x,me.id):0,p=t?Math.round(e/t*100):0;
  return '<button type="button" class="a2c" data-a2s="'+esc(n)+'"><div class="row"><span class="a2t sp">'+esc(n)+'</span>'+ic('chev',16,'#8a93a3')+'</div><div class="sm mu" style="margin-top:6px">'+m+' module'+(m>1?'s':'')+' · '+t+' pts</div><div class="a2pb"><i style="width:'+p+'%"></i></div></button>'}).join('');
 return '<div class="row" style="margin:8px 0 4px"><h2 class="sp" style="font-size:26px;text-transform:uppercase">Apprendre</h2><div class="a2seg" style="padding:3px">'+['fr','en','mg'].map(function(l){return '<button type="button" data-a2l="'+l+'" class="'+(LANG===l?'on':'')+'" style="padding:5px 9px">'+l.toUpperCase()+'</button>'}).join('')+'</div>'+(pend?'<button type="button" class="a2b a2sec a2sm" data-a2="queue">'+ic('check',15)+' À valider <b style="color:#ff5a1f">'+pend+'</b></button>':'')+'</div>'
 +'<div class="a2hero"><div class="k">ACADÉMIE</div><h1>Apprenez. Validez. Progressez.</h1><div class="row">'+a2Ring(pct,58,6)+'<div><div class="b">'+got+' points gagnés sur '+tot+'</div><div class="sm mu">'+(todo?todo+' module'+(todo>1?'s':'')+' à faire':'Tout est acquis')+'</div></div></div></div>'
 +'<div class="a2q">'+ic('search',18)+'<input id="a2_q" placeholder="Rechercher un skill" value="'+esc(A2.q||'')+'" autocomplete="off"></div>'
 +'<div class="a2g">'+(cards||'<div class="mu">Aucun skill.</div>')+'</div>'
 +'<div class="row" style="margin-top:16px;flex-wrap:wrap">'+(ADMIN?'<button type="button" class="a2b" data-a2="newsk">'+ic('plus',16)+' Nouveau skill</button>':(ME?'<button type="button" class="a2b a2sec" data-a2="propsk">'+ic('plus',16)+' Proposer un skill</button>':''))+'</div>'}
function a2SkillView(){var x=aGet(A2.sk),me=myP(),mods=a2Mods(x),canE=a2CanEdit(A2.sk),t=aTot(x),e=(me&&x)?aEarn(x,me.id):0,p=t?Math.round(e/t*100):0,rk=aRank(x),pos=me?rk.map(function(r){return r.p.id}).indexOf(me.id)+1:0;
 var others=people.filter(function(o){return !me||o.id!==me.id}).slice(0,12).map(function(o){return '<span style="margin:0 -4px 0 0">'+a2AvB(o,'s')+'</span>'}).join('');
 var left='<div class="a2card"><div class="row">'+(me?a2AvB(me,'l'):'')+'<div class="sp"><div class="b" style="font-size:17px">'+esc(me?me.nom:'')+'</div><div class="sm mu">'+(pos?pos+'e sur '+rk.length:'')+'</div></div></div><div class="row" style="margin-top:16px">'+a2Ring(p,58,6)+'<div><div class="b">'+esc(x?x.name:A2.sk)+'</div><div class="sm mu">'+e+' / '+t+' pts</div></div></div></div>'
  +'<div class="a2card" style="margin-top:12px"><div class="a2ttl" style="margin:0 0 10px">Autres membres</div><div class="row" style="padding-left:4px">'+others+'</div></div>';
 var body;
 if(A2.tab==='rank'){body=rk.map(function(r,i){var p=aTot(x)?Math.round(r.e/aTot(x)*100):0;return '<div class="a2row'+(me&&r.p.id===me.id?' me':'')+'"><span class="mu b" style="width:22px;text-align:center">'+(i+1)+'</span>'+a2AvB(r.p)+'<div class="sp"><div class="b">'+esc(r.p.nom)+'</div><div class="a2pb" style="margin-top:6px"><i style="width:'+p+'%"></i></div></div><span class="b" style="color:#ff5a1f">'+r.e+'</span></div>'}).join('')}
 else{var gr={new:[],td:[],ok:[]};mods.forEach(function(m){gr[me?a2St(m,me.id):'new'].push(m)});
  var sec=function(t,l){return l.length?'<div class="a2ttl">'+t+'</div>'+l.map(a2ModRow).join(''):''};
  body=sec('À apprendre',gr.new)+sec('En attente de validation',gr.td)+sec('Acquis',gr.ok)+(mods.length?'':'<div class="a2card mu" style="text-align:center">Aucun module pour l’instant.</div>')
   +(canE?'<button type="button" class="a2mod" data-a2="newmod" style="border-style:dashed;justify-content:center;color:#8a93a3">'+ic('plus',17)+' Ajouter un module</button>':(ME?'<button type="button" class="a2mod" data-a2="newmod" style="border-style:dashed;justify-content:center;color:#8a93a3">'+ic('plus',17)+' Proposer un module</button>':''))}
 return '<div class="row" style="margin:8px 0 14px;flex-wrap:wrap"><button type="button" class="a2i" data-a2="home" aria-label="Retour">'+ic('back',20)+'</button><h2 class="sp" style="font-size:26px;text-transform:uppercase;min-width:120px">'+esc(x?x.name:A2.sk)+'</h2><div class="a2seg"><button type="button" data-a2t="prog" class="'+(A2.tab==='prog'?'on':'')+'">Programme</button><button type="button" data-a2t="rank" class="'+(A2.tab==='rank'?'on':'')+'">Classement</button></div></div>'
  +(A2.tab==='rank'?'<div class="a2card" style="padding:8px">'+body+'</div>':'<div class="a2cols"><div>'+left+'</div><div>'+body+'</div></div>')}
function a2ModRow(m){var me=myP(),st=me?a2St(m,me.id):'new',icn=st==='ok'?ic('check',18,'#34d399'):st==='td'?ic('clock',17,'#fbbf24'):ic('target',17,'#ff5a1f'),sub=st==='ok'?'<span class="sm" style="color:#34d399">Acquis</span>':st==='td'?'<span class="sm" style="color:#fbbf24">En attente de validation</span>':'<span class="sm mu">'+esc(a2T(m,'d')||'À apprendre')+'</span>';
 return '<button type="button" class="a2mod" data-a2m="'+m.id+'"><span class="ico">'+icn+'</span><span class="sp"><div class="b">'+esc(a2T(m,'nom'))+'</div>'+sub+'</span><span class="a2chip'+(st==='new'?' on':'')+'">+'+m.pts+'</span>'+ic('chev',16,'#8a93a3')+'</button>'}

function a2Lock(on){document.documentElement.classList.toggle('a2lock',!!on);document.body.style.overflow=on?'hidden':''}
function a2Lines(x){return String(x||'').split('\n').map(function(s){return s.trim()}).filter(Boolean)}
function a2Blocks(m){return (m.bl||[]).map(function(b,i){var x=a2BT(m,i,'x'),c=a2BT(m,i,'c');
 if(b.t==='h')return '<h3>'+esc(x)+'</h3>';
 if(b.t==='p')return x?'<p>'+esc(x)+'</p>':'';
 if(b.t==='ul')return '<ul>'+a2Lines(x).map(function(l){return '<li>'+esc(l)+'</li>'}).join('')+'</ul>';
 if(b.t==='ol')return a2Lines(x).map(function(l,j){return '<div class="step"><b>'+(j+1)+'</b><div>'+esc(l)+'</div></div>'}).join('');
 if(b.t==='img')return '<figure style="margin:12px 0"><img data-mk="'+esc(b.k)+'" alt="'+esc(c)+'" style="min-height:140px;width:100%;background:#252931;object-fit:cover">'+(c?'<figcaption class="sm mu" style="margin-top:6px">'+esc(c)+'</figcaption>':'')+'</figure>';
 if(b.t==='link'){var u=a2Url(b.u);return u?'<a class="a2card2" href="'+esc(u)+'" target="_blank" rel="noopener noreferrer"><span class="th">'+ic('link',22)+'</span><span class="sp" style="min-width:0"><div class="b">'+esc(x||a2Host(u))+'</div><div class="sm mu">'+esc(a2Host(u))+'</div></span>'+ic('chev',16,'#8a93a3')+'</a>':''}
 if(b.t==='vid'){var u2=a2Url(b.u),y=a2Yt(u2);return u2?'<a class="a2card2" href="'+esc(u2)+'" target="_blank" rel="noopener noreferrer"><span class="th"'+(y?' style="background-image:url(https://img.youtube.com/vi/'+y+'/mqdefault.jpg)"':'')+'>'+ic('play',24,'#fff')+'</span><span class="sp" style="min-width:0"><div class="b">'+esc(x||'Vidéo')+'</div><div class="sm mu">'+esc(a2Host(u2))+'</div></span>'+ic('chev',16,'#8a93a3')+'</a>':''}
 return ''}).join('')}
function a2ValPanel(m,x){if(!ME)return '';var any=people.some(function(p){return canVal(m.id,p.id)});if(!any)return '';
 var req=Object.keys(m.req||{}).map(function(pid){return pById(+pid)}).filter(function(p){return p&&canVal(m.id,p.id)&&!m.done[p.id]});
 var opts=people.filter(function(p){return canVal(m.id,p.id)&&!m.done[p.id]&&!m.req[p.id]}).map(function(p){return '<option value="'+p.id+'">'+esc(p.nom)+'</option>'}).join('');
 return '<div class="a2card" style="margin-top:22px"><div class="a2ttl" style="margin:0 0 10px">Validation</div>'
  +(req.length?req.map(function(p){return '<div class="a2row">'+a2AvB(p)+'<div class="sp"><div class="b">'+esc(p.nom)+'</div><div class="sm mu">demande la validation</div></div><button type="button" class="a2b a2ok a2sm" data-a2="vok:'+p.id+'">'+ic('check',15)+'</button><button type="button" class="a2b a2dg a2sm" data-a2="vno:'+p.id+'">'+ic('x',15)+'</button></div>'}).join(''):'<div class="sm mu">Aucune demande en attente.</div>')
  +(opts?'<div class="row" style="margin-top:12px"><select id="a2_vw" class="sp" style="background:#15171b;border:1px solid #2a2e36;border-radius:12px;color:inherit;padding:10px;font:14px var(--fb)">'+opts+'</select><button type="button" class="a2b a2sm" data-a2="vfor">Valider pour ce membre</button></div>':'')+'</div>'}
function a2Content(m,x){var chips='<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:4px"><span class="a2chip on">'+esc(x.name)+'</span><span class="a2chip">'+ic('star',12)+' +'+m.pts+' pts</span></div>';
 var d=a2T(m,'d');return chips+'<h2>'+esc(a2T(m,'nom'))+'</h2>'+(d?'<p style="font-size:15.5px">'+esc(d)+'</p>':'')+a2Blocks(m)+a2ValPanel(m,x)+'<div style="height:6px"></div>'}
function a2Foot(m,x){var me=myP();if(!me)return '<div class="a2lk">Enregistrez d’abord votre fiche pour demander une validation.</div>';
 var st=a2St(m,me.id),un=A2.read[m.id];
 if(st==='ok')return '<div class="row" style="justify-content:center;color:#34d399;font-weight:700;min-height:44px">'+ic('check',18)+' Acquis · +'+m.pts+' pts</div>';
 if(st==='td')return '<div class="row"><div class="sp" style="color:#fbbf24;font-weight:600">'+ic('clock',16)+' En attente de validation</div><button type="button" class="a2b a2gh a2sm" data-a2="cancel">Annuler la demande</button></div>';
 if(!un)return '<div class="a2lk">'+ic('lock',16)+' Lisez jusqu’en bas pour demander la validation</div>';
 var self=canVal(m.id,me.id);
 return '<div class="row" style="justify-content:center;color:#34d399;font-size:12.5px;font-weight:700;margin-bottom:8px">'+ic('check',15)+' Module lu en entier</div><button type="button" class="a2b a2blk'+(self?' a2ok':'')+'" data-a2="'+(self?'self':'ask')+'">'+ic('check',18)+' '+(self?'Me valider':'Demander la validation')+'</button>'}
function a2Open(mid){var f=findMod(mid);if(!f)return;A2.rd=+mid;a2Lock(true);var o=$('a2_rd');if(o)o.remove();o=document.createElement('div');o.className='a2o';o.id='a2_rd';document.body.appendChild(o);
 o.addEventListener('click',function(e){if(e.target===o&&window.innerWidth>760){a2CloseRd();return}a2Click(e)});a2RenderReader()}
function a2CloseRd(){var o=$('a2_rd');if(o)o.remove();A2.rd=null;if(!A2.ed)a2Lock(false)}
function a2RefreshReader(){if(A2.rd)a2RenderReader()}
function a2RenderReader(){var o=$('a2_rd');if(!o)return;var f=findMod(A2.rd);if(!f){a2CloseRd();return}var m=f.m,x=f.x,old=o.querySelector('.a2bd'),top=old?old.scrollTop:0,canE=a2CanEdit(x.name);
 var lc=['fr','en','mg'].filter(function(l){return l==='fr'||(m.tr&&m.tr[l]&&(m.tr[l].nom||m.tr[l].d||(m.tr[l].bl||[]).length))});
 o.innerHTML='<div class="a2m" role="dialog" aria-modal="true"><div class="a2hd"><button type="button" class="a2i g" data-a2="rdx" aria-label="Fermer">'+ic('x',22)+'</button><div class="a2t">'+esc(a2T(m,'nom'))+'</div>'
  +(lc.length>1?'<div class="a2seg" style="padding:3px">'+lc.map(function(l){return '<button type="button" data-a2l="'+l+'" class="'+(LANG===l?'on':'')+'" style="padding:5px 9px">'+l.toUpperCase()+'</button>'}).join('')+'</div>':'')
  +(canE?'<button type="button" class="a2i" data-a2="edmod" aria-label="Modifier">'+ic('edit',17)+'</button><button type="button" class="a2i" data-a2="delmod" aria-label="Supprimer">'+ic('trash',17)+'</button>':'')+'</div><div class="a2pg"><i></i></div><div class="a2bd">'+a2Content(m,x)+'</div><div class="a2ft">'+a2Foot(m,x)+'</div></div>';
 var bd=o.querySelector('.a2bd');bd.scrollTop=top;bd.addEventListener('scroll',a2Prog);a2Prog();a2LoadImgs(o)}
function a2Prog(){var o=$('a2_rd');if(!o)return;var bd=o.querySelector('.a2bd'),pg=o.querySelector('.a2pg i');if(!bd)return;var mx=bd.scrollHeight-bd.clientHeight,p=mx<=4?100:Math.min(100,Math.round(bd.scrollTop/mx*100));pg.style.width=p+'%';
 if(!A2.read[A2.rd]&&(mx<=24||bd.scrollTop>=mx-24)){A2.read[A2.rd]=1;var f=findMod(A2.rd);if(f)o.querySelector('.a2ft').innerHTML=a2Foot(f.m,f.x)}}
function a2MediaGet(k){return new Promise(function(ok){if(MED[k])return ok(MED[k]);
 if(!SDB||!SDB.sb){try{var m=JSON.parse(localStorage.getItem('sq_mm')||'{}');return ok(m[k]||'')}catch(e){return ok('')}}
 SDB.sb.from('media').select('d').eq('key',k).maybeSingle().then(function(r){var d=r&&r.data&&r.data.d;if(d)MED[k]=d;ok(d||'')},function(){ok('')})})}
function a2LoadImgs(root){[].forEach.call(root.querySelectorAll('img[data-mk]'),function(im){a2MediaGet(im.dataset.mk).then(function(d){if(d)im.src=d})})}
async function a2MediaPut(k,d){if(SDB&&SDB.sb){var r=await SDB.sb.from('media').insert({key:k,d:d,owner:ME.uid});if(r.error){stat('❌ Image non enregistrée : '+r.error.message+(r.error.code?' ['+r.error.code+']':''),1);return false}}
 else{var m={};try{m=JSON.parse(localStorage.getItem('sq_mm')||'{}')}catch(e){}m[k]=d;try{localStorage.setItem('sq_mm',JSON.stringify(m))}catch(e){}}MED[k]=d;return true}

function a2NewEd(sk,m){var e={id:m?m.id:Date.now(),skill:sk||'',nom:m?m.nom:'',pts:m?m.pts:20,d:m?(m.d||''):'',bl:m?JSON.parse(JSON.stringify(m.bl||[])):[],tr:m&&m.tr?JSON.parse(JSON.stringify(m.tr)):{},lang:'fr',err:'',ok:'',busy:false,by:m?m.by:null,at:m?m.at:null,isNew:!m,delKeys:[]};['en','mg'].forEach(function(l){e.tr[l]=e.tr[l]||{nom:'',d:'',bl:[]};e.tr[l].bl=e.tr[l].bl||[]});return e}
function a2Edit(mid,sk){var m=null;if(mid){var f=findMod(mid);if(!f)return;m=f.m;sk=f.x.name}A2.ed=a2NewEd(sk,m);a2Lock(true);var o=$('a2_ed');if(o)o.remove();o=document.createElement('div');o.className='a2o';o.id='a2_ed';o.style.zIndex=9100;document.body.appendChild(o);
 o.addEventListener('click',a2EdClick);o.addEventListener('input',a2EdInput);a2RenderEd()}
function a2CloseEd(){var o=$('a2_ed');if(o)o.remove();A2.ed=null;if(!A2.rd)a2Lock(false)}
function a2EdVal(e,i,f){if(e.lang==='fr')return i<0?e[f]:(e.bl[i][f]||'');var t=e.tr[e.lang];return i<0?(t[f]||''):((t.bl[i]||{})[f]||'')}
function a2EdSet(e,i,f,v){if(e.lang==='fr'){if(i<0)e[f]=v;else e.bl[i][f]=v}else{var t=e.tr[e.lang];if(i<0)t[f]=v;else{while(t.bl.length<=i)t.bl.push({});t.bl[i][f]=v}}}
var BT={p:['type','Texte'],h:['head','Titre'],ul:['list','Liste'],ol:['steps','Étapes'],img:['image','Image'],link:['link','Lien'],vid:['play','Vidéo']};
function a2RenderEd(){var o=$('a2_ed'),e=A2.ed;if(!o||!e)return;var keep=o.querySelector('.a2bd'),top=keep?keep.scrollTop:0,fr=e.lang==='fr',src=function(i,f){return fr?'':esc(i<0?e[f]:(e.bl[i][f]||''))};
 var canSk=aSkills();var sk=e.isNew?'<div class="a2f"><label>Skill</label><div class="row" style="flex-wrap:wrap;gap:8px">'+canSk.map(function(n){return '<button type="button" class="a2chip'+(norm(n)===norm(e.skill)?' on':'')+'" data-e="skill:'+esc(n)+'">'+esc(n)+'</button>'}).join('')+'</div></div>':'';
 var pts=[5,10,15,20,25,30].map(function(p){return '<button type="button" class="a2chip'+(e.pts===p?' on':'')+'" data-e="pts:'+p+'">'+p+'</button>'}).join('')+'<input id="a2_pc" type="number" min="1" max="500" placeholder="Autre" value="'+([5,10,15,20,25,30].indexOf(e.pts)<0?e.pts:'')+'" data-f="pts" style="width:84px;margin-left:6px;background:#15171b;border:1px solid #2a2e36;border-radius:999px;color:inherit;padding:6px 12px">';
 var blocks=e.bl.map(function(b,i){var t=BT[b.t]||BT.p,h='<div class="a2blk"><div class="bh">'+ic(t[0],15)+' '+t[1]+'<span class="sp"></span>'+(fr?'<button type="button" class="a2i g" style="width:30px;height:30px" data-e="up:'+i+'">'+ic('up',15)+'</button><button type="button" class="a2i g" style="width:30px;height:30px" data-e="dn:'+i+'">'+ic('down',15)+'</button><button type="button" class="a2i g" style="width:30px;height:30px" data-e="rm:'+i+'">'+ic('trash',15)+'</button>':'')+'</div>';
  var ph=fr?'':' placeholder="'+src(i,'x').slice(0,90).replace(/\n/g,' ')+'"';
  if(b.t==='p'||b.t==='ul'||b.t==='ol')h+='<textarea data-b="'+i+':x"'+ph+(b.t==='p'?'':' rows="4"')+'>'+esc(a2EdVal(e,i,'x'))+'</textarea>'+(b.t!=='p'&&fr?'<div class="sm mu" style="margin-top:4px">Une ligne par élément.</div>':'');
  else if(b.t==='h')h+='<input data-b="'+i+':x"'+ph+' value="'+esc(a2EdVal(e,i,'x'))+'">';
  else if(b.t==='img')h+='<img data-mk="'+esc(b.k)+'" alt="" style="max-height:150px;border-radius:10px;display:block;background:#252931;min-height:60px"><input data-b="'+i+':c" placeholder="'+(fr?'Légende (facultatif)':src(i,'c'))+'" value="'+esc(a2EdVal(e,i,'c'))+'">';
  else{if(fr)h+='<input data-b="'+i+':u" placeholder="'+(b.t==='vid'?'Lien de la vidéo (YouTube…)':'Adresse du lien')+'" value="'+esc(b.u||'')+'">';h+='<input data-b="'+i+':x"'+(fr?' placeholder="Texte affiché (facultatif)"':ph)+' value="'+esc(a2EdVal(e,i,'x'))+'">'}
  return h+'</div>'}).join('');
 var tools=fr?'<div class="a2tools">'+['p','h','ul','ol','img','link','vid'].map(function(k){return '<button type="button" data-e="add:'+k+'">'+ic(BT[k][0],18)+BT[k][1]+'</button>'}).join('')+'</div>':'';
 var trb=fr?'<button type="button" class="a2b a2sec a2sm" data-e="trall">'+ic('globe',15)+' Traduire en anglais et malagasy</button>':'<button type="button" class="a2b a2sec a2sm" data-e="tr">'+ic('globe',15)+' Traduire depuis le français</button>';
 o.innerHTML='<div class="a2m" role="dialog" aria-modal="true"><div class="a2hd"><button type="button" class="a2i g" data-e="x" aria-label="Fermer">'+ic('x',22)+'</button><div class="a2t">'+(e.isNew?(a2CanEdit(e.skill)||!e.skill?'Nouveau module':'Proposer un module'):'Modifier le module')+'</div><div class="a2seg" style="padding:3px">'+['fr','en','mg'].map(function(l){return '<button type="button" data-e="lang:'+l+'" class="'+(e.lang===l?'on':'')+'" style="padding:5px 9px">'+l.toUpperCase()+'</button>'}).join('')+'</div></div>'
 +'<div class="a2bd">'+(e.err?'<div class="a2msg">'+esc(e.err)+'</div>':'')+(e.ok?'<div class="a2msg ok">'+esc(e.ok)+'</div>':'')
 +(fr?sk:'<div class="sm mu" style="margin-bottom:10px">Traduction en '+LANGS[e.lang]+' : les champs vides s’affichent en français.</div>')
 +'<div class="a2f"><label>Titre</label><input data-f="nom" placeholder="'+(fr?'Ex. Gestion de pression':src(-1,'nom'))+'" value="'+esc(a2EdVal(e,-1,'nom'))+'" maxlength="90"></div>'
 +(fr?'<div class="a2f"><label>Points</label><div class="row" style="flex-wrap:wrap;gap:8px">'+pts+'</div></div>':'')
 +'<div class="a2f"><label>Description courte</label><textarea data-f="d" placeholder="'+(fr?'Une ou deux phrases qui disent ce que l’on apprend.':src(-1,'d').replace(/\n/g,' '))+'" maxlength="400">'+esc(a2EdVal(e,-1,'d'))+'</textarea></div>'
 +'<div class="a2ttl" style="margin-top:6px">Contenu</div>'+(blocks||'<div class="a2card mu sm" style="margin-bottom:10px">Ajoutez du texte, des images, des liens ou des vidéos pour que le module s’apprenne sans aide extérieure.</div>')+tools
 +'<div class="row" style="flex-wrap:wrap;gap:8px;margin-top:6px">'+trb+'</div><div class="sm mu" style="margin-top:6px">Traduction automatique gratuite (sans clé). Relisez-la : elle peut contenir des erreurs.</div><input id="a2_mail" type="email" placeholder="E-mail facultatif : augmente la limite gratuite du service" value="'+esc((function(){try{return localStorage.getItem('sq_tr_mail')||''}catch(x){return ''}})())+'" style="width:100%;margin-top:8px;background:#15171b;border:1px solid #2a2e36;border-radius:12px;color:inherit;padding:10px 12px;font:13px var(--fb)"><input id="a2_file" type="file" accept="image/*" hidden></div>'
 +'<div class="a2ft"><div class="row"><button type="button" class="a2b a2gh sp" data-e="x">Annuler</button><button type="button" class="a2b a2sec sp" data-e="prev">'+ic('eye',16)+' Aperçu</button><button type="button" class="a2b sp" data-e="save"'+(e.busy?' disabled':'')+'>'+ic('check',16)+' '+(e.busy?'Enregistrement…':(a2CanEdit(e.skill)||!e.skill?'Enregistrer':'Envoyer'))+'</button></div></div></div>';
 var bd=o.querySelector('.a2bd');bd.scrollTop=top;a2LoadImgs(o);var fi=o.querySelector('#a2_file');if(fi)fi.onchange=a2PickImg}
function a2EdInput(ev){var e=A2.ed,t=ev.target;if(!e||!t)return;if(t.id==='a2_mail'){try{localStorage.setItem('sq_tr_mail',t.value.trim())}catch(x){}return}if(t.dataset.f){var f=t.dataset.f;if(f==='pts'){e.pts=Math.max(1,Math.min(500,parseInt(t.value,10)||0));return}a2EdSet(e,-1,f,t.value)}else if(t.dataset.b){var p=t.dataset.b.split(':');a2EdSet(e,+p[0],p[1],t.value)}}
function a2PickImg(){var e=A2.ed,fi=$('a2_file');if(!e||!fi||!fi.files[0])return;var f=fi.files[0];fi.value='';
 (async function(){try{var d=await shrinkImg(f,1000,.72);if(d.length>380000)d=await shrinkImg(f,800,.6);if(d.length>400000){e.err='Image trop lourde : choisissez-en une plus petite.';a2RenderEd();return}
  var k='mm:'+e.id+':'+Date.now();e.err='';e.ok='';var ok=await a2MediaPut(k,d);if(!ok){e.err='Image non enregistrée.';a2RenderEd();return}e.bl.push({t:'img',k:k,c:''});a2RenderEd();var bd=$('a2_ed').querySelector('.a2bd');bd.scrollTop=bd.scrollHeight}catch(x){e.err=(x&&x.message)||'Image illisible.';a2RenderEd()}})()}
function a2EdClick(ev){var b=ev.target.closest('[data-e]');var e=A2.ed;if(!b||!e)return;var a=b.dataset.e,p=a.split(':'),k=p[0];
 if(k==='x'){a2CloseEd();return}
 if(k==='lang'){e.lang=p[1];e.err='';e.ok='';a2RenderEd();return}
 if(k==='skill'){e.skill=a.slice(6);a2RenderEd();return}
 if(k==='pts'){e.pts=+p[1];a2RenderEd();return}
 if(k==='add'){if(p[1]==='img'){$('a2_file').click();return}e.bl.push({t:p[1],x:'',u:''});a2RenderEd();var bd=$('a2_ed').querySelector('.a2bd');bd.scrollTop=bd.scrollHeight;return}
 if(k==='rm'){var i=+p[1],bl=e.bl[i];if(bl&&bl.k)e.delKeys.push(bl.k);e.bl.splice(i,1);['en','mg'].forEach(function(l){e.tr[l].bl.splice(i,1)});a2RenderEd();return}
 if(k==='up'||k==='dn'){var i2=+p[1],j=k==='up'?i2-1:i2+1;if(j<0||j>=e.bl.length)return;var sw=function(arr){while(arr.length<e.bl.length)arr.push({});var t=arr[i2];arr[i2]=arr[j];arr[j]=t};sw(e.bl);['en','mg'].forEach(function(l){sw(e.tr[l].bl)});a2RenderEd();return}
 if(k==='tr'){a2Translate([e.lang]);return}
 if(k==='trall'){a2Translate(['en','mg']);return}
 if(k==='prev'){a2Preview();return}
 if(k==='save'){a2Save();return}}
function a2Preview(){var e=A2.ed;if(!e)return;var m={id:e.id,nom:e.nom||'Sans titre',pts:e.pts,d:e.d,bl:e.bl,tr:e.tr,done:{},req:{}},x={name:e.skill||'Skill'};var o=$('a2_pv');if(o)o.remove();o=document.createElement('div');o.className='a2o';o.id='a2_pv';o.style.zIndex=9200;
 o.innerHTML='<div class="a2m"><div class="a2hd"><button type="button" class="a2i g" data-pv="x">'+ic('x',22)+'</button><div class="a2t">Aperçu</div></div><div class="a2bd">'+a2Content(m,x).replace(/<div class="a2card" style="margin-top:22px">[\s\S]*$/,'')+'</div></div>';document.body.appendChild(o);o.addEventListener('click',function(ev){if(ev.target===o||ev.target.closest('[data-pv]'))o.remove()});a2LoadImgs(o)}
/* ---- traduction gratuite (sans clé) ---- */
function a2Fetch(u,ms){var c=new AbortController(),t=setTimeout(function(){c.abort()},ms||12000);return fetch(u,{signal:c.signal}).finally(function(){clearTimeout(t)})}
async function a2TrG(t,tl){var r=await a2Fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=fr&tl='+tl+'&dt=t&q='+encodeURIComponent(t));if(!r.ok)throw new Error('google '+r.status);var j=await r.json();return j[0].map(function(a){return a[0]}).join('')}
async function a2TrM(t,tl){var em='';try{em=localStorage.getItem('sq_tr_mail')||''}catch(e){}var r=await a2Fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(t)+'&langpair=fr|'+tl+(em?'&de='+encodeURIComponent(em):''));var j=await r.json(),s=j&&j.responseData&&j.responseData.translatedText;if(!s||+j.responseStatus!==200||/MYMEMORY WARNING|INVALID|QUERY LENGTH/i.test(s))throw new Error('mymemory');return s}
function a2Chunks(t,n){if(t.length<=n)return [t];var out=[],cur='';t.split(/(?<=[.!?…])\s+/).forEach(function(s){while(s.length>n){out.push(s.slice(0,n));s=s.slice(n)}if((cur+' '+s).length>n){if(cur)out.push(cur);cur=s}else cur=cur?cur+' '+s:s});if(cur)out.push(cur);return out}
async function a2TrLine(t,tl){var key='sq_trc:'+tl+':'+t,hit=null;try{hit=localStorage.getItem(key)}catch(e){}if(hit)return hit;var parts=a2Chunks(t,420),res=[];
 for(var i=0;i<parts.length;i++){var s;try{s=await a2TrG(parts[i],tl)}catch(e){s=await a2TrM(parts[i],tl)}res.push(s)}var out=res.join(' ');try{localStorage.setItem(key,out)}catch(e){}return out}
async function a2Translate(langs){var e=A2.ed;if(!e||e.busy)return;e.busy=true;e.err='';e.ok='';var jobs=[];
 langs.forEach(function(l){var t=e.tr[l];if(e.nom)jobs.push({l:l,i:-1,f:'nom',s:e.nom});if(e.d)jobs.push({l:l,i:-1,f:'d',s:e.d});e.bl.forEach(function(b,i){if(b.x)jobs.push({l:l,i:i,f:'x',s:b.x,lines:b.t==='ul'||b.t==='ol'||b.t==='p'});if(b.c)jobs.push({l:l,i:i,f:'c',s:b.c})})});
 if(!jobs.length){e.busy=false;e.err='Rien à traduire : remplissez d’abord le français.';a2RenderEd();return}
 var n=0,fail=0,upd=function(){var el=$('a2_ed');var bd=el&&el.querySelector('.a2bd');if(bd){var m=bd.querySelector('.a2msg.ok')||bd.querySelector('.a2msg');if(!m){m=document.createElement('div');m.className='a2msg ok';bd.insertBefore(m,bd.firstChild)}m.textContent='Traduction… '+n+' / '+jobs.length}};
 for(var q=0;q<jobs.length;q++){var j=jobs[q];try{var out;if(j.lines){var ls=String(j.s).split('\n'),r=[];for(var z=0;z<ls.length;z++)r.push(ls[z].trim()?await a2TrLine(ls[z].trim(),j.l):'');out=r.join('\n')}else out=await a2TrLine(String(j.s),j.l);
   var t=e.tr[j.l];if(j.i<0)t[j.f]=out;else{while(t.bl.length<=j.i)t.bl.push({});t.bl[j.i][j.f]=out}}catch(x){fail++;if(fail>=3)break}n++;upd()}
 e.busy=false;if(fail){e.err='Le service de traduction gratuit ne répond pas (limite atteinte ou connexion). '+(n?n+' élément(s) traduit(s). ':'')+'Vous pouvez saisir ou corriger la traduction à la main, ou réessayer plus tard.'}else e.ok='Traduction terminée : relisez et corrigez si besoin.';
 if(langs.length>1&&e.lang==='fr'){}a2RenderEd()}
async function a2Save(){var e=A2.ed;if(!e||e.busy)return;e.err='';var nom=(e.nom||'').trim().replace(/\s+/g,' ');
 if(!e.skill){e.err='Choisissez un skill.';a2RenderEd();return}if(!nom){e.err='Le titre est obligatoire.';e.lang='fr';a2RenderEd();return}if(!(e.pts>=1)){e.err='Indiquez les points (au moins 1).';e.lang='fr';a2RenderEd();return}
 var me=myP(),tr={},keep=[];e.bl.forEach(function(b,i){if(b.t==='img'||b.x||b.u)keep.push(i)});
 ['en','mg'].forEach(function(l){var t=e.tr[l];if(t&&(t.nom||t.d||(t.bl||[]).some(function(b){return b&&(b.x||b.c)})))tr[l]={nom:t.nom||'',d:t.d||'',bl:keep.map(function(i){return (t.bl||[])[i]||{}})}});
 var bl=keep.map(function(i){return e.bl[i]});var v={id:e.id,skill:e.skill,nom:nom,pts:Math.min(500,e.pts),by:e.by||(me?me.id:0),at:e.at||Date.now(),d:(e.d||'').trim(),bl:bl};if(Object.keys(tr).length)v.tr=tr;
 var del=e.delKeys.slice();
 if(a2CanEdit(e.skill)){e.busy=true;a2RenderEd();await writeDoc('mod:'+e.id,v,'Module « '+nom+' » enregistré');e.busy=false;
  if(SDB&&SDB.sb)del.forEach(function(k){SDB.sb.from('media').delete().eq('key',k).then(function(){},function(){})});a2CloseEd();rebuild();renderA2();return}
 v.pending=true;a2CloseEd();sendReq('mod:'+e.id,v,'Module « '+nom+' » proposé (en attente du coordinateur)')}

function a2Click(ev){var b=ev.target.closest('[data-a2],[data-a2s],[data-a2t],[data-a2m],[data-a2l]');if(!b)return;var d=b.dataset;
 if(d.a2s){A2.sk=d.a2s;A2.tab='prog';renderA2();window.scrollTo(0,0);return}
 if(d.a2t){A2.tab=d.a2t;renderA2();return}
 if(d.a2m){a2Open(+d.a2m);return}
 if(d.a2l){LANG=d.a2l;try{localStorage.setItem('sq_lang',LANG)}catch(e){}renderA2();return}
 var a=d.a2||'',p=a.split(':'),k=p[0],f=A2.rd?findMod(A2.rd):null,me=myP();
 if(k==='home'){A2.sk=null;renderA2();return}
 if(k==='queue'){setView('admin');return}
 if(k==='newsk'){askName('Nouveau skill','Nom du skill',function(v){var ex=findSk(v)||(v.charAt(0).toUpperCase()+v.slice(1));if(!findSk(ex)){catalog.push(ex);catalog.sort(function(a,c){return a.localeCompare(c,'fr')});storeCat()}A2.sk=ex;A2.tab='prog';renderA2()});return}
 if(k==='propsk'){skForm();return}
 if(k==='newmod'){a2Edit(null,A2.sk);return}
 if(k==='rdx'){a2CloseRd();return}
 if(!f)return;var m=f.m,x=f.x;
 if(k==='edmod'){a2Edit(m.id);return}
 if(k==='delmod'){if(!confirm('Supprimer le module « '+m.nom+' » ? Les points associés seront retirés.'))return;var imgs=(m.bl||[]).filter(function(z){return z.k}).map(function(z){return z.k});
  delDoc('mod:'+m.id,'Module supprimé',function(){Object.keys(CACHE).forEach(function(kk){if(kk.indexOf('acq:'+m.id+':')===0)rem(kk)});if(SDB&&SDB.sb)imgs.forEach(function(kk){SDB.sb.from('media').delete().eq('key',kk).then(function(){},function(){})});a2CloseRd();rebuild();renderA2()});return}
 if(!me&&k!=='vok'&&k!=='vno'&&k!=='vfor')return;
 var ak=me?'acq:'+m.id+':'+me.id:'';
 if(k==='ask'){if(!A2.read[m.id])return;sendReq(ak,{mid:m.id,pid:me.id,st:'requested',at:Date.now()},'Acquis « '+m.nom+' »');return}
 if(k==='self'){if(!A2.read[m.id]||!canVal(m.id,me.id))return;writeDoc(ak,{mid:m.id,pid:me.id,st:'valid',at:Date.now()},'Acquis enregistré : +'+m.pts+' pts en '+x.name);return}
 if(k==='cancel'){delDoc(ak,'Demande annulée');return}
 if(k==='vok'||k==='vno'){var pid=+p[1],kk='acq:'+m.id+':'+pid,c=CACHE[kk];if(!canVal(m.id,pid))return;
  if(k==='vok')writeDoc(kk,Object.assign({},c?c.v:{mid:m.id,pid:pid},{st:'valid',at:Date.now()}),'Acquis validé',function(){if(c)logDec(kk,c,'valid')});
  else delDoc(kk,'Demande refusée',function(){if(c)logDec(kk,c,'no')});return}
 if(k==='vfor'){var s=$('a2_vw');if(!s)return;var pid2=+s.value,pp=pById(pid2);if(!pp||!canVal(m.id,pid2))return;
  writeDoc('acq:'+m.id+':'+pid2,{mid:m.id,pid:pid2,st:'valid',at:Date.now()},pp.nom.split(' ')[0]+' : +'+m.pts+' pts en '+x.name,function(){if(pp.uid)ntfSend(pp.uid,{ic:'🎓',t:'Acquis validé',m:'« '+m.nom+' » ('+x.name+') · vous gagnez +'+m.pts+' points'})})}}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#v_acad'))a2Click(e)});
document.addEventListener('input',function(e){if(e.target&&e.target.id==='a2_q'){var v=e.target.value;A2.q=v;renderA2();var i=$('a2_q');if(i){i.focus();try{i.setSelectionRange(v.length,v.length)}catch(x){}}}});
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var pv=$('a2_pv');if(pv){pv.remove();return}if(A2.ed){a2CloseEd();return}if(A2.rd)a2CloseRd()});
var sv_a2=setView;setView=function(v){if(v!==curView){if(A2.ed)a2CloseEd();if(A2.rd)a2CloseRd();var pv=$('a2_pv');if(pv)pv.remove()}return sv_a2.apply(this,arguments)};
renderA=function(){renderA2()};



/* ===== SOCLE + MESSAGES v17 ===== */
Object.assign(ICP,{alert:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',folder:'<path d="M3.5 7h6l2 2.5h9v9.5h-17z"/>',key:'<circle cx="8" cy="15" r="3.5"/><path d="M10.5 12.5L19 4M16 7l3 3"/>',pin:'<path d="M12 3v8M8 11h8l-1.5 5h-5zM12 16v5"/>',scale:'<path d="M12 4v16M5 20h14M4 8h16M7 8l-3 6a3 3 0 0 0 6 0zM17 8l-3 6a3 3 0 0 0 6 0z"/>',inbox:'<path d="M4 13l2-8h12l2 8v6H4zM4 13h5l1 2h4l1-2h5"/>',wifi:'<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4.5 4.5 0 0 1 6 0M12 19.5h.01"/>',save:'<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v2a3 3 0 0 0 3 3M16 6h3v2a3 3 0 0 1-3 3M12 13v4M8 20h8"/>',cal:'<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8 3.5v4M16 3.5v4"/>',chart:'<path d="M5 20V10M12 20V4M19 20v-7"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',mic:'<rect x="9" y="3.5" width="6" height="10" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5V21"/>',send:'<path d="M4 12l16-8-6 16-3-7z"/>',smile:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1 1.5 2.2 2 3.5 2s2.5-.5 3.5-2M9 9.5h.01M15 9.5h.01"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',hash:'<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/>',play2:'<path d="M8 5l11 7-11 7z"/>',up2:'<path d="M12 19V6M6 12l6-6 6 6"/>'});
/* badges de rôle : 3 lettres */
function bdg(p){return isAdm(p)?'<span class="adb" title="Coordinateur">COO</span>':(p&&p.uid?supBadge(p.uid):'')}
function supBadge(uid){var c=CACHE['sup:'+uid];return c&&c.v.skills&&c.v.skills.length?'<span class="adb sup" title="Supérieur : '+esc(c.v.skills.join(' · '))+'">SUP</span>':''}
/* emojis -> icônes (interface seulement, jamais le texte des messages ni le contenu des modules) */
var EMO={'🎓':'cap','✅':'check','✔':'check','✓':'check','✕':'x','✖':'x','❌':'x','⚠':'alert','🔍':'search','🧹':'trash','📌':'pin','⭐':'star','☆':'star','★':'star','✨':'star','⏳':'clock','⌛':'clock','📚':'cap','📁':'folder','⚖':'scale','🔔':'bell','🛡':'shield','👥':'users','📥':'inbox','🌍':'globe','🌐':'globe','✏':'edit','🔑':'key','📷':'image','🖼':'image','📶':'wifi','💾':'save','🏆':'trophy','🎯':'target','📅':'cal','➕':'plus','＋':'plus','🗑':'trash','🔒':'lock','📎':'link','🔗':'link','🎤':'mic','▶':'play2','🎬':'play','👁':'eye','⚙':'gear','📊':'chart','🚀':'bolt','💡':'bolt','📤':'up2','ℹ':'info','🔄':'swap','👤':'user','📝':'edit','🎨':'star','📸':'image','🎥':'play','📋':'list','🏅':'award','🔥':'flame','👋':'smile','🙂':'smile','😊':'smile','🎉':'star'};
ICP.bolt=ICP.bolt||'<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>';ICP.flame=ICP.flame||'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.2 1 1.8 2 2-.5-3 .5-5 1-8z"/>';ICP.swap=ICP.swap||'<path d="M7 7h12l-3-3M17 17H5l3 3"/>';ICP.award=ICP.award||'<circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2 4 2-1-7.5"/>';ICP.user=ICP.user||'<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/>';
var EMO_RE=/(?:\p{Extended_Pictographic}|＋)\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*/gu,EMO_OK='button,.btn,.ghost,summary,h1,h2,h3,h4,h5,label,.tab,.ri,.pill,.adb,.hub,#sq_stat,.ntf,.chp,th,.lbm,.ti,.ni,.tag,small,.ttl,.a2chip,.a2b,.a2t,.a2ttl,.sec',EMO_NO='#n_msgs,#n_pop,#n_in,textarea,input,select,[contenteditable],script,style,.a2bd,.tx,.mt,.qt,.rxs,.hd2 small';
function deEmojiNode(root){if(!root||!document.body.contains(root))return;var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),list=[],n;while((n=w.nextNode())){if(n.nodeValue&&n.nodeValue.length<4000&&EMO_RE.test(n.nodeValue)){EMO_RE.lastIndex=0;var pe=n.parentElement;if(pe&&pe.closest(EMO_OK)&&!pe.closest(EMO_NO))list.push(n)}EMO_RE.lastIndex=0}
 list.forEach(function(t){var s=t.nodeValue,fr=document.createDocumentFragment(),last=0,m;EMO_RE.lastIndex=0;while((m=EMO_RE.exec(s))){if(m.index>last)fr.appendChild(document.createTextNode(s.slice(last,m.index)));var key=m[0].replace(/\uFE0F/g,''),ic0=EMO[key]||EMO[key.charAt(0)];if(ic0&&ICP[ic0]){var sp=document.createElement('span');sp.className='eic';sp.innerHTML=ic(ic0,16);fr.appendChild(sp)}last=m.index+m[0].length}
  if(last<s.length)fr.appendChild(document.createTextNode(s.slice(last)));if(t.parentNode)t.parentNode.replaceChild(fr,t)})}
var emoQ=[],emoT=null;function emoSched(n){if(n)emoQ.push(n);clearTimeout(emoT);emoT=setTimeout(function(){var q=emoQ.splice(0);q.forEach(function(x){try{deEmojiNode(x.nodeType===3?x.parentElement:x)}catch(e){}})},60)}
new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='childList')m.addedNodes.forEach(function(a){if(a.nodeType===1||a.nodeType===3)emoSched(a)});else if(m.type==='characterData')emoSched(m.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true});
emoSched(document.body);
/* messagerie : liste puis conversation */
var NV='list';
function nIsMob(){return window.innerWidth<=760}
function nMode(v){NV=v;var cw=document.querySelector('#v_net .cw');if(cw){cw.classList.toggle('ns-l',v==='list');cw.classList.toggle('ns-c',v==='chat')}document.body.classList.toggle('n-chat',nIsMob()&&v==='chat'&&curView==='net')}
function nLast(r){var ks=roomMsgs(r);return ks.length?CACHE[ks[ks.length-1]].v:null}
function nPrev(v){if(!v)return '';var t=v.txt||({img:'Photo',gif:'GIF',aud:'Message vocal'}[v.t])||'';return (ME&&v.uid===ME.uid?'Vous : ':'')+t}
function renderNet(){var el=$('v_net'),old=$('n_in'),dr=old?old.value:'';if(!ME)return;
 if(!room||(room!=='compo'&&room.indexOf('dm_')!==0&&!chans().some(function(c){return String(c.id)===room})))room=chans()[0]?String(chans()[0].id):null;
 el.innerHTML='<div class="cw n2 '+(NV==='chat'?'ns-c':'ns-l')+'"><aside id="n_me" hidden></aside><aside class="rail" id="n_rail"></aside><section class="chat"><div class="chh" id="n_head"></div><div class="msgs" id="n_msgs"></div><div id="n_rp"></div>'
  +'<div class="comp" id="n_comp"><div class="pop" id="n_pop" hidden></div><button class="ib" data-c="att" title="Image" aria-label="Image">'+ic('image',20)+'</button><button class="ib" data-c="emo" title="Emoji" aria-label="Emoji">'+ic('smile',20)+'</button><button class="ib" data-c="gif" title="GIF" aria-label="GIF"><b style="font-size:11px">GIF</b></button>'
  +'<textarea id="n_in" rows="1" maxlength="1500" placeholder="Message"></textarea><button class="ib" data-c="mic" title="Message vocal" aria-label="Message vocal">'+ic('mic',20)+'</button><button class="ib send" data-c="send" title="Envoyer" aria-label="Envoyer">'+ic('send',20)+'</button><input type="file" id="n_f" accept="image/*" hidden></div>'
  +'<div class="comp" id="n_rc" hidden><div class="rcb"><span class="dot"></span><b id="n_rt">0:00</b><span class="tag">Enregistrement…</span></div><button class="ib" data-c="rc" title="Annuler" aria-label="Annuler">'+ic('x',20)+'</button><button class="ib send" data-c="rs" title="Envoyer" aria-label="Envoyer">'+ic('send',20)+'</button></div></section></div>';
 $('n_in').value=dr;renderRail();renderHead();renderMsgs();renderReply();markSeen(room);updBadges();nMode(NV)}
function renderRail(){var el=$('n_rail');if(!el)return;var q0=$('n_q'),qv=q0?q0.value:'';
 var rn=ME&&ADMIN?recs().filter(function(r){return r.v.st==='requested'}).length:0;
 var row=function(id,lead,name,sub,time,n,extra,cls){return '<div class="ri'+(id===room?' on':'')+(n?' un':'')+(cls||'')+'" data-r="'+id+'" data-s="'+esc((name+' '+sub).toLowerCase())+'">'+lead+'<span class="nm"><b>'+esc(name)+'</b><small>'+esc(sub)+'</small></span><span class="ntm"><small>'+(time||'')+'</small>'+badge(n)+'</span>'+(extra||'')+'</div>'};
 var h='<div class="nq">'+ic('search',17)+'<input id="n_q" placeholder="Rechercher" autocomplete="off" value="'+esc(qv)+'"></div>'
  +'<div class="ri'+(room==='compo'?' on':'')+'" data-r="compo" data-s="compositions"><span class="rv cp">'+ic('grid',20)+'</span><span class="nm"><b>Compositions</b><small>Équipes publiées</small></span>'+(rn?'<span class="ntm"><i class="pdn">'+rn+'</i></span>':'')+'</div>'
  +'<h5>Salons'+(ADMIN?'<button id="n_add" title="Nouveau salon" aria-label="Nouveau salon">'+ic('plus',16)+'</button>':'')+'</h5>'
  +chans().map(function(c){var id=String(c.id),l=nLast(id);return row(id,'<span class="rv">'+ic('hash',19)+'</span>',c.nom,nPrev(l)||'Aucun message',l?fmtT(l.at):'',unread(id),ADMIN?'<span class="ca2"><span data-chr="'+c.id+'" title="Renommer">'+ic('edit',15)+'</span><span data-chd="'+c.id+'" title="Supprimer">'+ic('trash',15)+'</span></span>':'')}).join('')
  +'<h5>Messages privés<button id="n_dm" title="Nouveau message privé" aria-label="Nouveau message privé">'+ic('plus',16)+'</button></h5>'
  +(dmRooms().map(function(r){var p=dmPeer(r),l=nLast(r);return row(r,'<span class="rv awi" data-on="'+(p?p.id:'')+'">'+(p?av(p):ic('user',20))+'</span>',p?p.nom:'Membre',nPrev(l)||'Aucun message',l?fmtT(l.at):'',unread(r))}).join('')||'<div class="tag" style="padding:6px 12px">Aucune conversation</div>');
 el.innerHTML=h;updBadges();if(qv)nFilter(qv)}
function nFilter(v){v=String(v||'').toLowerCase().trim();[].forEach.call(document.querySelectorAll('#n_rail .ri'),function(r){r.style.display=(!v||(r.dataset.s||'').indexOf(v)>=0)?'':'none'})}
function renderHead(){var el=$('n_head');if(!el)return;var back='<button type="button" class="ib nbk" id="n_back" aria-label="Retour">'+ic('back',22)+'</button>';
 if(room==='compo'){el.innerHTML=back+'<span class="rv cp" style="background:rgba(255,90,31,.14);color:var(--o)">'+ic('grid',19)+'</span><div class="nht"><b>Compositions</b><small>Lecture seule</small></div>';return}
 var dm=room&&room.indexOf('dm_')===0,p=dm?dmPeer(room):null,c=chans().filter(function(x){return String(x.id)===room})[0],onl=people.filter(function(q){return q.uid&&ME&&q.uid!==ME.uid&&ONL[q.uid]}).length,mem=people.filter(function(q){return q.uid}).length;
 var sub=dm?(p&&p.uid&&ONL[p.uid]?'En ligne':'Hors ligne'):(mem+' membre'+(mem>1?'s':'')+' · '+onl+' en ligne');
 el.innerHTML=back+(dm?'<span class="rv awi" data-pf="'+(p?p.id:'')+'">'+(p?av(p):ic('user',20))+'</span>':'<span class="rv">'+ic('hash',19)+'</span>')+'<div class="nht"><b>'+esc(dm?(p?p.nom:'Membre'):(c?c.nom:'?'))+'</b><small>'+esc(sub)+'</small></div><span class="sp"></span><button class="ib'+(window.Notification&&Notification.permission==='granted'?' on':'')+'" id="n_bell" title="Notifications" aria-label="Notifications">'+ic('bell',19)+'</button>'}
var rm1=renderMsgs;renderMsgs=function(){rm1();try{renderHead()}catch(e){}};
function openRoom(r){room=r;replyTo=null;var m=$('n_msgs');if(m)m.dataset.i='';NV='chat';renderNet()}
function openDM(uid){room=dmId(ME.uid,uid);setView('net');NV='chat';renderNet()}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#n_back')){nMode('list')}});
document.addEventListener('input',function(e){if(e.target&&e.target.id==='n_q')nFilter(e.target.value)});
/* fenêtres : se ferment quand on change d'onglet ; « nouveau message » en feuille du bas */
var showDr0=showDr;showDr=function(h){showDr0(h);var d=$('dr');if(d)d.classList.toggle('sheet',/data-dm=/.test(h||''))};
var sv_m2=setView;setView=function(v){if(v==='overview')v='net';var ch=v!==curView;if(ch){var d=$('dr'),o=$('ov'),m=$('md');if(d)d.classList.remove('on');if(o)o.classList.remove('on');if(m)m.classList.remove('on');if(v==='net'||curView==='net'){NV='list';document.body.classList.remove('n-chat')}}
 var r=sv_m2.call(this,v);if(ch)setTimeout(function(){nMode(NV)},0);return r};

