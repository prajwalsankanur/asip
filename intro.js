// Opening animation drawn in code: sunrise, a growing forest, then the logo and name. Tap or press a key to pass.
if(!sessionStorage.seen){
 const s=document.createElement('div');s.className='intro';s.setAttribute('role','status');s.setAttribute('aria-label','Project Chittoor. Proving a tree is still alive.');
 const r=n=>{const x=Math.sin(n*91.7)*4375.5;return x-Math.floor(x)};
 const tree=(x,y,h,c,d)=>`<g transform="translate(${x} ${y})"><g class="tr" style="--d:${d}s"><path fill="${c}" d="M-${h*.035} 0h${h*.07}v-${h*.45}h-${h*.07}z"/><g fill="${c}"><circle cy="-${h*.68}" r="${h*.26}"/><circle cx="-${h*.19}" cy="-${h*.52}" r="${h*.19}"/><circle cx="${h*.19}" cy="-${h*.53}" r="${h*.2}"/></g></g></g>`;
 const row=(n,y,h,c,d,k)=>Array.from({length:n},(_,i)=>{const x=(i+.5)*1600/n+(r(i+k)-.5)*60,mid=Math.abs(x-800)<230?.62:1;return tree(x.toFixed(0),(y+r(i+k+3)*24).toFixed(0),(h*(.7+r(i+k+7)*.6)*mid).toFixed(0),c,(d+Math.abs(x-800)/1600).toFixed(2))}).join('');
 const hill=(y,c,cls)=>`<path class="hill ${cls}" fill="${c}" d="M0 ${y}C250 ${y-90} 450 ${y+40} 800 ${y-30}S1350 ${y-100} 1600 ${y-10}V900H0z"/>`;
 s.innerHTML=`<svg class="land" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="sg"><stop offset="0" stop-color="#fff6cf"/><stop offset=".25" stop-color="#ffd978" stop-opacity=".8"/><stop offset="1" stop-color="#ffd978" stop-opacity="0"/></radialGradient></defs>
 <circle class="sun" cx="800" cy="600" r="360" fill="url(#sg)"/>${hill(610,'#3f6b4c','h1')}${row(22,620,90,'#35603f',.3,1)}${hill(690,'#24503a','h2')}${row(16,710,140,'#1a4030',.45,40)}${hill(790,'#103024','h3')}${row(11,840,210,'#08200f',.6,90)}
 <path class="bird" d="M0 0q12-12 24 0q12-12 24 0M70 34q9-9 18 0q9-9 18 0M-60 50q8-8 16 0q8-8 16 0"/></svg>
 <div class="mark"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="disc" cx="50" cy="50" r="42"/><circle class="ring" cx="50" cy="50" r="47" pathLength="1"/><path class="leaf" pathLength="1" d="M50 70V50M50 50c-13 0-20-7-20-20 13 0 20 7 20 20zM50 50c13 0 20-7 20-20-13 0-20 7-20 20z"/></svg>
 <h1>${[...'Project Chittoor'].map((c,i)=>`<span style="--i:${i}">${c==' '?'&nbsp;':c}</span>`).join('')}</h1><p>Proving a tree is still alive</p></div>`;
 let closed=false;const done=()=>{if(closed)return;closed=true;sessionStorage.seen=1;s.classList.add('out');setTimeout(()=>s.remove(),500);removeEventListener('keydown',done)};
 s.onclick=done;addEventListener('keydown',done);document.body.append(s);
 setTimeout(done,matchMedia('(prefers-reduced-motion: reduce)').matches?1500:4200)
}
