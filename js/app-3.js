$('v_acad').addEventListener('input',function(e){if(e.target.id!=='a_q')return;var q=norm(e.target.value);[].forEach.call(document.querySelectorAll('#v_acad .ai'),function(b){b.style.display=!q||b.dataset.n.indexOf(q)>=0?'':'none'})});
$('v_acad').addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!ME)return;var x=aSel?aGet(aSel):null,who=pById(aWho),mid=function(a){return x&&x.modules.filter(function(m){return m.id===+b.dataset[a]})[0]};
 if(b.dataset.as){aSel=b.dataset.as;aAdd=false;renderA();return}
 if(b.dataset.aw){aWho=+b.dataset.aw;renderA();return}
 if(b.id==='a_nb'&&ADMIN){var v=$('a_n').value.trim().replace(/\s+/g,' ');if(!v)return;var ex=findSk(v)||(v.charAt(0).toUpperCase()+v.slice(1));if(!findSk(ex)){catalog.push(ex);catalog.sort(function(a,c){return a.localeCompare(c,'fr')});storeCat()}aSel=ex;aAdd=true;renderA();return}
 if(b.id==='a_add'){aAdd=true;renderA();var i=$('a_mn');if(i)i.focus();return}
 if(b.id==='a_no'){aAdd=false;renderA();return}
 if(b.dataset.ap){$('a_mp').value=b.dataset.ap;return}
 if(b.id==='a_ok'){var nm=$('a_mn').value.trim().replace(/\s+/g,' '),pt=parseInt($('a_mp').value,10),m=$('a_msg');
  if(!nm||!(pt>=1)){m.hidden=false;m.textContent='Un nom et un barème (au moins 1 point) sont nécessaires.';return}
  var by=+$('a_mb').value,id=Date.now(),nmS=x?x.name:aSel,mv={id:id,skill:nmS,nom:nm,pts:Math.min(500,pt),by:by,at:Date.now()};
  if(ADMIN){put('mod:'+id,mv);if($('a_md').checked)put('acq:'+id+':'+by,{mid:id,pid:by,st:'valid',at:Date.now()});aAdd=false;rebuild();renderA();toast('« '+nm+' » ajouté : +'+mv.pts+' pts');return}
  mv.pending=true;aAdd=false;sendReq('mod:'+id,mv,'Module « '+nm+' » proposé (en attente du coordinateur)');return}
 if(b.dataset.at){var m2=mid('at');if(!m2||!who)return;var k='acq:'+m2.id+':'+who.id,me=myP();
  if(ADMIN){if(m2.done[who.id])delDoc(k,'Acquis retiré');else{writeDoc(k,{mid:m2.id,pid:who.id,st:'valid',at:Date.now()},who.nom.split(' ')[0]+' : +'+m2.pts+' pts en '+x.name+' enregistrés')}}
  else if(me&&me.id===who.id&&!m2.done[who.id]){if(m2.req[who.id])rem(k);else{sendReq(k,{mid:m2.id,pid:who.id,st:'requested',at:Date.now()},'Acquis')}}
  rebuild();renderA();return}
 if(b.dataset.ae&&ADMIN){var m3=mid('ae');if(!m3)return;askName('Barème de « '+m3.nom+' »','Points',function(v){var n=parseInt(v,10),o=CACHE['mod:'+m3.id];if(n>=1&&o){put('mod:'+m3.id,Object.assign({},o.v,{pts:Math.min(500,n)}));rebuild()}renderA()});$('m2i').value=m3.pts;$('m2i').select();return}
 if(b.dataset.ad&&ADMIN){var m4=mid('ad');if(!m4)return;if(confirm('Supprimer le module « '+m4.nom+' » ? Les points associés seront retirés.')){rem('mod:'+m4.id);Object.keys(CACHE).forEach(function(k){if(k.indexOf('acq:'+m4.id+':')===0)rem(k)});rebuild();renderA()}}});
