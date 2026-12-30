var PHC={},avBusy={},avFail={},avOKv=null,phBusy=false,phT=null;
async function avReady(){if(avOKv!==null)return avOKv;if(!SDB||!SDB.sb){avOKv=true;return true}try{var r=await SDB.sb.from('avatars').select('pid').limit(1);avOKv=!r.error}catch(e){avOKv=false}return avOKv}
function phLoad(){return caches.open('sq-data').then(function(C){return C.match('./__ph_'+ME.uid)}).then(function(h){return h?h.json():{}}).then(function(m){Object.keys(m).forEach(function(k){PHC[k]=m[k]})}).catch(function(){})}
function phSave(){try{caches.open('sq-data').then(function(C){return C.put('./__ph_'+ME.uid,new Response(JSON.stringify(PHC)))}).catch(function(){})}catch(e){}}
function phFill(){people.forEach(function(p){if(p.pv&&PHC[p.id]&&PHC[p.id].d)p.photo=PHC[p.id].d})}
function phApply(pid){var d=PHC[pid]&&PHC[pid].d;if(!d)return;[].forEach.call(document.querySelectorAll('.av[data-ph="'+pid+'"]'),function(el){el.innerHTML='<img alt="" src="'+esc(d)+'">'})}
function phKick(){clearTimeout(phT);phT=setTimeout(phSync,300)}
async function avGet(ids){if(SDB&&SDB.sb){for(var t=0;t<3;t++){try{var r=await SDB.sb.from('avatars').select('pid,v,d').in('pid',ids);if(!r.error&&r.data)return r.data}catch(e){}await new Promise(function(z){setTimeout(z,500*(t+1))})}return[]}
 var m={};try{m=JSON.parse(localStorage.getItem('sq_av')||'{}')}catch(e){}return ids.filter(function(i){return m[i]}).map(function(i){return{pid:i,v:m[i].v,d:m[i].d}})}
async function phSync(){if(phBusy||!ME||!ME.approved)return;var need=people.filter(function(p){return p.pv&&(!PHC[p.id]||PHC[p.id].v<p.pv)}).map(function(p){return p.id});if(!need.length)return;phBusy=true;
 try{for(var i=0;i<need.length;i+=4){var rows=await avGet(need.slice(i,i+4));rows.forEach(function(r){PHC[r.pid]={v:+r.v,d:r.d}})}}catch(e){}
 phBusy=false;phSave();phFill();need.forEach(phApply)}
function shrinkData(d){return new Promise(function(ok){var i=new Image();i.onload=function(){try{var m=Math.min(i.width,i.height),z=256,c=document.createElement('canvas');c.width=c.height=z;c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,z,z);ok(c.toDataURL('image/jpeg',.8))}catch(e){ok(d)}};i.onerror=function(){ok(d)};i.src=d})}
async function avUpload(pid,d){var ver=Date.now();
 if(SDB&&SDB.sb){var r=await SDB.sb.from('avatars').upsert({pid:pid,d:d,v:ver,owner:ME.uid});
  if(r.error){stat('❌ Photo non enregistrée : '+r.error.message+(r.error.code?' ['+r.error.code+']':''),1);return 0}
  var c=await SDB.sb.from('avatars').select('v').eq('pid',pid).limit(1);
  if(!c.data||!c.data[0]||+c.data[0].v!==ver){stat('❌ Photo refusée par le serveur (droits insuffisants ou script SQL non appliqué)',1);return 0}}
 else{var m={};try{m=JSON.parse(localStorage.getItem('sq_av')||'{}')}catch(e){}m[pid]={v:ver,d:d};try{localStorage.setItem('sq_av',JSON.stringify(m))}catch(e){}}
 return ver}
async function avPublish(p){var pid=p.id;if(avBusy[pid]||avFail[pid])return;avBusy[pid]=1;
 try{if(!(await avReady())){avFail[pid]=1;return}var d=p.photo;if(d.length>70000)d=await shrinkData(d);var ver=await avUpload(pid,d);if(!ver){avFail[pid]=1;setTimeout(function(){delete avFail[pid]},300000);return}
  PHC[pid]={v:ver,d:d};phSave();var q=people.filter(function(x){return x.id===pid})[0]||p;q.photo=d;q.pv=ver;
  var v2=pj(q);v2.pv=ver;v2.ut=Date.now();pushDoc('person:'+pid,v2);phApply(pid);
  if(SDB&&SDB.sb)setTimeout(function(){verifyPerson('person:'+pid).catch(function(){})},2500)}
 finally{avBusy[pid]=0}}
