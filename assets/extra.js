(function(){
if(!window.HT||!HT.get())return;
var S=window.SITES||[],TL=window.TRAILS||[],q=new URLSearchParams(location.search),ME=HT.get();
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function site(id){return S.filter(function(s){return s.id===id})[0]}
function trl(id){return TL.filter(function(t){return t.id===id})[0]}
function driveDirect(u){var m=/drive\.google\.com\/file\/d\/([\w-]+)/.exec(u)||/drive\.google\.com\/open\?id=([\w-]+)/.exec(u);return m?'https://drive.google.com/uc?export=download&id='+m[1]:u}
function dist(t){return t.distanceM>=1000?(t.distanceM/1000).toFixed(1)+' km':t.distanceM+' m'}
function img(s,c){var i=el('img',c);i.alt=s.imageAlt||s.name;i.loading='lazy';i.src=s.image||s.fallback;i.onerror=function(){i.onerror=null;i.src=s.fallback};return i}
function chips(t,host){[t.stops.length+' stops','About '+dist(t),'About '+t.minutes+' min'].forEach(function(x){host.appendChild(el('span','chip',x))})}
// ---- Walks tab
var wk=document.getElementById('walks');
if(wk)TL.forEach(function(t){var a=el('a','card');a.href='trail.html?trail='+t.id;a.appendChild(img(site(t.stops[0]),'c-img'));var b=el('div','c-body');b.appendChild(el('strong',0,t.name));b.appendChild(el('span','m',t.blurb));var c=el('div','chips static');chips(t,c);b.appendChild(c);a.appendChild(b);wk.appendChild(a)});
// ---- Tips tab
var tb=document.getElementById('tipsbody');
if(tb){
function sec(title,rows,open){var d=el('details','tipsec');if(open)d.open=true;d.appendChild(el('summary',0,title));var ul=el('ul','tl');rows.forEach(function(r){var li=el('li');if(r.length>2){var a=el('a',0,r[0]);a.href=r[2];a.target='_blank';a.rel='noopener';li.appendChild(a)}else li.appendChild(el('strong',0,r[0]));if(r[1])li.appendChild(document.createTextNode(' '+r[1]));ul.appendChild(li)});d.appendChild(ul);tb.appendChild(d)}
sec('Safety and comfort',[['Water and sun.','Carry drinking water and sun protection. Most walking is outdoors.'],['Shoes.','Wear comfortable shoes you can take off easily. Some sites ask you to remove footwear.'],['Dress.','At temples, cover your shoulders and knees.'],['Opening days.','State museums are closed on Mondays. Check before you go.'],['Belongings.','Keep your phone, wallet and bag safe. Take only what you need.'],['Getting around.','Dhauli, Hirapur and the museums are outside the old city. Plan an auto or cab.']],true);
sec('Opening hours',S.map(function(s){return[s.name+'.',s.timings]}));
sec('Entry and fees',S.map(function(s){return[s.name+'.',s.entry||'Being confirmed.']}));
sec('Photography rules',S.map(function(s){return[s.name+'.',(s.photoStatus?s.photoStatus+'. ':'')+(s.photoDetail||'Being confirmed.')]}));
sec('Dress code',S.map(function(s){return[s.name+'.',s.dress||'Being confirmed.']}));
sec('Food nearby',S.map(function(s){return['Find food near '+s.name,'','https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('restaurants near '+s.mapQuery)]}));
}
// ---- Site page: tip box, narration, check-in link
var sp=document.getElementById('site-page');
if(sp){var s=site(q.get('site'));if(s){
var h=document.getElementById('info').previousElementSibling,box=el('div','tipbox');box.appendChild(el('strong',0,'Tip before you go'));box.appendChild(el('p',0,s.tip));h.parentNode.insertBefore(box,h);
var pl=el('div','player');pl.appendChild(el('h2',0,'Listen'));
if(s.audio){var au=el('audio');au.controls=true;au.preload='none';au.src=driveDirect(s.audio);pl.appendChild(au)}
else if(window.speechSynthesis){var row=el('div','prow'),pb=el('button','pbtn','Play'),ps=el('button','pbtn','Pause'),st=el('button','pbtn','Stop');[pb,ps,st].forEach(function(b){b.type='button';row.appendChild(b)});pl.appendChild(row);
var speak=function(){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(s.story.replace(/\s+/g,' '));u.lang='en-IN';u.rate=.95;u.onend=function(){pb.textContent='Play'};speechSynthesis.speak(u);pb.textContent='Replay'};
pb.onclick=function(){if(speechSynthesis.paused)speechSynthesis.resume();else speak()};ps.onclick=function(){speechSynthesis.pause()};st.onclick=function(){speechSynthesis.cancel();pb.textContent='Play'};
pl.appendChild(el('p','note','A computer voice reads the story. Team-recorded audio replaces it when added.'));addEventListener('pagehide',function(){speechSynthesis.cancel()})}
else pl.appendChild(el('p','note','Audio is not supported in this browser. Read the transcript below.'));
var d=el('details','tipsec');d.appendChild(el('summary',0,'Transcript'));d.appendChild(el('p','tr',s.story));pl.appendChild(d);
var story=document.getElementById('story');story.parentNode.insertBefore(pl,story.nextSibling);
if(s.trail){var ck=el('a','cta alt','Check in at this stop');ck.href='trail.html?trail='+s.trail+'&stop='+s.id;document.getElementById('maps').insertAdjacentElement('afterend',ck)}
}}
// ---- Trail page
var tp=document.getElementById('trail-page');
if(tp){
var t=trl(q.get('trail'));
if(!t){tp.textContent='';tp.appendChild(el('p',0,'We could not find that walk. Go back and choose one.'));return}
var stops=t.stops.map(site);document.title=t.name+' | Heritage Trails';
document.getElementById('hero').insertBefore(img(stops[0],''),document.getElementById('hero').firstChild);
document.getElementById('tname').textContent=t.name;document.getElementById('tblurb').textContent=t.blurb;chips(t,document.getElementById('tchips'));
// map
var LU='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/',mh=document.getElementById('tmap');
function loadL(cb){if(window.L)return cb();var c=el('link');c.rel='stylesheet';c.href=LU+'leaflet.min.css';document.head.appendChild(c);var j=el('script');j.src=LU+'leaflet.min.js';j.onload=cb;j.onerror=function(){mh.textContent='The map could not load. Use the stop list below.'};document.head.appendChild(j)}
loadL(function(){var m=L.map('tmap',{scrollWheelZoom:false});L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(m);
var cls=t.id==='twin-hills-caves-walk'?'t2':'t1',g={},pts=[];stops.forEach(function(s,i){if(s.lat){var k=s.lat+','+s.lng;(g[k]=g[k]||[]).push([s,i+1])}});
Object.keys(g).forEach(function(k){var a=g[k],p=[a[0][0].lat,a[0][0].lng];pts.push(p);var lab=a.map(function(x){return x[1]}).join('-');
var mk=L.marker(p,{title:a.map(function(x){return x[0].name}).join(' and '),icon:L.divIcon({className:'pinwrap',html:'<span class="pin '+cls+'">'+lab+'</span>',iconSize:[30,30],iconAnchor:[15,15]})}).addTo(m);
var pop=el('div','pop');a.forEach(function(x){var d=el('div','popi');d.appendChild(el('strong',0,x[1]+'. '+x[0].name));var l=el('a',0,'Open site page');l.href='site.html?site='+x[0].id+'&trail='+t.id;d.appendChild(document.createElement('br'));d.appendChild(l);pop.appendChild(d)});mk.bindPopup(pop)});
if(pts.length>1)L.polyline(pts,{color:'#223B30',weight:3,dashArray:'6 8'}).addTo(m);if(pts.length)m.fitBounds(pts,{padding:[30,30]});setTimeout(function(){m.invalidateSize()},50)});
// stops + check-in
var KEY='ht_ck_'+ME.phone;function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
var ol=document.getElementById('stops'),sel=document.getElementById('cs'),err=document.getElementById('cerr');
stops.forEach(function(s,i){var li=el('li');li.id='li-'+s.id;li.appendChild(el('span','n2',String(i+1)));var a=el('a',0,s.name);a.href='site.html?site='+s.id+'&trail='+t.id;li.appendChild(a);li.appendChild(el('span','st',''));ol.appendChild(li);var o=el('option',0,(i+1)+'. '+s.name);o.value=s.id;sel.appendChild(o)});
if(q.get('stop')&&site(q.get('stop')))sel.value=q.get('stop');
function wrap(x,txt,w,y,lh){var words=txt.split(' '),line='';words.forEach(function(wd){var tst=line?line+' '+wd:wd;if(x.measureText(tst).width>w&&line){x.fillText(line,400,y);y+=lh;line=wd}else line=tst});x.fillText(line,400,y);return y}
function badge(){var c=document.getElementById('badge'),x=c.getContext('2d');if(!x)return;x.fillStyle='#F6F1E5';x.fillRect(0,0,800,800);
x.fillStyle='#223B30';x.beginPath();x.arc(400,400,370,0,7);x.fill();x.lineWidth=14;x.strokeStyle='#B58443';x.beginPath();x.arc(400,400,340,0,7);x.stroke();x.lineWidth=3;x.strokeStyle='#F6F1E5';x.beginPath();x.arc(400,400,312,0,7);x.stroke();
x.fillStyle='#B58443';x.beginPath();x.moveTo(355,330);x.quadraticCurveTo(355,235,400,195);x.quadraticCurveTo(445,235,445,330);x.closePath();x.fill();x.fillRect(338,330,124,14);
x.textAlign='center';x.fillStyle='#F6F1E5';x.font='800 28px Aptos,"Plus Jakarta Sans",Arial,sans-serif';x.fillText('HERITAGE TRAILS',400,150);
x.fillStyle='#B58443';x.font='800 30px Aptos,"Plus Jakarta Sans",Arial,sans-serif';x.fillText('WALK COMPLETED',400,398);
x.fillStyle='#F6F1E5';x.font='800 44px Aptos,"Plus Jakarta Sans",Arial,sans-serif';var y=wrap(x,t.name,500,458,52);
x.font='600 28px Aptos,"Plus Jakarta Sans",Arial,sans-serif';x.fillText(ME.name,400,y+62);x.font='400 24px Aptos,"Plus Jakarta Sans",Arial,sans-serif';x.fillText(t.stops.length+' stops, '+new Date().toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}),400,y+100)}
function render(){var o=load()[t.id]||{},n=0;stops.forEach(function(s){var li=document.getElementById('li-'+s.id),st=li.querySelector('.st');if(o[s.id]){n++;st.textContent='Checked in '+new Date(o[s.id]).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'});st.className='st ok'}else{st.textContent='';st.className='st'}});
document.getElementById('prog').textContent=n+' of '+stops.length+' stops checked in';document.getElementById('barfill').style.width=(100*n/stops.length)+'%';
var dn=document.getElementById('done');dn.hidden=n<stops.length;if(n===stops.length){document.getElementById('dmsg').textContent='Thank you for walking the '+t.name+', '+ME.name+'. Download your badge below.';badge()}}
document.getElementById('cbtn').onclick=function(){err.textContent='';var v=sel.value;if(!v){err.textContent='Choose the stop you are at.';return}
var all=load(),o=all[t.id]=all[t.id]||{};if(o[v]){err.textContent='You have already checked in at '+site(v).name+'.';return}
o[v]=new Date().toISOString();save(all);render();sel.value='';
var cf=window.HT_CHECKIN;if(cf&&cf.url&&window.fetch){var fd=new FormData();fd.append(cf.fields.trail,t.name);fd.append(cf.fields.stop,site(v).name);if(cf.fields.phone)fd.append(cf.fields.phone,'+91 '+ME.phone);fd.append(cf.fields.time,o[v]);fetch(cf.url,{method:'POST',mode:'no-cors',body:fd}).catch(function(){})}};
document.getElementById('dl').onclick=function(){var c=document.getElementById('badge');c.toBlob(function(b){var a=el('a');a.href=URL.createObjectURL(b);a.download='heritage-trails-badge-'+t.id+'.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)})};
document.getElementById('reset').onclick=function(){var all=load();delete all[t.id];save(all);render()};
render()}
})();
