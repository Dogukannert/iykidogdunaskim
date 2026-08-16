const bar=document.querySelector('.progress span');
function update(){const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max?scrollY/max*100:0)+'%'}
addEventListener('scroll',update,{passive:true});update();
