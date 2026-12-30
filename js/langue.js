/* Traduction de l'interface (FR, EN, MG). Ajouter une ligne : français|anglais|malgache.
   Le contenu écrit par les membres (messages, noms, modules) n'est pas traduit ici. */
var TXT=`Déconnexion|Log out|Hivoaka
Messages|Messages|Hafatra
Classement|Ranking|Laharana
Apprendre|Learn|Mianatra
Profil|Profile|Profily
Gestion|Manage|Tantana
Compositions|Line-ups|Fandaminana
Équipes publiées|Published teams|Ekipa navoaka
Salons|Channels|Efitra
Aucun message|No message|Tsy misy hafatra
Aucun message.|No message.|Tsy misy hafatra.
Messages privés|Private messages|Hafatra manokana
Aucune conversation|No conversation|Tsy misy resaka
Rechercher|Search|Hikaroka
Global|Overall|Ankapobeny
Validez un module pour marquer des points|Complete a module to earn points|Vitao ny lesona iray mba hahazoana isa
Vous êtes en tête|You are in the lead|Ianao no voalohany
Vous êtes en tête !|You are in the lead!|Ianao no voalohany!
ACADÉMIE|ACADEMY|AKADEMIA
Académie|Academy|Akademia
Apprenez. Validez. Progressez.|Learn. Validate. Progress.|Mianara. Hamarino. Mandrosoa.
Tout est acquis|All completed|Vita avokoa
Nouveau skill|New skill|Fahaiza-manao vaovao
Rechercher un skill|Search a skill|Hikaroka fahaiza-manao
Objectif|Goal|Tanjona
Skills|Skills|Fahaizana
Projets|Projects|Tetikasa
Badges|Badges|Badges
Membres|Members|Namana
Membre|Member|Mpikambana
À faire maintenant|To do now|Hatao izao
Aucun module en attente.|No pending module.|Tsy misy lesona miandry.
Coordinateur|Coordinator|Mpandrindra
comptes|accounts|kaonty
en attente|pending|miandry
oubliés|forgotten|hadino
À valider|To approve|Hohamarinina
Comptes|Accounts|Kaonty
Supérieurs|Leads|Lehibe
Personnes|People|Olona
Équipes|Teams|Ekipa
Outils|Tools|Fitaovana
Aucun skill pour l’instant.|No skill yet.|Mbola tsy misy fahaiza-manao.
Aucun skill pour le moment.|No skill yet.|Mbola tsy misy fahaiza-manao.
Annoncer un projet|Announce a project|Hanambara tetikasa
Bavard|Talkative|Be resaka
Apprenti|Apprentice|Mpianatra
Apprécié|Appreciated|Ankasitrahana
Podium|Podium|Telo voalohany
Personne d’autre.|Nobody else.|Tsy misy olon-kafa.
Rechercher un membre|Search a member|Hikaroka mpikambana
Réglages|Settings|Safidy
Compte|Account|Kaonty
Mes informations et ma photo|My details and photo|Ny momba ahy sy ny sariko
Mot de passe|Password|Teny miafina
Langue|Language|Fiteny
Se déconnecter|Log out|Hivoaka
Changer mon mot de passe|Change my password|Hanova ny teny miafiko
Nouveau mot de passe (6 caractères min.)|New password (6 characters min.)|Teny miafina vaovao (6 litera fara-fahakeliny)
Confirmer le mot de passe|Confirm password|Hamafiso ny teny miafina
Enregistrer|Save|Tehirizo
Annuler|Cancel|Aoka ihany
Modifier la fiche|Edit profile|Hanova ny taratasy
Modifier|Edit|Hanova
Photo (optionnel)|Photo (optional)|Sary (tsy voatery)
Nom complet *|Full name *|Anarana feno *
Détail très bref|Very short detail|Famaritana fohy
(nom + niveau : plus il est haut, mieux le classement)|(name + level: the higher, the better the rank)|(anarana + ambaratonga: arakaraka ny haavony no hiakaran'ny laharana)
Ajouter|Add|Ampio
Plus de détails|More details|Antsipiriany fanampiny
Âge|Age|Taona
Genre|Gender|Lahy sa vavy
Téléphone|Phone|Finday
Adresse|Address|Adiresy
Situation matrimoniale|Marital status|Toe-panambadiana
Centres d’intérêt (séparés par des virgules)|Interests (comma separated)|Zavatra tiana (saraho amin'ny faingo)
Lancez la conversation !|Start the conversation!|Atombohy ny resaka!
Message|Message|Hafatra
Nouveau message|New message|Hafatra vaovao
Aucun autre membre inscrit pour l’instant.|No other member yet.|Mbola tsy misy mpikambana hafa.
Programme|Program|Fandaharana
Autres membres|Other members|Mpikambana hafa
AUTRES MEMBRES|OTHER MEMBERS|MPIKAMBANA HAFA
Aucun module pour l’instant.|No module yet.|Mbola tsy misy lesona.
Ajouter un module|Add a module|Hanampy lesona
Nouveau module|New module|Lesona vaovao
Titre|Title|Lohateny
Points|Points|Isa
Description courte|Short description|Famaritana fohy
Contenu|Content|Votoatiny
Ajoutez du texte, des images, des liens ou des vidéos pour que le module s’apprenne sans aide extérieure.|Add text, images, links or videos so the module can be learned without outside help.|Ampio soratra, sary, rohy na video mba ho azo ianarana irery ny lesona.
Texte|Text|Soratra
Liste|List|Lisitra
Étapes|Steps|Dingana
Image|Image|Sary
Lien|Link|Rohy
Vidéo|Video|Video
Aperçu|Preview|Topi-maso
Autre|Other|Hafa
Connexion|Log in|Hiditra
Inscription|Sign up|Hisoratra anarana
Se connecter|Log in|Hiditra
Mot de passe oublié ?|Forgot password?|Hadinonao ny teny miafina?
Infos|Info|Momba
Demander la validation|Request validation|Hangataka fanamarinana`;
var DICO={};TXT.split('\n').forEach(function(l){var a=l.split('|');DICO[a[0]]={en:a[1],mg:a[2]}});
var MOTIFS=[
 [/^Vous êtes (\d+)(?:er|e) sur (\d+)$/,'You are #$1 of $2','Faha-$1 amin\'ny $2 ianao'],
 [/^(\d+)(?:er|e) sur (\d+)$/,'#$1 of $2','Faha-$1 amin\'ny $2'],
 [/^Encore (\d+) pts? pour dépasser (.+)$/,'$1 pts to pass $2','Isa $1 sisa dia mihoatra an\'i $2'],
 [/^Encore$/,'Another','Mbola'],[/^pour dépasser (.+)$/,'to pass $1','dia mihoatra an\'i $1'],
 [/^(\d+) points gagnés sur (\d+)$/,'$1 of $2 points earned','Isa $1 azo amin\'ny $2'],
 [/^(\d+) modules? · (\d+) pts$/,'$1 module(s) · $2 pts','Lesona $1 · isa $2'],
 [/^En ligne \((\d+)\)$/,'Online ($1)','Mifandray ($1)'],
 [/^(\d+) membres? · (\d+) en ligne$/,'$1 member(s) · $2 online','Mpikambana $1 · $2 mifandray'],
 [/^Rang #(\d+) sur (\d+) · (\d+) pts$/,'Rank #$1 of $2 · $3 pts','Laharana $1 amin\'ny $2 · isa $3']];
function trad(f){if(LANG==='fr')return f;var k=f.trim();if(!k)return f;var r=DICO[k]&&DICO[k][LANG];
 if(!r)for(var i=0;i<MOTIFS.length;i++){if(MOTIFS[i][0].test(k)){r=k.replace(MOTIFS[i][0],MOTIFS[i][LANG==='en'?1:2]);break}}
 return r?f.replace(k,function(){return r}):f}
var HORS='script,style,textarea,.tx,[contenteditable="true"]';
function trNoeud(n){var e=n.parentElement;if(!e||e.closest(HORS))return;
 if(n.nodeValue!==n._t)n._o=n.nodeValue;var v=trad(n._o);n._t=v;if(n.nodeValue!==v)n.nodeValue=v}
function trChamp(e){var p=e.getAttribute('placeholder');if(p===null)return;if(p!==e._t)e._o=p;var v=trad(e._o);e._t=v;if(p!==v)e.setAttribute('placeholder',v)}
function traduire(r){if(r.nodeType===3){trNoeud(r);return}if(r.nodeType!==1)return;
 var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode()))trNoeud(n);
 if(r.matches('[placeholder]'))trChamp(r);[].forEach.call(r.querySelectorAll('[placeholder]'),trChamp)}
new MutationObserver(function(m){m.forEach(function(x){if(x.type==='childList')[].forEach.call(x.addedNodes,traduire);else if(x.type==='characterData')trNoeud(x.target);else trChamp(x.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['placeholder']});
document.addEventListener('click',function(e){if(e.target.closest('[data-lang],[data-a2l]'))setTimeout(function(){document.documentElement.lang=LANG;traduire(document.body)})});
document.documentElement.lang=LANG;traduire(document.body);