var DEF_CFG={url:'https://pebzlmiiudghpmafeybc.supabase.co',key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBlYnpsbWlpdWRnaHBtYWZleWJjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzNDI1OTgsImV4cCI6MjExMTkxODU5OH0.dTMhFC6-mQca65ddBDO16UAAMOwc5jC_JyJ3P4rhm3w'};
var CACHE={},ME=null,ADMIN=false,snapJ={},curView='overview',nCh=null,USERS=[],rt0=null,draft='';
function sj(v){return JSON.stringify(v,function(k,x){if(x&&typeof x==='object'&&!Array.isArray(x)){var o={};Object.keys(x).sort().forEach(function(z){o[z]=x[z]});return o}return x})}
function hsh(t){if(!window.crypto||!crypto.subtle)return Promise.resolve(btoa(unescape(encodeURIComponent(t))));return crypto.subtle.digest('SHA-256',new TextEncoder().encode('squad:'+t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('')})}
function pseudo(id,on){id=String(id).trim().toLowerCase();if(id.indexOf('@')>0)return id;var d=id.replace(/\D/g,'');return d.length>=8?(on?'squad.tel+'+d+'@gmail.com':'tel'+d+'@phone.squadapp.example.com'):null}
function badId(){return new Error('Entrez un email valide ou un numéro de téléphone (8 chiffres min.).')}
var LDB={U:function(){return JSON.parse(localStorage.getItem('sq_u')||'[]')},SU:function(a){localStorage.setItem('sq_u',JSON.stringify(a))},D:function(){return JSON.parse(localStorage.getItem('sq_docs')||'{}')},
 pub:function(n){return{uid:n.uid,ident:n.ident,nom:n.nom,role:n.role,approved:n.approved,reset:!!n.reset}},
 signUp:async function(id,pw,nom){var e=pseudo(id);if(!e)throw badId();var u=this.U();if(u.some(function(x){return x.e===e}))throw new Error('Ce compte existe déjà.');
  var n={uid:'u'+Date.now()+Math.random().toString(36).slice(2,6),e:e,ident:id.trim(),nom:nom,h:await hsh(pw),role:u.length?'member':'admin',approved:!u.length};u.push(n);this.SU(u);sessionStorage.setItem('sq_sess',n.uid);return this.pub(n)},
 signIn:async function(id,pw){var e=pseudo(id),h=await hsh(pw),n=this.U().filter(function(x){return x.e===e&&x.h===h})[0];if(!n)throw new Error('Identifiant ou mot de passe incorrect.');sessionStorage.setItem('sq_sess',n.uid);return this.pub(n)},
 restore:async function(){var me=this,n=this.U().filter(function(x){return x.uid===sessionStorage.getItem('sq_sess')})[0];return n?me.pub(n):null},
 signOut:async function(){sessionStorage.removeItem('sq_sess')},
 load:async function(){var d=this.D();return Object.keys(d).map(function(k){return{key:k,v:d[k].v,o:d[k].o}})},
 put:async function(k,v){var d=this.D();d[k]={v:v,o:(d[k]&&d[k].o)||ME.uid};localStorage.setItem('sq_docs',JSON.stringify(d))},
 assign:async function(k,v,uid){var d=this.D();d[k]={v:v,o:uid};localStorage.setItem('sq_docs',JSON.stringify(d))},
 del:async function(k){var d=this.D();delete d[k];localStorage.setItem('sq_docs',JSON.stringify(d))},
 users:async function(){var me=this;return this.U().map(function(n){return me.pub(n)})},
 setUser:async function(uid,p){var u=this.U();u.forEach(function(x){if(x.uid===uid)Object.assign(x,p)});this.SU(u)},
 requestReset:async function(id){var e=pseudo(id),u=this.U();u.forEach(function(x){if(x.e===e)x.reset=true});this.SU(u)},
 resetPw:async function(uid,pw){var h=await hsh(pw),u=this.U();u.forEach(function(x){if(x.uid===uid){x.h=h;x.reset=false}});this.SU(u)},
 changePw:async function(pw){var h=await hsh(pw),u=this.U();u.forEach(function(x){if(x.uid===ME.uid){x.h=h;x.reset=false}});this.SU(u)},
 on:function(cb){window.addEventListener('storage',function(e){if(e.key!=='sq_docs')return;var o=JSON.parse(e.oldValue||'{}'),n=JSON.parse(e.newValue||'{}');
  Object.keys(n).forEach(function(k){if(sj(n[k])!==sj(o[k]))cb({key:k,v:n[k].v,o:n[k].o})});Object.keys(o).forEach(function(k){if(!(k in n))cb({key:k,v:null})})})}};
var SDB={sb:null,init:async function(c){var get=function(src){return new Promise(function(ok,ko){var t=document.createElement('script');t.crossOrigin='anonymous';t.src=src;var fail=function(){t.remove();ko(new Error('Chargement impossible'))},w=setTimeout(fail,9000);t.onload=function(){clearTimeout(w);ok()};t.onerror=function(){clearTimeout(w);fail()};document.head.appendChild(t)})},p='@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js';
  try{await get('supabase.min.js')}catch(e){try{await get('https://cdn.jsdelivr.net/npm/'+p)}catch(e2){await get('https://unpkg.com/'+p)}}this.sb=supabase.createClient(c.url,c.key)},
 pr:function(p){return{uid:p.uid,ident:p.ident,nom:p.nom,role:p.role,approved:p.approved,reset:!!p.reset_requested,c:p.created_at||''}},
 prof:async function(u){var q=function(sb){return sb.from('profiles').select('*').eq('uid',u.id).maybeSingle()},r=await q(this.sb);
  if(r.error&&/permission|42501/i.test((r.error.code||'')+' '+r.error.message))throw new Error('Permission refusée sur la table « profiles » : exécutez le script SQL à jour (il contient maintenant les GRANT), puis réessayez.');
  if(!r.data){await this.sb.rpc('ensure_profile');r=await q(this.sb)}
  if(!r.data)throw new Error('Profil introuvable'+(r.error?' ('+r.error.message+')':'')+' : relancez le script SQL à jour (SQL Editor → Run), puis réessayez.');return this.pr(r.data)},
 signUp:async function(id,pw,nom){var e=pseudo(id,1);if(!e)throw badId();var r=await this.sb.auth.signUp({email:e,password:pw,options:{data:{nom:nom,ident:id.trim()}}});if(r.error)throw r.error;if(!r.data.session)throw new Error('Désactivez « Confirm email » dans Supabase (Authentication → Providers → Email).');return this.prof(r.data.user)},
 signIn:async function(id,pw){var r=await this.sb.auth.signInWithPassword({email:pseudo(id,1)||'',password:pw});if(r.error)throw new Error('Identifiant ou mot de passe incorrect.');return this.prof(r.data.user)},
 restore:async function(){var r=await this.sb.auth.getSession();return r.data.session?this.prof(r.data.session.user):null},
 signOut:async function(){await this.sb.auth.signOut()},
 load:async function(){var sb=this.sb,C=null,old={},url='./__docs_'+ME.uid,col='key,owner,updated_at';
  try{C=await caches.open('sq-data');var h=await C.match(url);if(h)old=await h.json()}catch(e){}
  var both=await Promise.all([sb.from('docs').select(col).not('key','like','msg:%'),sb.from('docs').select(col).like('key','msg:%').order('key',{ascending:false}).limit(400)]),r1=both[0],r2=both[1];
  this.ok=!(r1.error||r2.error);if(!this.ok)return Object.keys(old).map(function(k){return{key:k,v:old[k].v,o:old[k].o}});
  var list=r1.data.concat(r2.data),me=this;me.seen={};me.since=me.since||'1970-01-01';list.forEach(function(d){me.seen[d.key]=d.updated_at;if(d.updated_at>me.since)me.since=d.updated_at});var need=list.filter(function(d){return !old[d.key]||old[d.key].t!==d.updated_at}).map(function(d){return d.key}),got={},now={};
  var fr=await fetchDocs(sb,need);Object.keys(fr.got).forEach(function(k){got[k]=fr.got[k].v});me.retry=(me.retry||[]).concat(fr.failed);
  list.forEach(function(d){if(d.key in got)now[d.key]={t:d.updated_at,v:got[d.key],o:d.owner};else if(old[d.key])now[d.key]={t:old[d.key].t,v:old[d.key].v,o:d.owner}});
  try{if(C)await C.put(url,new Response(JSON.stringify(now)))}catch(e){}
  return Object.keys(now).map(function(k){return{key:k,v:now[k].v,o:now[k].o}})},
 put:async function(k,v){if(this.nk===k){this.nk=null;var r0=await this.sb.from('docs').insert({key:k,value:v,owner:ME.uid});if(!r0.error)return;if(r0.error.code!=='23505'){this.bad=k,this.err=r0.error,console.warn('sync',r0.error.message);return}}var u=await this.sb.from('docs').update({value:v}).eq('key',k).select('key');if(u.error){this.bad=k,this.err=u.error,console.warn('sync',u.error.message);return}if(u.data&&u.data.length)return;
  var r=await this.sb.from('docs').insert({key:k,value:v,owner:ME.uid});if(r.error)this.bad=k,this.err=r.error,console.warn('sync',r.error.message)},
 assign:async function(k,v,uid){var r=await this.sb.from('docs').update({value:v,owner:uid}).eq('key',k);if(r.error)throw r.error},
 del:async function(k){await this.sb.from('docs').delete().eq('key',k)},
 users:async function(){var me=this,r=await this.sb.from('profiles').select('*');return(r.data||[]).map(function(p){return me.pr(p)})},
 setUser:async function(uid,p){await this.sb.from('profiles').update(p).eq('uid',uid)},
 requestReset:async function(id){await this.sb.rpc('request_reset',{p_ident:id})},
 resetPw:async function(uid,pw){var r=await this.sb.rpc('admin_set_password',{target:uid,newpw:pw});if(r.error)throw new Error('Réinitialisation impossible : relancez le script SQL à jour dans Supabase.')},
 changePw:async function(pw){var r=await this.sb.auth.updateUser({password:pw});if(r.error)throw r.error},
 on:function(cb){this.sb.channel('docs').on('postgres_changes',{event:'*',schema:'public',table:'docs'},function(x){if(x.eventType==='DELETE')cb({key:x.old.key,v:null});else if(!beat(x.new.key))cb({key:x.new.key,v:x.new.value,o:x.new.owner})}).subscribe(function(st){SDB.live=st==='SUBSCRIBED'})}};
var sbOut=SDB.signOut;SDB.signOut=async function(){try{await caches.delete('sq-data')}catch(e){}return sbOut.apply(this,arguments)};
var DB;
var DEAD={on:function(){},restore:async function(){return null},signOut:async function(){},signIn:async function(){throw new Error('Serveur injoignable : rechargez la page.')},signUp:async function(){throw new Error('Serveur injoignable : rechargez la page.')},requestReset:async function(){throw new Error('Serveur injoignable : rechargez la page.')}};
DB=/[?&]demo=1/.test(location.search)?LDB:DEAD;
function isAdm(p){return !!p&&!!p.uid&&USERS.some(function(u){return u.uid===p.uid&&u.role==='admin'&&u.approved})}
function bdg(p){return isAdm(p)?'<span class="adb">COORDINATEUR</span>':(p&&p.uid?supBadge(p.uid):'')}
function canEdit(p){return !!ME&&(p.uid===ME.uid||(ADMIN&&!p.uid))}
function myP(){return ME?people.filter(function(p){return p.uid===ME.uid})[0]:null}
function put(k,v){CACHE[k]={v:v,o:ME.uid};snapJ[k]=sj(v);DB.put(k,v)}
function rem(k){delete CACHE[k];delete snapJ[k];DB.del(k)}
function pj(p){var c=JSON.parse(JSON.stringify(p));c.sk=(c.sk||[]).filter(function(z){return !z.a});if(c.pv&&PHC[c.id]&&c.photo===PHC[c.id].d)c.photo='';return c}
function pushDoc(k,v){if(!ME||!ME.approved)return;if(snapJ[k]===sj(v))return;put(k,JSON.parse(JSON.stringify(v)))}
function sjn(v){var c=JSON.parse(JSON.stringify(v));delete c.ut;return sj(c)}
async function verifyPerson(k){if(!SDB||!SDB.sb||!CACHE[k])return;var r=await SDB.sb.from('docs').select('value').eq('key',k).limit(1);
 if(r.error||!r.data||!r.data[0]){stat('❌ Fiche introuvable sur le serveur ('+k+')',1);return}
 var sv=r.data[0].value||{},lv=CACHE[k].v;if((sv.pv||0)!==(lv.pv||0)||sv.nom!==lv.nom)stat('❌ Votre modification n’est pas enregistrée sur le serveur (fiche '+k.slice(7)+')',1);else stat('✅ Fiche enregistrée sur le serveur',0)}
function pushPerson(p){var k='person:'+p.id,v=pj(p),o=CACHE[k];
 if(p.photo&&/^data:/.test(p.photo)&&!(PHC[p.id]&&PHC[p.id].d===p.photo)&&!avFail[p.id])avPublish(p);
 if(!p.photo&&p.pv&&PHC[p.id]&&PHC[p.id].v>=p.pv)v.pv=0;
 if(o&&sjn(o.v)===sjn(v))return;var ch=!o||(o.v.pv||0)!==(v.pv||0)||o.v.nom!==v.nom;v.ut=Date.now();pushDoc(k,v);
 if(ch&&SDB&&SDB.sb)setTimeout(function(){verifyPerson(k).catch(function(){})},2500)}
function pushPeople(){if(!ME||!ME.approved)return;var seen={};Object.keys(dupOf).forEach(function(i){seen['person:'+i]=1});people.forEach(function(p){seen['person:'+p.id]=1;if(canEdit(p))pushPerson(p)});
 if(ADMIN)Object.keys(CACHE).forEach(function(k){if(k.indexOf('person:')===0&&!seen[k])rem(k)})}
(function(){var o1=store,o2=saveT,o3=saveP,o4=storeCat,o5=saveComps;
 store=function(){o1();pushPeople()};saveT=function(){o2();if(ADMIN)pushDoc('teams',teams)};saveP=function(){o3();if(ADMIN)pushDoc('projects',projects)};
 storeCat=function(){o4();if(ADMIN)pushDoc('catalog',catalog)};saveComps=function(){var r=o5();if(ADMIN)pushDoc('comps',comps);return r};
 var op=openPoste;openPoste=function(id){if(ADMIN)op(id)};var of=openForm;openForm=function(p){if(p&&!canEdit(p)){showProfile(p.id);return}of(p)}})();
function clone(v){return JSON.parse(JSON.stringify(v))}
function rebuild(){var P=[],T=null,PR=null,CT=null,CP=null,mods=[],acq=[];
 Object.keys(CACHE).forEach(function(k){var v=CACHE[k].v;if(k.indexOf('person:')===0)P.push(clone(v));else if(k==='teams')T=v;else if(k==='projects')PR=v;else if(k==='catalog')CT=v;else if(k==='comps')CP=v;else if(k.indexOf('mod:')===0){if(!v.pending)mods.push(v)}else if(k.indexOf('acq:')===0)acq.push(v)});
 P.sort(function(a,b){return a.id-b.id});dupOf={};var by={};P.forEach(function(p){if(p.uid)(by[p.uid]=by[p.uid]||[]).push(p)});
 Object.keys(by).forEach(function(u){var l=by[u];if(l.length<2)return;var c=l.slice().sort(function(a,b){return (b.ut||0)-(a.ut||0)||((b.photo?1:0)-(a.photo?1:0))||a.id-b.id})[0];l.forEach(function(p){if(p===c)return;dupOf[p.id]=c.id;
  Object.keys(p).forEach(function(f){if(f==='id'||f==='uid'||f==='sk')return;var e=c[f];if(e===undefined||e===null||e===''||(Array.isArray(e)&&!e.length))c[f]=p[f]});
  (p.sk||[]).forEach(function(z){var m=(c.sk=c.sk||[]).filter(function(y){return norm(y.n)===norm(z.n)})[0];if(!m)c.sk.push(z);else if(z.l>m.l)m.l=z.l})})});
 people=P.filter(function(p){return !dupOf[p.id]});teams=T?clone(T):[];projects=PR?clone(PR):[];catalog=CT?clone(CT):[];comps=CP?clone(CP):[];
 if(!teams.some(function(t){return t.id===selT}))selT=teams[0]?teams[0].id:null;if(!projects.some(function(p){return p.id===selP}))selP=projects[0]?projects[0].id:null;
 acad={skills:{},log:[]};mods.sort(function(a,b){return a.at-b.at}).forEach(function(m){aGet(m.skill,true).modules.push({id:m.id,nom:m.nom,pts:m.pts,by:m.by,at:m.at,d:m.d||'',bl:m.bl||[],tr:m.tr||null,done:{},req:{}})});
 var L=[],nm=function(id){var p=pById(id);return p?p.nom:'Quelqu’un'};
 mods.forEach(function(m){L.push({at:m.at,t:nm(m.by)+' a ajouté « '+m.nom+' » à '+m.skill+' (+'+m.pts+' pts)'})});
 acq.forEach(function(a){var f=findMod(a.mid);if(!f)return;if(a.st==='valid'){f.m.done[dupOf[a.pid]||a.pid]=a.at;L.push({at:a.at,t:nm(a.pid)+' a validé « '+f.m.nom+' » (+'+f.m.pts+' pts en '+f.x.name+')'})}else{f.m.req[dupOf[a.pid]||a.pid]=a.at;L.push({at:a.at,t:nm(a.pid)+' demande la validation de « '+f.m.nom+' »'})}});
 acad.log=L.sort(function(a,b){return b.at-a.at}).slice(0,60);aApply();
 Object.keys(CACHE).forEach(function(k){snapJ[k]=sj(CACHE[k].v)});try{render()}catch(e){}}
function aApply(){Object.keys(acad.skills).forEach(function(k){var x=acad.skills[k];people.forEach(function(p){var e=Math.min(999,aEarn(x,p.id)),en=(p.sk=p.sk||[]).filter(function(z){return norm(z.n)===k})[0];if(e>0){if(!en)p.sk.push({n:x.name,l:e,a:1});else en.l=e}})})}
function findMod(mid){var ks=Object.keys(acad.skills);for(var i=0;i<ks.length;i++){var x=acad.skills[ks[i]],m=x.modules.filter(function(z){return z.id===+mid})[0];if(m)return{m:m,x:x}}return null}
function totalPts(pid){return Object.keys(acad.skills).reduce(function(a,k){return a+aEarn(acad.skills[k],pid)},0)}
function rankList(){return people.map(function(p){return{p:p,e:totalPts(p.id)}}).sort(function(a,b){return b.e-a.e||a.p.nom.localeCompare(b.p.nom,'fr')})}
function gRank(pid){var l=rankList(),i=l.map(function(r){return r.p.id}).indexOf(pid);return{r:i+1,n:l.length,pts:i<0?0:l[i].e}}
function refreshAll(){rebuild();setView(curView)}
function ptsBtn(m){return ADMIN?'<button class="pts" data-ae="'+m.id+'" title="Modifier le barème">+'+m.pts+' pts</button><button class="rm" data-ad="'+m.id+'" aria-label="Supprimer">×</button>':'<span class="pts">+'+m.pts+' pts</span>'}
function nodeBtns(m,who,dn){var pn=!!(m.req&&m.req[who.id]),me=myP(),mine=me&&me.id===who.id,f=esc(who.nom.split(' ')[0]);
 if(ADMIN)return dn?'<button class="nv" data-at="'+m.id+'">Acquis · retirer</button>':pn?'<button class="nv" data-rv="'+m.id+':'+who.id+'">✓ Valider la demande</button> <button class="nv" data-rr="'+m.id+':'+who.id+'">Refuser</button>':'<button class="nv" data-at="'+m.id+'">Valider pour '+f+'</button>';
 if(!mine)return '';return dn?'<span class="tag">✓ Validé</span>':pn?'<button class="nv" data-at="'+m.id+'">⏳ Demande envoyée · annuler</button>':'<button class="nv" data-at="'+m.id+'">Demander la validation</button>'}
function pendHTML(){if(!ADMIN)return '';var a=[];Object.keys(acad.skills).forEach(function(k){var x=acad.skills[k];x.modules.forEach(function(m){Object.keys(m.req||{}).forEach(function(pid){var p=pById(+pid);if(p)a.push({x:x,m:m,p:p})})})});
 return '<h4>Demandes de validation ('+a.length+')</h4>'+(a.length?a.map(function(r){var k=r.m.id+':'+r.p.id;return '<div class="lg"><b>'+esc(r.p.nom)+'</b> · '+esc(r.m.nom)+' <small>('+esc(r.x.name)+' · +'+r.m.pts+')</small><div class="ca"><button class="btn sm" data-rv="'+k+'">Valider</button><button class="ghost sm" data-rr="'+k+'">Refuser</button></div></div>'}).join(''):'<div class="tag">Aucune demande.</div>')}
document.addEventListener('click',function(e){var b=e.target.closest('[data-rv],[data-rr],[data-rq]');if(!b||!ME)return;
 if(b.dataset.rq){var me=myP();if(me){sendReq('acq:'+b.dataset.rq+':'+me.id,{mid:+b.dataset.rq,pid:me.id,st:'requested',at:Date.now()},'Acquis')}}
 else if(ADMIN){var a=(b.dataset.rv||b.dataset.rr).split(':'),k='acq:'+a[0]+':'+a[1];var c0=CACHE[k];if(b.dataset.rv)writeDoc(k,Object.assign({},c0?c0.v:{},{mid:+a[0],pid:+a[1],st:'valid',at:Date.now()}),'Acquis validé',function(){if(c0)logDec(k,c0,'valid')});else delDoc(k,'Demande refusée',function(){if(c0)logDec(k,c0,'no')})}
 refreshAll()});
function showProfile(pid){var p=pById(pid);if(!p)return;var priv=ADMIN||(ME&&p.uid===ME.uid),rk=gRank(pid),sk=(p.sk||[]).slice().sort(function(a,b){return b.l-a.l});
 showDr('<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd"><div class="awi" style="width:96px;height:96px;margin:0 auto 10px">'+av(p)+'</div><h2>'+esc(p.nom)+bdg(p)+'</h2><div class="tag">'+esc(p.tag||'')+'</div><div class="tag">Rang #'+rk.r+' sur '+rk.n+' · '+rk.pts+' pts</div></div>'
 +'<div class="sec"><h4>Infos</h4><div class="tag">'+([p.age?p.age+' ans':'',p.genre||'',p.sit||''].filter(Boolean).map(esc).join(' · ')||'—')+'</div>'+'<div class="tag">'+[p.tel?'<a href="tel:'+esc(String(p.tel).replace(/[^\d+]/g,''))+'">'+esc(p.tel)+'</a>':'',p.email?'<a href="mailto:'+esc(p.email)+'">'+esc(p.email)+'</a>':'',priv&&p.adr?esc(p.adr):''].filter(Boolean).join(' · ')+'</div>'+'</div>'
 +'<div class="sec"><h4>Skills</h4>'+(sk.length?sk.map(function(z){return '<div class="rk"><div><b>'+esc(z.n)+'</b></div><span class="lv">'+z.l+' pts</span></div>'}).join(''):'<div class="tag">Aucun skill pour l’instant.</div>')+'</div>'
 +'<div class="mds">'+(canEdit(p)?'<button class="btn sm" id="pf_e">Modifier</button>':'')+(p.uid&&ME&&p.uid!==ME.uid?'<button class="btn sm" id="pf_m">💬 Message</button>':'')+'<button class="ghost sm" id="pf_a">🎓 Académie</button></div>');if($('pf_m'))$('pf_m').onclick=function(){closeAll();openDM(p.uid)};
 if($('pf_e'))$('pf_e').onclick=function(){closeAll();openForm(p)};$('pf_a').onclick=function(){closeAll();aWho=p.id;setView('academy')}}
var room=null,seen={},rec=null,replyTo=null,T0=document.title,popK='',EMO={'😀':'😀 😁 😂 🤣 😊 😍 😘 😎 🤩 🥳 😅 😉 🙂 🤔 😴 😢 😭 😡 🤯 🥺 😱 🤗 😇 🙄 😬 🤪 😋 😜 🫡 😏 🤭','👍':'👍 👎 👏 🙌 🙏 💪 👌 ✌️ 🤝 👋 ☝️ 🤞 🫶 ❤️ 🧡 💛 💚 💙 💜 🖤 💔 🔥 ✨ 🎉 💯 💖 💥 👀 🫂','📷':'📷 🎥 🎬 🎧 🎤 🎸 🎹 💡 📌 📎 ✅ ❌ ⭐ 🏆 🥇 🎯 🚀 📅 ⏰ 📞 💻 📱 🎁 🔔 📝 📢 🎮 ⚽ 🎵 🎶','🍕':'🍕 🍔 🍟 ☕ 🍰 🍺 🍎 🍌 🌞 🌙 ⛅ 🌧️ 🌈 🐶 🐱 🌹 🍀 🌴 🏖️ ✈️ 🚗 🏠 🌍 ❄️ 🎄 🎂 🥂 🍿 🥤 🍫'},QR=['👍','❤️','😂','😮','😢','🙏'],IMGURL=/^(https:\/\/\S+\.(?:gif|png|jpe?g|webp)(?:\?\S*)?)$/i;
function chans(){return Object.keys(CACHE).filter(function(k){return k.indexOf('chan:')===0}).map(function(k){return CACHE[k].v}).sort(function(a,b){return (a.ord||0)-(b.ord||0)||a.id-b.id})}
function fmtT(t){var d=new Date(t),n=new Date(),h=d.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});return d.toDateString()===n.toDateString()?h:d.toLocaleDateString('fr-FR')+' '+h}
function seenKey(){return 'sq_seen_'+ME.uid}
function loadSeen(){var f=null;try{f=localStorage.getItem(seenKey())}catch(e){}seen=f?JSON.parse(f):{};if(!f){chans().forEach(function(c){seen[c.id]=lastAt(String(c.id))});dmRooms().forEach(function(r){seen[r]=lastAt(r)});saveSeen()}}
function saveSeen(){try{localStorage.setItem(seenKey(),JSON.stringify(seen))}catch(e){}}
function roomMsgs(r){var pre='msg:'+r+':';return Object.keys(CACHE).filter(function(k){return k.indexOf(pre)===0}).sort()}
function lastAt(r){var ks=roomMsgs(r);return ks.length?CACHE[ks[ks.length-1]].v.at:0}
function unread(r){var s0=seen[r]||0;return roomMsgs(r).filter(function(k){var v=CACHE[k].v;return v.at>s0&&v.uid!==ME.uid}).length}
function markSeen(r){if(!r)return;var a=lastAt(r);if(a>(seen[r]||0)){seen[r]=a;saveSeen()}}
function dmId(a,b){return 'dm_'+[a,b].sort().join('_')}
function dmPeer(r){var o=r.slice(3).split('_').filter(function(x){return x!==ME.uid})[0];return people.filter(function(p){return p.uid===o})[0]||null}
function dmRooms(){var set={};Object.keys(CACHE).forEach(function(k){var m=k.match(/^msg:(dm_[^:]+):/);if(m&&m[1].indexOf(ME.uid)>=0)set[m[1]]=1});if(room&&room.indexOf('dm_')===0)set[room]=1;return Object.keys(set).sort(function(a,b){return lastAt(b)-lastAt(a)})}
function updBadges(){var n=0;chans().forEach(function(c){n+=unread(String(c.id))});dmRooms().forEach(function(r){n+=unread(r)});var b=$('nb_net');if(b)b.textContent=n?(n>99?'99+':n):'';document.title=(n?'('+n+') ':'')+T0}
function beep(){try{var a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=880;g.gain.value=.05;o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.12)}catch(e){}}
function badge(n){return n?'<i class="bdn">'+(n>99?'99+':n)+'</i>':''}
function renderRail(){var el=$('n_rail');if(!el)return;
 var rn=ME&&ADMIN?recs().filter(function(r){return r.v.st==='requested'}).length:0;var h='<div class="ri'+(room==='compo'?' on':'')+'" data-r="compo"><span>🎬</span>Compositions'+(rn?'<i class="pdn">'+rn+'</i>':'')+'</div><h5>SALONS'+(ADMIN?'<button id="n_add" title="Nouveau salon">＋</button>':'')+'</h5>'+chans().map(function(c){var id=String(c.id),n=unread(id);return '<div class="ri'+(id===room?' on':'')+(n?' un':'')+'" data-r="'+id+'"><span>#</span>'+esc(c.nom)+badge(n)+(ADMIN?'<span class="ca2"><span data-chr="'+c.id+'" title="Renommer">✎</span><span data-chd="'+c.id+'" title="Supprimer">✕</span></span>':'')+'</div>'}).join('')
 +'<h5>MESSAGES PRIVÉS<button id="n_dm" title="Nouveau message privé">＋</button></h5>'+(dmRooms().map(function(r){var p=dmPeer(r),n=unread(r);return '<div class="ri'+(r===room?' on':'')+(n?' un':'')+'" data-r="'+r+'"><span class="awi" data-on="'+(p?p.id:'')+'">'+(p?av(p):'?')+'</span>'+esc(p?p.nom:'Membre')+badge(n)+'</div>'}).join('')||'<div class="tag" style="padding:4px 9px">Aucune conversation</div>');
 el.innerHTML=h;updBadges()}
