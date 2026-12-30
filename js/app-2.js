function ini(n){return n.trim().split(/\s+/).slice(0,2).map(function(w){return w[0]||''}).join('').toUpperCase()}
function hue(n){var h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%360;return h}
function av(p,cls){var st='background:linear-gradient(135deg,hsl('+hue(p.nom)+',55%,38%),hsl('+((hue(p.nom)+40)%360)+',60%,25%))';
return '<div class="av" data-ph="'+p.id+'" style="'+st+'">'+(p.photo?'<img alt="" src="'+esc(p.photo)+'">':esc(ini(p.nom)))+'</div>'}
function best(p){return (p.sk||[]).slice().sort(function(a,b){return b.l-a.l})[0]}
function render(){
 var q=$('q').value.trim().toLowerCase();
 var list=people.filter(function(p){if(!q)return true;var t=[p.nom,p.tag].concat((p.sk||[]).map(function(s){return s.n})).join(' ').toLowerCase();return t.indexOf(q)>-1});
 $('cnt').textContent=list.length+' personne'+(list.length>1?'s':'');
 $('grid').innerHTML=list.length?list.map(function(p){var t=best(p);
  return '<div class="card" tabindex="0" data-id="'+p.id+'">'+av(p)+'<h3>'+esc(p.nom)+'</h3><div class="tag">'+esc(p.tag)+'</div>'+(t?'<span class="chip">'+esc(t.n)+' · '+t.l+'</span>':'')+'</div>'}).join(''):'<div class="empty">Aucune personne trouvée.</div>';
}
function row(k,v){return v?'<div class="row"><span>'+k+'</span><span>'+esc(v)+'</span></div>':''}
function fiche(id){
 var p=people.filter(function(x){return x.id==id})[0];if(!p)return;cur=p;
 var sk=(p.sk||[]).slice().sort(function(a,b){return b.l-a.l}).map(function(s){var r=rankOf(p,s.n);return '<div class="sk go" data-sk="'+esc(s.n)+'" data-from="fiche" title="Voir le classement"><div><span>'+esc(s.n)+'</span><span>Niv. '+s.l+(r?' · <b class="rb">'+ord(r.r)+'</b>/'+r.n:'')+'</span></div><div class="bg"><i style="width:'+Math.min(100,s.l)+'%"></i></div></div>'}).join('')||'<div class="tag">Aucun skill pour le moment.</div>';
 var it=(p.int||[]).map(function(i){return '<span class="chip">'+esc(i)+'</span>'}).join('')||'<div class="tag">Non renseigné.</div>';
 $('dr').innerHTML='<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd">'+av(p)+'<h2>'+esc(p.nom)+'</h2><div class="tag">'+esc(p.tag)+'</div></div>'
 +'<div class="sec"><h4>Skills</h4>'+sk+'</div>'
 +'<div class="sec"><h4>Informations</h4>'+row('Âge',p.age?p.age+' ans':'')+row('Genre',p.genre)+row('Situation',p.sit)+row('Téléphone',p.tel)+row('Email',p.email)+row('Adresse',p.adr)+'</div>'
 +'<div class="sec"><h4>Centres d’intérêt</h4>'+it+'</div>'
 +'<div class="act"><button class="ghost" id="ed">Modifier</button><button class="ghost" id="del">Supprimer</button></div>';
 $('ov').classList.add('on');$('dr').classList.add('on');
}
function closeAll(){$('dr').classList.remove('sheet');['ov','dr','md','md2','md3','md4','md5'].forEach(function(i){$(i).classList.remove('on')})}
function openForm(p){
 editId=p?p.id:null;photo=p&&p.photo||'';
 $('mt').textContent=p?'Modifier la fiche':'Nouvelle personne';
 var m={f_nom:'nom',f_tag:'tag',f_age:'age',f_genre:'genre',f_tel:'tel',f_email:'email',f_adr:'adr',f_sit:'sit'};
 for(var k in m)$(k).value=p&&p[m[k]]||'';
 $('f_int').value=p&&p.int?p.int.join(', '):'';
 $('ph').value='';prev();
 tmp=(p&&p.sk||[]).map(function(s){return{n:s.n,l:s.l}});skl();$('f_sk').value='';$('f_lv').value=10;$('sg').style.display='none';
 $('dr').classList.remove('on');$('ov').classList.add('on');$('md').classList.add('on');$('f_nom').focus();
}
function prev(){var n=$('f_nom').value||'?';$('pv').innerHTML=photo?'<img alt="" src="'+esc(photo)+'">':esc(n==='?'?'?':ini(n))}
function save(){
 var nom=$('f_nom').value.trim();if(!nom){$('f_nom').focus();return}
 var d={nom:nom,tag:$('f_tag').value.trim(),age:$('f_age').value,genre:$('f_genre').value,tel:$('f_tel').value.trim(),email:$('f_email').value.trim(),adr:$('f_adr').value.trim(),sit:$('f_sit').value,
 int:$('f_int').value.split(',').map(function(s){return s.trim()}).filter(Boolean),photo:photo,sk:tmp.map(function(s){return{n:s.n,l:s.l}})};
 tmp.forEach(function(s){if(!findSk(s.n))catalog.push(s.n)});catalog.sort(function(a,b){return a.localeCompare(b,'fr')});storeCat();
 if(editId){people=people.map(function(p){return p.id==editId?Object.assign({},p,d):p})}
 else{d.id=Date.now();people.push(d)}
 store();render();closeAll();if(editId)fiche(editId);
}
$('grid').addEventListener('click',function(e){var c=e.target.closest('.card');if(c)fiche(c.dataset.id)});
$('grid').addEventListener('keydown',function(e){if(e.key==='Enter'){var c=e.target.closest('.card');if(c)fiche(c.dataset.id)}});
$('dr').addEventListener('click',function(e){var t=e.target.id;
 if(t==='cl')closeAll();
 if(t==='ed')openForm(cur);
 if(t==='del'&&cur){var b=e.target;if(b.dataset.ok){people=people.filter(function(p){return p.id!==cur.id});store();render();closeAll()}else{b.dataset.ok='1';b.textContent='Confirmer la suppression'}}});
