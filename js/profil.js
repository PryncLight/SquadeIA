/* Lot 2b : page Réglages et liste des membres */
var mbQ='';
var GEAR='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>';
function membresHTML(){
 var l=people.slice().sort(function(a,b){return a.nom.localeCompare(b.nom,'fr')});
 return '<input class="mbq" id="mb_q" type="search" placeholder="Rechercher un membre" value="'+esc(mbQ)+'">'
  +l.map(function(p){return '<button type="button" class="mbr" data-who="'+p.id+'"'+(norm(p.nom).indexOf(norm(mbQ))<0?' hidden':'')+'><span class="awi">'+av(p)+'</span><span class="mbn"><b>'+esc(p.nom)+bdg(p)+'</b><small>'+esc(p.tag||'Membre')+'</small></span><span aria-hidden="true">›</span></button>'}).join('');
}
function reglages(){
 var item=function(id,t){return '<button type="button" class="mbr" id="'+id+'"><span class="mbn"><b>'+t+'</b></span><span aria-hidden="true">›</span></button>'};
 showDr('<button class="x" id="cl" aria-label="Fermer">×</button><div class="hd"><h2>Réglages</h2></div>'
  +'<div class="sec"><h4>Compte</h4>'+item('rg_info','Mes informations et ma photo')+item('rg_pw','Mot de passe')+'</div>'
  +'<div class="sec"><h4>Langue des cours</h4><div class="row" style="gap:8px">'+Object.keys(LANGS).map(function(k){return '<button type="button" class="'+(LANG===k?'btn':'ghost')+' sm" data-lang="'+k+'">'+LANGS[k]+'</button>'}).join('')+'</div></div>'
  +'<div class="sec">'+item('rg_out','Se déconnecter')+'</div>');
 $('rg_info').onclick=function(){var p=myP();closeAll();if(p)openForm(p)};
 $('rg_pw').onclick=function(){pwPanel()};
 $('rg_out').onclick=function(){$('lo').click()};
 [].forEach.call(document.querySelectorAll('#dr [data-lang]'),function(b){b.onclick=function(){LANG=b.dataset.lang;try{localStorage.setItem('sq_lang',LANG)}catch(e){}reglages()}});
}
$('v_me').addEventListener('click',function(e){if(e.target.closest('#me_g'))reglages()});
$('v_me').addEventListener('input',function(e){if(e.target.id!=='mb_q')return;mbQ=e.target.value;
 [].forEach.call($('v_me').querySelectorAll('.mbr[data-who]'),function(b){b.hidden=norm(b.querySelector('b').textContent).indexOf(norm(mbQ))<0})});