function fmtTxt(t){return esc(t).replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')}
function safeSrc(u){return /^(data:(image|audio)\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*;base64,|https:\/\/)/i.test(u||'')?esc(u):''}
function reacts(k){var m={};Object.keys(CACHE).forEach(function(x){if(x.indexOf('rx:'+k+':')===0){var v=CACHE[x].v;(m[v.e]=m[v.e]||[]).push(v.uid)}});return m}
function msgHTML(k,v,cont){var p=pById(v.pid),rx=reacts(k),ad=isAdm(p),src=safeSrc(v.d||MED[k]||''),tap=!src&&(v.m||v.u);
 return '<div class="m'+(Date.now()-BORN[k]<500?' pp':'')+(PEND[k]?' up':'')+(cont?' c':' first')+(ad?' adm':'')+(ME&&v.uid===ME.uid?' mine':'')+'" data-k="'+esc(k)+'">'+(cont?'':'<span class="awi" data-pf="'+v.pid+'">'+(p?av(p):'?')+'</span>')+'<div style="min-width:0">'+(cont?'':'<div class="hd2"><b data-pf="'+v.pid+'">'+esc(p?p.nom:v.nom)+'</b>'+bdg(p)+'<small>'+fmtT(v.at)+'</small></div>')
  +(v.rp?'<div class="qt"><b>'+esc(v.rp.n)+'</b> '+esc(v.rp.t)+'</div>':'')+(tap?'<button class="tap" data-med="'+esc(k)+'">'+(v.t==='aud'?'🎤 Vocal':'🖼️ '+(v.t==='gif'?'GIF':'Image'))+(v.m?' · '+v.m+' Ko':'')+' · toucher pour voir</button>':'')+((v.t==='img'||v.t==='gif')&&src?'<img class="mimg" src="'+src+'" alt="" loading="lazy">':'')+(v.t==='aud'&&src?'<audio controls preload="none" src="'+src+'"></audio>':'')+(v.txt?'<div class="tx">'+fmtTxt(v.txt)+'</div>':'')
  +'<div class="rxs">'+Object.keys(rx).map(function(e){return '<button class="rxc'+(rx[e].indexOf(ME.uid)>=0?' on':'')+'" data-rx="'+e+'" data-k="'+esc(k)+'">'+e+' '+rx[e].length+'</button>'}).join('')+'</div></div>'
  +'<div class="mt"><button class="ib" data-q="'+esc(k)+'" title="Réagir">😊</button><button class="ib" data-rp="'+esc(k)+'" title="Répondre">↩️</button>'+((ADMIN||v.uid===ME.uid)?'<button class="ib" data-md="'+esc(k)+'" title="Supprimer">🗑️</button>':'')+'</div></div>'}
function renderMsgs(){var c=$('n_msgs');if(!c||!room)return;var cp=$('n_comp');if(room==='compo'){if(cp)cp.hidden=true;return renderCompo(c)}if(cp&&$('n_rc')&&$('n_rc').hidden)cp.hidden=false;var last=null,h='',ks=roomMsgs(room).slice(-200);
 var fresh=bornRoom!==room;bornRoom=room;ks.forEach(function(k){if(!(k in BORN))BORN[k]=fresh?0:Date.now();var v=CACHE[k].v,cont=last&&last.uid===v.uid&&v.at-last.at<3e5&&!v.rp;last=v;h+=msgHTML(k,v,cont)});
 var end=c.scrollHeight-c.scrollTop-c.clientHeight<120||!c.dataset.i;c.innerHTML=h||'<div class="tag" style="margin:auto;text-align:center">Aucun message.<br>Lancez la conversation !</div>';if(end){c.scrollTop=c.scrollHeight;c.dataset.i=1}}
function renderHead(){var el=$('n_head');if(!el)return;if(room==='compo'){el.innerHTML='<b>🎬 Compositions</b><small>Lecture seule</small>';return}var dm=room&&room.indexOf('dm_')===0,p=dm?dmPeer(room):null,c=chans().filter(function(x){return String(x.id)===room})[0];
 el.innerHTML=(dm?'<span class="awi">'+(p?av(p):'?')+'</span><b>'+esc(p?p.nom:'Membre')+'</b>':'<b># '+esc(c?c.nom:'—')+'</b>')+'<span class="sp"></span><button class="ib'+(window.Notification&&Notification.permission==='granted'?' on':'')+'" id="n_bell" title="Notifications">🔔</button>'}
function renderNet(){var el=$('v_net'),old=$('n_in'),dr=old?old.value:'';if(!ME)return;
 if(!room||(room!=='compo'&&room.indexOf('dm_')!==0&&!chans().some(function(c){return String(c.id)===room})))room=chans()[0]?String(chans()[0].id):null;
 el.innerHTML='<div class="cw"><aside id="n_me"></aside><aside class="rail" id="n_rail"></aside><section class="chat"><div class="chh" id="n_head"></div><div class="msgs" id="n_msgs"></div><div id="n_rp"></div>'
  +'<div class="comp" id="n_comp"><div class="pop" id="n_pop" hidden></div><button class="ib" data-c="att" title="Image">🖼️</button><button class="ib" data-c="emo" title="Emoji">😊</button><button class="ib" data-c="gif" title="GIF">🎞️</button><button class="ib" data-c="mic" title="Message vocal">🎤</button>'
  +'<textarea id="n_in" rows="1" maxlength="1500" placeholder="Écrire un message…"></textarea><button class="ib send" data-c="send" title="Envoyer">➤</button><input type="file" id="n_f" accept="image/*" hidden></div>'
  +'<div class="comp" id="n_rc" hidden><div class="rcb"><span class="dot"></span><b id="n_rt">0:00</b><span class="tag">Enregistrement…</span></div><button class="ib" data-c="rc" title="Annuler">🗑️</button><button class="ib send" data-c="rs" title="Envoyer">➤</button></div></section></div>';
 $('n_in').value=dr;meCard();renderRail();renderHead();renderMsgs();renderReply();markSeen(room);updBadges()}
function meCard(){var el=$('n_me'),p=myP();if(!el||!p)return;var rk=gRank(p.id),sk=(p.sk||[]).slice().sort(function(a,b){return b.l-a.l}).slice(0,4);
 el.innerHTML='<div class="awi" data-pf="'+p.id+'">'+av(p)+'</div><b class="mn">'+esc(p.nom)+'</b><div class="ml"><span>#'+rk.r+' / '+rk.n+'</span><b>'+rk.pts+' pts</b></div>'+sk.map(function(z){var mx=1;people.forEach(function(q){(q.sk||[]).forEach(function(y){if(y.n===z.n&&y.l>mx)mx=y.l})});return '<div class="ml"><span>'+esc(z.n)+'</span><span>'+z.l+'</span></div><i><u style="width:'+Math.min(100,z.l/mx*100)+'%"></u></i>'}).join('')}
var MED={},AUTO={};
function autoOn(){var m='';try{m=localStorage.getItem('sq_img')||''}catch(e){}if(m)return m==='1';var c=navigator.connection;
 if(c&&c.saveData)return false;if(c&&c.type)return c.type==='wifi'||c.type==='ethernet';return !/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)}
function autoMed(){if(!autoOn()||document.hidden)return;document.querySelectorAll('#n_msgs [data-med]').forEach(function(b){var k=b.dataset.med,m=CACHE[k]&&CACHE[k].v;if(!m||m.t==='aud'||AUTO[k])return;AUTO[k]=1;getMed(k).catch(function(){delete AUTO[k]})})}
function onBar(){var h=$('n_head');if(!h)return;var el=$('n_onl');if(!el){el=document.createElement('div');el.id='n_onl';h.parentNode.insertBefore(el,h.nextSibling)}
 var dm=room&&String(room).indexOf('dm_')===0,p=dm&&dmPeer(room),l=people.filter(function(q){return q.uid&&ME&&q.uid!==ME.uid&&ONL[q.uid]});
 var t=dm?(p&&p.uid&&ONL[p.uid]?'<b>●</b> En ligne':'○ Hors ligne'):(l.length?'<b>●</b> '+l.length+' en ligne : '+l.map(function(q){return esc(q.nom.split(' ')[0])}).join(', '):'○ Personne d’autre en ligne');
 var on=autoOn(),x='<span>'+t+'</span><button id="n_auto">🖼️ '+(on?'Images auto':'Images au toucher')+'</button>';if(el.dataset.x!==x){el.dataset.x=x;el.innerHTML=x}}
var msgs0=renderMsgs;renderMsgs=function(){msgs0();onBar();autoMed()};
$('v_net').addEventListener('click',function(e){if(!e.target.closest('#n_auto'))return;try{localStorage.setItem('sq_img',autoOn()?'0':'1')}catch(x){}AUTO={};renderMsgs()});
if(navigator.connection&&navigator.connection.addEventListener)navigator.connection.addEventListener('change',function(){if($('n_msgs'))renderMsgs()});
async function getMed(k){var m=CACHE[k]&&CACHE[k].v;if(!m)return;if(!m.m){MED[k]=m.u;return renderMsgs()}
 var url='./__med_'+encodeURIComponent(k),C=null,d='';try{C=await caches.open('sq-data');var h=await C.match(url);if(h)d=await h.text()}catch(e){}
 if(!d){var r=await SDB.sb.from('media').select('d').eq('key',k).maybeSingle();d=r.data&&r.data.d;if(!d){toast(r.error?'⚠️ Chargement impossible':'Média supprimé');return}try{if(C)await C.put(url,new Response(d))}catch(e){}}
 MED[k]=d;renderMsgs()}
$('v_net').addEventListener('click',function(e){var b=e.target.closest('[data-med]');if(!b)return;b.disabled=true;b.textContent='Chargement…';getMed(b.dataset.med).catch(function(){toast('⚠️ Chargement impossible');renderMsgs()})});
var PEND={},BORN={},bornRoom=null;
function renderReply(){var el=$('n_rp');if(el)el.innerHTML=replyTo?'<div class="rp">↩️ <b>'+esc(replyTo.n)+'</b> '+esc(replyTo.t)+'<button class="ib" data-c="rpx">✕</button></div>':''}
function openRoom(r){room=r;replyTo=null;$('n_msgs')&&($('n_msgs').dataset.i='');renderNet()}
function openDM(uid){room=dmId(ME.uid,uid);setView('net');renderNet()}
function recs(){return Object.keys(CACHE).filter(function(k){return k.indexOf('rec:')===0}).map(function(k){return{k:k,v:CACHE[k].v}}).sort(function(a,b){return b.v.at-a.v.at})}
function myRecKeys(){var pre='rec:'+ME.uid+':'+new Date().toISOString().slice(0,7)+':';return [1,2].map(function(n){return pre+n}).filter(function(k){return !CACHE[k]})}
function renderCompo(c){var me=myP(),free=myRecKeys().length,all=recs(),y=c.scrollTop;
 var st=function(v){return v.st==='valid'?'✅ Acceptée':v.st==='no'?'✕ Refusée':'⏳ En attente'};
 var list=(comps||[]).filter(function(o){return !o.event}).map(function(o){var nm=function(id){var q=pById(id);return q?q.nom:(o.personnes&&o.personnes[id]&&o.personnes[id].nom)||'?'},mine=function(id){return me&&(id===me.id||String(nm(id)).trim().toLowerCase()===me.nom.trim().toLowerCase())};
  return{o:o,nm:nm,mine:mine,in:(o.postes||[]).some(function(po){return (po.pers||[]).some(mine)})}}).sort(function(a,b){return b.in-a.in||b.o.id-a.o.id});
 var h=ADMIN?all.filter(function(r){return r.v.st==='requested'}).map(function(r){var q=pById(r.v.pid);return '<div class="cmp mine"><b>Réclamation de '+esc(q?q.nom:'Membre')+'</b><small>'+esc(r.v.cn)+'</small><p>'+esc(r.v.motif)+'</p><div><button class="btn sm" data-rok="'+r.k+'">✅ Accepter</button> <button class="ghost sm" data-rno="'+r.k+'">✕ Refuser</button></div></div>'}).join(''):'';
 h+=list.map(function(x){var own=all.filter(function(r){return r.k.indexOf('rec:'+ME.uid+':')===0&&r.v.comp===x.o.id});
  return '<div class="cmp'+(x.in?' mine':'')+'" data-comp="'+x.o.id+'"><h3>'+esc(x.o.nom)+(x.in?'<i class="pdn">VOUS Y ÊTES</i>':'')+'</h3>'+(x.o.postes||[]).map(function(po){return '<div class="cpl"><span>'+esc(po.nom)+'</span><div>'+((po.pers||[]).map(function(id){return '<b class="'+(x.mine(id)?'me':'')+'">'+esc(x.nm(id))+'</b>'}).join('')||'—')+'</div></div>'}).join('')
  +own.map(function(r){return '<small>Réclamation « '+esc(r.v.motif)+' » : <strong>'+st(r.v)+'</strong></small>'}).join('')
  +(x.in?'<button class="ghost sm" data-rec="'+x.o.id+'"'+(free?'':' disabled')+'>⚠️ Réclamation ('+free+' / 2 ce mois)</button>':'')+'</div>'}).join('')||'<div class="tag">Aucune composition publiée.</div>';
 c.innerHTML=h;c.scrollTop=y}
var gridC={},compoBase=renderCompo;renderCompo=function(c){compoBase(c);paintGrids(c)};
function paintGrids(c){[].forEach.call(c.querySelectorAll('[data-comp]'),function(card){
 var o=(comps||[]).filter(function(z){return String(z.id)===card.dataset.comp})[0];if(!o||!(o.postes||[]).length)return;
 var key=JSON.stringify(o)+JSON.stringify(Object.keys(o.personnes||{}).map(function(i){var p=pById(+i);return p?p.nom+(p.photo||'').length:''}));
 function show(url){if(!card.isConnected||card.querySelector('img.grd'))return;var im=new Image();im.className='grd';im.src=url;im.alt=o.nom;im.style.cssText='width:100%;border-radius:10px;cursor:zoom-in;display:block;margin:8px 0';
  im.onclick=function(){var z=document.createElement('div');z.style.cssText='position:fixed;inset:0;z-index:9999;background:#000e;overflow:auto';z.innerHTML='<img src="'+url+'" style="min-width:100%;max-width:none;width:900px;display:block">';z.onclick=function(){z.remove()};document.body.appendChild(z)};
  card.insertBefore(im,card.querySelector('h3').nextSibling);if((o.postes||[]).every(function(po){return (po.pers||[]).every(pById)}))[].forEach.call(card.querySelectorAll('.cpl'),function(l){l.style.display='none'})}
 if(gridC[key])return show(gridC[key]);
 exportCanvas(JSON.parse(JSON.stringify(o)),1).then(function(cv){show(gridC[key]=cv.toDataURL('image/jpeg',.85))}).catch(function(e){console.warn('grille',e)})})}
$('v_net').addEventListener('click',function(e){var b=e.target.closest('[data-rec],[data-rok],[data-rno]');if(!b)return;var d=b.dataset;
 if(d.rec){var o=comps.filter(function(x){return String(x.id)===d.rec})[0];if(o)askName('Réclamation : '+o.nom,'Motif',function(m){var k=myRecKeys()[0];m=String(m||'').trim();if(!k){toast('Limite de 2 réclamations ce mois');return}if(!m)return;put(k,{st:'requested',comp:o.id,cn:o.nom,pid:myP().id,motif:m.slice(0,200),at:Date.now()});toast('Réclamation envoyée au coordinateur');renderMsgs()});return}
 var k=d.rok||d.rno;if(!ADMIN||!CACHE[k])return;put(k,Object.assign({},CACHE[k].v,{st:d.rok?'valid':'no'}));renderRail();renderMsgs()});
var recSig=null;
setInterval(function(){if(!ME||!ME.approved)return;var r=recs(),sig=JSON.stringify([comps,r.map(function(x){return x.v})]);if(sig===recSig)return;
 if(recSig!==null){var old=JSON.parse(recSig)[1];if(ADMIN){if(r.length>old.length){toast('⚠️ Nouvelle réclamation');beep()}}else if(r.some(function(x){return x.v.st!=='requested'&&old.some(function(o){return o.at===x.v.at&&o.st==='requested'})})){toast('Réponse à votre réclamation dans Compositions');beep()}}
 recSig=sig;if(curView==='net'){renderRail();if(room==='compo')renderMsgs()}},3000);
function sendMsg(extra){if(room==='compo')return;var i=$('n_in'),t=(i?i.value:'').trim(),me=myP();if(!me||!room)return;if(!extra&&!t)return;
 var v=Object.assign({ch:room,uid:ME.uid,pid:me.id,nom:me.nom,at:Date.now(),t:'text',txt:t.slice(0,1500)},extra||{});
 if(!extra){var m=t.match(IMGURL);if(m){v.t='gif';v.u=m[1];v.txt=''}}
 if(replyTo){v.rp=replyTo;replyTo=null}
 if(JSON.stringify(v).length>420000){toast('Fichier trop lourd');return}
 var k='msg:'+room+':'+String(Date.now())+':'+Math.random().toString(36).slice(2,5);var send=function(){CACHE[k]={v:v,o:ME.uid};snapJ[k]=sj(v);PEND[k]=1;
 var end=function(ok){delete PEND[k];if(!ok||DB.bad===k){DB.bad=null;toast('⚠️ Envoi échoué')}renderMsgs()};DB.put(k,v).then(function(){end(true)},function(){end(false)});renderMsgs();renderRail()};
 if(v.d&&DB===SDB){busy(true);var keep=function(r){busy(false);if(r&&!r.error){MED[k]=v.d;v.m=Math.ceil(v.d.length/1024);delete v.d}send()};SDB.sb.from('media').insert({key:k,d:v.d,owner:ME.uid}).then(keep,function(){keep()})}else send();if(i){i.value='';i.style.height=''}popK='';var pp=$('n_pop');if(pp)pp.hidden=true;renderReply();renderMsgs();markSeen(room);renderRail()}
function allGreen(g,w,h){var d=g.getImageData(0,0,w,h).data,step=Math.max(1,Math.floor(w*h/400))*4;for(var i=0;i<d.length;i+=step)if(!(d[i]<8&&d[i+1]>247&&d[i+2]<8))return false;return true}
function shrinkImg(f,mx,q){return new Promise(function(ok,ko){var url=URL.createObjectURL(f),im=new Image(),bad=function(){URL.revokeObjectURL(url);ko(new Error('Photo mal lue par ce téléphone : essayez une capture d’écran de la photo'))};
 im.onload=async function(){try{var k=Math.min(1,mx/Math.max(im.width,im.height)),w=Math.max(1,Math.round(im.width*k)),h=Math.max(1,Math.round(im.height*k)),c=document.createElement('canvas');c.width=w;c.height=h;
   var g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,w,h);
   if(allGreen(g,w,h)){var bm=await createImageBitmap(f,{resizeWidth:w,resizeHeight:h});g.clearRect(0,0,w,h);g.drawImage(bm,0,0,w,h);bm.close();if(allGreen(g,w,h))return bad()}
   URL.revokeObjectURL(url);ok(c.toDataURL('image/jpeg',q))}catch(e){bad()}};
 im.onerror=function(){URL.revokeObjectURL(url);ko(new Error('Image illisible'))};im.src=url})}
function busy(on){var c=$('n_comp');if(c)c.classList.toggle('busy',on)}
function sendFile(f){var cap=($('n_in').value||'').trim();$('n_in').value='';
 if(f.type==='image/gif'){if(f.size>307200){toast('GIF trop lourd (300 Ko max)');return}var fr=new FileReader();fr.onload=function(){sendMsg({t:'gif',d:fr.result,txt:cap})};fr.readAsDataURL(f)}
 else busy(true),shrinkImg(f,720,.6).then(function(d){busy(false);sendMsg({t:'img',d:d,txt:cap})}).catch(function(e){busy(false);toast(e.message||'Image impossible')})}
