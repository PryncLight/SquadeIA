var KEY='squad_people_v1';
var seed=[
{id:1,nom:'Malala Rabe',tag:'Régie live',age:27,genre:'Femme',tel:'+261 34 00 000 01',email:'malala@exemple.mg',adr:'Antananarivo',sit:'Célibataire',int:['Musique','Photo'],sk:[{n:'Régie son',l:42},{n:'Chant',l:18}]},
{id:2,nom:'Hery Andria',tag:'Animation lumière',age:31,genre:'Homme',tel:'+261 34 00 000 02',email:'hery@exemple.mg',adr:'Antananarivo',sit:'Marié(e)',int:['Football','DJ'],sk:[{n:'Éclairage scène',l:55},{n:'Montage vidéo',l:23}]},
{id:3,nom:'Fanja Tiana',tag:'Écran géant',age:24,genre:'Femme',tel:'+261 34 00 000 03',email:'fanja@exemple.mg',adr:'Antsirabe',sit:'En couple',int:['Gaming','Design'],sk:[{n:'Montage vidéo',l:47},{n:'Graphisme',l:35}]},
{id:4,nom:'Tiana Miary',tag:'Chanteuse',age:22,genre:'Femme',tel:'',email:'',adr:'Antananarivo',sit:'Célibataire',int:['Chant','Danse'],sk:[{n:'Chant',l:61}]},
{id:5,nom:'Nirina Solo',tag:'Chef de projet',age:35,genre:'Homme',tel:'+261 34 00 000 05',email:'nirina@exemple.mg',adr:'Toamasina',sit:'Marié(e)',int:['Lecture','Voyage'],sk:[{n:'Gestion de projet',l:70},{n:'Communication',l:52}]},
{id:6,nom:'Lalaina Voahangy',tag:'Graphiste',age:29,genre:'Femme',tel:'',email:'lalaina@exemple.mg',adr:'Antananarivo',sit:'Divorcé(e)',int:['Dessin','Cinéma'],sk:[{n:'Graphisme',l:66},{n:'Communication',l:30}]}
];
var people=load(),dupOf={},cur=null,editId=null,photo='',tmp=[],catalog=loadCat();
var CK='squad_catalog_v1';
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim()}
function loadCat(){var c=[];try{var s=JSON.parse(localStorage.getItem(CK)||'[]');if(Array.isArray(s))c=s}catch(e){}
 people.forEach(function(p){(p.sk||[]).forEach(function(k){c.push(k.n)})});
 var seen={},out=[];c.forEach(function(n){var k=norm(n);if(k&&!seen[k]){seen[k]=1;out.push(n)}});
 return out.sort(function(a,b){return a.localeCompare(b,'fr')})}
function storeCat(){try{localStorage.setItem(CK,JSON.stringify(catalog))}catch(e){}}
function findSk(n){var k=norm(n);for(var i=0;i<catalog.length;i++)if(norm(catalog[i])===k)return catalog[i];return null}
function nb(n){var k=norm(n);return people.filter(function(p){return (p.sk||[]).some(function(s){return norm(s.n)===k})}).length}
function sugg(){var v=$('f_sk').value.trim(),k=norm(v);
 var m=catalog.filter(function(n){return !k||norm(n).indexOf(k)>-1}).slice(0,6);
 var h=m.map(function(n){var c=nb(n);return '<div class="si" data-n="'+esc(n)+'">'+esc(n)+'<small>'+c+' pers.</small></div>'}).join('');
 if(v&&!findSk(v))h+='<div class="si new" data-n="'+esc(v)+'">+ Créer « '+esc(v)+' »</div>';
 $('sg').innerHTML=h;$('sg').style.display=h?'block':'none'}
var backTo='';
function holders(n){var k=norm(n),out=[];people.forEach(function(p){(p.sk||[]).forEach(function(s){if(norm(s.n)===k)out.push({p:p,l:s.l})})});out.sort(function(a,b){return b.l-a.l||a.p.nom.localeCompare(b.p.nom,'fr')});return out}
function rankOf(p,n){var h=holders(n),me=null;h.forEach(function(x){if(x.p.id===p.id)me=x});if(!me)return null;return{r:1+h.filter(function(x){return x.l>me.l}).length,n:h.length}}
function ord(r){return r===1?'1er':r+'e'}
function showDr(html){$('dr').classList.remove('sheet');$('dr').innerHTML=html;$('md').classList.remove('on');$('ov').classList.add('on');$('dr').classList.add('on');$('dr').scrollTop=0}
function rankView(n,from){
 backTo=from||'';
 var h=holders(n),mx=h.length&&h[0].l>0?h[0].l:1;
 var rows=h.map(function(x){
  var above=h.filter(function(y){return y.l>x.l}),r=1+above.length;
  var nx=above.length?Math.min.apply(null,above.map(function(y){return y.l})):0,d=nx-x.l+1;
  var gap=above.length?'Encore '+d+' pt'+(d>1?'s':'')+' pour passer devant':'En tête';
  return '<div class="rk" data-id="'+x.p.id+'"><span class="n'+(r<=3?' p'+r:'')+'">'+r+'</span>'+av(x.p)+'<div><b>'+esc(x.p.nom)+'</b><small>'+gap+'</small><div class="bg"><i style="width:'+Math.round(x.l/mx*100)+'%"></i></div></div><span class="lv">Niv. '+x.l+'</span></div>'}).join('');
 showDr('<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd"><h2>'+esc(n)+'</h2><div class="tag">'+h.length+' personne'+(h.length>1?'s':'')+' · classé par niveau</div></div>'+(backTo?'<button class="ghost" id="bk">← Retour</button>':'')+'<div class="sec">'+(rows||'<div class="tag">Personne n’a encore ce skill.</div>')+'</div>');
}
function listView(){
 backTo='';
 var items=catalog.map(function(n){var hs=holders(n);return{n:n,c:hs.length,t:hs[0]}}).filter(function(o){return o.c>0}).sort(function(a,b){return b.c-a.c||a.n.localeCompare(b.n,'fr')});
 var rows=items.map(function(o){return '<div class="rk" data-sk="'+esc(o.n)+'" data-from="list"><div><b>'+esc(o.n)+'</b><small>'+o.c+' pers. · en tête : '+esc(o.t.p.nom)+' ('+o.t.l+')</small></div><span class="lv">›</span></div>'}).join('');
 showDr('<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd"><h2>Classements</h2><div class="tag">Choisissez un skill pour voir qui est en tête.</div></div><div class="sec">'+(rows||'<div class="tag">Aucun skill pour le moment.</div>')+'</div>');
}
var TK='squad_teams_v1';
function loadT(){try{var s=localStorage.getItem(TK);if(s){var o=JSON.parse(s);if(o&&Array.isArray(o.teams))return o}}catch(e){}
 return{teams:[{id:1,nom:'Audiovisuel',postes:[{id:11,nom:'Écran géant',pers:[]},{id:12,nom:'Régie live',pers:[1]},{id:13,nom:'Animation lumière',pers:[2]}]}],sel:1}}
