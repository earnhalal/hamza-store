document.querySelectorAll('img[data-img]').forEach(i=>{if(window.GN_IMGS&&GN_IMGS[i.dataset.img])i.src=GN_IMGS[i.dataset.img]});
function saveItem(slug,name){let s=JSON.parse(localStorage.getItem('gn_saved')||'[]');if(!s.find(x=>x.slug===slug))s.push({slug,name});localStorage.setItem('gn_saved',JSON.stringify(s));alert('Saved: '+name)}
function filterCat(btn,cat){document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('on'));btn.classList.add('on');document.querySelectorAll('.card[data-cat]').forEach(c=>c.style.display=(cat==='all'||c.dataset.cat===cat)?'':'none')}
function doSearch(){let q=document.getElementById('q').value.toLowerCase();document.querySelectorAll('#results .card').forEach(c=>c.style.display=c.dataset.name.includes(q)?'':'none')}
(function(){let p=new URLSearchParams(location.search).get('q');let el=document.getElementById('q');if(p&&el){el.value=p;doSearch()}
let list=document.getElementById('savedList');if(list){let s=JSON.parse(localStorage.getItem('gn_saved')||'[]');if(s.length)list.innerHTML=s.map(x=>'<p><a style="color:#007185" href="product/'+x.slug+'.html">'+x.name+'</a></p>').join('')}})();
