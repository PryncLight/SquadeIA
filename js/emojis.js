(function(){
var P={
'💬':'M4 4h16v12H9l-5 4z','🎬':'M3 9h18v11H3zM3 9l2-5 16 2-1 3M9 5l2 4M15 6l1 3','🚀':'M3 4l18 8-18 8 4-8z','🏆':'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 4 0 0 0 4 5M17 6h3a3 4 0 0 1-4 5M12 14v6M8 20h8',
'🎓':'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5','👤':'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c1-8 15-8 16 0',
'👥':'M9 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M2 20c1-7 13-7 14 0M16 5a3.5 3.5 0 0 1 0 7M18 15q4 1 4 5',
'📊':'M5 20v-8M12 20V4M19 20v-11','🧩':'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.500 13v8M13 17h8',
'📁':'M3 6h6l2 3h10v10H3z','🛡':'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z','🔔':'M6 17v-6a6 6 0 0 1 12 0v6l2 1H4zM10 21h4',
'🖼':'M3 4h18v16H3zM3 17l6-6 5 5 3-3 4 4M16 8h.1','📷':'M3 8h4l2-3h6l2 3h4v12H3zM12 10a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7',
'😊':'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8 14q4 4 8 0M9 9h.1M15 9h.1','🎞':'M3 5h18v14H3zM10 9l5 3-5 3z',
'🎤':'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3','➤':'M3 4l18 8-18 8 4-8zM7 12h14',
'↩':'M9 5l-5 5 5 5M4 10h10q6 0 6 9','🗑':'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14','✅':'M4 13l5 5L20 6','✓':'M4 13l5 5L20 6',
'✕':'M6 6l12 12M18 6L6 18','✗':'M6 6l12 12M18 6L6 18','⏳':'M6 3h12M6 21h12M7 3c0 9 10 9 10 18M17 3c0 9-10 9-10 18',
'🔑':'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8M11 12l9-9M16 7l3 3','⭐':'M12 3l3 6 6 1-4.500 4 1 7-5.500-3-5.500 3 1-7L3 10l6-1z',
'👑':'M3 7l5 4 4-7 4 7 5-4-2 12H5z','⬇':'M12 4v15M6 13l6 6 6-6','⏸':'M8 5v14M16 5v14','📦':'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',
'📥':'M4 15v5h16v-5M12 3v12M7 10l5 5 5-5','💾':'M4 4h13l3 3v13H4zM8 4v5h7V4M8 20v-6h8v6','🧹':'M20 3l-8 9M7 10l7 7-4 4-7-7z',
'📚':'M4 4h4v16H4zM10 4h4v16h-4zM16 5l4-1 2 15-4 1z','🎯':'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
'📭':'M3 11l4-7h10l4 7v9H3zM3 11h5l2 3h4l2-3h5','⚠':'M12 3l10 18H2zM12 10v5M12 18h.1','✎':'M4 20l1-5L16 4l4 4L9 19z','✏':'M4 20l1-5L16 4l4 4L9 19z'};
P['🥇']=P['🥈']=P['🥉']='M8 3l4 6 4-6M12 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12';
var re=new RegExp('('+Object.keys(P).join('|')+')\\uFE0F?','u'),skip='script,style,textarea,select,option,svg,.tx,.qt,.rp,.pop,.rxs';
function fix(root){var w=document.createTreeWalker(root,4),l=[],n=root.nodeType===3?root:w.nextNode();
 while(n){l.push(n);n=root.nodeType===3?null:w.nextNode()}
 l.forEach(function(t){var m;if(!t.parentElement||t.parentElement.closest(skip))return;
  while(t&&(m=re.exec(t.data))){var r=t.splitText(m.index);r.data=r.data.slice(m[0].length);
   var v=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');
   v.setAttribute('viewBox','0 0 24 24');v.setAttribute('class','ico');v.setAttribute('aria-hidden','true');p.setAttribute('d',P[m[1]]);v.appendChild(p);r.parentNode.insertBefore(v,r);t=r}})}
(function(){var q=[],on=0;return new MutationObserver(function(ms){ms.forEach(function(x){if(x.type==='characterData')q.push(x.target);else x.addedNodes.forEach(function(n){q.push(n)})});if(!on){on=1;requestAnimationFrame(function(){on=0;var l=q;q=[];l.forEach(function(n){if(n.isConnected)fix(n)})})}})})().observe(document.body,{childList:true,subtree:true,characterData:true});
fix(document.body)})();
