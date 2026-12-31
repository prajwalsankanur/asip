// Interactive dashboard. All figures come from the records on this device.
(()=>{const C={Alive:'#8fd694',Attention:'#f2b84b',Dead:'#ef6f5e',Missing:'#b98cf0',Unverified:'#7cc4e8','Not planted':'#8b9a90'};
const base=views.dash;let pickS='';
const mine=()=>db.trees.filter(t=>me.role=='admin'||t[me.role]==me.email);
const list=ts=>ts.filter(t=>!pickS||status(t)==pickS).map(t=>`<a href="#tree/${t.id}"><i style="background:${C[status(t)]}"></i><b>${esc(t.id)}</b><span>${esc(t.species)}</span><span>${esc(t.cluster)}</span><em>${status(t)}</em></a>`).join('')||'<p>No trees with this status.</p>';
const bars=(ts,key)=>{const g={};ts.forEach(t=>{const x=g[t[key]]||(g[t[key]]={n:0,a:0});x.n++;if(status(t)=='Alive')x.a++});const top=Math.max(1,...Object.values(g).map(x=>x.n));
 return Object.entries(g).map(([k,x],i)=>`<div class="hb" title="${x.a} of ${x.n} alive"><span>${esc(k)}</span><div><u style="width:${x.n/top*100}%;--i:${i}"><s style="width:${x.a/x.n*100}%"></s></u></div><b>${x.a}/${x.n}</b></div>`).join('')};
function months(ts){const m=[...Array(6)].map((_,i)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-5+i);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');return{n:d.toLocaleString('en',{month:'short'}),c:ts.filter(t=>t.records.some(r=>r.ok&&r.type=='Planting'&&r.date.startsWith(k))).length}});
 const top=Math.max(1,...m.map(x=>x.c)),p=m.map((x,i)=>[30+i*108,160-x.c/top*130]),line=p.map(q=>q.join(',')).join(' ');
 return`<svg viewBox="0 0 600 200" role="img" aria-label="Verified plantings per month"><defs><linearGradient id="af" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c77a" stop-opacity=".5"/><stop offset="1" stop-color="#e6c77a" stop-opacity="0"/></linearGradient></defs><polygon fill="url(#af)" points="30,160 ${line} 570,160"/><polyline class="ln" pathLength="1" points="${line}"/>${m.map((x,i)=>`<g><circle cx="${p[i][0]}" cy="${p[i][1]}" r="6"><title>${x.n}: ${x.c}</title></circle><text x="${p[i][0]}" y="${p[i][1]-14}">${x.c}</text><text class="mo" x="${p[i][0]}" y="188">${x.n}</text></g>`).join('')}</svg>`}
function board(ts){const v=ts.filter(verified),al=v.filter(t=>['Alive','Attention'].includes(status(t))).length,pc=v.length?Math.round(al/v.length*100):0;let off=0;
 const arcs=Object.keys(C).map(k=>{const n=ts.filter(t=>status(t)==k).length;if(!n)return'';const l=n/ts.length*100,a=`<circle data-s="${k}" class="${pickS&&pickS!=k?'dim':''}" cx="60" cy="60" r="48" pathLength="100" stroke="${C[k]}" stroke-dasharray="${l-.8} ${100-l+.8}" stroke-dashoffset="${-off}"><title>${k}: ${n}</title></circle>`;off+=l;return a}).join('');
 const kpi=[['Trees',ts.length],['Verified',v.length],['Survival',v.length?pc+'%':'–'],['Need attention',ts.filter(attention).length],['Checks overdue',ts.filter(overdue).length]];
 return`<div class="db"><div class="db-top"><p>Live from records on this device${ts.some(t=>t.demo)?', includes demo data':''}</p><button type="button" data-db="csv">Download report</button></div>
<div class="db-kpi">${kpi.map(([n,x],i)=>`<div style="--i:${i}"><b>${x}</b><span>${n}</span></div>`).join('')}</div>
<div class="db-grid"><section><h3>Tree status</h3><p>Select a status to filter the list.</p><div class="donut"><svg viewBox="0 0 120 120">${arcs}<text x="60" y="66">${pickS?ts.filter(t=>status(t)==pickS).length:ts.length}</text></svg><div>${Object.keys(C).map(k=>`<button type="button" data-s="${k}" aria-pressed="${pickS==k}"><i style="background:${C[k]}"></i>${k}<b>${ts.filter(t=>status(t)==k).length}</b></button>`).join('')}</div></div></section>
<section><h3>Verified plantings by month</h3><p>Last six months.</p>${months(ts)}</section>
<section><h3>Species</h3><p>Alive out of all listed.</p>${bars(ts,'species')}</section><section><h3>Clusters</h3><p>Alive out of all listed.</p>${bars(ts,'cluster')}</section>
<section class="wide"><h3>${pickS||'All'} trees</h3><div class="db-list">${list(ts)}</div></section></div></div>`}
views.dash=()=>{if(!me)return views.login();const t=document.createElement('template');t.innerHTML=base();
 t.content.querySelector('.stats')?.remove();t.content.querySelector('.bar')?.closest('.card')?.remove();
 t.content.querySelector('h2')?.insertAdjacentHTML('afterend',board(mine()));return t.innerHTML};
document.addEventListener('click',e=>{const s=e.target.closest('.db [data-s]');if(s){pickS=pickS==s.dataset.s?'':s.dataset.s;const y=scrollY;render();scrollTo(0,y);return}
 if(e.target.closest('[data-db=csv]')){const q=x=>'"'+String(x??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';download('chittoor-dashboard.csv','\ufeff'+[['ID','Species','Cluster','Status','Demo'],...mine().map(t=>[t.id,t.species,t.cluster,status(t),t.demo?'Yes':'No'])].map(r=>r.map(q).join(',')).join('\n'),'text/csv')}});
if(db&&me&&location.hash=='#dash')render()})();