function phMigrate(){if(avOKv!==true){avReady();return}var p=myP();if(p&&p.photo&&!p.pv&&/^data:/.test(p.photo)&&canEdit(p))pushPerson(p);
 if(ADMIN){var u=people.filter(function(x){return !x.uid&&x.photo&&!x.pv&&/^data:/.test(x.photo)})[0];if(u)pushPerson(u)}}
var rb_s=rebuild;rebuild=function(){var r=rb_s.apply(this,arguments);try{phFill();phKick()}catch(e){}return r};
var slimDone={};function slimMine(){var p=myP();if(!p||!p.photo||p.photo.length<70000||slimDone[p.id]||!canEdit(p))return;slimDone[p.id]=1;var i=new Image();i.onload=function(){var m=Math.min(i.width,i.height),z=256,c=document.createElement('canvas');c.width=c.height=z;c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,z,z);p.photo=c.toDataURL('image/jpeg',.8);pushPerson(p)};i.src=p.photo}
async function presPoll(){var r=await SDB.sb.from('presence').select('uid').gt('at',new Date(Date.now()-180000).toISOString());if(r.error)return;var n=Date.now(),ch=false;(r.data||[]).forEach(function(d){if(d.uid===ME.uid)return;SEENON[d.uid]=n;if(!ONL[d.uid]){ONL[d.uid]=1;ch=true}});if(ch)onPaint()}
function outbox(){try{return JSON.parse(localStorage.getItem('sq_out_'+ME.uid))||{}}catch(e){return{}}}
function saveOut(o){try{localStorage.setItem('sq_out_'+ME.uid,JSON.stringify(o))}catch(e){}}
var put0=SDB.put;SDB.put=async function(k,v){this.err=null;try{await put0.call(this,k,v)}catch(e){this.bad=k;this.err=e}
 var er=this.err,o=outbox();if(k.indexOf('rx:on:')===0){this.bad=null;return}
 if(!er){if(k in o){delete o[k];saveOut(o)}return}
 if(!er.code){o[k]=v;saveOut(o);toast('📶 Pas de réseau : envoi réessayé automatiquement')}else{var fm=er.code==='23505'?'cette fiche appartient à un autre compte (droits manquants)':er.message;stat('❌ Non enregistré ('+k.split(':')[0]+') : '+fm+(er.code?' ['+er.code+']':''),1)}};
async function poll(){for(var i=0;i<6;i++){var n=await poll1();if(n<200)break}}
async function poll1(){var sb=SDB.sb,from=new Date(Date.parse(SDB.since||0)-30000).toISOString();
 var r=await sb.from('docs').select('key,updated_at').gt('updated_at',from).order('updated_at').limit(200);if(r.error)return 0;
 var need=r.data.filter(function(d){return SDB.seen[d.key]!==d.updated_at});need.forEach(function(d){beat(d.key)});
 var keys=need.map(function(d){return d.key}).filter(function(k){return k.indexOf('rx:on:')!==0});
 keys=keys.concat(SDB.retry||[]);SDB.retry=[];if(keys.length){var fr=await fetchDocs(sb,keys);Object.keys(fr.got).forEach(function(k){onRemote({key:k,v:fr.got[k].v,o:fr.got[k].o})});SDB.retry=fr.failed;if(fr.failed.length)stat('⚠️ Réseau lent : '+fr.failed.length+' mise(s) à jour en attente, nouvel essai automatique',1)}
 need.forEach(function(d){SDB.seen[d.key]=d.updated_at;if(d.updated_at>SDB.since)SDB.since=d.updated_at});return r.data.length}
async function resync(){var d=await DB.load();if(!SDB.ok)return;var has={},o=outbox();d.forEach(function(x){has[x.key]=1;if(!(x.key in o))onRemote(x)});
 Object.keys(CACHE).forEach(function(k){if(!has[k]&&!(k in o)&&!PEND[k]&&k.indexOf('msg:')!==0)onRemote({key:k,v:null})})}
async function tick(force){if(!syncOn||busyS||document.hidden||!ME)return;busyS=true;var now=Date.now();
 try{if(now-lastBeat>60000){lastBeat=now;await SDB.sb.from('presence').upsert({uid:ME.uid,at:new Date().toISOString()});await presPoll()}
  Object.keys(SEENON).forEach(function(u){if(now-SEENON[u]>150000){delete SEENON[u];delete ONL[u];onPaint()}});
  if(force||now-lastPoll>(SDB.live?60000:15000)){lastPoll=now;var o=outbox(),ks=Object.keys(o);for(var i=0;i<ks.length;i++)await SDB.put(ks[i],o[ks[i]]);
   if(force&&now-lastFull>120000){lastFull=now;await resync()}else await poll()}
 }catch(e){console.warn(e)}busyS=false}