var TS=loadT(),teams=TS.teams,selT=TS.sel,pickPo=null,m2cb=null;
function saveT(){try{localStorage.setItem(TK,JSON.stringify({teams:teams,sel:selT}))}catch(e){}}
function curT(){return teams.filter(function(x){return x.id===selT})[0]||teams[0]||null}
function pById(id){id=dupOf[id]||id;return people.filter(function(p){return p.id===id})[0]}
function assigned(t){var a=[];t.postes.forEach(function(po){po.pers.forEach(function(id){if(pById(id)&&a.indexOf(id)<0)a.push(id)})});return a}
var GAP=16,CW=190,CH=226,panelPo=null,fromPanel=false,drag=null;
function cvCols(){var W=$('v_teams').clientWidth||Math.max(320,window.innerWidth-32);return Math.max(1,Math.floor((W+GAP)/(CW+GAP)))}
function gp(t){return t.postes.slice()}
function layout(t,cols){var occ={},res={};
 var ps=gp(t).sort(function(a,b){return (a.row==null?1e9:a.row)-(b.row==null?1e9:b.row)||(a.col==null?1e9:a.col)-(b.col==null?1e9:b.col)});
 ps.forEach(function(po){var c=po.col==null?0:Math.min(po.col,cols-1),r=po.row==null?0:po.row,k=r*cols+c;while(occ[k])k++;occ[k]=1;res[po.id]={col:k%cols,row:Math.floor(k/cols)}});
 return res}
function freeCell(t){var cols=cvCols(),res=layout(t,cols),occ={};gp(t).forEach(function(po){occ[res[po.id].row*cols+res[po.id].col]=1});var k=0;while(occ[k])k++;return{c:k%cols,r:Math.floor(k/cols)}}
var rt={},pend=null;
function R(po){return rt[po.id]||(rt[po.id]={i:0,t:0})}
function plist(po){return po.pers.map(pById).filter(Boolean)}
function fmt(d){var h=Math.floor(d/3600),m=Math.floor(d%3600/60),x=d%60;return h+':'+(m<10?'0':'')+m+':'+(x<10?'0':'')+x}
function stackHTML(po,f){var n=f.length,i=R(po).i%n;return f.map(function(p,k){var q=Math.min((k-i+n)%n,9);return '<div class="st" data-pid="'+p.id+'" data-k="'+k+'" data-p="'+Math.min(q,3)+'" style="z-index:'+(10-q)+'">'+av(p)+'<div class="nm">'+esc(p.nom)+'</div></div>'}).join('')}
function gridHTML(f){var n=f.length,c=Math.ceil(Math.sqrt(n)),r=Math.ceil(n/c);return '<div class="gm" style="grid-template-columns:repeat('+c+',1fr);grid-template-rows:repeat('+r+',1fr)">'+f.map(function(p){return '<div class="gt" data-pid="'+p.id+'">'+av(p)+'<div class="nm">'+esc(p.nom)+'</div></div>'}).join('')+'</div>'}
function fmtU(d){var h=Math.floor(d/3600),m=Math.floor(d%3600/60),x=d%60;return h+'h '+(m<10?'0':'')+m+'m '+(x<10?'0':'')+x+'s'}
function pcard(po){var f=plist(po),a=f[0],m=po.mode||'stack',g=m==='grid'&&f.length>1,ln=m==='line',r=R(po),d=po.dur|0,timed=d>0&&f.length>1&&!g,stk=!ln&&!g,rem=Math.max(0,d-r.t);
 return '<div class="pc'+(a?'':' free')+(ln?' line':'')+'" data-po="'+po.id+'" data-run="'+(r.run?1:0)+'" style="'+(ln?'width:'+LW+'px;':'')+'left:'+po.x+'px;top:'+po.y+'px"><button class="dh" aria-label="Déplacer le poste">⋮⋮</button>'
 +(f.length>1&&stk?'<span class="bd">+'+(f.length-1)+'</span>':'')
 +'<div class="pi'+(a&&stk?' stk':'')+'">'+(!a?'':ln?lrHTML(po):g?gridHTML(f):stackHTML(po,f))
 +(f.length>1&&stk?'<div class="ctl">'+(timed?'<button class="go">▶ Démarrer</button>':'')+'<button class="nx" aria-label="Personne suivante">Suivant ↻</button></div>':'')+'</div>'
 +(timed?'<div class="tm"><div class="tb"><i style="width:'+(rem/d*100)+'%"></i></div><b>'+fmtU(rem)+'</b></div>':'')
 +'<div class="pn">'+esc(po.nom)+'</div></div>'}
function lrHTML(po){var f=plist(po),n=f.length,i=R(po).i%n,cs='',timed=(po.dur|0)>0&&n>1;
 for(var d=-2;d<=2;d++){var k=(n>1||d===0)?((i+d)%n+n)%n:null;
  cs+=k==null?'<div class="lc empty"></div>':'<div class="lc'+(d===0?' cur':'')+(Math.abs(d)===2?' far':'')+'" data-pid="'+f[k].id+'" data-ln="'+po.id+'" data-d="'+d+'">'+av(f[k])+'<div class="nm">'+esc(f[k].nom)+'</div>'+(d===0&&timed?'<button class="go">▶ Démarrer</button>':'')+'</div>'}
 return '<div class="lr"><div class="tr">'+cs+'</div></div>'}
function sync(po){var card=document.querySelector('.pc[data-po="'+po.id+'"]');if(!card)return;var r=R(po),d=po.dur|0;card.dataset.run=r.run?1:0;
 var f=card.querySelector('.tb i'),b=card.querySelector('.tm b');if(f&&d>0){var rem=Math.max(0,d-r.t);f.style.width=(rem/d*100)+'%';b.textContent=fmtU(rem)}}
function setPos(card,po,skip){var n=plist(po).length,i=R(po).i%n;[].forEach.call(card.querySelectorAll('.st'),function(e){if(e===skip)return;var q=Math.min((+e.dataset.k-i+n)%n,9);e.classList.remove('out');e.dataset.p=Math.min(q,3);e.style.zIndex=10-q})}
function adv(id,dir,auto){var t=curT(),po=t&&t.postes.filter(function(x){return x.id===id})[0];if(!po)return;
 var n=plist(po).length,r=R(po);if(n<2||po.mode==='grid'){r.run=false;sync(po);return}if(r.busy)return;dir=dir||1;
 if(!auto){r.t=0;sync(po)}
 function fin(){r.busy=0;if(auto){r.run=!!po.loop;r.t=0}sync(po)}
 var card=document.querySelector('.pc[data-po="'+id+'"]');if(!card){r.i=(r.i+dir+n)%n;fin();return}
 if(po.mode==='line'){var tr=card.querySelector('.tr');if(!tr){r.i=(r.i+dir+n)%n;fin();return}r.busy=1;var c=tr.children;
  c[2].classList.remove('cur');c[2+dir].classList.add('cur');
  if(dir>0){c[4].classList.remove('far');c[1].classList.add('far')}else{c[0].classList.remove('far');c[3].classList.add('far')}
  tr.classList.add(dir>0?'fw':'bw');
  setTimeout(function(){r.i=(r.i+dir+n)%n;card.querySelector('.lr').outerHTML=lrHTML(po);fin()},840);return}
 var top=card.querySelector('.st[data-p="0"]');r.busy=1;if(top)top.classList.add('out');
 r.i=(r.i+1)%n;setPos(card,po,top);
 setTimeout(function(){if(top){top.classList.add('nt');top.classList.remove('out');top.style.opacity='0';setPos(card,po);void top.offsetWidth;top.style.opacity='';top.classList.remove('nt')}fin()},700)}