$('add').onclick=function(){openForm(null)};
$('rkb').onclick=listView;
$('tabs').addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(b)setView(b.dataset.v)});
$('m2ok').onclick=m2go;$('m2no').onclick=closeAll;$('m3no').onclick=closeAll;
$('m2i').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();m2go()}});
$('pq').oninput=pickList;
$('b4no').onclick=closeAll;
function allData(){return{version:2,exportedAt:new Date().toISOString(),people:people,catalog:catalog,teams:{teams:teams,sel:selT},projects:{projects:projects,sel:selP},comps:comps,academy:acad}}
function exportAll(){var d=allData();dl(new Blob([JSON.stringify(d)],{type:'application/json'}),'squad-sauvegarde-'+d.exportedAt.slice(0,10)+'.json');toast(people.length+' personnes · '+teams.length+' équipes · '+projects.length+' projets · '+comps.length+' compositions exportés')}
$('bk_d').onclick=function(){exportAll();$('bk_m').textContent='Fichier téléchargé.'};
$('bk_f').onclick=function(){var i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=function(){var f=i.files[0];if(!f)return;var r=new FileReader();r.onload=function(){$('bk_t').value=r.result;resetImp();$('bk_m').textContent='Fichier chargé : cliquez sur Importer pour restaurer.'};r.readAsText(f)};i.click()};
$('hbk').onclick=openBackup;
$('bk_e').onclick=doExport;$('bk_i').onclick=doImport;$('bk_c').onclick=closeAll;$('bk_t').oninput=resetImp;
$('v_over').addEventListener('click',function(e){var g=e.target.closest('[data-go]');
 if(g){var a=g.dataset.go,i=a.indexOf(':'),k=a.slice(0,i),v=a.slice(i+1);
  if(k==='proj'){selP=+v;saveP();setView('projects')}else if(k==='skill'){rankView(v,'')}else if(k==='pers'){fiche(v)}
  return}
 if(e.target.id==='bkb')openBackup()});
$('b4ok').onclick=function(){var pj=curP();if(!pj)return;var n=parseInt($('bnv').value,10),k=parseInt($('bnb').value,10),sk=$('bsk').value;if(!sk)return;if(!(n>0))n=1;if(!(k>0))k=1;pj.besoins.push({id:Date.now(),skill:sk,niv:n,nb:k});saveP();closeAll();renderP()};
$('v_proj').addEventListener('click',function(e){
 var pj=curP(),b=e.target.closest('[data-act]');
 if(b&&pj){var a=b.dataset.act;
  if(a==='db'){if(b.dataset.ok){pj.besoins=pj.besoins.filter(function(x){return x.id!==+b.dataset.b});saveP();renderP()}else{b.dataset.ok='1';b.textContent='Supprimer ?'}}
  else if(a==='rp'){pj.pers=pj.pers.filter(function(x){return x!==+b.dataset.p});saveP();renderP()}
  return}
 var ad=e.target.closest('[data-add]');if(ad&&pj){var pid=+ad.dataset.add;if(pj.pers.indexOf(pid)<0)pj.pers.push(pid);saveP();renderP();return}
 var pm=e.target.closest('[data-proj]');if(pm){selP=+pm.dataset.proj;saveP();renderP();return}
 var pp=e.target.closest('.pp');if(pp){fiche(pp.dataset.id);return}
 var id=e.target.id;
 if(id==='npj'){askName('Nouveau projet','ex. Concert de fin d’année',function(v){var x={id:Date.now(),nom:v,besoins:[],pers:[]};projects.push(x);selP=x.id;saveP();renderP()})}
 else if(id==='nbs'&&pj){askBesoin()}
 else if(id==='apj'&&pj){openPickP()}
 else if(id==='auto'&&pj){projMsg=autoCompose(pj);saveP();renderP()}
 else if(id==='dpj'&&pj){if(e.target.dataset.ok){projects=projects.filter(function(x){return x!==pj});selP=projects[0]?projects[0].id:null;saveP();renderP()}else{e.target.dataset.ok='1';e.target.textContent='Confirmer la suppression'}}
});
$('pl').addEventListener('click',function(e){var r=e.target.closest('[data-pick]');if(!r)return;
 if(pickMode==='proj'){var pj=curP(),id=+r.dataset.pick;if(pj&&pj.pers.indexOf(id)<0){pj.pers.push(id);saveP()}closeAll();renderP();return}
 var t=curT(),po=t&&t.postes.filter(function(x){return x.id===pickPo})[0];if(po){po.pers.push(+r.dataset.pick);saveT()}closeAll();renderT();if(fromPanel){fromPanel=false;openPoste(pickPo)}});
