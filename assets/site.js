
(function(){
var b=document.querySelector('.burger'),n=document.querySelector('.nav');
if(b){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})}
document.addEventListener('click',function(e){document.querySelectorAll('.dd[open]').forEach(function(d){if(!d.contains(e.target))d.removeAttribute('open')})});
document.querySelectorAll('form[data-send]').forEach(function(f){
 f.addEventListener('submit',function(e){
  e.preventDefault();
  var m=f.querySelector('.fmsg'),L=f.getAttribute('data-lang')||'fr';
  var T={fr:{info:"Aperçu : l'envoi est désactivé sur ce site de prévisualisation. Il fonctionnera sur le site final.",ok:"Merci, votre message a bien été envoyé.",err:"L'envoi a échoué. Écrivez-nous à infos@irina-group.com ou par WhatsApp."},en:{info:"Preview: sending is turned off on this preview site. It will work on the final site.",ok:"Thank you, your message has been sent.",err:"Sending failed. Please email us at infos@irina-group.com or use WhatsApp."}}[L];
  if(f.getAttribute('data-mode')==='preview'){m.className='fmsg info';m.textContent=T.info;return}
  var btn=f.querySelector('button[type=submit]');btn&&(btn.disabled=true);
  fetch(f.getAttribute('data-send'),{method:'POST',body:new FormData(f)}).then(function(r){return r.json()}).then(function(j){
   if(j&&j.ok){m.className='fmsg ok';m.textContent=T.ok;f.reset()}else{m.className='fmsg err';m.textContent=(j&&j.error)||T.err}
  }).catch(function(){m.className='fmsg err';m.textContent=T.err}).then(function(){btn&&(btn.disabled=false)});
 });
});
})();