setInterval(function(){var t=curT();if(!t||$('v_teams').hidden)return;t.postes.forEach(function(po){var d=po.dur|0,r=R(po);if(d<1||po.mode==='grid'||!r.run||r.busy||plist(po).length<2)return;r.t++;sync(po);if(r.t>=d)adv(po.id,1,true)})},1000);
var LW=470,xpOpen=false,xpFmt='png';
function psz(po){return{w:po.mode==='line'?LW:CW,h:CH}}
function autoSpot(t){var ps=gp(t).filter(function(p){return p.x!=null});
 for(var k=0;k<300;k++){var x=(k%4)*(CW+GAP),y=Math.floor(k/4)*(CH+GAP);if(!ps.some(function(p){return x<p.x+psz(p).w&&p.x<x+CW&&y<p.y+CH&&p.y<y+CH}))return{x:x,y:y}}return{x:0,y:0}}
function pxy(t){t.postes.forEach(function(po){if(po.x==null||po.y==null){if(po.col!=null&&po.row!=null){po.x=po.col*(CW+GAP);po.y=po.row*(CH+GAP)}else{var f=autoSpot(t);po.x=f.x;po.y=f.y}}})}
function canvasHTML(t){pxy(t);
 return '<div class="vp'+(pend?' pend':'')+'" id="vp"><div class="wd" id="wd">'+gp(t).map(function(po){return pcard(po)}).join('')+'</div>'
 +(pend?'<div class="pendb">Cliquez sur le plan pour placer « '+esc(pend)+' » <button class="sb" id="pa">Auto</button><button class="sb" id="px">Annuler</button></div>':'')
 +'<div class="zc"><button class="sb" data-z="out" aria-label="Dézoomer">−</button><span id="zp"></span><button class="sb" data-z="in" aria-label="Zoomer">+</button><button class="sb" data-z="fit">Vue d’ensemble</button></div>'
 +'<div class="hint">Molette : zoom · photo → poste : affecter (Ctrl : copier) · photo → photo : échanger · nom ou ⋮⋮ : déplacer le poste · double-clic : nouveau poste · Alt : sans aimantation</div>'
 +(xpOpen?'<div class="xp"><canvas id="xpc" width="240" height="120"></canvas><div class="tag" id="xpi"></div><div class="xr"><button class="sb'+(xpFmt==='png'?' on':'')+'" data-f="png">PNG</button><button class="sb'+(xpFmt==='jpg'?' on':'')+'" data-f="jpg">JPG</button><button class="btn" id="xd">Télécharger</button><button class="sb" id="xc" aria-label="Fermer">×</button></div></div>':'')+'</div>'}
