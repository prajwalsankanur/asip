// Ten more demo trees at GKVK, the full-details download, and a photo for Jamun.
function more(){if(db.more)return;const C=db.clusters.filter(c=>c.name.startsWith('GKVK'));if(!C.length)return;
 let n=Math.max(1000,...db.trees.map(t=>+t.id.slice(4)||0));
 [['Neem',95,120,70,'Alive'],['Mango',80,105,62,'Alive'],['Tamarind',120,90,48,'Alive'],['Jamun',70,85,40,'Attention'],['Pongamia',150,160,90,'Alive'],['Peepal',60,75,35,'Alive'],['Neem',45,82,41,'Alive'],['Mango',130,140,85,'Alive'],['Jamun',20,55,24,'Alive'],['Pongamia',35,68,30,'Attention']]
 .forEach(([species,age,height,width,status],i)=>{const c=C[i%C.length],date=new Date(Date.now()-age*DAY).toISOString().slice(0,10);
  db.trees.push({id:'CHT-'+(++n),species,cluster:c.name,demo:true,worker:'worker@demo.in',farmer:'farmer@demo.in',donor:'',maint:[],
   records:[{type:'Planting',date,lat:c.lat+(i%4)*.00025,lng:c.lng+(i%3)*.00025,height,width,status,ok:true,note:'Simulated demo record, no real evidence'}]})});
 db.more=1;save()}
const wikiBase=wiki;
wiki=img=>{if(img.alt!='Jamun')return wikiBase(img);img.onerror=()=>{img.onerror=null;wikiBase(img)};img.src='https://commons.wikimedia.org/wiki/Special:FilePath/Syzygium_cumini_plants.jpg?width=640'};
const loadImg=src=>new Promise(res=>{if(!src)return res(null);const i=new Image();if(!src.startsWith('data:'))i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>res(null);setTimeout(()=>res(null),5000);i.src=src});
downloadTag=async function(){const qr=$('#qr canvas'),t=db.trees.find(y=>y.id==location.hash.split('/')[1]);if(!t)return toast('Tree not found.');
 const src=$('img.tpic')?.getAttribute('src'),photo=await loadImg(src&&src.startsWith('data:image/svg')?'':src);
 const info=TREES.find(x=>x[0]==t.species)||[],c=db.clusters.find(x=>x.name==t.cluster),ok=t.records.filter(r=>r.ok),p=ok.find(r=>r.type=='Planting'),l=ok.at(-1),g1=[...ok].reverse().find(r=>r.lat),sz=[...ok].reverse().find(r=>r.height);
 const rows=[['Tree ID',t.id],['Species',t.species],['Scientific name',info[1]],['Family',info[2]],['Kannada name',info[3]],['Status',status(t)],['Block',t.cluster],['Location',c?.village],['GPS',g1&&`${(+g1.lat).toFixed(5)}, ${(+g1.lng).toFixed(5)}`],['Planted',p?.date],['Age',ageText(t)],['Height',sz&&sz.height+' cm'],['Width',sz?.width&&sz.width+' cm'],['Last check',l?.date],['Next check',p&&new Date(+new Date(l.date)+30*DAY).toISOString().slice(0,10)],['Ground worker',t.worker],['Mature height',info[6]],['Uses',info[7]],['Care',info[8]]];
 const o=document.createElement('canvas'),g=o.getContext('2d'),W=900;g.font='24px Arial';
 const wrap=v=>String(v||'Not recorded').split(' ').reduce((a,w)=>{const s=a.at(-1)?a.at(-1)+' '+w:w;g.measureText(s).width>520?a.push(w):a[a.length-1]=s;return a},['']);
 const lines=rows.map(([k,v])=>[k,wrap(v)]),top=600;o.width=W;o.height=top+lines.reduce((h,x)=>h+x[1].length*30+16,0)+90;
 g.fillStyle='#fff';g.fillRect(0,0,W,o.height);g.fillStyle='#0f3527';g.fillRect(0,0,W,130);g.textAlign='center';g.fillStyle='#f6e6b4';g.font='bold 46px Georgia';g.fillText('Project Chittoor',450,80);g.font='20px Arial';g.fillText('Tree record',450,112);
 if(photo){const s=Math.max(510/photo.width,390/photo.height),w=510/s,h=390/s;g.drawImage(photo,(photo.width-w)/2,(photo.height-h)/2,w,h,40,160,510,390)}
 g.fillStyle='#13231a';g.font='18px Arial';g.fillText(photo?(src&&ok.some(r=>r.photo==src)?'Verified tree photo':'Species picture, not this tree'):'No picture available',295,575);
 if(qr){g.imageSmoothingEnabled=false;g.drawImage(qr,580,200,280,280);g.fillText('Scan for record',720,515)}
 g.textAlign='left';let y=top+30;for(const[k,v]of lines){g.fillStyle='#667';g.font='22px Arial';g.fillText(k,60,y);g.fillStyle='#13231a';g.font='24px Arial';v.forEach((s,i)=>g.fillText(s,320,y+i*30));y+=v.length*30+16;g.fillStyle='#e6dcc0';g.fillRect(60,y-34,780,1)}
 if(t.demo){g.fillStyle='#8a5a00';g.font='bold 22px Arial';g.fillText('Demo record. Simulated data, not real field evidence.',60,y+24)}
 o.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=t.id+'-details.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})};
if(db&&db.gkvk&&!db.more){more();render()}