function showRec(on){$('n_comp').hidden=on;$('n_rc').hidden=!on}
async function recStart(){try{var st=await navigator.mediaDevices.getUserMedia({audio:true}),mt=window.MediaRecorder&&MediaRecorder.isTypeSupported('audio/webm;codecs=opus')?'audio/webm;codecs=opus':'';
 rec={st:st,ch:[],t0:Date.now(),mr:new MediaRecorder(st,mt?{mimeType:mt,audioBitsPerSecond:20000}:{audioBitsPerSecond:20000})};var rr=rec;rec.mr.ondataavailable=function(e){rr.ch.push(e.data)};rec.mr.start();rec.iv=setInterval(function(){var q=Math.floor((Date.now()-rec.t0)/1000);$('n_rt').textContent=Math.floor(q/60)+':'+('0'+q%60).slice(-2);if(q>=45)recStop(true)},250);showRec(true)}catch(e){toast('Micro inaccessible (autorisez-le dans le navigateur)')}}
function recStop(send){if(!rec)return;var r=rec;rec=null;clearInterval(r.iv);r.mr.onstop=function(){r.st.getTracks().forEach(function(t){t.stop()});if(!send)return;var b=new Blob(r.ch,{type:r.mr.mimeType||'audio/webm'}),fr=new FileReader();fr.onload=function(){sendMsg({t:'aud',d:fr.result,txt:'',dur:Math.round((Date.now()-r.t0)/1000)})};fr.readAsDataURL(b)};r.mr.stop();showRec(false)}
function popup(k){var p=$('n_pop');if(popK===k){p.hidden=true;popK='';return}popK=k;p.hidden=false;
 if(k==='emo'){var cat=popup.cat||'😀';p.innerHTML='<div class="et">'+Object.keys(EMO).map(function(c){return '<button data-ec="'+c+'" class="'+(c===cat?'on':'')+'">'+c+'</button>'}).join('')+'</div><div class="eg">'+EMO[cat].split(' ').map(function(e){return '<button data-e="'+e+'">'+e+'</button>'}).join('')+'</div>'}
 else{p.innerHTML='<div class="tag" style="margin-bottom:8px">Collez un lien de GIF ou d’image (Giphy, Tenor…), ou envoyez un GIF depuis votre appareil (300 Ko max).</div><input id="g_u" placeholder="https://…gif"><div class="mds" style="margin-top:8px"><button class="btn sm" data-c="gu">Envoyer le lien</button><button class="ghost sm" data-c="gf">📁 Depuis l’appareil</button></div>'}}
function insertAt(t){var i=$('n_in'),a=i.selectionStart||i.value.length;i.value=i.value.slice(0,a)+t+i.value.slice(i.selectionEnd||a);i.focus();i.selectionStart=i.selectionEnd=a+t.length}
function react(k,e){var key='rx:'+k+':'+ME.uid,c=CACHE[key];if(c&&c.v.e===e)rem(key);else put(key,{k:k,uid:ME.uid,e:e});renderMsgs()}
$('v_net').addEventListener('click',function(e){var T=e.target,b=T.closest('button,[data-r],[data-pf],[data-chr],[data-chd],img.mimg');if(!b)return;
 if(b.matches('img.mimg')){var l=document.createElement('div');l.className='lb';l.innerHTML='<img src="'+b.getAttribute('src')+'" alt="">';l.onclick=function(){l.remove()};document.body.appendChild(l);return}
 if(b.dataset.chr||b.dataset.chd){var id=+(b.dataset.chr||b.dataset.chd),c=CACHE['chan:'+id];if(!c||!ADMIN)return;
  if(b.dataset.chr){askName('Renommer le salon','Nom du salon',function(v){put('chan:'+id,Object.assign({},c.v,{nom:v}));renderRail();renderHead()});$('m2i').value=c.v.nom;$('m2i').select()}
  else if(confirm('Supprimer le salon « '+c.v.nom+' » et ses messages ?')){rem('chan:'+id);Object.keys(CACHE).forEach(function(k){if(k.indexOf('msg:'+id+':')===0)rem(k)});renderNet()}return}
 if(b.id==='n_add'&&ADMIN){askName('Nouveau salon','ex. photo-video',function(v){var id=Date.now();put('chan:'+id,{id:id,nom:v.toLowerCase().replace(/\s+/g,'-'),ord:chans().length+1});room=String(id);renderNet()});return}
 if(b.id==='n_dm'){var ls=people.filter(function(p){return p.uid&&p.uid!==ME.uid});setTimeout(function(){$('dr').classList.add('sheet')});showDr('<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd"><h2>Nouveau message</h2></div><div class="sec">'+(ls.map(function(p){return '<button class="lbr" style="width:100%;margin-bottom:6px" data-dm="'+p.uid+'"><span></span><span class="awi">'+av(p)+'</span><span class="lbm"><span>'+esc(p.nom)+bdg(p)+'</span></span><b>💬</b></button>'}).join('')||'<div class="tag">Aucun autre membre inscrit pour l’instant.</div>')+'</div>');return}
 if(b.id==='n_bell'){if(window.Notification&&Notification.permission==='default')Notification.requestPermission().then(renderHead);else toast(Notification.permission==='granted'?'Notifications déjà activées':'Notifications bloquées par le navigateur');return}
 if(b.dataset.r){openRoom(b.dataset.r);return}
 if(b.dataset.pf){showProfile(+b.dataset.pf);return}
 if(b.dataset.md){rem(b.dataset.md);renderMsgs();renderRail();return}
 if(b.dataset.rp){var v=CACHE[b.dataset.rp];if(v){replyTo={n:v.v.nom,t:(v.v.txt||({img:'📷 Photo',gif:'GIF',aud:'🎤 Vocal'}[v.v.t])||'').slice(0,70)};renderReply();$('n_in').focus()}return}
 if(b.dataset.q){var pk=b.closest('.mt');pk.innerHTML=QR.map(function(x){return '<button class="ib" data-rx="'+x+'" data-k="'+esc(b.dataset.q)+'">'+x+'</button>'}).join('');return}
 if(b.dataset.rx){react(b.dataset.k,b.dataset.rx);return}
 if(b.dataset.ec){popup.cat=b.dataset.ec;popK='';popup('emo');return}
 if(b.dataset.e){insertAt(b.dataset.e);return}
 var c=b.dataset.c;if(!c)return;
 if(c==='send')sendMsg();else if(c==='emo'||c==='gif')popup(c);else if(c==='att'||c==='gf')$('n_f').click();
 else if(c==='gu'){var u=($('g_u').value||'').trim();if(/^https:\/\//i.test(u))sendMsg({t:'gif',u:u,txt:''});else toast('Lien https invalide')}
 else if(c==='mic')recStart();else if(c==='rs')recStop(true);else if(c==='rc')recStop(false);else if(c==='rpx'){replyTo=null;renderReply()}});
$('v_net').addEventListener('change',function(e){if(e.target.id==='n_f'&&e.target.files[0]){sendFile(e.target.files[0]);e.target.value='';var p=$('n_pop');if(p){p.hidden=true;popK=''}}});
$('v_net').addEventListener('keydown',function(e){if(e.target.id==='n_in'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendMsg()}});
$('v_net').addEventListener('input',function(e){if(e.target.id==='n_in'){e.target.style.height='auto';e.target.style.height=Math.min(120,e.target.scrollHeight)+'px'}});
$('dr').addEventListener('click',function(e){var b=e.target.closest('[data-dm]');if(b){closeAll();openDM(b.dataset.dm)}});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&ME&&curView==='net'){markSeen(room);renderRail()}});
var OLDCMD="copy(JSON.stringify({academy:JSON.parse(localStorage.getItem('squad_academy_v1')||'null'),comps:JSON.parse(localStorage.getItem('squad_comps_v1')||'[]')}))";
function importOld(t){var o;try{o=JSON.parse(t)}catch(e){toast('Texte invalide : collez le résultat de la commande');return}
 var a=o&&(o.academy&&o.academy.skills?o.academy:(o.skills?o:null));if(!a){toast('Aucune Académie trouvée dans ce texte');return}
 var n=0,ok={};people.forEach(function(p){ok[p.id]=1});acad={skills:{},log:[]};
 Object.keys(a.skills).forEach(function(k){var x=a.skills[k];if(!x||!x.name||!Array.isArray(x.modules))return;var y=aGet(x.name,true);
  x.modules.forEach(function(m){var d={};Object.keys(m.done||{}).forEach(function(pid){if(ok[pid])d[pid]=m.done[pid]});y.modules.push({id:+m.id||Date.now()+n,nom:String(m.nom),pts:Math.max(1,+m.pts||1),by:ok[m.by]?m.by:(myP()?myP().id:0),at:+m.at||Date.now(),done:d,req:{}});n++})});
 pushAcademy();var c=0;if(Array.isArray(o.comps)&&o.comps.length){comps=o.comps;saveComps();c=comps.length}
 toast(n+' module'+(n>1?'s':'')+' importé'+(n>1?'s':'')+(c?' · '+c+' composition'+(c>1?'s':''):''));renderAdm()}
function oldCard(){return ADMIN?'<details class="imp"><summary>📥 <b>Importer l’ancienne Académie</b> (modules, validations, compositions)</summary><div class="tag" style="margin:8px 0">1) Dans l’ANCIEN programme (onglet ouvert) : touche <b>F12</b> → <b>Console</b> → collez cette commande puis Entrée. 2) Revenez ici, collez (Ctrl+V) dans la zone, puis cliquez Importer.</div><code>'+esc(OLDCMD)+'</code><div class="mds"><button class="ghost sm" id="imp_c">Copier la commande</button></div><textarea id="imp_t" placeholder="Collez ici le résultat…"></textarea><div class="mds"><button class="btn sm" id="imp_b">Importer</button></div></details>':''}
function storeCard(){if(!ADMIN)return '';var n=0,m=0,old=Date.now()-12096e5,o=0;Object.keys(CACHE).forEach(function(k){if(k.indexOf('msg:')===0){var v=CACHE[k].v,l=JSON.stringify(v).length;n++;m+=l+(v.m||0)*1024;if((v.d||v.m)&&v.at<old)o++}});
 return '<div class="ad2 me"><span style="font-size:26px">💾</span><div><b>Espace des messages</b><br><small>'+n+' messages · '+(m/1048576).toFixed(1)+' Mo utilisés sur 500 Mo (base gratuite) · '+o+' médias de plus de 14 jours</small></div><div class="ca"><button class="ghost sm" id="st_p">🧹 Supprimer les vieux médias</button><button class="ghost sm" id="dg_f">🔍 Diagnostic des fiches</button></div></div>'}
function purgeMedia(){var old=Date.now()-12096e5,c=0;Object.keys(CACHE).forEach(function(k){if(k.indexOf('msg:')===0){var v=CACHE[k].v;if((v.d||v.m)&&v.at<old){rem(k);c++}}});toast(c+' média'+(c>1?'s':'')+' supprimé'+(c>1?'s':''));renderAdm()}
function genPw(){var a='abcdefghjkmnpqrstuvwxyz23456789',r=new Uint32Array(8);(window.crypto||{getRandomValues:function(x){for(var i=0;i<x.length;i++)x[i]=Math.random()*4e9}}).getRandomValues(r);return Array.prototype.map.call(r,function(x){return a[x%a.length]}).join('')}
function resetHTML(){var a=USERS.filter(function(u){return u.reset&&u.approved&&u.uid!==ME.uid});return a.length?'<h4>Mots de passe oubliés ('+a.length+')</h4>'+a.map(function(u){return '<div class="lg"><b>'+esc(u.nom)+'</b> <small>'+esc(u.ident)+'</small><div class="ca"><button class="btn sm" data-rs="'+u.uid+'">Réinitialiser</button></div></div>'}).join(''):''}
function showTemp(u,pw){showDr('<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd"><h2>Mot de passe provisoire</h2><div class="tag">Pour '+esc(u.nom)+' ('+esc(u.ident)+')</div></div><div class="sec"><div style="font:700 30px/1.2 monospace;letter-spacing:.12em;text-align:center;color:var(--y);padding:18px;border:1px dashed var(--y);border-radius:12px;user-select:all" id="tp_v">'+esc(pw)+'</div><div class="tag" style="margin-top:10px">Transmettez-le-lui en privé (SMS, WhatsApp…). Il se connecte avec, puis le change dans Réseau → « Mot de passe ». Ce mot de passe ne sera plus affiché après fermeture.</div></div><div class="mds"><button class="btn sm" id="tp_c">Copier</button></div>');
 $('tp_c').onclick=function(){var t=pw;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){toast('Mot de passe copié')},function(){toast('Sélectionnez et copiez le texte')});else toast('Sélectionnez et copiez le texte')}}
function pwPanel(){showDr('<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd"><h2>Changer mon mot de passe</h2></div><div class="sec"><input id="pw1" type="password" placeholder="Nouveau mot de passe (6 caractères min.)" autocomplete="new-password"><input id="pw2" type="password" placeholder="Confirmer le mot de passe" autocomplete="new-password" style="margin-top:8px"><div class="msg" id="pw_m" hidden></div></div><div class="mds"><button class="btn sm" id="pw_ok">Enregistrer</button></div>')}
$('dr').addEventListener('click',function(e){if(e.target.id!=='pw_ok')return;var a=$('pw1').value,b=$('pw2').value,m=$('pw_m');m.hidden=false;
 if(a.length<6){m.textContent='6 caractères minimum.';return}if(a!==b){m.textContent='Les deux mots de passe sont différents.';return}
 DB.changePw(a).then(function(){closeAll();toast('Mot de passe modifié')}).catch(function(x){m.textContent=x.message||'Erreur'})});
document.addEventListener('click',function(e){var b=e.target.closest('[data-rs]');if(!b||!ADMIN)return;var u=USERS.filter(function(x){return x.uid===b.dataset.rs})[0];if(!u||u.uid===ME.uid)return;
 if(!u.reset&&!confirm('Réinitialiser le mot de passe de '+u.nom+' ?'))return;var pw=genPw();
 DB.resetPw(u.uid,pw).then(function(){u.reset=false;if(curView==='admin')renderAdm();else if(curView==='net')renderNet();showTemp(u,pw)}).catch(function(x){alert(x.message||'Erreur')})});
function hasP(u){return people.filter(function(p){return p.uid===u.uid&&!(p.tag==='Membre'&&!p.photo&&!(p.sk||[]).some(function(z){return !z.a}))})[0]||null}
function suggest(u){var un=people.filter(function(p){return !p.uid}),d=String(u.ident||'').replace(/\D/g,''),em=String(u.ident||'').indexOf('@')>0,
 m=un.filter(function(p){var td=String(p.tel||'').replace(/\D/g,'');return (!em&&d.length>=8&&td.length>=8&&td.slice(-8)===d.slice(-8))||(em&&String(p.email||'').toLowerCase()===String(u.ident).toLowerCase())});
 if(!m.length)m=un.filter(function(p){return norm(p.nom)===norm(u.nom)});return m[0]||null}
function linkSel(u){var un=people.filter(function(p){return !p.uid});if(!un.length)return '';var sg=suggest(u);
 return '<select data-lk="'+u.uid+'"><option value="">— nouvelle fiche —</option>'+un.map(function(p){return '<option value="'+p.id+'"'+(sg&&sg.id===p.id?' selected':'')+'>'+esc(p.nom)+'</option>'}).join('')+'</select>'}
function linkPerson(uid,pid){var k='person:'+pid,c=CACHE[k];if(!c)return Promise.resolve();var v=Object.assign({},c.v,{uid:uid});
 Object.keys(CACHE).forEach(function(x){var z=CACHE[x].v;if(x!==k&&x.indexOf('person:')===0&&z.uid===uid&&z.tag==='Membre'&&!z.photo&&!(z.sk&&z.sk.length))rem(x)});
 CACHE[k]={v:v,o:uid};snapJ[k]=sj(v);return DB.assign(k,v,uid)}
function pendMods(){return Object.keys(CACHE).filter(function(k){return k.indexOf('mod:')===0&&CACHE[k].v.pending&&(ADMIN||CACHE[k].o===ME.uid)})}
function propBox(){var el=$('v_acad'),l=ME?pendMods():[];if(!el||!l.length)return;
 el.insertAdjacentHTML('afterbegin','<div class="prop"><b>⏳ '+(ADMIN?'Propositions à approuver':'Mes propositions en attente')+' ('+l.length+')</b>'+l.map(function(k){var v=CACHE[k].v,p=pById(v.by);return '<div><span><b>'+esc(v.nom)+'</b><small>'+esc(v.skill)+' · '+v.pts+' pts'+(ADMIN&&p?' · '+esc(p.nom):'')+'</small></span>'+(ADMIN?'<button class="btn sm" data-yes="'+v.id+'">✅ Approuver</button>':'')+'<button class="ghost sm" data-no="'+v.id+'" title="Retirer">✕</button></div>'}).join('')+'</div>')}
var propBase=propBox;propBox=function(){propBase();var el=$('v_acad');if(!el||!ME)return;
 var l=Object.keys(CACHE).filter(function(k){return k.indexOf('skp:')===0}),h=ADMIN?'':'<button class="btn sm" data-skn="1">＋ Proposer un nouveau skill</button>';
 h+=l.map(function(k){var v=CACHE[k].v,p=pById(v.by);return '<div><span><b>'+esc(v.nom)+'</b><small>'+v.mods.map(function(m){return esc(m.nom)+' (+'+m.pts+')'}).join(', ')+(p?' · '+esc(p.nom):'')+'</small></span>'+(ADMIN?'<button class="btn sm" data-sky="'+k+'">✅ Approuver</button>':'<small>⏳ En attente</small>')+'<button class="ghost sm" data-skx="'+k+'">✕</button></div>'}).join('');
 if(h)el.insertAdjacentHTML('afterbegin','<div class="prop">'+h+'</div>')};