$('v_teams').addEventListener('click',function(e){
 if(justMoved)return;var t=curT();
 var go=e.target.closest('.go');if(go){var q0=t.postes.filter(function(x){return x.id===+go.closest('.pc').dataset.po})[0];if(q0){var r0=R(q0);r0.run=true;r0.t=0;sync(q0)}return}
 var xf=e.target.closest('[data-f]');if(xf){xpFmt=xf.dataset.f;renderT();return}
 var bid=e.target.id;if(t&&bid==='ce'){xpOpen=!xpOpen;renderT();return}
 if(bid==='xc'){xpOpen=false;renderT();return}
 if(bid==='xd'){xpDownload();return}
 if(t&&bid==='cs'){compSaveLib(t);return}
 if(bid==='cb'){compPanel();return}
 if(bid==='ca'){exportAll();return}
 var tm=e.target.closest('[data-team]');if(tm){selT=+tm.dataset.team;saveT();renderT();return}
 var nxb=e.target.closest('.nx');if(nxb){adv(+nxb.closest('.pc').dataset.po,1);return}
 var lc=e.target.closest('.lc[data-ln]');if(lc&&+lc.dataset.d){adv(+lc.dataset.ln,+lc.dataset.d);return}
 var lh=e.target.closest('.lh,.lc.cur');if(lh){openPoste(+(lh.dataset.po||lh.dataset.ln));return}
 var zb=e.target.closest('[data-z]');if(zb){var vp0=$('vp'),k=zb.dataset.z;if(k==='fit')fitView();else zoomAt(vp0.clientWidth/2,vp0.clientHeight/2,curV().z*(k==='in'?1.25:.8));return}
 if(pend&&t&&e.target.closest('.vp')&&!e.target.closest('.pc,.pendb,.xp,.zc')){var q=wpt(e),sp=e.altKey?{x:q.x-CW/2,y:q.y-CH/2}:snap(q.x-CW/2,q.y-CH/2,null);t.postes.push({id:Date.now(),nom:pend,pers:[],x:sp.x,y:sp.y,mode:'stack'});pend=null;saveT();renderT();return}
 var pc=e.target.closest('.pc');if(pc&&!e.target.closest('.dh')){openPoste(+pc.dataset.po);return}
 var id=e.target.id;
 if(id==='nt'){askName('Nouvelle équipe','ex. Audiovisuel',function(v){var x={id:Date.now(),nom:v,postes:[]};teams.push(x);selT=x.id;saveT();renderT()})}
 else if(id==='np'&&t){askName('Nouveau poste','ex. Régie live',function(v){pend=v;renderT()})}
 else if(id==='pa'&&t){var f=autoSpot(t);t.postes.push({id:Date.now(),nom:pend,pers:[],x:f.x,y:f.y,mode:'stack'});pend=null;saveT();renderT()}
 else if(id==='px'){pend=null;renderT()}
 else if(id==='dt'&&t){if(e.target.dataset.ok){teams=teams.filter(function(x){return x!==t});selT=teams[0]?teams[0].id:null;saveT();renderT()}else{e.target.dataset.ok='1';e.target.textContent='Confirmer la suppression'}}
});
$('dr').addEventListener('click',function(e){
 var g=e.target.closest('[data-sk]');if(g){rankView(g.dataset.sk,g.dataset.from);return}
 var pr=e.target.closest('[data-id]');if(pr){fiche(pr.dataset.id);return}
 if(e.target.id==='bk'){if(backTo==='fiche'&&cur)fiche(cur.id);else listView()}});
$('save').onclick=save;$('cancel').onclick=closeAll;$('ov').onclick=closeAll;
$('q').oninput=render;$('f_nom').oninput=prev;
$('f_sk').oninput=sugg;$('f_sk').onfocus=sugg;
$('f_sk').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();addSk()}});
$('sk_add').onclick=addSk;
$('sg').addEventListener('click',function(e){var s=e.target.closest('.si');if(!s)return;$('f_sk').value=s.dataset.n;this.style.display='none';$('f_lv').focus();$('f_lv').select()});
$('sk_list').addEventListener('click',function(e){var b=e.target.closest('.rm');if(!b)return;tmp.splice(+b.dataset.i,1);skl()});
document.addEventListener('click',function(e){if(!e.target.closest('.sw'))$('sg').style.display='none'});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeAll()});
$('ph').onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();
 r.onload=function(){var i=new Image();i.onload=function(){var s=240,c=document.createElement('canvas');c.width=c.height=s;var m=Math.min(i.width,i.height);
 c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,s,s);photo=c.toDataURL('image/jpeg',.8);prev()};i.src=r.result};r.readAsDataURL(f)};
