let lang=localStorage.getItem('lang')||'en',slide=0;
const L={en:{home:'Home',explore:'Trees',scan:'Scan',tag:'Tag',more:'More',check:'Check',map:'Map',dash:'Dashboard',reports:'Reports',about:'About'},
hi:{home:'होम',explore:'पेड़',scan:'स्कैन',tag:'टैग',more:'और',check:'जाँच',map:'नक्शा',dash:'डैशबोर्ड',reports:'रिपोर्ट',about:'परिचय'},
kn:{home:'ಮುಖಪುಟ',explore:'ಮರಗಳು',scan:'ಸ್ಕ್ಯಾನ್',tag:'ಟ್ಯಾಗ್',more:'ಇನ್ನಷ್ಟು',check:'ಪರಿಶೀಲನೆ',map:'ನಕ್ಷೆ',dash:'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',reports:'ವರದಿ',about:'ಬಗ್ಗೆ'}};
const photoTag=n=>`<img class="sp" alt="${n}" src="${n.toLowerCase()}.jpg" onerror="this.onerror=null;wiki(this)">`;
views.library=name=>{const s=TREES.find(t=>t[0]==name);
 if(!s)return`<h2>Tree library</h2><div class="grid">${TREES.map(t=>`<a class="card sc" href="#library/${t[0]}">${photoTag(t[0])}<h3>${t[0]}</h3><i>${t[1]}</i><br>${t[3]}, ${t[4]}</a>`).join('')}</div>`;
 const [n,sci,fam,kn,hi,origin,h,uses,care]=s,mine=db.trees.filter(t=>t.species==n);
 return`<a href="#library">Back to library</a><div class="card sc">${photoTag(n)}<h2>${n}</h2><table>${[['Scientific name',sci],['Family',fam],['Kannada',kn],['Hindi',hi],['Native to',origin],['Mature height',h],['Uses',uses],['Care',care],['In this project',mine.length+' tagged, '+mine.filter(verified).length+' verified']].map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table></div>`};
views.present=()=>{const ts=db.trees,v=ts.filter(verified),al=v.filter(t=>['Alive','Attention'].includes(status(t))).length;
 const S=[['Proving a tree is still alive','Project Chittoor: tag, verify and follow up on every planted tree.'],['The problem','Planting counts alone do not show whether a tree survived.'],['How it works','Tag with GPS and photo, admin verifies, health is rechecked every 30 days.'],['Current app data',`${ts.length} tagged, ${v.length} verified, ${al} alive. Includes demo records.`],['Species',TREES.map(t=>t[0]).join(', ')]];
 slide=(slide+S.length)%S.length;return`<div class="deck card"><h2>${S[slide][0]}</h2><p>${S[slide][1]}</p><div><button data-x="prev">Previous</button> <span>${slide+1} / ${S.length}</span> <button data-x="next">Next</button></div></div>`};
views.tools=()=>`<h2>Language and data</h2><div class="card"><label>Menu language<select id="lang">${[['en','English'],['hi','हिन्दी'],['kn','ಕನ್ನಡ']].map(([k,n])=>`<option value="${k}" ${k==lang?'selected':''}>${n}</option>`).join('')}</select></label><button data-x="csv">Download tree list (CSV)</button> <button data-x="json">Download backup (JSON)</button></div>`;
const extra=[['library','Tree library'],['present','Presentation mode'],['tools','Language and data']],links=()=>extra.map(([k,n])=>`<a class="card row" href="#${k}"><span>${n}</span><span>›</span></a>`).join('');
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function decorate(){document.querySelectorAll('#nav a').forEach(a=>{const k=a.getAttribute('href').slice(1);if(L[lang][k])a.lastChild.textContent=L[lang][k]});
 const app=$('#app'),[v,id]=(location.hash.slice(1)||'home').split('/');if(!me||me.role=='donor'||app.querySelector('.x'))return;
 let html='';if(v=='home'||v=='more')html=links();
 if(v=='tree'){const t=db.trees.find(t=>t.id==id);if(t)html=`<a class="card row" href="#library/${esc(t.species)}"><span>About the ${esc(t.species)} tree</span><span>›</span></a>`}
 if(html)app.insertAdjacentHTML('beforeend',`<div class="x">${html}</div>`)}
new MutationObserver(decorate).observe($('#app'),{childList:true});
const go=d=>{slide+=d;render()};
document.addEventListener('click',e=>{const x=e.target.closest('[data-x]')?.dataset.x;if(!x)return;
 if(x=='prev')go(-1);if(x=='next')go(1);
 if(x=='json')download('chittoor-backup.json',JSON.stringify({trees:db.trees,clusters:db.clusters},null,2),'application/json');
 if(x=='csv'){const c=s=>'"'+String(s??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';download('chittoor-trees.csv','\ufeff'+[['ID','Species','Cluster','Status','Demo'],...db.trees.map(t=>[t.id,t.species,t.cluster,status(t),t.demo?'Yes':'No'])].map(r=>r.map(c).join(',')).join('\n'),'text/csv')}});
document.addEventListener('keydown',e=>{if(location.hash!='#present')return;if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1)});
document.addEventListener('change',e=>{if(e.target.id=='lang'){lang=e.target.value;localStorage.setItem('lang',lang);render()}});