function skForm(){var me=myP();if(!me){toast('Enregistrez d’abord votre fiche');return}
 var row='<p style="display:flex;gap:8px"><input class="sn_m" placeholder="Programme" maxlength="60" style="flex:1;min-width:0"><input class="sn_p" type="number" min="1" max="500" placeholder="Pts" style="width:80px"></p>',o=document.createElement('div');o.className='ldg';o.style.zIndex=9999;
 o.innerHTML='<div class="anf" style="max-height:80vh;overflow:auto"><b>Nouveau skill</b><small>Ajoutez un programme d’au moins 20 points au total. Le coordinateur doit l’approuver.</small><input id="sn_n" placeholder="Nom du skill" maxlength="40"><div id="sn_l">'+row+row+'</div><button type="button" class="ghost" data-a="row">＋ Ligne</button><b id="sn_t">0 / 20 pts</b><button type="button" class="btn" data-a="ok">Envoyer</button><button type="button" class="ghost" data-a="x">Annuler</button></div>';
 var mods=function(){return [].map.call(o.querySelectorAll('#sn_l p'),function(p){return{nom:p.querySelector('.sn_m').value.trim(),pts:Math.min(500,Math.floor(+p.querySelector('.sn_p').value)||0)}}).filter(function(m){return m.nom&&m.pts>0})},tot=function(l){return l.reduce(function(t,m){return t+m.pts},0)};
 o.oninput=function(){o.querySelector('#sn_t').textContent=tot(mods())+' / 20 pts'};
 o.onclick=function(e){e.stopPropagation();var b=e.target.closest('button');if(!b)return;var a=b.dataset.a;
  if(a==='x')o.remove();if(a==='row')o.querySelector('#sn_l').insertAdjacentHTML('beforeend',row);if(a!=='ok')return;
  var n=o.querySelector('#sn_n').value.trim(),l=mods(),x=aGet(n);
  if(!n||tot(l)<20){toast('Un nom et au moins 20 points');return}
  if(x&&x.modules.length){toast('Ce skill existe déjà');return}
  var id=Date.now();put('skp:'+id,{id:id,nom:n,mods:l,by:me.id,pending:'true'});o.remove();toast('Envoyé au coordinateur');renderA()};
 document.body.appendChild(o)}
$('v_acad').addEventListener('click',function(e){var b=e.target.closest('[data-skn],[data-sky],[data-skx]');if(!b)return;var d=b.dataset;
 if(d.skn)return skForm();
 var k=d.sky||d.skx,o=CACHE[k];if(!o)return;
 if(d.sky){if(!ADMIN)return;approveSk(k);rebuild();return renderA()}
 if(!confirm('Retirer cette proposition ?'))return;rem(k);rebuild();renderA()});
function approveSk(k){var o=CACHE[k],v=o.v;v.mods.forEach(function(m,i){var id=v.id+i;put('mod:'+id,{id:id,skill:v.nom,nom:m.nom,pts:m.pts,by:v.by,at:Date.now()})});put('ref:'+v.id,{skill:v.nom,pid:v.by,uid:o.o});v.mods.forEach(function(m,i){var id=v.id+i;put('acq:'+id+':'+v.by,{mid:id,pid:v.by,st:'valid',at:Date.now()})});toast('Skill ajouté');rem(k)}
function skOf(mid){var m=CACHE['mod:'+mid];return m?norm(m.v.skill):''}
function canVal(mid,pid){if(!ME)return false;var sk=skOf(mid),p=pById(+pid),self=!!p&&p.uid===ME.uid,r=Object.keys(CACHE).filter(function(k){return k.indexOf('ref:')===0&&norm(CACHE[k].v.skill)===sk&&CACHE[k].v.uid})[0];
 var s=CACHE['sup:'+ME.uid],isS=!!s&&s.v.skills.some(function(x){return norm(x)===sk});
 if(r){var u=CACHE[r].v.uid;return ADMIN||(ME.uid===u&&!self)||(isS&&(self||(!!p&&p.uid!==u)))}
 return ADMIN||isS}
document.addEventListener('click',function(e){var b=e.target.closest('[data-rv],[data-at]');if(!b||!ADMIN)return;var a=b.dataset.rv?b.dataset.rv.split(':'):[b.dataset.at,aWho],c=CACHE['acq:'+a[0]+':'+a[1]];
 if(b.dataset.at&&c&&c.v.st==='valid')return;if(!canVal(a[0],a[1])){e.stopPropagation();toast('Seul le référent de ce skill peut valider')}},true);
var propSup=propBox;propBox=function(){propSup();var el=$('v_acad');if(!el||!ME||ADMIN)return;
 var h=Object.keys(CACHE).filter(function(k){var v=CACHE[k].v;return k.indexOf('acq:')===0&&v.st==='requested'&&canVal(v.mid,v.pid)}).map(function(k){var v=CACHE[k].v,p=pById(v.pid),m=CACHE['mod:'+v.mid].v;return '<div><span><b>'+esc(p?p.nom:'Membre')+'</b><small>'+esc(m.nom)+' · '+esc(m.skill)+'</small></span><button class="btn sm" data-vy="'+k+'">✅ Valider</button><button class="ghost sm" data-vn="'+k+'">✕</button></div>'}).join('');
 };
$('v_acad').addEventListener('click',function(e){var b=e.target.closest('[data-vy],[data-vn]');if(!b)return;var k=b.dataset.vy||b.dataset.vn,c=CACHE[k];if(!c)return;
 if(b.dataset.vy)put(k,Object.assign({},c.v,{st:'valid',at:Date.now()}));else rem(k);rebuild();renderA()});
function supList(){return Object.keys(CACHE).filter(function(k){return k.indexOf('sup:')===0&&CACHE[k].v.skills&&CACHE[k].v.skills.length})}
function supBadge(uid){var c=CACHE['sup:'+uid];return c&&c.v.skills&&c.v.skills.length?'<span class="adb sup">⭐ '+esc(c.v.skills.join(' · '))+'</span>':''}
function supBox(){if(!ADMIN)return;var el=$('v_adm'),nm=function(id){var u=USERS.filter(function(x){return x.uid===id})[0];return u?u.nom:'?'},l=supList();
 el.insertAdjacentHTML('beforeend','<div class="prop" data-sec="sup"><b>⭐ Supérieurs ('+l.length+')</b><small>Un supérieur valide les acquis des skills qui lui sont confiés.</small><button class="btn" data-sn="">＋ Nommer un supérieur</button>'+(l.map(function(k){var id=k.slice(4);return '<div class="supc"><span><b>'+esc(nm(id))+'</b><span class="chips">'+CACHE[k].v.skills.map(function(x){return '<span class="adb sup">⭐ '+esc(x)+' <button type="button" class="rm" data-sr="'+id+'|'+esc(x)+'" aria-label="Retirer '+esc(x)+'">✕</button></span>'}).join('')+'</span></span><button class="ghost sm" data-sn="'+id+'">＋ Skill</button><button class="ghost sm" data-sd="'+id+'">Retirer le titre</button></div>'}).join('')||'<small>Aucun supérieur pour l’instant.</small>')+'</div>')}
function supDlg(uid0){var o=document.createElement('div'),pick=uid0||'',cur=function(){return (CACHE['sup:'+pick]||{v:{skills:[]}}).v.skills};o.className='ldg';o.style.zIndex=9999;
 var us=USERS.filter(function(u){return u.approved&&u.uid!==ME.uid});
 o.innerHTML='<div class="anf" style="max-height:85vh;overflow:auto"><b>'+(uid0?'Skills de '+esc((us.filter(function(u){return u.uid===uid0})[0]||{}).nom||''):'1 · Choisir la personne')+'</b>'+(uid0?'':'<input type="search" id="sd_q" placeholder="Rechercher…"><div id="sd_l"></div>')+'<b>'+(uid0?'':'2 · ')+'Choisir les skills</b><div id="sd_s"></div><button type="button" class="btn" data-a="ok">Enregistrer</button><button type="button" class="ghost" data-a="x">Annuler</button></div>';
 var L=o.querySelector('#sd_l'),S=o.querySelector('#sd_s');
 function drawS(){var c=cur();S.innerHTML=aSkills().map(function(n){return '<label style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" style="width:20px;height:20px;flex:none" value="'+esc(n)+'"'+(c.some(function(x){return norm(x)===norm(n)})?' checked':'')+'>'+esc(n)+'</label>'}).join('')}
 function drawL(){if(!L)return;var q=(o.querySelector('#sd_q').value||'').toLowerCase();L.innerHTML=us.filter(function(u){return u.nom.toLowerCase().indexOf(q)>=0}).slice(0,30).map(function(u){return '<button type="button" class="'+(u.uid===pick?'btn':'ghost')+' sm" style="margin:3px" data-p="'+u.uid+'">'+esc(u.nom)+'</button>'}).join('')}
 drawS();drawL();var qi=o.querySelector('#sd_q');if(qi)qi.oninput=drawL;
 o.onclick=function(e){e.stopPropagation();var b=e.target.closest('button');if(!b)return;
  if(b.dataset.p){pick=b.dataset.p;drawL();drawS();return}
  if(b.dataset.a==='x')return o.remove();
  if(b.dataset.a==='ok'){if(!pick){toast('Choisissez une personne');return}
   var l=[].map.call(S.querySelectorAll('input:checked'),function(x){return x.value});var b0=(CACHE['sup:'+pick]&&CACHE['sup:'+pick].v.skills)||[];if(l.length)writeDoc('sup:'+pick,{skills:l},'Supérieur enregistré',function(){supN(pick,b0,l)});else if(CACHE['sup:'+pick])delDoc('sup:'+pick,'Titre de supérieur retiré',function(){supN(pick,b0,[])});
   o.remove();toast('Supérieurs mis à jour');renderAdm()}};
 document.body.appendChild(o)}
$('v_adm').addEventListener('click',function(e){var b=e.target.closest('[data-sn],[data-sr],[data-sd]');if(!b||!ADMIN)return;var d=b.dataset;
 if(d.sn!==undefined)return supDlg(d.sn);
 if(d.sr){var a=d.sr.split('|'),k='sup:'+a[0],l=CACHE[k]?CACHE[k].v.skills.filter(function(x){return x!==a[1]}):[];if(l.length)put(k,{skills:l});else rem(k)}
 else if(confirm('Retirer le titre de supérieur ?'))rem('sup:'+d.sd);
 renderAdm()});
$('v_adm').addEventListener('click',function(e){var b=e.target.closest('#su_add,[data-sux]');if(!b||!ADMIN)return;
 var add=b.id==='su_add',k=add?'sup:'+$('su_u').value:b.dataset.sux,s=add?$('su_s').value:b.dataset.s;if(k==='sup:'||!s)return;
 var l=(CACHE[k]?CACHE[k].v.skills:[]).filter(function(x){return norm(x)!==norm(s)});if(add)l.push(s);if(l.length)put(k,{skills:l});else rem(k);renderAdm()});
function myEvents(p){return (comps||[]).filter(function(o){return o.event&&(ADMIN||o.postes.some(function(po){return po.pers.indexOf(p.id)>=0}))})}
function dfr(d){return d.split('-').reverse().join('/')}
var annEv=annHTML;annHTML=function(p){var free=myRecKeys().length;return myEvents(p).map(function(o){var inIt=o.postes.some(function(po){return po.pers.indexOf(p.id)>=0}),open=(new Date(o.date+'T00:00')-Date.now())>=6*864e5,mine=recs().filter(function(r){return r.k.indexOf('rec:'+ME.uid+':')===0&&r.v.comp===o.id});
 return '<div class="ann" data-comp="'+o.id+'" style="border:2px solid #d4a63a;background:#1d1607"><h3 style="color:#f0c75e">'+esc(o.nom)+'</h3><b style="color:#f0c75e">📅 '+dfr(o.date)+'</b>'+mine.map(function(r){return '<small>Réclamation : '+(r.v.st==='valid'?'✅ Acceptée':r.v.st==='no'?'✕ Refusée':'⏳ En attente')+'</small>'}).join('')+(inIt?(open?'<button class="ghost sm" data-evr="'+o.id+'"'+(free?'':' disabled')+'>⚠️ Réclamation ('+free+' / 2 ce mois)</button>':'<small>Réclamations closes (moins de 7 jours)</small>'):'')+'</div>'}).join('')+annEv(p)};
var meBase=renderMe;renderMe=function(){meBase();paintGrids($('v_me'))};
$('v_me').addEventListener('click',function(e){var b=e.target.closest('[data-evr]');if(!b)return;var o=comps.filter(function(x){return String(x.id)===b.dataset.evr})[0];if(!o)return;
 askName('Réclamation : '+o.nom,'Motif',function(m){var k=myRecKeys()[0];m=String(m||'').trim();if(!k){toast('Limite de 2 réclamations ce mois');return}if(!m)return;sendReq(k,{st:'requested',comp:o.id,cn:o.nom,pid:myP().id,motif:m.slice(0,200),at:Date.now()},'Réclamation')})});
function makeEvent(pj,date){var used=[],postes=[];
 (pj.besoins||[]).forEach(function(b){var l=pj.pers.map(pById).filter(function(p){return p&&used.indexOf(p.id)<0&&lvl(p,b.skill)>=b.niv}).sort(function(u,v){return lvl(v,b.skill)-lvl(u,b.skill)}).slice(0,b.nb||1).map(function(p){return p.id});used=used.concat(l);postes.push({nom:b.skill,pers:l})});
 var rest=pj.pers.filter(function(id){return pById(id)&&used.indexOf(id)<0});if(rest.length)postes.push({nom:'Équipe',pers:rest});
 postes.forEach(function(po,i){po.id=i+1;po.col=i%3;po.row=Math.floor(i/3);po.mode='stack'});
 var old=comps.filter(function(c){return c.event&&c.project===pj.id})[0],c=compData({nom:pj.nom,postes:postes});c.id=old?old.id:Date.now();c.event=true;c.date=date;c.project=pj.id;
 if(old)comps.splice(comps.indexOf(old),1,c);else comps.push(c);saveComps();toast('Composition d’événement publiée')}
var pBase=renderP;renderP=function(){pBase();var el=$('v_proj'),old=$('ev_box');if(old)old.remove();var pj=curP();if(!ADMIN||!pj)return;
 el.insertAdjacentHTML('afterbegin','<div class="prop" id="ev_box"><b>🏆 Composition d’événement</b><div><input type="date" id="ev_d"><button class="btn sm" id="ev_ok">Créer</button></div></div>');
 $('ev_ok').onclick=function(){var d=$('ev_d').value;if(!d){toast('Choisissez la date');return}if(!pj.pers.length){toast('Affectez d’abord des personnes');return}makeEvent(pj,d)}};
$('v_me').addEventListener('click',function(e){var b=e.target.closest('[data-join],[data-learn],[data-ap]');if(!b)return;var d=b.dataset;
 if(d.learn)return evalSk(d.learn,true);
 if(d.join){sendReq('app:'+d.join+':'+ME.uid,{ann:+d.join,pid:myP().id,skill:d.s,st:'requested',at:Date.now()},'Projet');return renderMe()}
 if(!ADMIN||d.st!=='valid'||!CACHE[d.ap])return;var v=CACHE[d.ap].v,pj=projects.filter(function(x){return x.id===v.ann})[0];
 if(pj){if(pj.pers.indexOf(v.pid)<0)pj.pers.push(v.pid);saveP()}else{var a=CACHE['ann:'+v.ann];if(a){var l=(a.v.pers||[]).filter(function(i){return i!==v.pid});l.push(v.pid);put('ann:'+v.ann,Object.assign({},a.v,{pers:l}))}}
 renderMe()});
function reqLabel(k,v){var t=k.split(':')[0],m=t==='acq'&&CACHE['mod:'+v.mid],pj;
 if(t==='acq')return 'Acquis : '+(m?m.v.nom+' ('+m.v.skill+')':'?');
 if(t==='app'){pj=(projects||[]).filter(function(x){return x.id===v.ann})[0]||(CACHE['ann:'+v.ann]||{}).v;return 'Projet : '+(pj?pj.nom:'?')+(v.skill?' · '+v.skill:'')}
 return t==='rec'?'Réclamation : '+v.cn:t==='skp'?'Nouveau skill : '+v.nom:'Module : '+v.nom+' ('+v.skill+')'}
function isPend(k,v){var t=k.split(':')[0];return t==='skp'||(t==='mod'&&!!v.pending)||(/^(acq|app|rec)$/.test(t)&&v.st==='requested')}
function logDec(k,o,st){if(!(o.o&&o.o!==ME.uid))return;var t=k.split(':')[0],v=o.v,ok=st==='valid',m=t==='acq'&&CACHE['mod:'+v.mid],x={l:reqLabel(k,v),st:st,at:Date.now()};
 if(t==='acq'){x.ic=ok?'🎓':'✕';x.t=ok?'Acquis validé':'Demande refusée';x.m=m?'« '+m.v.nom+' » ('+m.v.skill+')'+(ok?' · vous gagnez +'+m.v.pts+' points':''):x.l}
 else if(t==='app'){x.ic=ok?'📁':'✕';x.t=ok?'Poste accepté':'Poste refusé';x.m=x.l}
 else if(t==='rec'){x.ic=ok?'⚖️':'✕';x.t=ok?'Réclamation acceptée':'Réclamation refusée';x.m=x.l}
 else if(t==='skp'){x.ic=ok?'✨':'✕';x.t=ok?'Skill approuvé':'Skill refusé';x.m=v.nom+(ok?' · vous gagnez +'+(v.mods||[]).reduce(function(a,z){return a+z.pts},0)+' points':'')}
 else{x.ic=ok?'📚':'✕';x.t=ok?'Module publié':'Module refusé';x.m=v.nom+' ('+v.skill+')'}
 decPut('dec:'+o.o+':'+Date.now()+Math.floor(Math.random()*999),x)}