$('dr').addEventListener('click',function(e){var b=e.target.closest('[data-pa]');if(!b||b.disabled)return;
 var t=curT(),po=curPoste();if(!po)return;var a=b.dataset.pa,i=po.pers.indexOf(+b.dataset.p),x;
 if(a==='add'){fromPanel=true;openPick(po.id);return}
 if(a==='mode'){po.mode=b.dataset.m;R(po).t=0;R(po).run=false;saveT();renderT();openPoste(po.id);return}
 if(a==='rm'&&i>-1){po.pers.splice(i,1)}
 else if(a==='up'&&i>0){x=po.pers[i];po.pers[i]=po.pers[i-1];po.pers[i-1]=x}
 else if(a==='dn'&&i>-1&&i<po.pers.length-1){x=po.pers[i];po.pers[i]=po.pers[i+1];po.pers[i+1]=x}
 else if(a==='del'){if(b.dataset.ok){t.postes=t.postes.filter(function(y){return y!==po});saveT();renderT();closeAll()}else{b.dataset.ok='1';b.textContent='Confirmer la suppression'}return}
 else return;
 saveT();renderT();openPoste(po.id)});
(function(){var D=null;
 $('dr').addEventListener('pointerdown',function(e){var row=e.target.closest('.ro');if(!row||e.target.closest('.rm'))return;var po=curPoste();if(!po)return;
  var rows=[].slice.call(row.parentNode.querySelectorAll('.ro'));if(rows.length<2)return;
  D={po:po,rows:rows,row:row,idx:rows.indexOf(row),ni:rows.indexOf(row),tops:rows.map(function(r){return r.offsetTop}),hs:rows.map(function(r){return r.offsetHeight}),y0:e.clientY,st0:$('dr').scrollTop,moved:false,pid:e.pointerId};
  try{row.setPointerCapture(e.pointerId)}catch(err){}});
 document.addEventListener('pointermove',function(e){if(!D||e.pointerId!==D.pid)return;var dr=$('dr'),rc=dr.getBoundingClientRect();
  if(D.moved){if(e.clientY<rc.top+50)dr.scrollTop-=10;else if(e.clientY>rc.bottom-50)dr.scrollTop+=10}
  var dy=e.clientY-D.y0+(dr.scrollTop-D.st0);
  if(!D.moved){if(Math.abs(dy)<4)return;D.moved=true;D.row.classList.add('rdrag');D.rows.forEach(function(x){if(x!==D.row)x.classList.add('rmov')})}
  D.row.style.transform='translateY('+dy+'px) scale(1.03)';
  var c=D.tops[D.idx]+D.hs[D.idx]/2+dy,best=D.idx,bd=1e9;
  D.rows.forEach(function(x,j){var d=Math.abs(D.tops[j]+D.hs[j]/2-c);if(d<bd){bd=d;best=j}});D.ni=best;
  var pitch=D.tops[1]-D.tops[0];
  D.rows.forEach(function(x,k){if(x===D.row)return;var sh=0;if(D.idx<best&&k>D.idx&&k<=best)sh=-pitch;else if(D.idx>best&&k>=best&&k<D.idx)sh=pitch;x.style.transform=sh?'translateY('+sh+'px)':''})});
 function end(e){if(!D||e.pointerId!==D.pid)return;var d=D;D=null;if(!d.moved)return;
  d.row.classList.remove('rdrag');d.row.classList.add('rmov');d.row.style.transform='translateY('+(d.ni-d.idx)*(d.tops[1]-d.tops[0])+'px)';
  var ids=d.po.pers.filter(pById),rest=d.po.pers.filter(function(x){return ids.indexOf(x)<0}),m=ids.splice(d.idx,1)[0];ids.splice(d.ni,0,m);d.po.pers=ids.concat(rest);
  setTimeout(function(){saveT();renderT();openPoste(d.po.id)},260)}
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end)})();
$('dr').addEventListener('change',function(e){if(/^du_/.test(e.target.id)){var q=curPoste();if(q){var v=function(i,mx){return Math.max(0,Math.min(mx,parseInt($(i).value,10)||0))};q.dur=v('du_h',99)*3600+v('du_m',59)*60+v('du_s',59);q.loop=$('du_loop').checked;R(q).t=0;R(q).run=false;saveT();renderT();openPoste(q.id)}return}
 if(e.target.id!=='po_n')return;var po=curPoste(),v=e.target.value.trim();if(po&&v){po.nom=v.slice(0,60);saveT();renderT();openPoste(po.id)}});
var pdrag=null,VW={},ZMIN=.2,ZMAX=2,ptrs={},pan=null,pinch=null,justMoved=false;
function curV(){var t=curT();return VW[t.id]||(VW[t.id]={x:30,y:30,z:1})}
function applyView(){var v=curV(),w=$('wd'),vp=$('vp');if(!w)return;w.style.transform='translate('+v.x+'px,'+v.y+'px) scale('+v.z+')';var z=24*v.z;vp.style.backgroundSize=z+'px '+z+'px';vp.style.backgroundPosition=v.x+'px '+v.y+'px';$('zp').textContent=Math.round(v.z*100)+'%'}
function fitView(){var t=curT(),vp=$('vp'),ps=gp(t),v=curV();if(!ps.length){v.x=40;v.y=40;v.z=1;applyView();return}
 var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;ps.forEach(function(p){x0=Math.min(x0,p.x);y0=Math.min(y0,p.y);x1=Math.max(x1,p.x+psz(p).w);y1=Math.max(y1,p.y+CH)});
 var W=vp.clientWidth,H=vp.clientHeight,pd=40,z=Math.max(ZMIN,Math.min(1.2,(W-pd*2)/(x1-x0),(H-pd*2)/(y1-y0)));
 v.z=z;v.x=(W-(x1-x0)*z)/2-x0*z;v.y=(H-(y1-y0)*z)/2-y0*z;applyView()}
