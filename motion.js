// Home extras: how-it-works steps and gentle scroll reveals.
(()=>{const app=document.querySelector('#app');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));
 const run=()=>{const q=app.querySelector('.quick');
  if(q&&!app.querySelector('.how'))q.insertAdjacentHTML('afterend','<section class="how"><h2>How a tree is proven alive</h2><ol class="steps"><li><b>Tag it</b>Record the tree with its GPS location and a photo.</li><li><b>Verify it</b>An admin checks the record before it counts.</li><li><b>Check it again</b>Its health is rechecked every 30 days.</li></ol></section>');
  app.querySelectorAll('.how,.impact,.rail').forEach(el=>{if(!el.classList.contains('reveal')){el.classList.add('reveal');io.observe(el)}})};
 new MutationObserver(run).observe(app,{childList:true});run()})();