var NQ=[],NK={},NI=0,NIntro=false,NEl=null;
function ntfItem(k,v){return{k:k,ic:v.ic||(v.st==='valid'?'✅':'✕'),t:v.t||(v.st==='valid'?'Demande validée':'Demande refusée'),m:v.m||v.l||'',at:v.at||0,ns:v.ns}}
function ntfSeen(a){try{var k='sq_dec_'+ME.uid;if(a>(+localStorage.getItem(k)||0))localStorage.setItem(k,a)}catch(e){}}
function ntfDraw(){var n=NQ.length;
 if(!NEl){NEl=document.createElement('div');NEl.className='ldg ntf';NEl.setAttribute('role','dialog');NEl.setAttribute('aria-modal','true');NEl.style.zIndex=10001;document.body.appendChild(NEl);
  NEl.onclick=function(e){e.stopPropagation();var b=e.target.closest('button');if(!b)return;var a=b.dataset.a;if(a==='go'){NI=0;NIntro=false;ntfDraw()}else if(a==='next'){NI++;ntfDraw()}else ntfClose()}}
 var it=NQ[NI],h;
 if(NIntro)h='<div class="nc"><div class="ni">🔔</div><h3>Quoi de neuf ?</h3><p>'+n+' nouveautés depuis votre dernière visite</p><button type="button" class="btn" data-a="go">Explorer</button></div>';
 else{if(ME&&!it.ns)ntfSeen(it.at);var last=NI>=n-1;h='<div class="nc"><small class="nn">'+(n>1?(NI+1)+' / '+n:'')+'</small><div class="ni">'+esc(it.ic)+'</div><h3>'+esc(it.t)+'</h3><p>'+esc(it.m)+'</p><button type="button" class="btn" data-a="'+(last?'x':'next')+'">'+(last?'OK':'Suivant')+'</button></div>'}
 NEl.innerHTML=h;NEl.querySelector('button').focus()}
function ntfClose(){if(NEl){NEl.remove();NEl=null}NQ=[];NI=0;NIntro=false}
function ntfFeed(l,ni){l=l.filter(function(x){return !NK[x.k]}).sort(function(a,b){return a.at-b.at});if(!l.length)return;var was=!!NEl;
 l.forEach(function(x){NK[x.k]=1;NQ.push(x)});if(!was){NI=0;NIntro=!ni&&NQ.length>1;if(!ni)beep();if(navigator.vibrate)navigator.vibrate(60)}ntfDraw()}
var putC=put,remC=rem;
put=function(k,v){var o=CACHE[k];if(!o&&SDB)SDB.nk=k;if(o&&isPend(k,o.v)&&!isPend(k,v))logDec(k,o,v.st==='no'?'no':'valid');return putC(k,v)};
rem=function(k){var o=CACHE[k];if(o&&isPend(k,o.v))logDec(k,o,k.indexOf('skp:')===0&&CACHE['ref:'+o.v.id]?'valid':'no');return remC(k)};
function pendKeys(){return Object.keys(CACHE).filter(function(k){return /^(acq|app|rec|skp|mod):/.test(k)&&isPend(k,CACHE[k].v)})}
function todoBox(){if(!ADMIN)return;var l=pendKeys(),nAcc=USERS.filter(function(u){return !u.approved}).length;
 var h=[['acq','🎓 Acquis'],['app','📁 Projets'],['rec','⚠️ Réclamations'],['skp','✨ Nouveaux skills'],['mod','📚 Modules']].map(function(g){var r=l.filter(function(k){return k.indexOf(g[0]+':')===0});if(!r.length)return '';
  return '<details><summary><b>'+g[1]+' ('+r.length+')</b></summary>'+r.map(function(k){var v=CACHE[k].v,p=pById(v.pid||v.by),can=g[0]!=='acq'||canVal(v.mid,v.pid);
   var more=v.motif||(v.mods?v.mods.map(function(m){return m.nom+' (+'+m.pts+')'}).join(', '):'');
   return '<div><span><b>'+esc(p?p.nom:'Membre')+'</b><small>'+esc(reqLabel(k,v))+(more?' — '+esc(more):'')+'</small></span>'+(can?'<button class="btn sm" data-qy="'+k+'">✅</button><button class="ghost sm" data-qn="'+k+'">✕</button>':'<small>Réservé au référent</small>')+'</div>'}).join('')+'</details>'}).join('');
 $('v_adm').insertAdjacentHTML('afterbegin','<div class="prop" data-sec="todo"><b>⏳ À valider ('+(l.length+nAcc)+')</b>'+(nAcc?'<small>👥 '+nAcc+' compte(s) à approuver, dans la liste ci-dessous</small>':'')+(h||(nAcc?'':'<small>Rien à valider ✅</small>'))+'</div>')}
$('v_adm').addEventListener('click',function(e){var b=e.target.closest('[data-qy],[data-qn]');if(!b||!ADMIN)return;var ok=!!b.dataset.qy,k=b.dataset.qy||b.dataset.qn,c=CACHE[k];if(!c)return;var v=c.v,t=k.split(':')[0];
 if(t==='skp'){if(ok)approveSk(k);else rem(k)}
 else if(t==='mod'){if(ok){var w=Object.assign({},v,{at:Date.now()});delete w.pending;writeDoc(k,w,'Module approuvé',function(){logDec(k,c,'valid')})}else delDoc(k,'Module refusé',function(){logDec(k,c,'no')})}
 else if(t==='acq'){if(ok)writeDoc(k,Object.assign({},v,{st:'valid',at:Date.now()}),'Acquis validé',function(){logDec(k,c,'valid')});else delDoc(k,'Demande refusée',function(){logDec(k,c,'no')})}
 else{writeDoc(k,Object.assign({},v,{st:ok?'valid':'no'}),ok?'Accepté':'Refusé',function(){logDec(k,c,ok?'valid':'no');if(ok&&t==='app')joinProj(v)})}
 rebuild();renderAdm()});
function joinProj(v){var pj=projects.filter(function(x){return x.id===v.ann})[0],a=CACHE['ann:'+v.ann];
 if(pj){if(pj.pers.indexOf(v.pid)<0)pj.pers.push(v.pid);saveP()}else if(a){var l=(a.v.pers||[]).filter(function(i){return i!==v.pid});l.push(v.pid);put('ann:'+v.ann,Object.assign({},a.v,{pers:l}))}}
var mdOpen=false,meQ=renderMe;renderMe=function(){meQ();if(!ME||ADMIN)return;
 var r=pendKeys().filter(function(k){return CACHE[k].o===ME.uid}).map(function(k){return{l:reqLabel(k,CACHE[k].v),st:'wait',at:CACHE[k].v.at||0}}).concat(Object.keys(CACHE).filter(function(k){return k.indexOf('dec:'+ME.uid+':')===0}).map(function(k){return CACHE[k].v}).filter(function(v){return !v.n})).sort(function(a,b){return b.at-a.at}).slice(0,20);
 $('v_me').insertAdjacentHTML('afterbegin','<details class="prop" id="md_req"'+(mdOpen?' open':'')+'><summary><b>📨 Mes demandes ('+r.length+')</b></summary>'+(r.map(function(x){return '<div><span><small>'+esc(x.l)+'</small></span><b>'+(x.st==='valid'?'✅ Validée':x.st==='no'?'✕ Refusée':'⏳ En attente')+'</b></div>'}).join('')||'<small>Aucune demande.</small>')+'</details>');
 $('md_req').ontoggle=function(){mdOpen=this.open}};
var qSig='';setInterval(function(){if(!ME||!ME.approved)return;
 var sig=JSON.stringify([pendKeys(),Object.keys(CACHE).filter(function(k){return k.indexOf('dec:'+ME.uid+':')===0})]);
 var t=document.querySelector('#tabs [data-v="admin"]');if(ADMIN&&t){var n=pendKeys().length,b=t.querySelector('.pdn');if(!b){b=document.createElement('i');b.className='pdn';t.appendChild(b)}b.textContent=n;b.hidden=!n}
 if(sig===qSig)return;qSig=sig;var key='sq_dec_'+ME.uid,seen=0;try{seen=+localStorage.getItem(key)||0}catch(e){}
 var nw=Object.keys(CACHE).filter(function(k){return k.indexOf('dec:'+ME.uid+':')===0&&CACHE[k].v.at>seen});
 if(nw.length)ntfFeed(nw.map(function(k){return ntfItem(k,CACHE[k].v)}));
 if(curView==='admin')renderAdm();if(curView==='me')renderMe()},4000);
function secBar(items,cur,pick){var d=document.createElement('div');d.className='secbar';d.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px';
 items.forEach(function(it){var b=document.createElement('button');b.type='button';b.className=(it[0]===cur?'btn':'ghost')+' sm';b.textContent=it[1];b.onclick=function(e){e.stopPropagation();pick(it[0])};d.appendChild(b)});return d}
var admSec='',admQry='',admOpen={};
function admTabs(){if(!ADMIN)return;var el=$('v_adm'),hero=el.querySelector('.hero');if(!hero)return;
 [].forEach.call(el.querySelectorAll(':scope>.hub,:scope>.bk,:scope>#adm_q'),function(z){z.remove()});
 var kids=[].filter.call(el.children,function(c){return c!==hero});
 kids.forEach(function(c){if(!c.dataset.sec)c.dataset.sec=c.matches('details.dnx')||/Espace des messages/.test(c.textContent)?'tools':'acc'});
 hero.style.display=admSec?'none':'';kids.forEach(function(c){c.style.display=c.dataset.sec===admSec?'':'none'});
 if(!admSec){var n=pendKeys().length+USERS.filter(function(u){return !u.approved}).length,h=document.createElement('div');h.className='hub';
  [['todo','⏳','À valider',n],['acc','👥','Comptes',USERS.length],['sup','⭐','Supérieurs',supList().length],['@people','👤','Personnes'],['@teams','🧩','Équipes'],['@projects','📁','Projets'],['tools','📦','Outils']].forEach(function(t){var b=document.createElement('button');b.type='button';b.innerHTML='<i>'+t[1]+'</i><span>'+t[2]+'</span>'+(t[3]?'<em>'+t[3]+'</em>':'');b.onclick=function(){if(t[0][0]==='@')setView(t[0].slice(1));else{admSec=t[0];admTabs();scrollTo(0,0)}};h.appendChild(b)});
  el.appendChild(h);return}
 var bk=document.createElement('button');bk.type='button';bk.className='ghost bk';bk.textContent='← Gestion';bk.onclick=function(){admSec='';admTabs()};el.prepend(bk);
 if(admSec!=='acc')return;
 var q=document.createElement('input');q.id='adm_q';q.type='search';q.placeholder='Rechercher un compte';q.setAttribute('aria-label','Rechercher un compte');q.value=admQry;bk.after(q);
 var cards=el.querySelectorAll('.ad2[data-sec="acc"],[data-sec="acc"] .ad2');
 q.oninput=function(){admQry=q.value;[].forEach.call(cards,function(c){c.style.display=c.textContent.toLowerCase().indexOf(admQry.toLowerCase())>=0?'':'none'})};q.oninput();
 [].forEach.call(el.querySelectorAll('.ad2:not(.me)'),function(c){var a=c.querySelector('[data-ar]');if(!a||c.querySelector('[data-ar$=":ok"]'))return;var id=a.dataset.ar.split(':')[0];
  function set(){[].forEach.call(c.querySelectorAll('button,select'),function(z){z.style.display=admOpen[id]?'':'none'})}
  c.style.cursor='pointer';c.onclick=function(e){if(e.target.closest('button,select'))return;admOpen[id]=!admOpen[id];set()};set()})}
var acSec='';
function acadTabs(){var el=$('v_acad'),boxes=[].slice.call(el.querySelectorAll(':scope>.prop'));[].forEach.call(el.querySelectorAll(':scope>.secbar'),function(z){z.remove()});if(!boxes.length)return;
 var items=boxes.map(function(c){var t=c.querySelector(':scope>b'),n=c.querySelectorAll(':scope>div').length,name=t?t.textContent.replace(/\s*\(\d+\)/,'').trim():'✨ Nouveaux skills';return [name,name+(n?' ('+n+')':'')]});
 boxes.forEach(function(c,i){c.style.display=items[i][0]===acSec?'':'none'});
 el.prepend(secBar(items,acSec,function(k){acSec=acSec===k?'':k;acadTabs()}))}
var baseRenderA=renderA,aView='';renderA=function(){var el=$('v_acad'),same=aView===aSel+'|'+aWho,d=el.querySelector('details.dnx'),open=d&&d.open,q=$('a_q'),qv=q?q.value:'',sc=[],n;
 for(n=el;n;n=n.parentElement)sc.push([n,n.scrollTop]);
 var inner=['.al','.ar','.who'].map(function(c){var z=el.querySelector(c);return [c,z?z.scrollTop:0,z?z.scrollLeft:0]});
 baseRenderA();propBox();aView=aSel+'|'+aWho;
 if(qv&&$('a_q')){$('a_q').value=qv;$('a_q').dispatchEvent(new Event('input',{bubbles:true}))}
 if(same){if(open&&(d=el.querySelector('details.dnx')))d.open=true;[].forEach.call(el.querySelectorAll('.nd'),function(z){z.style.animation='none'})}
 inner.forEach(function(i){var z=el.querySelector(i[0]);if(z){z.scrollTop=i[1];z.scrollLeft=i[2]}});
 if(same)sc.forEach(function(p){p[0].scrollTop=p[1]})};
var acT=renderA;renderA=function(){acT();acadTabs()};
function navSync(){var b=document.body;b.classList.toggle('shell',!!(ME&&ME.approved));b.classList.toggle('isco',!!ADMIN);
 var t=document.querySelector('#tabs [data-v="admin"]'),l=t&&t.querySelector('.tl');if(l&&l.textContent!=='Gestion')l.textContent='Gestion';
 var sub=ADMIN&&['overview','people','teams','projects'].indexOf(curView)>=0,x=$('nav_bk');if(t&&sub)t.classList.add('on');
 if(!x){x=document.createElement('button');x.id='nav_bk';x.type='button';x.className='ghost bk';x.textContent='← Gestion';x.onclick=function(){admSec='';setView('admin')};$('tabs').after(x)}x.hidden=!sub}
var svBase=setView;setView=function(v){if(v==='admin'&&curView!=='admin')admSec='';svBase(v);navSync();scrollTo(0,0)};
setInterval(navSync,1500);
function stat(m,bad,keep){var e=$('sq_stat');if(!e){e=document.createElement('div');e.id='sq_stat';e.setAttribute('role','status');e.style.cssText='position:fixed;left:12px;right:12px;bottom:84px;z-index:10000;max-width:480px;margin:auto;padding:14px 16px;border-radius:12px;font-weight:600;color:#fff;box-shadow:0 8px 30px #000a;cursor:pointer';e.onclick=function(){e.hidden=true};document.body.appendChild(e)}
 e.hidden=false;e.textContent=m;e.style.background=bad===1?'#b3261e':bad===0?'#1f7a3a':'#2a2b33';clearTimeout(e.t);if(!keep)e.t=setTimeout(function(){e.hidden=true},bad===1?9000:3500)}
async function sendReq(k,v,label){if(!ME)return;
 if(!SDB||!SDB.sb){put(k,v);stat('✅ Demande enregistrée (mode démo)',0);rebuild();renderA();return}
 var old=CACHE[k];CACHE[k]={v:v,o:ME.uid};snapJ[k]=sj(v);stat('✅ Demande envoyée : '+label+' (confirmation en cours…)',0);beep();rebuild();renderA();if(curView==='me')renderMe();
 var to=function(p,ms){return Promise.race([p,new Promise(function(_,no){setTimeout(function(){no({net:1,message:'délai dépassé'})},ms)})])},e=null;
 try{var r=await to(SDB.sb.from('docs').insert({key:k,value:v,owner:ME.uid}),15000);e=r.error;
  if(e&&e.code==='23505'){var u=await to(SDB.sb.from('docs').update({value:v}).eq('key',k),15000);e=u.error}}catch(x){e=x}
 if(!e){stat('✅ Demande reçue par le serveur : '+label,0);return}
 var net=e.net||/fetch|network|Failed|délai/i.test(e.message||'');
 if(net){put(k,v);stat('📡 Réseau instable : votre demande est gardée et sera renvoyée toute seule.',1)}
 else{if(old)CACHE[k]=old;else delete CACHE[k];rebuild();renderA();if(curView==='me')renderMe();stat('❌ Demande refusée par le serveur : '+(e.message||'erreur')+(e.code?' [code '+e.code+']':''),1)}}
async function writeDoc(k,v,label,cb){if(!ME)return;
 if(!SDB||!SDB.sb){CACHE[k]={v:v,o:ME.uid};snapJ[k]=sj(v);DB.put(k,v);stat('✅ '+label,0);rebuild();renderA();if(cb)cb();return}
 var old=CACHE[k];CACHE[k]={v:v,o:ME.uid};snapJ[k]=sj(v);rebuild();renderA();
 var e=null;try{var r=await SDB.sb.from('docs').insert({key:k,value:v,owner:ME.uid});e=r.error;
  if(e&&e.code==='23505'){var u=await SDB.sb.from('docs').update({value:v}).eq('key',k).select('key');e=u.error||((u.data||[]).length?null:{message:'aucune ligne modifiée (droits insuffisants)'})}}catch(x){e=x}
 if(!e){stat('✅ '+label,0);if(cb)cb();return}
 if(old)CACHE[k]=old;else delete CACHE[k];rebuild();renderA();try{renderAdm()}catch(x){}
 stat('❌ Refusé par le serveur : '+(e.message||'erreur')+(e.code?' ['+e.code+']':''),1)}