function initView(t){if(!t)return;if(!VW[t.id]){VW[t.id]={x:30,y:30,z:1};fitView()}else applyView()}
function zoomAt(px,py,nz){var v=curV();nz=Math.max(ZMIN,Math.min(ZMAX,nz));var k=nz/v.z;v.x=px-(px-v.x)*k;v.y=py-(py-v.y)*k;v.z=nz;applyView()}
function wpt(e){var r=$('vp').getBoundingClientRect(),v=curV();return{x:(e.clientX-r.left-v.x)/v.z,y:(e.clientY-r.top-v.y)/v.z}}
function dist(a){return Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}
function snap(x,y,po){var t=curT(),T=8/curV().z,bx=T,by=T,sx=x,sy=y,gx=null,gy=null,dw=po?psz(po).w:CW;
 gp(t).forEach(function(o){if(o===po)return;var ow=psz(o).w;
  [o.x,o.x+ow+GAP,o.x-dw-GAP,o.x+ow-dw].forEach(function(c){var d=Math.abs(c-x);if(d<bx){bx=d;sx=c;gx=c}});
  [o.y,o.y+CH+GAP,o.y-CH-GAP].forEach(function(c){var d=Math.abs(c-y);if(d<by){by=d;sy=c;gy=c}})});
 return{x:sx,y:sy,gx:gx,gy:gy}}
function clearGuides(){[].forEach.call(document.querySelectorAll('.gd'),function(g){g.remove()})}
function guides(s){clearGuides();var w=$('wd'),k=1.5/curV().z,h='';
 if(s.gx!=null)h+='<div class="gd" style="left:'+s.gx+'px;top:-4000px;width:'+k+'px;height:8000px"></div>';
 if(s.gy!=null)h+='<div class="gd" style="top:'+s.gy+'px;left:-4000px;height:'+k+'px;width:8000px"></div>';
 w.insertAdjacentHTML('beforeend',h)}
function cancelDrag(){if(!drag)return;drag.card.classList.remove('drag');drag.card.style.left=drag.ox+'px';drag.card.style.top=drag.oy+'px';clearGuides();drag=null}
$('v_teams').addEventListener('wheel',function(e){var vp=e.target.closest('.vp');if(!vp)return;e.preventDefault();var r=vp.getBoundingClientRect();zoomAt(e.clientX-r.left,e.clientY-r.top,curV().z*(e.deltaY<0?1.12:1/1.12))},{passive:false});
$('v_teams').addEventListener('pointerdown',function(e){var vp=e.target.closest('.vp');if(!vp||e.target.closest('.zc,.nx,.go,.pendb,.xp'))return;
 ptrs[e.pointerId]={x:e.clientX,y:e.clientY};var ks=Object.keys(ptrs);
 if(ks.length===2){cancelDrag();endPdrag(false);pan=null;pinch={d:dist([ptrs[ks[0]],ptrs[ks[1]]]),z:curV().z};return}
 var card=e.target.closest('.pc'),t=curT();
 if(card&&t&&ADMIN){e.preventDefault();var po=t.postes.filter(function(x){return x.id===+card.dataset.po})[0];if(!po)return;
  var pe=e.target.closest('[data-pid]');
  if(pe&&card.contains(pe)&&!e.target.closest('.dh,.pn,.tm,.far')){pdrag={po:po,pid:+pe.dataset.pid,card:card,x0:e.clientX,y0:e.clientY,moved:false,tgt:null,g:null}}
  else drag={po:po,card:card,x0:e.clientX,y0:e.clientY,ox:po.x,oy:po.y,moved:false};
  try{card.setPointerCapture(e.pointerId)}catch(err){}}
 else{var v=curV();pan={x0:e.clientX,y0:e.clientY,vx:v.x,vy:v.y,moved:false};vp.classList.add('pan')}});
