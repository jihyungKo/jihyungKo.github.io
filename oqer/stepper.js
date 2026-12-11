(function(){
  document.documentElement.classList.add('js');
  /* example carousel */
  [].forEach.call(document.querySelectorAll('.play[data-set]'),function(pl){
    var set=JSON.parse(pl.getAttribute('data-set')),img=pl.querySelector('img'),l=pl.querySelector('.arw.l'),r=pl.querySelector('.arw.r'),lab=document.getElementById('exlab'),i=+pl.getAttribute('data-first');
    function go(k){i=Math.max(0,Math.min(set.length-1,k));img.src=set[i][0]+'?t='+Date.now();lab.textContent=(i+1)+' / '+set.length+' · '+set[i][1];l.disabled=i===0;r.disabled=i===set.length-1;}
    l.addEventListener('click',function(){go(i-1);});r.addEventListener('click',function(){go(i+1);});
    lab.textContent=(i+1)+' / '+set.length+' · '+set[i][1];
  });
  /* staged paper figure */
  var fs=document.getElementById('fs'); if(!fs) return;
  var sec=document.getElementById('method');
  var inner=fs.querySelector('.fs-in'), steps=JSON.parse(fs.getAttribute('data-steps'));
  var cvs=[].slice.call(fs.querySelectorAll('.cv'));
  var says=[].slice.call(document.querySelectorAll('#say [data-say]'));
  var chips=[].slice.call(document.querySelectorAll('.steps button'));
  var prev=document.getElementById('prev'),next=document.getElementById('next'),all=document.getElementById('all'),count=document.getElementById('count');
  var start=fs.querySelector('.start');
  var cur=0,n=steps.length;
  function show(i){
    cur=Math.max(0,Math.min(n-1,i));
    cvs.forEach(function(c){c.classList.toggle('on',+c.getAttribute('data-from')>cur);});
    var f=steps[cur], s=1, tx=0, ty=0;
    if(f){ s=Math.min(100/f[2],100/f[3],1.9)*0.96; if(s<1)s=1;
      var cx=f[0]+f[2]/2, cy=f[1]+f[3]/2;
      tx=Math.min(0,Math.max(100-100*s,50-cx*s)); ty=Math.min(0,Math.max(100-100*s,50-cy*s)); }
    var w=fs.clientWidth,h=inner.offsetHeight;
    inner.style.transform='translate('+(tx*w/100)+'px,'+(ty*h/100)+'px) scale('+s+')';
    says.forEach(function(x,k){x.hidden=k!==cur;});
    chips.forEach(function(c,k){if(k===cur)c.setAttribute('aria-current','step');else c.removeAttribute('aria-current');});
    prev.disabled=cur===0;next.disabled=cur===n-1;count.textContent=(cur+1)+' / '+n;
  }
  start.addEventListener('click',function(){show(cur>=n-1?0:cur+1);});
  chips.forEach(function(c,k){c.addEventListener('click',function(){show(k);});});
  prev.addEventListener('click',function(){show(cur-1);});
  next.addEventListener('click',function(){show(cur+1);});
  all.addEventListener('click',function(){show(n-1);});
  fs.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();show(cur+1);}if(e.key==='ArrowLeft'){e.preventDefault();show(cur-1);}});
  window.addEventListener('resize',function(){show(cur);});
  var img0=inner.querySelector('img'); if(!img0.complete) img0.addEventListener('load',function(){show(cur);});
  show(n-1);
})();