var imgC={};
function loadImg(src){return new Promise(function(ok){if(!src)return ok(null);if(imgC[src])return ok(imgC[src]);var i=new Image();if(!/^data:/.test(src))i.crossOrigin='anonymous';i.onload=function(){imgC[src]=i;ok(i)};i.onerror=function(){ok(null)};i.src=src})}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function drawCover(c,im,x,y,w,h){var k=Math.max(w/im.width,h/im.height),dw=im.width*k,dh=im.height*k;c.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh)}
function fitTxt(c,t,mw){if(c.measureText(t).width<=mw)return t;while(t.length>1&&c.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…'}
function tile(c,p,x,y,w,h,fs){c.save();rr(c,x,y,w,h,6);c.clip();var im=p.photo?imgC[p.photo]:null;
 if(im)drawCover(c,im,x,y,w,h);else{var g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'hsl('+hue(p.nom)+',55%,38%)');g.addColorStop(1,'hsl('+((hue(p.nom)+40)%360)+',60%,25%)');c.fillStyle=g;c.fillRect(x,y,w,h);c.fillStyle='#fff';c.font='700 '+Math.min(w,h)*.35+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(ini(p.nom),x+w/2,y+h/2)}
 var gr=c.createLinearGradient(0,y+h-fs*2.8,0,y+h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.8)');c.fillStyle=gr;c.fillRect(x,y+h-fs*2.8,w,fs*2.8);
 c.fillStyle='#fff';c.font='500 '+fs+'px sans-serif';c.textAlign='center';c.textBaseline='alphabetic';c.fillText(fitTxt(c,p.nom,w-6),x+w/2,y+h-fs*.6);c.restore()}
async function exportCanvas(t,sc){pxy(t);var ps=t.postes,M=40,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
 ps.forEach(function(p){var z=psz(p);x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x+z.w);y1=Math.max(y1,p.y+z.h)});if(!ps.length){x0=y0=0;x1=CW;y1=CH}
 var all=[];ps.forEach(function(po){plist(po).forEach(function(p){if(p.photo)all.push(p.photo)})});await Promise.all(all.map(loadImg));
 var cv=document.createElement('canvas');cv.width=Math.round((x1-x0+2*M)*sc);cv.height=Math.round((y1-y0+2*M)*sc);
 var c=cv.getContext('2d');c.scale(sc,sc);c.fillStyle=(t.event?'#161004':'#0d0d0f');c.fillRect(0,0,cv.width/sc,cv.height/sc);c.translate(M-x0,M-y0);
 ps.forEach(function(po){var z=psz(po),x=po.x,y=po.y,w=z.w,h=z.h,B=28,f=plist(po),ix=x+1,iy=y+1,iw=w-2,ih=h-B-1;
  rr(c,x,y,w,h,10);c.fillStyle=(t.event?'#3a2c0c':'#17171a');c.fill();c.strokeStyle=(t.event?'#d4a63a':'#2a2a2f');c.lineWidth=1.5;c.stroke();
  if(!f.length){c.fillStyle='#9a9aa3';c.font='500 13px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('Poste libre',x+w/2,y+ih/2)}
  else if(f.length===1)tile(c,f[0],ix,iy,iw,ih,14);
  else{var n=f.length,cols=Math.max(1,Math.ceil(Math.sqrt(n*iw/ih))),rows=Math.ceil(n/cols),g=3,tw=(iw-g*(cols+1))/cols,th=(ih-g*(rows+1))/rows,fs=Math.max(8,Math.min(13,tw/7));
   f.forEach(function(p,i){tile(c,p,ix+g+(i%cols)*(tw+g),iy+g+Math.floor(i/cols)*(th+g),tw,th,fs)})}
  c.fillStyle=(t.event?'#d4a63a':'#2a2a2f');c.fillRect(x+1,y+h-B,w-2,1.5);c.fillStyle='#f2f2f2';c.font='500 10px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(fitTxt(c,po.nom.toUpperCase(),w-12),x+w/2,y+h-B/2+1)});
 return cv}
async function xpRefresh(){var t=curT(),c=$('xpc');if(!t||!c)return;var cv=await exportCanvas(t,1);c=$('xpc');if(!c)return;var k=Math.min(240/cv.width,170/cv.height);c.width=Math.max(1,Math.round(cv.width*k));c.height=Math.max(1,Math.round(cv.height*k));
 var x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(cv,0,0,c.width,c.height);var i=$('xpi');if(i)i.textContent=cv.width*2+' × '+cv.height*2+' px · '+xpFmt.toUpperCase()}
function dl(b,n){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
async function xpDownload(){var t=curT();if(!t)return;try{var sc=2,cv=await exportCanvas(t,sc);while((cv.width>8000||cv.height>8000)&&sc>.5){sc-=.5;cv=await exportCanvas(t,sc)}
 var jp=xpFmt==='jpg';cv.toBlob(function(b){if(!b){alert('Export impossible.');return}dl(b,'equipe-'+t.nom.replace(/[^\w-]+/g,'_')+(jp?'.jpg':'.png'))},jp?'image/jpeg':'image/png',.92)}catch(e){alert('Export impossible (image externe protégée) : '+e.message)}}
var CPK='squad_comps_v1',comps=loadComps();
function loadComps(){try{var a=JSON.parse(localStorage.getItem(CPK)||'[]');if(Array.isArray(a))return a}catch(e){}return[]}
function saveComps(){try{localStorage.setItem(CPK,JSON.stringify(comps));return true}catch(e){alert('Stockage du navigateur plein : impossible d’enregistrer (photos trop lourdes ?).');return false}}
function toast(m){var d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove()},2400)}
function compData(t){pxy(t);var pp={};t.postes.forEach(function(po){po.pers.forEach(function(id){var p=pById(id);if(p)pp[id]={nom:p.nom,photo:p.photo||''}})});
 return{app:'equipes',v:1,nom:t.nom,personnes:pp,postes:t.postes.map(function(po){return{nom:po.nom,x:po.x,y:po.y,mode:po.mode||'stack',dur:po.dur||0,loop:!!po.loop,pers:po.pers.filter(pById)}})}}
function compSaveLib(t){askName('Enregistrer la composition','Nom de la composition',function(v){
 var o=Object.assign(compData(t),{nom:v,date:Date.now()}),ex=comps.filter(function(c){return c.nom.toLowerCase()===v.toLowerCase()})[0];
 if(ex){o.id=ex.id;comps[comps.indexOf(ex)]=o}else{o.id=Date.now();comps.unshift(o)}
 if(saveComps()){toast(ex?'Composition « '+v+' » mise à jour':'Composition « '+v+' » enregistrée');renderT()}});
 $('m2i').value=t.nom;$('m2i').select()}
function applyComp(o,mode){var map={},k=0;
 Object.keys(o.personnes||{}).forEach(function(id){var q=o.personnes[id],nm=String(q.nom).trim().toLowerCase(),ex=people.filter(function(p){return p.nom.trim().toLowerCase()===nm})[0];
  if(!ex){ex={id:Date.now()+(k++),nom:String(q.nom),tag:'',age:'',genre:'',tel:'',email:'',adr:'',sit:'',int:[],photo:q.photo||'',sk:[]};people.push(ex)}map[id]=ex.id});
 store();render();var base=Date.now()+1000,
 ps=o.postes.map(function(po,j){return{id:base+j+1,nom:String(po.nom),x:+po.x||0,y:+po.y||0,mode:po.mode||'stack',dur:+po.dur||0,loop:!!po.loop,pers:(po.pers||[]).map(function(x){return map[x]}).filter(Boolean)}});
 if(mode==='replace'){var t=curT();t.postes=ps;VW[t.id]=null}else{teams.push({id:base,nom:String(o.nom||'Équipe'),postes:ps});selT=base}
 saveT();renderT();toast('Composition « '+(o.nom||'')+' » chargée')}
var xpBusy=false;
function zipStore(fs){var T=[],i,k,c,out=[],cd=[],off=0,len=0,en=new TextEncoder();for(i=0;i<256;i++){c=i;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[i]=c>>>0}
 var le=function(a){var r=[];a.forEach(function(x){for(var j=0;j<x[1];j++)r.push((x[0]>>>(8*j))&255)});return new Uint8Array(r)};
 fs.forEach(function(f){var n=en.encode(f[0]),d=f[1],r=0xFFFFFFFF,j;for(j=0;j<d.length;j++)r=T[(r^d[j])&255]^(r>>>8);r=(r^0xFFFFFFFF)>>>0;
  var m=[[20,2],[0x800,2],[0,2],[0,2],[33,2],[r,4],[d.length,4],[d.length,4],[n.length,2],[0,2]],h=le([[0x04034b50,4]].concat(m)),e=le([[0x02014b50,4],[20,2]].concat(m,[[0,2],[0,2],[0,2],[0,4],[off,4]]));
  out.push(h,n,d);cd.push(e,n);off+=h.length+n.length+d.length;len+=e.length+n.length});
 return new Blob(out.concat(cd,[le([[0x06054b50,4],[0,4],[fs.length,2],[fs.length,2],[len,4],[off,4],[0,2]])]),{type:'application/zip'})}
async function exportComps(){if(xpBusy)return;if(!comps.length){toast('Aucune composition enregistrée');return}xpBusy=true;
 var o=document.createElement('div');o.className='ldg';o.innerHTML='<div><b></b><i><u></u></i><span></span></div>';document.body.appendChild(o);
 var files=[],q=function(x){return o.querySelector(x)},list=comps.slice(),fail=0,wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
 for(var n=0;n<list.length;n++){var c=list[n];q('b').textContent='Export '+(n+1)+' / '+list.length;q('span').textContent=c.nom;q('u').style.width=(n/list.length*100)+'%';await wait(350);
  try{var map={};Object.keys(c.personnes||{}).forEach(function(id){var nm=String(c.personnes[id].nom).trim().toLowerCase(),p=pById(+id)||people.filter(function(x){return x.nom.trim().toLowerCase()===nm})[0];if(p)map[id]=p.id});
   var t={id:-1,nom:c.nom,postes:c.postes.map(function(po,j){return Object.assign({},po,{id:j+1,pers:(po.pers||[]).map(function(x){return map[x]}).filter(Boolean)})})};
   var cv=await exportCanvas(t,2),bl=await new Promise(function(r){cv.toBlob(r,'image/png')});
   files.push([(n+1)+'-'+String(c.nom).replace(/[\\/:*?"<>|]+/g,'_')+'.png',new Uint8Array(await bl.arrayBuffer())])}catch(e){console.warn(e);fail++}}
 if(files.length)dl(zipStore(files),'compositions.zip');q('u').style.width='100%';q('b').textContent=fail?fail+' image(s) en échec':'Terminé';q('span').textContent=(list.length-fail)+' image(s)';await wait(1200);o.remove();xpBusy=false}
$('v_teams').addEventListener('click',function(e){if(e.target.closest('#cx'))exportComps()});
$('v_teams').addEventListener('dragstart',function(e){e.preventDefault()});
function compPanel(){var rows=comps.map(function(c){var n=c.postes.length,pe=Object.keys(c.personnes||{}).length;
  return '<div class="cp"><b>'+esc(c.nom)+'</b><small>'+n+' poste'+(n>1?'s':'')+' · '+pe+' pers. · '+new Date(c.date||c.id).toLocaleDateString('fr-FR')+'</small><div class="ca"><button class="btn sm" data-cp="load" data-id="'+c.id+'">Ouvrir</button><button class="ghost sm" data-cp="rep" data-id="'+c.id+'">Remplacer l’équipe</button><button class="ghost sm" data-cp="ren" data-id="'+c.id+'">Renommer</button><button class="ghost sm" data-cp="file" data-id="'+c.id+'">Fichier</button><button class="ghost sm" data-cp="del" data-id="'+c.id+'">Supprimer</button></div></div>'}).join('');
 showDr('<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd"><h2>Compositions</h2><div class="tag">Vos compositions enregistrées : choisissez-en une pour la recharger.</div></div><div class="sec"><div class="mds"><button class="btn sm" data-cp="save">+ Enregistrer l’équipe actuelle</button><button class="ghost sm" data-cp="imp">Importer un fichier</button></div></div><div class="sec">'+(rows||'<div class="tag">Aucune composition enregistrée pour le moment.</div>')+'</div>')}
$('dr').addEventListener('click',function(e){var b=e.target.closest('[data-cp]');if(!b)return;var a=b.dataset.cp,c=comps.filter(function(x){return x.id===+b.dataset.id})[0],t=curT();
 if(a==='save'){if(t){closeAll();compSaveLib(t)}return}
 if(a==='imp'){compImport();return}
 if(!c)return;
 if(a==='load'){closeAll();applyComp(c,'new')}
 else if(a==='rep'){if(t&&confirm('Remplacer les postes de « '+t.nom+' » par cette composition ?')){closeAll();applyComp(c,'replace')}}
 else if(a==='ren'){closeAll();askName('Renommer la composition','Nom',function(v){c.nom=v;saveComps();compPanel()});$('m2i').value=c.nom;$('m2i').select()}
 else if(a==='del'){if(confirm('Supprimer la composition « '+c.nom+' » ?')){comps=comps.filter(function(x){return x!==c});saveComps();compPanel();renderT()}}
 else if(a==='file'){dl(new Blob([JSON.stringify(c)],{type:'application/json'}),'composition-'+c.nom.replace(/[^\w-]+/g,'_')+'.json')}});
function compImport(){var i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=function(){var f=i.files[0];if(!f)return;var rd=new FileReader();rd.onload=function(){try{var o=JSON.parse(rd.result);if(!o||!Array.isArray(o.postes))throw 0;
  o.nom=String(o.nom||'Composition importée');o.id=Date.now();o.date=Date.now();comps.unshift(o);saveComps();closeAll();applyComp(o,'new')}catch(e){alert('Fichier de composition invalide.')}};rd.readAsText(f)};i.click()}
function curPoste(){var t=curT();return t&&t.postes.filter(function(x){return x.id===panelPo})[0]}
function openPoste(id){var t=curT(),po=t&&t.postes.filter(function(x){return x.id===id})[0];if(!po)return;
 panelPo=id;po.pers=po.pers.filter(pById);var ps=po.pers.map(pById);
 showDr('<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd"><h2>'+esc(po.nom)+'</h2><div class="tag">'+ps.length+' personne'+(ps.length>1?'s · l’ordre est l’ordre d’affichage':'')+'</div></div>'
 +'<div class="sec"><h4>Nom du poste</h4><input id="po_n" maxlength="60" value="'+esc(po.nom)+'"></div>'
 +'<div class="sec"><h4>Affichage</h4><div class="mds">'+[['stack','Pile de cartes'],['line','Ligne'],['grid','Grille']].map(function(m){return '<button class="tab'+((po.mode||'stack')===m[0]?' on':'')+'" data-pa="mode" data-m="'+m[0]+'">'+m[1]+'</button>'}).join('')+'</div></div>'
+'<div class="sec"><h4>Défilement automatique (H : M : S)</h4><div class="dur"><input id="du_h" type="number" min="0" max="99" value="'+Math.floor((po.dur||0)/3600)+'" aria-label="Heures">:<input id="du_m" type="number" min="0" max="59" value="'+Math.floor((po.dur||0)%3600/60)+'" aria-label="Minutes">:<input id="du_s" type="number" min="0" max="59" value="'+((po.dur||0)%60)+'" aria-label="Secondes"></div><div class="tag"><label class="tag" style="display:flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" id="du_loop" '+(po.loop?"checked":"")+'> Redémarrer automatiquement après chaque personne</label><div class="tag">Le chrono se lance avec le bouton ▶ Démarrer de la carte. 0:00:00 = désactivé.</div></div>'
+'<div class="sec"><h4>Personnes · glissez pour réordonner</h4>'+(ps.length?ps.map(function(p,i){return '<div class="rk ro" data-rid="'+p.id+'"><span class="gr" title="Glisser pour changer l’ordre">⠿</span>'+av(p)+'<div><b>'+esc(p.nom)+'</b><small>'+esc(p.tag)+'</small></div>'
  +'<button class="rm" data-pa="rm" data-p="'+p.id+'" aria-label="Retirer">×</button></div>'}).join(''):'<div class="tag">Aucune personne affectée.</div>')
 +'<button class="ghost sm" data-pa="add" style="margin-top:8px">+ Affecter une personne</button></div>'
 +'<div class="act"><button class="ghost" data-pa="del">Supprimer le poste</button></div>')}
function renderT(){var t=curT(),h='<div class="tbr">'+teams.map(function(x){return '<button class="tab'+(t&&x.id===t.id?' on':'')+'" data-team="'+x.id+'">'+esc(x.nom)+'</button>'}).join('')+'<button class="sb" id="nt">+ Équipe</button>';
 if(!t){$('v_teams').innerHTML=h+'</div><div class="empty">Aucune équipe. Créez-en une pour commencer.</div>';return}
 var n=t.postes.length,ok=t.postes.filter(function(po){return po.pers.some(pById)}).length,pe=assigned(t).length;
 h+='<span class="count">'+n+' poste'+(n>1?'s':'')+' · '+ok+' pourvu'+(ok>1?'s':'')+' · '+pe+' pers.</span><span class="sp"></span><button class="sb" id="np">+ Poste</button><button class="sb" id="cs">Enregistrer</button><button class="sb" id="ca">Tout exporter</button><button class="sb" id="cx">📥 Toutes en images</button><button class="sb" id="cb">Compositions'+(comps.length?' ('+comps.length+')':'')+'</button><button class="sb'+(xpOpen?' on':'')+'" id="ce">Exporter l’image</button><button class="sb" id="dt">Supprimer</button></div>';
 h+=canvasHTML(t);$('v_teams').innerHTML=h;initView(t);if(xpOpen)xpRefresh()}
function setView(v){if(v==='overview')v='net';if(ME&&!ADMIN&&['overview','people','teams','projects','admin'].indexOf(v)>=0)v='net';curView=v;$('v_rank').hidden=v!=='rank';$('v_me').hidden=v!=='me';$('v_adm').hidden=v!=='admin';document.body.classList.toggle('tv',v==='teams');$('v_net').hidden=v!=='net';$('v_people').hidden=v!=='people';$('v_teams').hidden=v!=='teams';$('v_proj').hidden=v!=='projects';$('v_over').hidden=v!=='overview';$('v_acad').hidden=v!=='academy';
 [].forEach.call(document.querySelectorAll('#tabs .tab'),function(b){b.classList.toggle('on',b.dataset.v===v)});
 $('add').style.display=v==='people'?'':'none';$('rkb').style.display=v==='people'?'':'none';
 if(v==='teams')renderT();if(v==='projects')renderP();if(v==='overview')renderO();if(v==='academy')renderA();if(v==='net')renderNet();if(v==='admin')renderAdm();if(v==='rank')renderRank();if(v==='me')renderMe();try{localStorage.setItem('squad_view_v1',v)}catch(e){}}
function askName(title,ph,cb){m2cb=cb;$('m2t').textContent=title;$('m2i').placeholder=ph;$('m2i').value='';$('ov').classList.add('on');$('md2').classList.add('on');$('m2i').focus()}
function m2go(){var v=$('m2i').value.trim().replace(/\s+/g,' ');if(!v){$('m2i').focus();return}var f=m2cb;closeAll();if(f)f(v)}
var pickSk=null;
function pickChips(){var cnt={};people.forEach(function(p){(p.sk||[]).forEach(function(z){var k=norm(z.n);cnt[k]=cnt[k]||{n:z.n,c:0};cnt[k].c++})});
 var a=Object.keys(cnt).map(function(k){return cnt[k]}).sort(function(x,y){return y.c-x.c||x.n.localeCompare(y.n,'fr')});
 $('psc').innerHTML='<button class="chp'+(!pickSk?' on':'')+'" data-sk="">Tous</button>'+a.map(function(x){return '<button class="chp'+(pickSk&&norm(pickSk)===norm(x.n)?' on':'')+'" data-sk="'+esc(x.n)+'">'+esc(x.n)+' <small>'+x.c+'</small></button>'}).join('');
 $('pmin').style.display=pickSk?'':'none'}
function pickList(){var q=norm($('pq').value),sk=pickSk,mn=parseInt($('pmin').value,10)||0,t=pickMode==='proj'?null:curT(),po=t&&t.postes.filter(function(x){return x.id===pickPo})[0],
 used=pickMode==='proj'?curP().pers:(po?po.pers:[]);
 var a=people.filter(function(p){return used.indexOf(p.id)<0&&(!q||norm(p.nom+' '+p.tag+' '+(p.sk||[]).map(function(z){return z.n}).join(' ')).indexOf(q)>-1)&&(!sk||(lvl(p,sk)>0&&lvl(p,sk)>=mn))});
 var mx=sk?Math.max.apply(null,a.map(function(p){return lvl(p,sk)}).concat([1])):1;
 if(sk)a.sort(function(x,y){return lvl(y,sk)-lvl(x,sk)});else if(t){var as=assigned(t);a.sort(function(x,y){return (as.indexOf(x.id)>=0)-(as.indexOf(y.id)>=0)})}
 $('pl').innerHTML=a.map(function(p,i){var b=best(p),wh=t?t.postes.filter(function(z){return z!==po&&z.pers.indexOf(p.id)>=0}).map(function(z){return z.nom}):[],l=sk?lvl(p,sk):0;
  return '<div class="rk" data-pick="'+p.id+'">'+av(p)+'<div><b>'+(sk&&i===0&&l>0?'👑 ':'')+esc(p.nom)+'</b><small>'+(wh.length?'Déjà : '+esc(wh.join(', ')):esc(p.tag))+'</small>'+(sk?'<span class="mb"><i style="width:'+l/mx*100+'%"></i></span>':'')+'</div>'+(sk?'<span class="lv">'+esc(sk)+' · '+l+'</span>':(b?'<span class="lv">'+esc(b.n)+' · '+b.l+'</span>':''))+'</div>'}).join('')||'<div class="tag">Aucune personne disponible.</div>'}
$('psc').addEventListener('click',function(e){var b=e.target.closest('.chp');if(!b)return;pickSk=b.dataset.sk||null;if(!pickSk)$('pmin').value='';pickChips();pickList()});
$('pmin').addEventListener('input',function(){pickList()});
function openPick(id){pickMode='team';pickPo=id;$('pq').value='';pickSk=null;$('pmin').value='';pickChips();pickList();$('ov').classList.add('on');$('md3').classList.add('on');$('pq').focus()}
var PK='squad_projects_v1';
function loadP(){try{var s=localStorage.getItem(PK);if(s){var o=JSON.parse(s);if(o&&Array.isArray(o.projects))return o}}catch(e){}
 return{projects:[{id:1,nom:'Concert de fin d’année',pers:[1,2],besoins:[{id:1,skill:'Régie son',niv:40,nb:1},{id:2,skill:'Éclairage scène',niv:50,nb:1},{id:3,skill:'Montage vidéo',niv:40,nb:1},{id:4,skill:'Chant',niv:50,nb:1}]}],sel:1}}
var PS=loadP(),projects=PS.projects,selP=PS.sel,projMsg='',pickMode='team';
function saveP(){try{localStorage.setItem(PK,JSON.stringify({projects:projects,sel:selP}))}catch(e){}}
function curP(){return projects.filter(function(x){return x.id===selP})[0]||projects[0]||null}
function lvl(p,n){var k=norm(n),r=0;(p.sk||[]).forEach(function(s){if(norm(s.n)===k&&s.l>r)r=s.l});return r}
function cover(pj,b){var ok=pj.pers.map(pById).filter(Boolean).filter(function(p){return lvl(p,b.skill)>=b.niv});return{ok:ok,n:ok.length,need:b.nb}}
function besoinRow(pj,b,c){
 var ok=c.n>=c.need,pct=Math.min(100,Math.round(c.n/c.need*100)),inP=pj.pers.map(pById).filter(Boolean);
 var low=inP.filter(function(p){var l=lvl(p,b.skill);return l>0&&l<b.niv});
 var x='<div class="bs '+(ok?'ok':'ko')+'"><div class="bh"><b>'+esc(b.skill)+'</b><span class="lv">niv. ≥ '+b.niv+' · '+c.n+'/'+c.need+(ok?' ✓':'')+'</span><button class="rm" data-act="db" data-b="'+b.id+'" aria-label="Supprimer le besoin">×</button></div><div class="bg"><i style="width:'+pct+'%"></i></div>';
 if(c.ok.length)x+='<div class="bi">'+c.ok.map(function(p){return '<span class="chip">'+esc(p.nom)+' · '+lvl(p,b.skill)+'</span>'}).join('')+'</div>';
 if(low.length)x+='<div class="bi warn">À progresser : '+low.map(function(p){return esc(p.nom)+' (+'+(b.niv-lvl(p,b.skill))+' pts)'}).join(', ')+'</div>';
 if(!ok){var sg=people.filter(function(p){return pj.pers.indexOf(p.id)<0&&lvl(p,b.skill)>0}).sort(function(u,v){return lvl(v,b.skill)-lvl(u,b.skill)}).slice(0,3);
  x+='<div class="bi">'+(sg.length?'Suggestions : '+sg.map(function(p){var l=lvl(p,b.skill);return '<span class="chip sg2'+(l>=b.niv?'':' dim')+'" data-add="'+p.id+'">'+esc(p.nom)+' · '+l+(l>=b.niv?'':' (−'+(b.niv-l)+')')+'</span>'}).join(''):'Personne ne possède encore ce skill.')+'</div>'}
 return x+'</div>'}
function renderP(){
 var pj=curP(),h='<h1>Vos <span>projets</span></h1><p class="sub">Définissez les skills nécessaires, puis composez l’équipe selon les niveaux.</p>';
 h+='<div class="bar tl">'+projects.map(function(x){return '<button class="tab'+(pj&&x.id===pj.id?' on':'')+'" data-proj="'+x.id+'">'+esc(x.nom)+'</button>'}).join('')+'<button class="ghost" id="npj">+ Nouveau projet</button></div>';
 if(!pj){$('v_proj').innerHTML=h+'<div class="empty">Aucun projet. Créez-en un pour commencer.</div>';return}
 var cv=pj.besoins.map(function(b){return cover(pj,b)}),done=cv.filter(function(c){return c.n>=c.need}).length,n=pj.besoins.length;
 var ps=pj.pers.map(pById).filter(Boolean);
 h+='<div class="bar"><span class="count">'+n+' besoin'+(n>1?'s':'')+' · '+done+' couvert'+(done>1?'s':'')+' · '+ps.length+' personne'+(ps.length>1?'s':'')+'</span><span style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap"><button class="ghost" id="auto">Composer automatiquement</button><button class="btn" id="nbs">+ Ajouter un besoin</button></span></div>';
 if(projMsg){h+='<div class="msg">'+esc(projMsg)+'</div>';projMsg=''}
 h+='<div class="sec"><h4>Besoins</h4>'+(n?pj.besoins.map(function(b,i){return besoinRow(pj,b,cv[i])}).join(''):'<div class="tag">Aucun besoin. Ajoutez le premier skill requis.</div>')+'</div>';
 h+='<div class="sec"><h4>Équipe du projet</h4>'+ps.map(function(p){return '<div class="pp" data-id="'+p.id+'">'+av(p)+'<span>'+esc(p.nom)+'</span><button class="rm" data-act="rp" data-p="'+p.id+'" aria-label="Retirer">×</button></div>'}).join('')+'<button class="ghost sm" id="apj" style="margin-top:8px">+ Affecter une personne</button></div>';
 h+='<div class="act"><button class="ghost" id="dpj">Supprimer le projet</button></div>';
 $('v_proj').innerHTML=h}
function autoCompose(pj){var added=[];
 pj.besoins.forEach(function(b){var c=cover(pj,b),miss=c.need-c.n;if(miss<=0)return;
  people.filter(function(p){return pj.pers.indexOf(p.id)<0&&lvl(p,b.skill)>=b.niv}).sort(function(u,v){return lvl(v,b.skill)-lvl(u,b.skill)}).slice(0,miss).forEach(function(p){pj.pers.push(p.id);added.push(p.nom)})});
 var left=pj.besoins.filter(function(b){var c=cover(pj,b);return c.n<c.need}).length;
 if(!added.length)return left?'Personne de disponible ne remplit les besoins restants.':'Tous les besoins sont déjà couverts.';
 return added.length+' personne'+(added.length>1?'s':'')+' ajoutée'+(added.length>1?'s':'')+' : '+added.join(', ')+(left?' · '+left+' besoin'+(left>1?'s restent non couverts.':' reste non couvert.'):'.')}
function askBesoin(){if(!catalog.length){projMsg='Ajoutez d’abord des skills à des personnes.';renderP();return}
 $('bsk').innerHTML=catalog.map(function(n){return '<option>'+esc(n)+'</option>'}).join('');$('bnv').value=30;$('bnb').value=1;$('ov').classList.add('on');$('md4').classList.add('on')}
function openPickP(){pickMode='proj';pickPo=null;$('pq').value='';pickSk=null;$('pmin').value='';pickChips();pickList();$('ov').classList.add('on');$('md3').classList.add('on');$('pq').focus()}
function moreTag(n,max){return n>max?'<div class="more">+ '+(n-max)+' autre'+(n-max>1?'s':'')+'</div>':''}
function renderO(){
 var catn=catalog.filter(function(n){return holders(n).length>0});
 var h='<h1>Vue <span>d’ensemble</span></h1><p class="sub">Ce qui mérite votre attention, en un coup d’œil.</p>';
 h+='<div class="tiles">'+[[people.length,'Personnes'],[catn.length,'Skills'],[teams.length,'Équipes'],[projects.length,'Projets']].map(function(x){return '<div class="tile"><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join('')+'</div>';
 var miss=[],prog={};
 projects.forEach(function(pj){pj.besoins.forEach(function(b){var c=cover(pj,b);if(c.n<c.need)miss.push({pj:pj,b:b,c:c});
  pj.pers.map(pById).filter(Boolean).forEach(function(p){var l=lvl(p,b.skill);if(l>0&&l<b.niv){var k=p.id+'|'+norm(b.skill),g=b.niv-l;if(!prog[k]||g<prog[k].g)prog[k]={p:p,s:b.skill,l:l,req:b.niv,g:g,pj:pj}}})})});
 var pl=Object.keys(prog).map(function(k){return prog[k]}).sort(function(u,v){return u.g-v.g});
 var sk=catn.map(function(n){var hs=holders(n),sum=0;hs.forEach(function(x){sum+=x.l});return{n:n,c:hs.length,mx:hs[0].l,avg:Math.round(sum/hs.length)}}).sort(function(u,v){return u.c-v.c||u.mx-v.mx||u.n.localeCompare(v.n,'fr')});
 var used={};teams.forEach(function(t){t.postes.forEach(function(po){po.pers.forEach(function(id){used[id]=1})})});projects.forEach(function(pj){pj.pers.forEach(function(id){used[id]=1})});
 var free=people.filter(function(p){return !used[p.id]});
 var none=projects.length?'<div class="good">Rien à signaler ✓</div>':'<div class="tag">Aucun projet pour le moment.</div>';
 h+='<div class="dash">';
 h+='<div class="pan"><h4>Besoins non couverts</h4>'+(miss.length?miss.slice(0,5).map(function(m){return '<div class="it" data-go="proj:'+m.pj.id+'"><div>'+esc(m.b.skill)+' · niv. ≥ '+m.b.niv+'<small>'+esc(m.pj.nom)+'</small></div><span class="w">'+m.c.n+'/'+m.c.need+'</span></div>'}).join('')+moreTag(miss.length,5):none)+'</div>';
 h+='<div class="pan"><h4>Skills à renforcer</h4>'+(sk.length?sk.slice(0,5).map(function(s){return '<div class="it" data-go="skill:'+esc(s.n)+'"><div>'+esc(s.n)+'<small>'+s.c+' pers. · niveau max '+s.mx+'</small></div><span class="w">'+(s.c===1?'Un seul référent':'Moy. '+s.avg)+'</span></div>'}).join('')+moreTag(sk.length,5):'<div class="tag">Aucun skill pour le moment.</div>')+'</div>';
 h+='<div class="pan"><h4>À faire progresser</h4>'+(pl.length?pl.slice(0,5).map(function(x){return '<div class="it" data-go="pers:'+x.p.id+'"><div>'+esc(x.p.nom)+'<small>'+esc(x.s)+' · '+x.l+' → '+x.req+' ('+esc(x.pj.nom)+')</small></div><span class="w">+'+x.g+' pts</span></div>'}).join('')+moreTag(pl.length,5):none)+'</div>';
 h+='<div class="pan"><h4>Personnes disponibles</h4>'+(free.length?free.slice(0,10).map(function(p){return '<span class="chip sg2" data-go="pers:'+p.id+'">'+esc(p.nom)+'</span>'}).join('')+moreTag(free.length,10):'<div class="good">Tout le monde est affecté ✓</div>')+'</div>';
 h+='</div><div class="act"><button class="ghost" id="bkb">Sauvegarde des données</button></div>';
 $('v_over').innerHTML=h}
function openBackup(){$('bk_t').value='';$('bk_m').textContent='';resetImp();$('ov').classList.add('on');$('md5').classList.add('on')}
function resetImp(){$('bk_i').removeAttribute('data-ok');$('bk_i').textContent='Importer'}
function doExport(){$('bk_t').value=JSON.stringify(allData(),null,1);$('bk_t').select();$('bk_m').textContent=people.length+' personnes et '+catalog.length+' skills exportés. Copiez le texte ci-dessus.'}
function okShape(o){return o&&Array.isArray(o.people)&&o.people.every(function(p){return p&&typeof p.nom==='string'&&p.id!=null})&&o.teams&&Array.isArray(o.teams.teams)&&o.teams.teams.every(function(t){return t&&Array.isArray(t.postes)&&t.postes.every(function(po){return po&&Array.isArray(po.pers)})})&&o.projects&&Array.isArray(o.projects.projects)&&o.projects.projects.every(function(pj){return pj&&Array.isArray(pj.besoins)&&Array.isArray(pj.pers)})}
function doImport(){var b=$('bk_i'),o;
 try{o=JSON.parse($('bk_t').value)}catch(e){$('bk_m').textContent='Texte invalide : collez un export complet.';return}
 if(!okShape(o)){$('bk_m').textContent='Format non reconnu.';return}
 if(!b.dataset.ok){b.dataset.ok='1';b.textContent='Confirmer : remplace les données actuelles';return}
 people=o.people;people.forEach(function(p){if(!Array.isArray(p.sk))p.sk=[];if(!Array.isArray(p.int))p.int=[]});
 try{localStorage.setItem(CK,JSON.stringify(Array.isArray(o.catalog)?o.catalog:[]))}catch(e){}
 catalog=loadCat();teams=o.teams.teams;selT=o.teams.sel;projects=o.projects.projects;selP=o.projects.sel;if(Array.isArray(o.comps)){comps=o.comps;saveComps()}if(o.academy&&o.academy.skills){acad=o.academy;if(!Array.isArray(acad.log))acad.log=[];saveA()}VW={};
 store();storeCat();saveT();saveP();render();closeAll();renderO();if(ADMIN)pushAcademy();if(!$('v_teams').hidden)renderT();toast('Données restaurées')}
function skl(){$('sk_list').innerHTML=tmp.map(function(s,i){return '<span class="chip">'+esc(s.n)+' · '+s.l+' <button type="button" class="rm" data-i="'+i+'" aria-label="Retirer">×</button></span>'}).join('')}
var sklBase=skl;skl=function(){sklBase();var box=$('sk_add').parentNode,m=!!ME&&!ADMIN,pk=$('sk_pick');
 [].forEach.call(box.children,function(c){if(c.id!=='sk_pick')c.style.display=m?'none':''});
 if(!m){if(pk)pk.remove();return}
 if(!pk){pk=document.createElement('div');pk.id='sk_pick';pk.style.cssText='display:flex;gap:8px;width:100%';box.appendChild(pk)}
 pk.innerHTML='<select style="flex:1;min-width:0"><option value="">Choisir un skill…</option>'+aSkills().map(function(n){return '<option>'+esc(n)+'</option>'}).join('')+'</select><button type="button" class="ghost">🎓 Évaluer</button>';
 pk.querySelector('button').onclick=function(){var v=pk.querySelector('select').value;if(v)evalSk(v);else toast('Choisissez un skill')};
 [].forEach.call($('sk_list').querySelectorAll('.chip'),function(c,i){var b=document.createElement('button');b.type='button';b.className='rm';b.textContent='🎓';b.title='Évaluer';b.onclick=function(e){e.stopPropagation();evalSk(tmp[i].n)};c.insertBefore(b,c.querySelector('.rm'))})};
function evalSk(name,keep){var me=myP();if(!me){toast('Enregistrez d’abord votre fiche');return}
 if(!keep&&!tmp.some(function(z){return norm(z.n)===norm(name)})){var x0=aGet(name);tmp.push({n:name,l:x0?aEarn(x0,me.id):0});skl()}
 var x=aGet(name),mods=x?x.modules:[],o=document.createElement('div');o.className='ldg';o.style.zIndex=9999;
 o.innerHTML='<div class="anf" style="max-height:80vh;overflow:auto"><b>'+esc(name)+'</b>'+(mods.length?'<small>Cochez ce que vous savez faire : une demande de validation est envoyée.</small>'+mods.map(function(m){var done=!!(m.done&&m.done[me.id]),c=CACHE['acq:'+m.id+':'+me.id];return '<label style="display:flex;gap:10px;align-items:center;padding:8px 0"><input type="checkbox" style="width:20px;height:20px;flex:none" data-m="'+m.id+'"'+(done||c?' checked':'')+(done?' disabled':'')+'><span style="flex:1">'+esc(m.nom)+'</span><small>+'+m.pts+(done?' ✅':'')+'</small></label>'}).join(''):'<small>Aucun programme pour ce skill pour l’instant.</small>')+'<button type="button" class="btn">Fermer</button></div>';
 o.onchange=function(e){var id=+e.target.dataset.m;if(!id)return;var k='acq:'+id+':'+me.id;if(e.target.checked){sendReq(k,{mid:id,pid:me.id,st:'requested',at:Date.now()},'Acquis')}else rem(k)};
 o.onclick=function(e){e.stopPropagation();if(e.target.tagName==='BUTTON'){o.remove();rebuild()}};
 document.body.appendChild(o)}
function addSk(){var v=$('f_sk').value.trim().replace(/\s+/g,' ');if(!v)return;
 var ex=findSk(v),n=ex||(v.charAt(0).toUpperCase()+v.slice(1)),l=parseInt($('f_lv').value,10);if(!(l>0))l=1;
 var d=tmp.filter(function(s){return norm(s.n)===norm(n)})[0];
 if(d)d.l=l;else tmp.push({n:n,l:l});
 $('f_sk').value='';$('sg').style.display='none';skl();$('f_sk').focus()}
function load(){try{var s=localStorage.getItem(KEY);if(s){var p=JSON.parse(s);if(Array.isArray(p))return p}}catch(e){}return seed.slice()}
function store(){try{localStorage.setItem(KEY,JSON.stringify(people))}catch(e){}}
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}