document.addEventListener('pointermove',function(e){if(ptrs[e.pointerId])ptrs[e.pointerId]={x:e.clientX,y:e.clientY};
 if(pinch){var ks=Object.keys(ptrs);if(ks.length>=2){var r=$('vp').getBoundingClientRect(),a=ptrs[ks[0]],b=ptrs[ks[1]];zoomAt((a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top,pinch.z*dist([a,b])/pinch.d)}return}
 if(pdrag){var d0=pdrag,dx0=e.clientX-d0.x0,dy0=e.clientY-d0.y0;
  if(!d0.moved){if(Math.abs(dx0)+Math.abs(dy0)<=6)return;d0.moved=true;var pr=pById(d0.pid);d0.card.classList.add('pdr');
   d0.g=document.createElement('div');d0.g.className='pg';d0.g.innerHTML=pr?av(pr):'';document.body.appendChild(d0.g)}
  d0.g.style.left=e.clientX+'px';d0.g.style.top=e.clientY+'px';
  var el=document.elementFromPoint(e.clientX,e.clientY),pc=el&&el.closest?el.closest('.pc'):null,okp=pc&&+pc.dataset.po!==d0.po.id;
  if(d0.tgt&&d0.tgt!==(okp?pc:null))d0.tgt.classList.remove('drop','swap');
  d0.tgt=okp?pc:null;d0.swap=null;d0.copy=e.ctrlKey||e.metaKey||e.shiftKey;var tx='';
  if(d0.tgt){var tp=curT().postes.filter(function(x){return x.id===+pc.dataset.po})[0],pi=el.closest('.pi'),pe2=pi&&pc.contains(pi)?(el.closest('[data-pid]')||pc.querySelector('.st[data-p="0"],.lc.cur')):null;
   if(pe2&&pc.contains(pe2)){var sp=+pe2.dataset.pid;if(sp!==d0.pid&&!d0.copy&&tp.pers.indexOf(sp)>=0&&d0.po.pers.indexOf(sp)<0&&tp.pers.indexOf(d0.pid)<0)d0.swap=sp}
   if(!d0.swap&&!d0.copy&&tp.pers.length===1&&d0.po.pers.indexOf(tp.pers[0])<0&&tp.pers.indexOf(d0.pid)<0)d0.swap=tp.pers[0];
   var sn=d0.swap&&pById(d0.swap);tx=d0.swap?'⇄ Échanger avec '+(sn?sn.nom.split(' ')[0]:''):(d0.copy?'＋ Copier vers ':'→ Affecter à ')+tp.nom;
   d0.tgt.classList.add('drop');d0.tgt.classList.toggle('swap',!!d0.swap)}
  if(!d0.l){d0.l=document.createElement('div');d0.l.className='pgl';document.body.appendChild(d0.l)}
  d0.l.textContent=tx||(d0.copy?'Copier : déposez sur un poste':'Déplacer · Ctrl ou Maj = copier');d0.l.style.left=e.clientX+'px';d0.l.style.top=e.clientY+'px';return}
 if(drag){var v=curV(),dx=e.clientX-drag.x0,dy=e.clientY-drag.y0;
  if(!drag.moved){if(Math.abs(dx)+Math.abs(dy)<=5)return;drag.moved=true;drag.card.classList.add('drag')}
  var x=drag.ox+dx/v.z,y=drag.oy+dy/v.z,s=e.altKey?{x:x,y:y,gx:null,gy:null}:snap(x,y,drag.po);
  drag.nx=s.x;drag.ny=s.y;drag.card.style.left=s.x+'px';drag.card.style.top=s.y+'px';guides(s);return}
 if(pan){var dx2=e.clientX-pan.x0,dy2=e.clientY-pan.y0;if(!pan.moved&&Math.abs(dx2)+Math.abs(dy2)>4)pan.moved=true;if(pan.moved){var w=curV();w.x=pan.vx+dx2;w.y=pan.vy+dy2;applyView()}}});
function endPdrag(ok){var d=pdrag;pdrag=null;if(!d)return;d.card.classList.remove('pdr');if(d.g)d.g.remove();if(d.l)d.l.remove();if(d.tgt)d.tgt.classList.remove('drop','swap');
 if(!d.moved)return;justMoved=true;setTimeout(function(){justMoved=false},0);
 if(!ok||!d.tgt)return;var t=curT(),dst=t.postes.filter(function(x){return x.id===+d.tgt.dataset.po})[0];if(!dst)return;
 var rs=R(d.po),rd=R(dst),si=d.po.pers.indexOf(d.pid);
 if(d.swap){var ti=dst.pers.indexOf(d.swap);d.po.pers[si]=d.swap;dst.pers[ti]=d.pid;rs.i=si;rd.i=ti;toast('Échange effectué')}
 else{if(dst.pers.indexOf(d.pid)>=0){toast('Déjà présent dans « '+dst.nom+' »');return}
  if(!d.copy)d.po.pers=d.po.pers.filter(function(x){return x!==d.pid});dst.pers.push(d.pid);rs.i=0;rd.i=dst.pers.length-1}
 rs.t=0;rs.run=false;rd.t=0;rd.run=false;saveT();renderT()}
function endPtr(e,ok){delete ptrs[e.pointerId];if(Object.keys(ptrs).length<2)pinch=null;if(pdrag){endPdrag(ok);return}
 if(drag){var d=drag;if(d.moved&&ok){drag=null;d.card.classList.remove('drag');clearGuides();d.po.x=Math.round(d.nx);d.po.y=Math.round(d.ny);saveT();justMoved=true;setTimeout(function(){justMoved=false},0)}else cancelDrag()}
 if(pan){if(pan.moved){justMoved=true;setTimeout(function(){justMoved=false},0)}pan=null;var vp=$('vp');if(vp)vp.classList.remove('pan')}}
document.addEventListener('pointerup',function(e){endPtr(e,true)});
document.addEventListener('pointercancel',function(e){endPtr(e,false)});
$('v_teams').addEventListener('dblclick',function(e){var t=curT();if(!t||!ADMIN||pend||!e.target.closest('.vp')||e.target.closest('.pc,.zc,.xp,.pendb'))return;
 var q=wpt(e),sp=e.altKey?{x:q.x-CW/2,y:q.y-CH/2}:snap(q.x-CW/2,q.y-CH/2,null);
 askName('Nouveau poste','ex. Régie live',function(v){t.postes.push({id:Date.now(),nom:v,pers:[],x:sp.x,y:sp.y,mode:'stack'});saveT();renderT()})});
render();
var AK='squad_academy_v1',acad=loadA(),aSel=null,aWho=null,aAdd=false,aLast={};
function loadA(){try{var o=JSON.parse(localStorage.getItem(AK)||'null');if(o&&o.skills)return{skills:o.skills,log:Array.isArray(o.log)?o.log:[]}}catch(e){}return{skills:{},log:[]}}
function saveA(){try{localStorage.setItem(AK,JSON.stringify(acad))}catch(e){alert('Stockage plein : impossible d’enregistrer le programme.')}}
function aGet(n,mk){var k=norm(n),x=acad.skills[k];if(!x&&mk)x=acad.skills[k]={name:n,modules:[]};return x}
function aTot(x){return x?x.modules.reduce(function(a,m){return a+m.pts},0):0}
function aEarn(x,pid){return x?x.modules.reduce(function(a,m){return a+(m.done&&m.done[pid]?m.pts:0)},0):0}
function aRank(x){return people.map(function(p){return{p:p,e:aEarn(x,p.id)}}).sort(function(a,b){return b.e-a.e||a.p.nom.localeCompare(b.p.nom,'fr')})}
function aLog(t){acad.log.unshift({t:t,at:Date.now()});acad.log=acad.log.slice(0,60)}
function aSkills(){var seen={},out=[];catalog.concat(Object.keys(acad.skills).map(function(k){return acad.skills[k].name})).forEach(function(n){var k=norm(n);if(k&&!seen[k]){seen[k]=1;out.push(n)}});
 return out.sort(function(a,b){var x=(aGet(a)&&aGet(a).modules.length)?0:1,y=(aGet(b)&&aGet(b).modules.length)?0:1;return x-y||a.localeCompare(b,'fr')})}
function aSync(x){var k=norm(x.name);people.forEach(function(p){var e=Math.min(999,aEarn(x,p.id)),en=(p.sk||[]).filter(function(z){return norm(z.n)===k})[0];
  if(e>0){if(!en)(p.sk=p.sk||[]).push({n:x.name,l:e,a:1});else en.l=e}else if(en&&en.a)p.sk=p.sk.filter(function(z){return z!==en})});
 if(!findSk(x.name)){catalog.push(x.name);catalog.sort(function(a,b){return a.localeCompare(b,'fr')});storeCat()}store();try{render()}catch(e){}saveA()}
function ago(t){var m=Math.round((Date.now()-t)/60000);return m<1?'à l’instant':m<60?'il y a '+m+' min':m<1440?'il y a '+Math.round(m/60)+' h':'il y a '+Math.round(m/1440)+' j'}
function aAv(p,c){return '<span class="awi">'+av(p)+'</span>'}
function renderA(){var el=$('v_acad');if(!people.length){el.innerHTML='<div class="empty">Ajoutez d’abord des personnes pour utiliser l’Académie.</div>';return}
 var names=aSkills();if(!aSel||!names.some(function(n){return norm(n)===norm(aSel)}))aSel=names[0]||null;
 var h='<div class="ac'+(ADMIN?'':' ac2')+'"><aside class="al"><input id="a_q" placeholder="Rechercher un skill" autocomplete="off">'+names.map(function(n){var x=aGet(n),t=aTot(x),m=x?x.modules.length:0,top=m?Math.max.apply(null,people.map(function(p){return aEarn(x,p.id)})):0;
  return '<button class="ai'+(norm(n)===norm(aSel||'')?' on':'')+'" data-as="'+esc(n)+'" data-n="'+esc(norm(n))+'"><b>'+esc(n)+'</b><small>'+(m?'📚 '+m+' · ⭐ '+t:'—')+'</small>'+(m?'<i style="width:'+(t?top/t*100:0)+'%"></i>':'')+'</button>'}).join('')
  +(ADMIN?'<div class="ad"><input id="a_n" placeholder="Nouveau skill…" autocomplete="off"><button class="sb" id="a_nb">+ Créer</button></div>':'')+'</aside>';
 if(!aSel){el.innerHTML=h+'<div class="empty">Créez un premier skill.</div></div>';return}
 var x=aGet(aSel),tot=aTot(x),rk=aRank(x),ref=rk[0]&&rk[0].e>0?rk[0].p:null;
 if(!aWho||!pById(aWho))aWho=(myP()||ref||people[0]).id;var who=pById(aWho),e=aEarn(x,who.id),pos=rk.map(function(r){return r.p.id}).indexOf(who.id)+1,C=2*Math.PI*60,key=norm(aSel)+'|'+who.id,from=aLast[key]!=null?aLast[key]:0;
 h+='<main><div class="hero"><div class="rg"><svg width="140" height="140" viewBox="0 0 140 140"><circle class="bg" cx="70" cy="70" r="60"/><circle class="fg" id="a_ring" cx="70" cy="70" r="60" style="stroke-dasharray:'+(tot?from/tot*C:0)+' '+C+'" data-to="'+(tot?e/tot*C:0)+'" data-c="'+C+'"/></svg><div class="rn"><b id="a_num" data-from="'+from+'" data-to="'+e+'">'+from+'</b><small>/ '+tot+' pts</small></div></div>'
  +'<div class="hi"><h2>'+esc(aSel)+'</h2><p><b style="color:var(--txt)">'+esc(who.nom)+'</b> · #'+pos+' sur '+people.length+'</p><p>'+(!tot?'📭 Aucun module':e>=tot?'🏆 Tout est acquis':'🎯 Encore <b style="color:var(--y)">'+(tot-e)+' pts</b>')+'</p></div></div>'
  +(ADMIN?'<div class="who">':'<div class="who" hidden>')+people.map(function(p){return '<button class="aw'+(p.id===who.id?' on':'')+'" data-aw="'+p.id+'">'+aAv(p)+'<span>'+esc(p.nom.split(' ')[0])+'</span></button>'}).join('')+'</div><div class="road">';
 x=x||{modules:[]};
 var _n=x.modules.map(function(m,i){var dn=!!(m.done&&m.done[who.id]),dp=people.filter(function(p){return m.done&&m.done[p.id]}),by=pById(m.by),nw=Date.now()-m.at<6048e5;
  return {d:dn,h:'<div class="nd'+(dn?' done':'')+'" style="animation-delay:'+i*60+'ms"><div class="dot">'+(dn?'✓':i+1)+'</div><div class="nb"><div class="nt2"><b>'+esc(m.nom)+'</b>'+(nw&&!dn?'<span class="nw">NOUVEAU</span>':'')+ptsBtn(m)+'</div>'
  +'<div class="nm2"><span class="stk2">'+dp.slice(0,5).map(aAv).join('')+'</span><span>'+'✅ '+dp.length+'</span></div>'
  +nodeBtns(m,who,dn)+'</div></div>'}});var _t=_n.filter(function(z){return !z.d}),_d=_n.filter(function(z){return z.d});h+=_t.map(function(z){return z.h}).join('')+(_d.length?'<details class="dnx"><summary>✓ Acquis ('+_d.length+')</summary>'+_d.map(function(z){return z.h}).join('')+'</details>':'');
 h+='<div class="nd">'+(aAdd?'<div class="af"><b>Nouveau module de « '+esc(aSel)+' »</b><input id="a_mn" placeholder="ex. Retouche photo" maxlength="60" autocomplete="off"><div class="pr"><span class="tag">Barème (points) :</span>'+[5,10,15,20,25].map(function(v){return '<button class="ghost sm" data-ap="'+v+'">'+v+'</button>'}).join('')+'<input id="a_mp" type="number" min="1" max="500" placeholder="pts"></div><div class="pr"><span class="tag">Ajouté par</span><select id="a_mb">'+people.filter(function(p){return ADMIN||(myP()&&p.id===myP().id)}).map(function(p){return '<option value="'+p.id+'"'+(p.id===who.id?' selected':'')+'>'+esc(p.nom)+'</option>'}).join('')+'</select><label class="tag" style="display:flex;gap:6px;align-items:center"><input id="a_md" type="checkbox" style="width:auto" checked> déjà maîtrisé</label></div><div class="msg" id="a_msg" hidden></div><div class="pr"><button class="btn sm" id="a_ok">Ajouter au programme</button><button class="ghost sm" id="a_no">Annuler</button></div></div>'
   :'<button class="addn" id="a_add">＋ Ajouter un module au programme</button>')+'</div></div></main>';
 h+=(ADMIN?'<aside class="ar">'+pendHTML()+'<h4>Classement · '+esc(aSel)+'</h4>'+rk.map(function(r,i){return '<button class="lbr'+(r.p.id===who.id?' on':'')+'" data-aw="'+r.p.id+'"><span class="rk2">'+(i===0&&r.e>0?'👑':i+1)+'</span>'+aAv(r.p)+'<span class="lbm"><span>'+esc(r.p.nom)+bdg(r.p)+'</span><span class="lbb"><i style="width:'+(tot?r.e/tot*100:0)+'%"></i></span></span><b>'+r.e+'</b></button>'}).join('')
  +'<h4>Activité récente</h4>'+(acad.log.length?acad.log.slice(0,8).map(function(l){return '<div class="lg">'+esc(l.t)+'<br><small>'+ago(l.at)+'</small></div>'}).join(''):'<div class="tag">Rien pour l’instant.</div>')+'</aside>':'')+'</div>';
 el.innerHTML=h;
 requestAnimationFrame(function(){requestAnimationFrame(function(){var r=$('a_ring'),n=$('a_num');if(!r)return;r.style.strokeDasharray=r.dataset.to+' '+r.dataset.c;var f=+n.dataset.from,t=+n.dataset.to,st=0;if(f===t)return;var iv=setInterval(function(){st++;n.textContent=Math.round(f+(t-f)*Math.min(1,st/20));if(st>=20)clearInterval(iv)},55)})});
 aLast[key]=e}