setInterval(tick,5000);document.addEventListener('visibilitychange',function(){if(!document.hidden)tick(true)});window.addEventListener('online',function(){tick(true)});
$('v_me').addEventListener('click',function(e){var b=e.target.closest('[data-who]');if(b)showProfile(+b.dataset.who)});
$('v_me').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.id==='me_e'&&myP())openForm(myP());else if(b.id==='me_p')pwPanel();else if(b.dataset.sk){aSel=b.dataset.sk;aAdd=false;setView('academy')}});
function onRemote(ev){var old=CACHE[ev.key];if(ev.v==null){if(!old)return;delete CACHE[ev.key];delete snapJ[ev.key]}else{if(old&&sj(old.v)===sj(ev.v))return;CACHE[ev.key]={v:ev.v,o:ev.o};snapJ[ev.key]=sj(ev.v)}
 var isM=ev.key.indexOf('msg:')===0,isR=ev.key.indexOf('rx:')===0;
 if(isM||isR){var rm=ev.key.split(':')[isM?1:2],here=curView==='net'&&rm===room&&!document.hidden;
  if(isM&&ev.v&&ev.v.uid!==ME.uid&&!old){if(!here){beep();if(window.Notification&&Notification.permission==='granted'&&document.hidden)try{new Notification(ev.v.nom,{body:ev.v.txt||({img:'📷 Photo',gif:'GIF',aud:'🎤 Message vocal'}[ev.v.t]||'')})}catch(x){}}}
  if(here){markSeen(room);renderMsgs()}if(curView==='net')renderRail();else updBadges();return}
 if(drag||pdrag||pan)return;clearTimeout(rt0);rt0=setTimeout(refreshAll,200)}