function decPut(k,v){if(typeof SDB!=='undefined'&&SDB&&SDB.sb)SDB.nk=k;DB.put(k,v)}
function ntfSend(uid,x){if(!uid||!ME||uid===ME.uid)return;decPut('dec:'+uid+':'+Date.now()+Math.floor(Math.random()*999),Object.assign({st:'valid',at:Date.now(),n:1,rf:1,l:x.m||x.t},x))}
function ntfRole(a,uid){var m={promote:{ic:'⭐',t:'Vous êtes administrateur',m:'Vous avez désormais tous les pouvoirs de coordinateur, sauf la suppression de comptes.'},demote:{ic:'⬇️',t:'Rôle modifié',m:'Vous n’êtes plus administrateur.'},ok:{ic:'🎉',t:'Compte approuvé',m:'Bienvenue dans le réseau ARK !'}}[a];if(m)ntfSend(uid,m)}
function supN(uid,b,a){a.filter(function(x){return b.indexOf(x)<0}).forEach(function(s){ntfSend(uid,{ic:'🛡️',t:'Vous êtes supérieur',m:'Vous pouvez désormais valider les demandes de « '+s+' » dans Apprendre.'})});
 b.filter(function(x){return a.indexOf(x)<0}).forEach(function(s){ntfSend(uid,{ic:'ℹ️',t:'Titre retiré',m:'Vous n’êtes plus supérieur de « '+s+' ».'})})}
var put_s=put;put=function(k,v){var b=(CACHE[k]&&CACHE[k].v.skills)||[],r=put_s.apply(this,arguments);if(k.indexOf('sup:')===0&&ADMIN)supN(k.slice(4),b,(v&&v.skills)||[]);return r};
var rem_s=rem;rem=function(k){var b=(CACHE[k]&&CACHE[k].v.skills)||[],r=rem_s.apply(this,arguments);if(k.indexOf('sup:')===0&&ADMIN)supN(k.slice(4),b,[]);return r};
function ownUid(){var a=USERS.filter(function(u){return u.role==='admin'&&u.approved}).sort(function(x,y){return String(x.c||'').localeCompare(String(y.c||''))});return a.length?a[0].uid:''}
var RF0=Date.now(),APP_V='v17 · 18 déc.';
(function(){document.title='ARK · Canaan Church · '+APP_V.split(' ')[0];[].forEach.call(document.querySelectorAll('.logo'),function(l){if(!l.querySelector('small')){var m=document.createElement('small');m.id='appv';m.textContent=' '+APP_V.split(' ')[0];m.style.cssText='font-size:11px;opacity:.7;font-weight:400;margin-left:4px';l.appendChild(m)}})})();
function diagFiches(){var ks=Object.keys(CACHE).filter(function(k){return k.indexOf('person:')===0}),g={},li=0,it=[],t=Date.now();
 ks.forEach(function(k){var v=CACHE[k].v;if(v.uid)li++;var n=norm(v.nom);(g[n]=g[n]||[]).push(v)});
 Object.keys(g).forEach(function(n){var l=g[n];if(l.length<2)return;it.push({k:'dg'+n+t,ic:'👥',t:l[0].nom+' · '+l.length+' fiches',m:l.map(function(v){return '#'+String(v.id).slice(-5)+' '+(v.uid?'lié':'non lié')+' · '+(v.photo?Math.round(v.photo.length/1024)+' Ko':'sans photo')+(v.ut?' · modifiée':'')}).join(' | '),at:0,ns:1})});
 it.unshift({k:'dg0'+t,ic:'🔍',t:'Diagnostic des fiches',m:ks.length+' fiches · '+li+' liées à un compte · '+it.length+' nom(s) en double · version '+APP_V,at:0,ns:1});ntfFeed(it,true)}
function mySupSkills(){var c=CACHE['sup:'+ME.uid];return c&&c.v.skills?c.v.skills:[]}
function isValidator(){return !!ME&&!ADMIN&&(mySupSkills().length>0||Object.keys(CACHE).some(function(k){return k.indexOf('ref:')===0&&CACHE[k].v.uid===ME.uid}))}
function supQ(){if(!ME||ADMIN)return[];return pendKeys().filter(function(k){var v=CACHE[k].v;return k.indexOf('acq:')===0&&canVal(v.mid,v.pid)})}
function supBoxA(){var el=$('v_acad');if(!el||!isValidator())return;var o=el.querySelector('[data-sec=supq]');if(o)o.remove();var l=supQ(),sk=mySupSkills();
 el.insertAdjacentHTML('afterbegin','<div class="prop" data-sec="supq"><b>🛡️ À valider ('+l.length+')</b><small>'+(sk.length?'Supérieur · '+esc(sk.join(' · ')):'Référent')+'</small>'
 +(l.map(function(k){var v=CACHE[k].v,p=pById(v.pid);return '<div><span><b>'+esc(p?p.nom:'Membre')+'</b><small>'+esc(reqLabel(k,v))+'</small></span><button class="btn sm" data-sqy="'+k+'">✅</button><button class="ghost sm" data-sqn="'+k+'">✕</button></div>'}).join('')||'<small>Rien à valider ✅</small>')+'</div>')}
var rA_s=renderA;renderA=function(){rA_s();supBoxA()};
var rM_s=renderMe;renderMe=function(){rM_s();var sk=ME&&!ADMIN?mySupSkills():[];if(sk.length&&$('v_me'))$('v_me').insertAdjacentHTML('afterbegin','<div class="pill">🛡️ Supérieur · '+esc(sk.join(' · '))+'</div>')};
document.addEventListener('click',function(e){var b=e.target.closest('[data-sqy],[data-sqn]');if(!b||ADMIN)return;var ok=!!b.dataset.sqy,k=b.dataset.sqy||b.dataset.sqn,c=CACHE[k];if(!c||k.indexOf('acq:')!==0)return;var v=c.v;
 if(!canVal(v.mid,v.pid)){toast('Vous ne pouvez pas valider cette demande');return}
 if(ok)writeDoc(k,Object.assign({},v,{st:'valid',at:Date.now()}),'Acquis validé',function(){logDec(k,c,'valid')});else{rem(k);rebuild();renderA()}});
async function roleRefresh(){try{await poll()}catch(e){}DB.restore().then(function(u2){if(u2&&(u2.role!==ME.role||u2.approved!==ME.approved)){location.reload();return}rebuild();if(curView==='acad')renderA();if(curView==='me')renderMe()}).catch(function(){})}
var sqSig='';setInterval(function(){if(!ME||!ME.approved)return;
 Object.keys(CACHE).filter(function(k){return k.indexOf('dec:'+ME.uid+':')===0&&CACHE[k].v.rf&&CACHE[k].v.at>RF0-120000&&!NK['rf'+k]}).forEach(function(k){NK['rf'+k]=1;roleRefresh()});
 try{phMigrate()}catch(e){}var l=supQ(),t=document.querySelector('#tabs [data-v="acad"]');
 if(t){var bd=t.querySelector('.pdn');if(!bd){bd=document.createElement('i');bd.className='pdn';t.appendChild(bd)}bd.textContent=l.length;bd.hidden=!l.length}
 var sig=JSON.stringify([l,mySupSkills()]);if(sig===sqSig)return;sqSig=sig;
 var sk='sq_sq_'+ME.uid,old=null;try{old=JSON.parse(localStorage.getItem(sk))}catch(e){}
 if(isValidator()){if(old){var nw=l.filter(function(k){return old.indexOf(k)<0});if(nw.length)ntfFeed(nw.map(function(k){var v=CACHE[k].v,p=pById(v.pid);return{k:'sq'+k,ic:'📥',t:'Nouvelle demande',m:(p?p.nom:'Un membre')+' · '+reqLabel(k,v),at:v.at||Date.now(),ns:1}}))}
  try{localStorage.setItem(sk,JSON.stringify(l.slice(-200)))}catch(e){}}
 if(curView==='acad')renderA()},4000);
var pSeen=null;setInterval(function(){if(!ME||!ME.approved)return;
 var ks=pendKeys().filter(function(k){var o=CACHE[k];return o.o!==ME.uid&&(ADMIN||(k.indexOf('acq:')===0&&canVal(o.v.mid,o.v.pid)))});
 if(pSeen===null){pSeen=ks;return}
 var nw=ks.filter(function(k){return pSeen.indexOf(k)<0});pSeen=ks;
 if(nw.length){var v=CACHE[nw[0]].v,p=pById(v.pid||v.by);stat('📥 Nouvelle demande'+(nw.length>1?'s ('+nw.length+')':'')+' : '+(p?p.nom+' · ':'')+reqLabel(nw[0],v)+(ADMIN?'. Voir Gestion → À valider.':''),2);beep();if(navigator.vibrate)navigator.vibrate(80)}},3000);
