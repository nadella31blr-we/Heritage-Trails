(function(){
if(!window.HT||!HT.get())return;
var tp=document.getElementById('trail-page');if(!tp)return;
var q=new URLSearchParams(location.search),t=(window.TRAILS||[]).filter(function(x){return x.id===q.get('trail')})[0];if(!t)return;
// ---- share
var link=location.origin+location.pathname.replace(/[^\/]*$/,'trail.html')+'?trail='+t.id;
var msg='Walk the '+t.name+' in Bhubaneswar with Heritage Trails: '+link;
document.getElementById('wa').href='https://wa.me/?text='+encodeURIComponent(msg);
var li=document.getElementById('lnk'),cm=document.getElementById('cpm');li.value=link;
document.getElementById('cp').onclick=function(){function ok(){cm.textContent='Link copied.'}function manual(){li.focus();li.select();cm.textContent='Press and hold the link, then choose Copy.'}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(link).then(ok,function(){manual();try{document.execCommand('copy')&&ok()}catch(e){}});else{manual();try{document.execCommand('copy')&&ok()}catch(e){}}};
// ---- feedback
var st=document.getElementById('stars'),rating=0,names=['Poor','Fair','Good','Very good','Great'];
for(var i=1;i<=5;i++){(function(n){var l=document.createElement('label');l.className='star';var r=document.createElement('input');r.type='radio';r.name='rate';r.value=n;r.onchange=function(){rating=n;document.getElementById('ferr').textContent=''};l.appendChild(r);var s=document.createElement('span');s.textContent=n;l.appendChild(s);l.title=names[n-1];st.appendChild(l)})(i)}
document.getElementById('fb').onsubmit=function(e){e.preventDefault();var err=document.getElementById('ferr'),th=document.getElementById('fthanks');err.textContent='';
if(!rating){err.textContent='Choose a rating from 1 to 5.';return}
var item={trail:t.id,trailName:t.name,rating:rating,comments:document.getElementById('cm').value.trim(),time:new Date().toISOString()};
try{var all=JSON.parse(localStorage.getItem('ht_fb'))||[];all.push(item);localStorage.setItem('ht_fb',JSON.stringify(all))}catch(x){}
var cf=window.HT_FEEDBACK;if(cf&&cf.url&&window.fetch){var fd=new FormData();fd.append(cf.fields.trail,t.name);fd.append(cf.fields.rating,String(rating));fd.append(cf.fields.comments,item.comments);fd.append(cf.fields.time,item.time);fetch(cf.url,{method:'POST',mode:'no-cors',body:fd}).catch(function(){})}
th.hidden=false;th.textContent='Thank you for your feedback.';document.getElementById('fsend').disabled=true;document.getElementById('cm').value='';rating=0;[].forEach.call(st.querySelectorAll('input'),function(r){r.checked=false})};
})();