function normUrl(u){u=String(u||'').trim();var m=u.match(/supabase\.com\/dashboard\/project\/([a-z0-9]+)/i);if(m)return 'https://'+m[1].toLowerCase()+'.supabase.co';if(/^[a-z0-9]{18,24}$/i.test(u))return 'https://'+u.toLowerCase()+'.supabase.co';u=u.replace(/\/+$/,'').replace(/\/(rest|auth|realtime|storage)\/v1.*$/,'').replace(/\/+$/,'');if(u&&!/^https?:\/\//.test(u))u='https://'+u;return u}
async function diag(url,key){var out=[],ok=function(t){out.push({k:'ok',t:t})},ko=function(t,h){out.push({k:'ko',t:t,h:h})};url=normUrl(url);key=String(key||'').trim();
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.(co|in)$/i.test(url)){ko('URL du projet invalide : '+(url||'(vide)'),'Elle doit ressembler à https://abcdefghijklmnop.supabase.co (Project Settings → API → Project URL).');return out}
 ok('URL au bon format : '+url);
 if(/service_role|sb_secret/.test(key)){ko('Ceci est une clé SECRÈTE','Ne la mettez jamais ici. Utilisez la clé « anon public » (ou « publishable »).');return out}
 if(key.length<30){ko('Clé invalide ou trop courte','Project Settings → API Keys : copiez la clé « anon public » (onglet Legacy API keys, commence par eyJ…).');return out}
 var H={apikey:key,Authorization:'Bearer '+key},get=async function(p,o){try{var r=await fetch(url+p,Object.assign({headers:H},o||{})),t=await r.text(),j=null;try{j=JSON.parse(t)}catch(e){}return{s:r.status,j:j}}catch(e){return{err:e}}};
 var a=await get('/auth/v1/settings');
 if(a.err){ko('Serveur injoignable : '+url,'Vérifiez l’URL lettre par lettre (une faute = « Failed to fetch »). Vérifiez aussi que le projet n’est pas en pause (Supabase → Restore project), puis désactivez bloqueur de pub / VPN.');return out}
 if(a.s===401||a.s===403||a.s===404){ko('Réponse '+a.s+' : URL ou clé incorrecte','Copiez l’URL et la clé « anon public » du MÊME projet.');return out}
 ok('Serveur joignable, clé acceptée');
 if(a.j&&a.j.external&&a.j.external.email===false)ko('Le fournisseur « Email » est désactivé','Supabase → Authentication → Sign In / Providers → Email : activez « Enable Email provider », puis Save.');
 if(a.j&&a.j.disable_signup)ko('Les inscriptions sont désactivées','Authentication → Sign In / Providers : activez « Allow new users to sign up ».');
 if(a.j&&a.j.mailer_autoconfirm===false)ko('« Confirm email » est activé','Authentication → Sign In / Providers → Email : désactivez « Confirm email », puis Save.');else if(a.j&&a.j.mailer_autoconfirm)ok('Inscription sans confirmation email : OK');
 var d=await get('/rest/v1/docs?select=key&limit=1'),p=await get('/rest/v1/profiles?select=uid&limit=1'),miss=function(x){return x.s===404||(x.j&&x.j.code==='PGRST205')},deny=function(x){return x.s===401||x.s===403||(x.j&&x.j.code==='42501')};
 if(d.err||p.err)ko('Base de données injoignable');else if(deny(d)||deny(p))ko('Droits d’accès manquants sur les tables (erreur de permission)','Relancez le script SQL à jour : il contient les GRANT nécessaires sur les projets Supabase récents.');else if(miss(d)||miss(p))ko('Tables absentes : le script SQL n’a pas été exécuté','SQL Editor → New query → collez le script (bouton « Copier le script SQL ») → Run.');else ok('Tables « docs » et « profiles » présentes');
 var r=await get('/rest/v1/rpc/request_reset',{method:'POST',headers:Object.assign({'Content-Type':'application/json'},H),body:JSON.stringify({p_ident:'diag-check'})});
 if(r.s===404||(r.j&&r.j.code==='PGRST202'))ko('Fonctions « mot de passe oublié » absentes','Relancez le script SQL complet (il est à jour).');else if(!r.err)ok('Fonctions de réinitialisation présentes');
 if(/^sb_publishable/.test(key))out.push({k:'wn',t:'Clé « publishable » détectée.',h:'Si l’inscription échoue encore, utilisez la clé « anon » de l’onglet Legacy API keys (commence par eyJ…).'});
 return out}
function showDiag(o){$('au_d').innerHTML='<div class="dg">'+o.map(function(x){return '<div class="'+x.k+'">'+(x.k==='ok'?'✓ ':x.k==='ko'?'✗ ':'⚠ ')+esc(x.t)+(x.h?'<small>'+esc(x.h)+'</small>':'')+'</div>'}).join('')+'</div>'}
async function runDiag(){$('au_d').innerHTML='<div class="tag">Vérification du serveur…</div>';showDiag(await diag(DEF_CFG.url,DEF_CFG.key))}
function authMsg(t){var m=$('au_m');m.hidden=!t;m.textContent=t||''}
var amode='in';
function authUI(){var fg=amode==='fg';$('au_n').style.display=amode==='up'?'':'none';$('au_p').style.display=fg?'none':'';$('au_fg').style.display=fg?'none':'';
 $('au_go').textContent=fg?'Prévenir le coordinateur':amode==='up'?'Créer mon compte':'Se connecter';[].forEach.call(document.querySelectorAll('[data-am]'),function(b){b.classList.toggle('on',b.dataset.am===amode)});
 $('au_p').autocomplete=amode==='up'?'new-password':'current-password';$('au_p2').style.display=amode==='up'?'':'none';
 $('au_h').textContent=fg?'Entrez votre email ou numéro : le coordinateur recevra votre demande et vous donnera un mot de passe provisoire.':amode==='up'?'Le premier compte créé devient le coordinateur : c’est vous, créez-le en premier.':'Première fois ? Cliquez sur « Inscription » : le premier compte créé est le coordinateur.';authMsg('')}
function showAuth(){$('auth').hidden=false;$('au_f').hidden=false;$('au_w').hidden=true;$('au_mode').textContent=DB===SDB?'Réseau en ligne · synchronisation en direct':DB===LDB?'Mode démo local (données dans ce navigateur uniquement)':'Hors ligne';authUI()}
function showPending(){$('auth').hidden=false;$('au_f').hidden=true;$('au_w').hidden=false;$('au_wt').textContent='Compte créé : en attente d’approbation par le coordinateur.'}
async function enter(u){ME=u;ADMIN=u.role==='admin'&&u.approved;if(!u.approved){showPending();return}
 $('auth').hidden=true;document.body.classList.toggle('member',!ADMIN);$('me').textContent=u.nom+(ADMIN?' · admin':'');
 var d=await DB.load();CACHE={};d.forEach(function(x){CACHE[x.key]={v:x.v,o:x.o}});try{await phLoad()}catch(e){}
 if(ADMIN&&!Object.keys(CACHE).some(function(k){return k.indexOf('person:')===0||k==='teams'})){
  people.forEach(function(p){put('person:'+p.id,pj(p))});put('teams',clone(teams));put('projects',clone(projects));put('catalog',clone(catalog));put('comps',clone(comps));
  Object.keys(acad.skills).forEach(function(k){var x=acad.skills[k];x.modules.forEach(function(m){put('mod:'+m.id,{id:m.id,skill:x.name,nom:m.nom,pts:m.pts,by:m.by,at:m.at});Object.keys(m.done||{}).forEach(function(pid){put('acq:'+m.id+':'+pid,{mid:m.id,pid:+pid,st:'valid',at:m.done[pid]})})})})}
 if(ADMIN&&!Object.keys(CACHE).some(function(k){return k.indexOf('chan:')===0})){put('chan:1',{id:1,nom:'général',ord:1});put('chan:2',{id:2,nom:'annonces',ord:2})}
 var _own=Object.keys(CACHE).some(function(k){return k.indexOf('person:')===0&&CACHE[k].v.uid===u.uid}),_old=!_own&&ADMIN?Object.keys(CACHE).filter(function(k){return k.indexOf('person:')===0&&!CACHE[k].v.uid&&norm(CACHE[k].v.nom)===norm(u.nom)})[0]:null;
 if(_old){put(_old,Object.assign({},CACHE[_old].v,{uid:u.uid}));_own=true}
 if(!_own&&SDB&&SDB.sb){try{var rr=await SDB.sb.from('docs').select('key,value,owner').like('key','person:%').eq('value->>uid',u.uid).limit(1);if(rr.data&&rr.data[0]){onRemote({key:rr.data[0].key,v:rr.data[0].value,o:rr.data[0].owner});_own=true}}catch(e){}}
 if(!_own){var id=Date.now()*1000+Math.floor(Math.random()*1000),em=u.ident.indexOf('@')>0;
  put('person:'+id,{id:id,nom:u.nom,tag:'Membre',age:'',genre:'',tel:em?'':u.ident,email:em?u.ident:'',adr:'',sit:'',int:[],photo:'',sk:[],uid:u.uid})}
 rebuild();loadSeen();DB.on(onRemote);try{USERS=await DB.users()}catch(e){}rebuild();var uTick=0;setInterval(function(){if(document.hidden)return;DB.restore().then(function(u2){if(u2&&(u2.role!==ME.role||u2.approved!==ME.approved))location.reload()}).catch(function(){});if(curView==='net')renderRail();if(++uTick%2===0)DB.users().then(function(l){if(JSON.stringify(l)!==JSON.stringify(USERS)){USERS=l;rebuild();try{refreshAll()}catch(e){}}}).catch(function(){})},60000)
 var v='net';try{v=localStorage.getItem('squad_view_v1')||v}catch(e){}if(['net','rank','me','admin','overview','people','teams','projects','academy'].indexOf(v)<0||(!ADMIN&&(v==='projects'||v==='admin')))v='net';setView(v)}
$('auth').addEventListener('click',async function(e){var b=e.target.closest('button');if(!b)return;
 if(b.dataset.am){amode=b.dataset.am;authUI();return}
 if(b.id==='au_fg'){amode='fg';authUI();return}
 if(b.id==='au_o'){await DB.signOut();location.reload();return}
 if(b.id==='au_r'){try{var u2=await DB.restore();if(u2)enter(u2)}catch(x){}return}
 if(b.id==='au_go'){var id=$('au_i').value.trim(),pw=$('au_p').value,nom=$('au_n').value.trim().replace(/\s+/g,' ');
  if(amode==='up'&&pw!==$('au_p2').value){authMsg('Les deux mots de passe sont différents.');return}
  try{if(amode==='fg'){if(!id)throw new Error('Entrez votre email ou numéro de téléphone.');await DB.requestReset(id);authMsg('Demande envoyée. Le coordinateur vous donnera un mot de passe provisoire.');return}if(!id||pw.length<6)throw new Error('Identifiant et mot de passe (6 caractères min.) requis.');if(amode==='up'&&!nom)throw new Error('Entrez votre nom.');
   var u3=amode==='up'?await DB.signUp(id,pw,nom):await DB.signIn(id,pw);enter(u3)}catch(x){var m=String(x.message||'Erreur');if(/already (been )?registered|already exists/i.test(m)){amode='in';authUI();authMsg('Ce compte existe déjà : utilisez « Connexion » avec le même identifiant et mot de passe. Si « Profil introuvable » s’affiche, relancez le script SQL à jour dans Supabase.')}else if(/signups? (are )?disabled|not allowed/i.test(m)){authMsg('Inscriptions désactivées dans Supabase. Diagnostic ci-dessous.');runDiag()}else if(/fetch|network|load failed/i.test(m)){authMsg('Impossible de joindre le serveur Supabase. Diagnostic ci-dessous.');runDiag()}else authMsg(m)}}});
$('au_p').addEventListener('keydown',function(e){if(e.key==='Enter'&&amode!=='up')$('au_go').click()});$('au_p2').addEventListener('keydown',function(e){if(e.key==='Enter')$('au_go').click()});
$('lo').onclick=async function(){await DB.signOut();location.reload()};
var bootT=null;
function boot(on){var b=$('boot');clearTimeout(bootT);b.style.display=on?'flex':'none';if(!on)return;$('boot_t').textContent='';$('boot_r').hidden=true;
 bootT=setTimeout(function(){$('boot_t').textContent='Connexion trop lente ou bloquée par ce réseau.';$('boot_r').hidden=false},20000)}
var auth0=showAuth,pend0=showPending,enter0=enter;
showAuth=function(){auth0();boot(false)};showPending=function(){pend0();boot(false)};
enter=async function(u){boot(true);try{await enter0(u);boot(false);if(DB===SDB&&ME&&ME.approved){syncOn=true;ONL[ME.uid]=1;onPaint();tick()}}catch(e){console.warn(e);$('boot_t').textContent='Chargement impossible.';$('boot_r').hidden=false}};
boot(true);
(async function start(){var demo=/[?&]demo=1/.test(location.search);
 if(!demo){try{await SDB.init(DEF_CFG);DB=SDB}catch(e){DB=DEAD;showAuth();authMsg('Connexion au serveur impossible. Vérifiez votre connexion Internet, puis rechargez la page.');return}}
 var u=null;try{u=await DB.restore()}catch(e){}if(u)enter(u);else showAuth()})();
(function(){var v='overview';try{v=localStorage.getItem('squad_view_v1')||v}catch(e){}})();

/* État de l'interface conservé à chaque mise à jour : listes ouvertes, défilement, recherches */
var UI_OPEN={};
function dKey(d){var v=d.closest('[id^=v_]');return (v?v.id:'')+'|'+((d.querySelector('summary')||d).textContent||'').replace(/\(\d+\)/g,'').replace(/\s+/g,' ').trim().slice(0,40)}
function applyOpen(root){[].forEach.call((root||document).querySelectorAll('details'),function(d){var k=dKey(d);if(k in UI_OPEN&&d.open!==UI_OPEN[k])d.open=UI_OPEN[k]})}
document.addEventListener('toggle',function(e){var d=e.target;if(d&&d.tagName==='DETAILS')UI_OPEN[dKey(d)]=d.open},true);
new MutationObserver(function(){requestAnimationFrame(function(){applyOpen()})}).observe(document.body,{childList:true,subtree:true});
function keepUI(name){var f=window[name];if(typeof f!=='function')return;window[name]=function(){
 var y=window.scrollY,sc=[].slice.call(document.querySelectorAll('[id]')).filter(function(e){return e.scrollTop>0}).map(function(e){return[e.id,e.scrollTop]}),
  qs=[].slice.call(document.querySelectorAll('input[type=search],input[id$=_q]')).map(function(i){return[i.id,i.value,i===document.activeElement,i.selectionStart]});
 var r=f.apply(this,arguments);applyOpen();
 qs.forEach(function(q){var i=q[0]&&document.getElementById(q[0]);if(i&&i.value!==q[1]){i.value=q[1];if(i.oninput)i.oninput();else i.dispatchEvent(new Event('input',{bubbles:true}))}if(i&&q[2]){i.focus();try{i.setSelectionRange(q[3],q[3])}catch(e){}}});
 sc.forEach(function(p){var e=document.getElementById(p[0]);if(e)e.scrollTop=p[1]});if(Math.abs(window.scrollY-y)>2)window.scrollTo(0,y);return r}}
['renderAdm','renderMe','renderA','renderP','renderT','renderO','renderNet','renderCompo','renderRank'].forEach(keepUI);
