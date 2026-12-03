(function(){
if(!HT.get()){try{sessionStorage.setItem('ht_next','feedback.html')}catch(e){}location.replace('index.html');return}
var TL=window.TRAILS||[],cf=window.HT_FEEDBACK;
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function csv(s){var rows=[],r=[],f='',q=false;for(var i=0;i<s.length;i++){var c=s[i];if(q){if(c==='"'){if(s[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c==='\n'){r.push(f);rows.push(r);r=[];f=''}else if(c!=='\r')f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows}
function local(){try{return JSON.parse(localStorage.getItem('ht_fb'))||[]}catch(e){return[]}}
function show(items,label){document.getElementById('src').textContent=label;var host=document.getElementById('sum');host.textContent='';
TL.forEach(function(t){var m=items.filter(function(x){return x.trail===t.id||x.trailName===t.name}),n=m.length,avg=n?m.reduce(function(a,x){return a+x.rating},0)/n:0;
var box=el('div','ckbox');box.appendChild(el('strong',0,t.name));box.appendChild(el('div','big',n?avg.toFixed(1)+' / 5':'No ratings yet'));var bar=el('div','bar2'),i=el('i');i.style.width=(avg/5*100)+'%';bar.appendChild(i);box.appendChild(bar);
box.appendChild(el('p','note',n+(n===1?' rating':' ratings')));m.filter(function(x){return x.comments}).slice(-3).forEach(function(x){box.appendChild(el('p','cmt','\u201c'+x.comments+'\u201d'))});host.appendChild(box)})}
if(cf&&cf.csvUrl&&window.fetch){fetch(cf.csvUrl).then(function(r){return r.text()}).then(function(t){var rows=csv(t),h=rows[0]||[];function ix(re){for(var i=0;i<h.length;i++)if(re.test(h[i]))return i;return-1}
var iw=ix(/walk|trail/i),ir=ix(/rating/i),ic=ix(/comment/i),items=rows.slice(1).map(function(r){return{trailName:r[iw],rating:parseFloat(r[ir]),comments:ic>-1?r[ic]:''}}).filter(function(x){return x.rating>0});
show(items,'From the team response sheet (all visitors).')}).catch(function(){show(local(),'The response sheet could not be loaded. Showing ratings from this device only.')})}
else show(local(),'Ratings from this device only. Link a Google Form in assets/feedback-config.js to collect every visitor\'s ratings.');
})();