document.addEventListener('click',function(e){if(e.target.closest('[data-from]'))acStep='prog'},true);
var EYE='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',EYE0='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 5.2A10.7 10.7 0 0 1 12 5c6.500 0 10.500 7 10.500 7a17 17 0 0 1-3.200 4M6.600 6.600A17 17 0 0 0 1.500 12S5.500 19 12 19a10 10 0 0 0 4-.8M9.900 9.900a3 3 0 0 0 4.200 4.200"/></svg>';
function eyeify(i){if(i.dataset.eye)return;i.dataset.eye=1;var w=document.createElement('div'),b=document.createElement('button');w.className='pwb';i.before(w);w.appendChild(i);b.type='button';b.className='eye';b.innerHTML=EYE;b.setAttribute('aria-label','Afficher le mot de passe');b.setAttribute('aria-pressed','false');
 b.onclick=function(){var on=i.type==='password';i.type=on?'text':'password';b.innerHTML=on?EYE0:EYE;b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Masquer le mot de passe':'Afficher le mot de passe');i.focus()};w.appendChild(b)}
function eyeAll(){[].forEach.call(document.querySelectorAll('input[type=password]'),eyeify)}
eyeAll();new MutationObserver(function(){requestAnimationFrame(eyeAll)}).observe(document.body,{childList:true,subtree:true});
var acStep='list';
$('v_acad').addEventListener('click',function(e){if(e.target.closest('.ai'))acStep='prog'},true);
function acadSteps(){var el=$('v_acad'),ac=el.querySelector('.ac'),old=el.querySelector(':scope>.stp');if(old)old.remove();el.dataset.step=acStep;if(!ac||acStep==='list')return;
 var it=[['list','← Skills'],['prog','📚 Programme']];if(ac.querySelector('.ar'))it.push(['rank','🏅 Classement']);
 var bar=secBar(it,acStep,function(k){acStep=k;acadSteps();scrollTo(0,0)});bar.classList.add('stp');ac.before(bar)}
var acS=renderA;renderA=function(){acS();acadSteps()};
var annOpen={},meF=renderMe;renderMe=function(){meF();[].forEach.call($('v_me').querySelectorAll('.ann'),function(c){var h=c.querySelector('h3');if(!h)return;var k=h.textContent;c.classList.toggle('fold',!annOpen[k]);h.tabIndex=0;h.setAttribute('role','button');
 h.onclick=function(){annOpen[k]=!annOpen[k];c.classList.toggle('fold',!annOpen[k])};h.onkeydown=function(e){if(e.key==='Enter')h.onclick()}})};

$('v_acad').addEventListener('click',function(e){var b=e.target.closest('[data-yes],[data-no]');if(!b)return;var id=b.dataset.yes||b.dataset.no,o=CACHE['mod:'+id];if(!o)return;
 if(b.dataset.yes){if(!ADMIN)return;var v=Object.assign({},o.v);delete v.pending;v.at=Date.now();put('mod:'+id,v);toast('Module publié')}
 else{if(!confirm('Retirer la proposition « '+o.v.nom+' » ?'))return;rem('mod:'+id);Object.keys(CACHE).forEach(function(k){if(k.indexOf('acq:'+id+':')===0&&(ADMIN||CACHE[k].o===ME.uid))rem(k)})}
 rebuild();renderA()});
setInterval(function(){var t=document.querySelector('#tabs [data-v="academy"]');if(!t||!ME)return;var n=ADMIN?pendMods().length:0,b=t.querySelector('.pdn');if(!b){b=document.createElement('i');b.className='pdn';t.appendChild(b)}if(b.textContent!==String(n))b.textContent=n;b.hidden=!n},2000);
function pushAcademy(){Object.keys(acad.skills).forEach(function(k){var x=acad.skills[k];x.modules.forEach(function(m){put('mod:'+m.id,{id:m.id,skill:x.name,nom:m.nom,pts:m.pts,by:m.by,at:m.at});Object.keys(m.done||{}).forEach(function(pid){put('acq:'+m.id+':'+pid,{mid:m.id,pid:+pid,st:'valid',at:m.done[pid]})})})});rebuild()}
function renderAdm(){var el=$('v_adm');if(!ADMIN){el.innerHTML='';return}
 function draw(){var pend=USERS.filter(function(u){return !u.approved}).length;
  el.innerHTML='<div class="hero" style="margin-bottom:16px"><div class="hi"><h2>🛡️ Coordinateur</h2><div class="adx"><span>👥 <b>'+USERS.length+'</b> comptes</span><span>⏳ <b>'+pend+'</b> en attente</span><span>🔑 <b>'+USERS.filter(function(u){return u.reset}).length+'</b> oubliés</span></div></div></div>'
  +storeCard()+'<details class="dnx"><summary>📦 Importer l’ancienne Académie</summary>'+oldCard()+'</details>'+(function(){var un=people.filter(function(p){return !p.uid});return un.length?'<div class="ad2 me"><span></span><div><b>Lier mon compte à une fiche existante</b><br><small>Reprenez votre ancienne fiche (skills, points) au lieu d’en avoir une nouvelle.</small></div><div class="ca"><select id="lk_s">'+un.map(function(p){return '<option value="'+p.id+'">'+esc(p.nom)+'</option>'}).join('')+'</select><button class="btn sm" id="lk_b">Lier</button></div></div>':''})()
  +USERS.slice().sort(function(a,b){return ((b.reset?1:0)-(a.reset?1:0))||(a.approved-b.approved)||((b.role==='admin')-(a.role==='admin'))||String(a.nom).localeCompare(String(b.nom),'fr')}).map(function(u){var p=people.filter(function(x){return x.uid===u.uid})[0],me=u.uid===ME.uid,ad=u.role==='admin',ow=u.uid===ownUid()&&ME.uid!==ownUid();
   return '<div class="ad2'+(me?' me':'')+'"><span class="awi">'+(p?av(p):'<span class="av">'+esc((u.nom||'?').slice(0,2).toUpperCase())+'</span>')+'</span><div><b>'+esc(u.nom)+'</b>'+(ad&&u.approved?'<span class="adb" title="'+(u.uid===ownUid()?'Propriétaire':'Coordinateur')+'">'+(u.uid===ownUid()?'PRO':'COO')+'</span>':supBadge(u.uid))+(u.approved?'':' <span class="tag">· en attente</span>')+(u.reset?' <span class="adb">MOT DE PASSE OUBLIÉ</span>':'')+(me?' <span class="tag">· vous</span>':'')+'<br><small>'+esc(u.ident||'')+(hasP(u)?' · fiche « '+esc(hasP(u).nom)+' »':'')+'</small></div><div class="ca">'
   +(me||ow?'':!u.approved?linkSel(u)+'<button class="btn sm" data-ar="'+u.uid+':ok">✅ Approuver</button>':(hasP(u)?'':linkSel(u)+'<button class="ghost sm" data-ar="'+u.uid+':link">Lier</button>')+'<button class="ghost sm" data-ar="'+u.uid+':'+(ad?'demote':'promote')+'">'+(ad?'⬇️ Retirer':'⭐ Admin')+'</button><button class="ghost sm" data-ar="'+u.uid+':susp" title="Suspendre">⏸️ Bloquer</button><button class="'+(u.reset?'btn':'ghost')+' sm" data-rs="'+u.uid+'" title="Nouveau mot de passe">🔑 Code</button>')+'</div></div>'}).join('')}
 var paint=function(){draw();supBox();todoBox();admTabs()};paint();DB.users().then(function(u){USERS=u;if(curView==='admin')paint()})}
$('v_adm').addEventListener('click',function(e){if(e.target.id==='imp_c'){if(navigator.clipboard)navigator.clipboard.writeText(OLDCMD).then(function(){toast('Commande copiée')});return}if(e.target.id==='imp_b'&&ADMIN){importOld($('imp_t').value);return}if(e.target.id==='st_p'&&ADMIN){purgeMedia();return}if(e.target.id==='dg_f'&&ADMIN){diagFiches();return}if(e.target.id==='lk_b'&&ADMIN){var t=pById(+$('lk_s').value),m=myP();if(!t)return;put('person:'+t.id,Object.assign({},pj(t),{uid:ME.uid}));if(m&&m.id!==t.id)rem('person:'+m.id);rebuild();renderAdm();toast('Compte relié à la fiche « '+t.nom+' »');return}
 var b=e.target.closest('[data-ar]');if(!b||!ADMIN)return;var a=b.dataset.ar.split(':'),uid=a[0],act=a[1];if(uid===ME.uid)return;
 var u=USERS.filter(function(x){return x.uid===uid})[0],ch={link:{},ok:{approved:true},promote:{role:'admin',approved:true},demote:{role:'member'},susp:{approved:false}}[act];if(!u||!ch)return;
 if(act==='promote'&&!confirm('Nommer '+u.nom+' administrateur ? Cette personne aura tous les pouvoirs, sauf supprimer des comptes.'))return;if(act==='susp'&&!confirm('Suspendre '+u.nom+' ? Il/elle n’aura plus accès au réseau.'))return;
 var sl=document.querySelector('select[data-lk="'+uid+'"]'),pid=sl?+sl.value:0;
 if(act==='link'){if(pid)linkPerson(uid,pid).then(function(){rebuild();renderAdm();stat('✅ Fiche liée à ce compte',0)}).catch(function(e){CACHE['person:'+pid]&&(CACHE['person:'+pid].v.uid=undefined);rebuild();renderAdm();stat('❌ Liaison refusée : '+(e&&e.message||'erreur'),1)});return}
 var lk=(act==='ok'&&pid)?linkPerson(uid,pid):Promise.resolve();
 lk.then(function(){return DB.setUser(uid,ch)}).then(function(){Object.assign(u,ch);ntfRole(act,uid);rebuild();renderAdm();toast(act==='ok'&&pid?'Compte approuvé et relié à sa fiche':'Compte mis à jour')})});
var rSk='';
function rankFor(sk){var x=sk?aGet(sk):null;return people.map(function(p){return{p:p,e:sk?aEarn(x,p.id):totalPts(p.id)}}).sort(function(a,b){return b.e-a.e||a.p.nom.localeCompare(b.p.nom,'fr')})}
function renderRank(){var el=$('v_rank'),sk=rSk,x=sk?aGet(sk):null,rk=rankFor(sk),mx=Math.max.apply(null,[1].concat(rk.map(function(r){return r.e}))),me=myP(),
 names=aSkills().filter(function(n){var y=aGet(n);return y&&y.modules.length}),mi=me?rk.map(function(r){return r.p.id}).indexOf(me.id):-1,top=rk.filter(function(r){return r.e>0}).slice(0,3);
 var h='<div class="chs"><button class="chp'+(!sk?' on':'')+'" data-rk="">Global</button>'+names.map(function(n){return '<button class="chp'+(sk&&norm(n)===norm(sk)?' on':'')+'" data-rk="'+esc(n)+'">'+esc(n)+'</button>'}).join('')+'</div>';
 if(mi>=0){var moi=rk[mi],dev=rk.slice(0,mi).filter(function(r){return r.e>moi.e}).pop(),reste=dev?dev.e-moi.e+1:0;
  h+='<div class="rkme"><div class="row"><div class="sp"><b>Vous êtes '+(mi?(mi+1)+'e':'1er')+' sur '+rk.length+'</b><small>'+(dev?'Encore '+reste+' pt'+(reste>1?'s':'')+' pour dépasser '+esc(dev.p.nom):(moi.e>0?'Vous êtes en tête':'Validez un module pour marquer des points'))+'</small></div><strong>'+moi.e+(x?'<em> / '+aTot(x)+'</em>':'')+'</strong></div><div class="lbb"><i style="width:'+(dev?Math.round(moi.e/dev.e*100):moi.e>0?100:0)+'%"></i></div></div>'}
 if(top.length){var o=[top[1],top[0],top[2]].filter(Boolean);h+='<div class="pod">'+o.map(function(r){var pl=top.indexOf(r)+1;return '<div class="pdm p'+pl+'" data-pf="'+r.p.id+'"><span class="awi">'+av(r.p)+'</span><b>'+esc(r.p.nom)+bdg(r.p)+'</b><small>'+r.e+' pts</small><div class="bs">'+pl+'</div></div>'}).join('')+'</div>'}
 var liste=rk.map(function(r,i){return '<button class="lbr'+(me&&r.p.id===me.id?' on':'')+'" data-pf="'+r.p.id+'"><span class="rk2">'+(i+1)+'</span><span class="awi">'+av(r.p)+'</span><span class="lbm"><span>'+esc(r.p.nom)+bdg(r.p)+'</span><span class="lbb"><i style="width:'+r.e/mx*100+'%"></i></span></span><b>'+r.e+'</b></button>'}).join('');
 el.innerHTML='<div class="rkw"><div class="rkl">'+h+'</div><div class="rkr">'+liste+'</div></div>'}
$('v_rank').addEventListener('click',function(e){var b=e.target.closest('[data-rk],[data-pf]');if(!b)return;if(b.dataset.rk!==undefined){rSk=b.dataset.rk;renderRank();return}showProfile(+b.dataset.pf)});
var ONL={},onCh=null;
function renderMe(){var el=$('v_me'),p=myP();if(!p){el.innerHTML='<div class="empty">Profil introuvable.</div>';return}
 var rk=gRank(p.id),L=rankList(),up=rk.r>1?L[rk.r-2]:null,sk=(p.sk||[]).slice().sort(function(a,b){return b.l-a.l});
 var msgs=0,got=0,done=0,todo=[];Object.keys(CACHE).forEach(function(k){if(k.indexOf('msg:')===0&&CACHE[k].v.uid===ME.uid)msgs++;if(k.indexOf('rx:')===0){var m=CACHE[k.slice(3,k.lastIndexOf(':'))];if(m&&m.v.uid===ME.uid)got++}});
 Object.keys(acad.skills||{}).forEach(function(n){var x=acad.skills[n];x.modules.forEach(function(m){if(m.done&&m.done[p.id])done++;else todo.push({s:x.name,m:m,w:sk.some(function(z){return norm(z.n)===norm(x.name)})?1:0})})});todo.sort(function(a,b){return b.w-a.w||b.m.pts-a.m.pts});
 var on=people.filter(function(q){return q.uid&&q.uid!==ME.uid&&ONL[q.uid]});
 var bad=function(ic,t,v,n){return '<div class="bg2'+(v>=n?' ok':'')+'">'+ic+'<b>'+t+'</b><i><u style="width:'+Math.min(100,v/n*100)+'%"></u></i><small>'+Math.min(v,n)+' / '+n+'</small></div>'};
 var sec=function(h,x){return '<h4>'+h+'</h4>'+x},none=function(t){return '<div class="tag">'+t+'</div>'};
 var T={home:'<div class="pfn">🎯 '+(up?'Encore <b>'+(up.e-rk.pts+1)+' pts</b> pour dépasser '+esc(up.p.nom.split(' ')[0]):'Vous êtes en tête !')+'</div>'+sec('À faire maintenant','<div class="pfg">'+(todo.slice(0,3).map(function(t){return '<button class="sc" data-sk="'+esc(t.s)+'"><small>'+esc(t.s)+'</small><b>'+esc(t.m.nom)+'</b><span class="pts2">+'+t.m.pts+' pts</span></button>'}).join('')||none('Aucun module en attente.'))+'</div>'),
  sk:'<div class="pfg">'+(sk.map(function(z){var x=aGet(z.n),t=x?aTot(x):0,pc=t?Math.round(Math.min(100,z.l/t*100)):100;return '<button class="sc ring" data-sk="'+esc(z.n)+'"><span style="--p:'+pc+'%"><em>'+pc+'%</em></span><b>'+esc(z.n)+'</b><small>'+z.l+(t?' / '+t:'')+' pts</small></button>'}).join('')||none('Aucun skill pour l’instant.'))+'</div>',
  mb:membresHTML(),
  pr:annHTML(p),
  so:'<div class="pfg">'+bad('💬','Bavard',msgs,20)+bad('🎓','Apprenti',done,5)+bad('⭐','Apprécié',got,10)+bad('🏆','Podium',rk.r<=3&&rk.pts>0?1:0,1)+'</div>'+sec('En ligne ('+on.length+')','<div class="onl">'+(on.map(function(q){return '<button data-who="'+q.id+'"><span class="awi" data-pf="'+q.id+'">'+av(q)+'</span>'+esc(q.nom.split(' ')[0])+'</button>'}).join('')||none('Personne d’autre.'))+'</div>')};
 var keep=el.querySelector('.pfb'),y=keep?keep.scrollTop:0,n=annCount(p);
 el.innerHTML='<div class="pf"><div class="pfh"><span class="awi" data-pf="'+p.id+'">'+av(p)+'</span><div class="pfw"><h2>'+esc(p.nom)+'</h2></div><div class="pfr"><b>#'+rk.r+'</b><small>'+rk.pts+' pts</small></div><button type="button" class="pfg-ic" id="me_g" aria-label="Réglages">'+GEAR+'</button></div>'
 +'<div class="pft">'+[['home','🎯','Objectif'],['sk','📊','Skills'],['pr','📁','Projets'],['so','🏆','Badges'],['mb','👥','Membres']].map(function(t){return '<button data-pt="'+t[0]+'" class="'+(ptab===t[0]?'on':'')+'">'+t[1]+'<span>'+t[2]+(t[0]==='pr'&&n?' ('+n+')':'')+'</span></button>'}).join('')+'</div><div class="pfb">'+T[ptab]+'</div></div>';el.querySelector('.pfb').scrollTop=y}
var ptab='home';
function anns(){return Object.keys(CACHE).filter(function(k){return k.indexOf('ann:')===0}).map(function(k){return CACHE[k].v}).sort(function(a,b){return b.at-a.at})}
function lack(p,a){return a.needs.map(function(n){var z=(p.sk||[]).filter(function(x){return norm(x.n)===norm(n.s)})[0];return{s:n.s,l:n.l,have:z?z.l:0}}).filter(function(n){return n.have<n.l})}
function myApp(a){var o=CACHE['app:'+a.id+':'+ME.uid];return o&&o.v}
function annCount(p){if(ADMIN)return Object.keys(CACHE).filter(function(k){return k.indexOf('app:')===0&&CACHE[k].v.st==='requested'}).length;return myEvents(p).length+myProjs(p).length+anns().filter(function(a){return !a.closed&&!myApp(a)&&!lack(p,a).length}).length}
function myProjs(p){return (projects||[]).filter(function(x){return (x.pers||[]).indexOf(p.id)>=0})}
function annHTML(p){
 var list=(projects||[]).map(function(x){return{id:x.id,nom:x.nom,desc:'',pers:x.pers||[],posts:(x.besoins||[]).map(function(b){return{s:b.skill,l:b.niv}})}})
  .concat(anns().filter(function(a){return ADMIN||!a.closed||myApp(a)}).map(function(a){return{id:a.id,nom:a.nom,desc:a.desc,pers:a.pers||[],posts:a.needs,ann:1}}));
 return (ADMIN?'<button class="btn" id="an_new">＋ Annoncer un projet</button>':'')+(list.map(function(x){var m=myApp(x),inIt=x.pers.indexOf(p.id)>=0,posts=x.posts.length?x.posts:[{s:'',l:0}],z='';
  var team=x.pers.map(pById).filter(Boolean).map(function(q){return '<span>'+esc(q.nom)+'</span>'}).join('')||'<small>Personne pour l’instant</small>';
  if(ADMIN)z=Object.keys(CACHE).filter(function(k){return k.indexOf('app:'+x.id+':')===0}).map(function(k){var v=CACHE[k].v,q=pById(v.pid);return '<div class="apl"><b>'+esc(q?q.nom:'Membre')+(v.skill?' · '+esc(v.skill):'')+'</b>'+(v.st==='requested'?'<button class="btn sm" data-ap="'+k+'" data-st="valid">✅ Accepter</button><button class="ghost sm" data-ap="'+k+'" data-st="no">✕ Refuser</button>':'<span>'+(v.st==='valid'?'✅ Acceptée':'✕ Refusée')+'</span>')+'</div>'}).join('')+(x.ann?'<button class="ghost sm" data-andel="'+x.id+'">🗑 Supprimer</button>':'');
  else if(inIt)z='<b>✅ Vous faites partie du projet</b>';
  else if(m)z='<b>'+(m.skill?esc(m.skill)+' : ':'')+(m.st==='valid'?'✅ Acceptée':m.st==='no'?'✕ Refusée':'⏳ En attente du coordinateur')+'</b>';
  else z='<b>Rejoindre :</b>'+posts.map(function(n){var have=n.s?lvl(p,n.s):0;return !n.s||have>=n.l?'<button class="btn sm" data-join="'+x.id+'" data-s="'+esc(n.s)+'">'+(n.s?'⭐ Suggéré : '+esc(n.s):'🚀 Rejoindre')+'</button>':'<button class="ghost sm" data-learn="'+esc(n.s)+'">🎓 '+esc(n.s)+' : '+have+' / '+n.l+' pts</button>'}).join('');
  return '<div class="ann"><h3>'+esc(x.nom)+'</h3>'+(x.desc?'<p>'+esc(x.desc)+'</p>':'')+'<div class="chips">'+team+'</div>'+z+'</div>'}).join('')||'<div class="tag">Aucun projet pour l’instant.</div>')}
function annForm(){var o=document.createElement('div');o.className='ldg';var names={};(catalog||[]).forEach(function(c){names[typeof c==='string'?c:c.n||c.nom]=1});Object.keys(acad.skills||{}).forEach(function(k){names[acad.skills[k].name]=1});
 o.innerHTML='<div class="anf"><b>Nouveau projet</b><input id="an_n" placeholder="Nom du projet" maxlength="60"><textarea id="an_d" placeholder="Description" maxlength="300"></textarea>'+[1,2,3].map(function(){return '<p><input class="an_s" list="an_l" placeholder="Skill requis"><input class="an_p" type="number" min="0" placeholder="Points"></p>'}).join('')+'<datalist id="an_l">'+Object.keys(names).map(function(n){return '<option value="'+esc(n)+'">'}).join('')+'</datalist><button class="btn" id="an_ok">Publier</button><button class="ghost" id="an_x">Annuler</button></div>';document.body.appendChild(o);
 o.onclick=function(e){if(e.target.id==='an_x')o.remove();if(e.target.id!=='an_ok')return;var nm=o.querySelector('#an_n').value.trim(),pts=o.querySelectorAll('.an_p'),needs=[];o.querySelectorAll('.an_s').forEach(function(x,i){if(x.value.trim())needs.push({s:x.value.trim(),l:Math.max(1,+pts[i].value||1)})});
  if(!nm||!needs.length){toast('Nom et au moins un skill requis');return}var id=Date.now();put('ann:'+id,{id:id,nom:nm,desc:o.querySelector('#an_d').value.trim(),needs:needs,at:id});o.remove();renderMe()}}
$('v_me').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
 if(d.pt)ptab=d.pt;else if(b.id==='an_new')return annForm();
 else if(d.apply)put('app:'+d.apply+':'+ME.uid,{ann:+d.apply,pid:myP().id,st:'requested'});
 else if(d.ap&&ADMIN)put(d.ap,Object.assign({},CACHE[d.ap].v,{st:d.st}));
 else if(d.andel&&ADMIN){if(!confirm('Supprimer ce projet ?'))return;rem('ann:'+d.andel);Object.keys(CACHE).forEach(function(k){if(k.indexOf('app:'+d.andel+':')===0)rem(k)})}else return;renderMe()});
var annSeen=0,annSig='';
setInterval(function(){var t=document.querySelector('#tabs [data-v="me"]'),p=ME&&ME.approved&&myP();if(!t||!p)return;var n=annCount(p),b=t.querySelector('.pdn');if(!b){b=document.createElement('i');b.className='pdn';t.appendChild(b)}if(b.textContent!==String(n))b.textContent=n;b.hidden=!n;
 if(n>annSeen){toast(ADMIN?'📁 Nouvelle candidature':'📁 Un projet vous concerne');beep()}annSeen=n;
 var sig=JSON.stringify(Object.keys(CACHE).filter(function(k){return /^(ann|app):|^(projects|comps)$/.test(k)}).map(function(k){return CACHE[k].v}));if(sig!==annSig){annSig=sig;if(curView==='me')renderMe()}},3000);
function onPaint(){var st=$('onst');if(!st){st=document.createElement('style');st.id='onst';document.head.appendChild(st)}
 st.textContent=people.filter(function(q){return q.uid&&ONL[q.uid]}).map(function(q){return '.awi[data-on="'+q.id+'"],.awi[data-pf="'+q.id+'"]{border-radius:50%;box-shadow:0 0 0 2px var(--panel),0 0 0 4px #3ecf8e}b[data-pf="'+q.id+'"]::after{content:" ●";color:#3ecf8e}'}).join('');if(curView==='me')renderMe();onBar()}
var SEENON={},syncOn=false,lastPoll=0,lastBeat=0,lastFull=Date.now(),busyS=false;
function beat(k){if(k.indexOf('rx:on:')!==0)return false;var u=k.slice(6);if(ME&&u!==ME.uid){SEENON[u]=Date.now();if(!ONL[u]){ONL[u]=1;onPaint()}}return true}
async function delDoc(k,label,cb){var old=CACHE[k];if(!old)return;delete CACHE[k];delete snapJ[k];rebuild();renderA();
 if(!SDB||!SDB.sb){DB.del(k);stat('✅ '+label,0);if(cb)cb();return}
 var e=null,n=0;try{var r=await SDB.sb.from('docs').delete().eq('key',k).select('key');e=r.error;n=(r.data||[]).length}catch(x){e=x}
 if(!e&&n){stat('✅ '+label,0);if(cb)cb();return}
 CACHE[k]=old;snapJ[k]=sj(old.v);rebuild();renderA();try{renderAdm()}catch(x){}
 stat('❌ Refusé par le serveur : '+(e?e.message:'aucune ligne supprimée (droits insuffisants)'),1)}
async function sqlCheck(){if(!ADMIN||!SDB||!SDB.sb)return;var r=await SDB.sb.rpc('ark_sql_version');if(r.error||+r.data<12)stat('⚠️ Le script SQL n’est pas à jour dans Supabase : relancez squad-setup.sql (SQL Editor → Run)',1)}
setTimeout(function(){if(ME&&ME.approved)sqlCheck().catch(function(){})},6000);
async function fetchDocs(sb,keys){var got={},failed=[],ch=[],pk=keys.filter(function(k){return k.indexOf('person:')===0}),ok=keys.filter(function(k){return k.indexOf('person:')!==0});
 for(var i=0;i<pk.length;i+=3)ch.push(pk.slice(i,i+3));for(var j=0;j<ok.length;j+=50)ch.push(ok.slice(j,j+50));
 async function one(c){for(var t=0;t<3;t++){try{var r=await sb.from('docs').select('key,value,owner').in('key',c);if(!r.error&&r.data){r.data.forEach(function(d){got[d.key]={v:d.value,o:d.owner}});return}}catch(e){}await new Promise(function(z){setTimeout(z,500*(t+1))})}c.forEach(function(k){failed.push(k)})}
 for(var q=0;q<ch.length;q+=4)await Promise.all(ch.slice(q,q+4).map(one));return{got:got,failed:failed}}