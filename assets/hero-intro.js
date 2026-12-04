/* Full-screen intro before the homepage: a slow stream of layered work cards. */
(function(){
  var d=document,R=d.documentElement;
  var PREV=/\/intro-preview\/?/.test(location.pathname);
  if(!PREV&&!/^\/(index\.html)?$/.test(location.pathname))return;
  var skip=false;try{skip=!PREV&&sessionStorage.getItem('jz-intro')==='1'}catch(e){}
  if(skip||/[?&]nointro\b/.test(location.search))return;

  var B='assets/intro/';
  var items=[
    ['knotboard','Knotboard'],[null,'Planning'],['reelshort','ReelShort Casting'],['somniloquy','Somniloquy'],
    [null,'AI Agent'],['hexagram','I Ching · Soundscapes'],['addendum','Addendum'],['bouquet','Metal Bouquet'],
    [null,'Design Systems'],['coreloop','Core Loop'],['vibe','Vibe Painting'],['silverbloom','Silver Bloom']];

  var css=''
  +'#jz-intro{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(120% 90% at 50% 45%,#f4f5f2 0%,#eceeea 60%,#e3e5e1 100%);overflow:hidden;color:#1a1a1a;font-family:"Diatype Variable",Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;transition:opacity .9s cubic-bezier(.22,.8,.2,1),transform 1.1s cubic-bezier(.7,0,.2,1)}'
  +'#jz-intro.out{opacity:0;transform:translateY(-6%);pointer-events:none}'
  +'#jz-intro .vig{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 160px 40px rgba(255,255,255,.75);z-index:3}'
  +'#jz-intro .scene{position:absolute;inset:0;perspective:1600px;perspective-origin:50% 42%;z-index:1}'
  +'#jz-intro .rail{position:absolute;left:56%;top:42%;width:0;height:0;transform-style:preserve-3d;transform:rotateX(6deg) rotateY(38deg)}'
  +'#jz-intro .c{position:absolute;left:0;top:0;width:var(--cw);height:calc(var(--cw)*1.3);margin:calc(var(--cw)*-.65) 0 0 calc(var(--cw)*-.5);border-radius:14px;overflow:hidden;will-change:transform,opacity;box-shadow:0 30px 60px -30px rgba(30,40,20,.35)}'
  +'#jz-intro .c img{width:100%;height:100%;object-fit:cover;display:block}'
  +'#jz-intro .c.g{background:linear-gradient(160deg,rgba(255,255,255,.75),rgba(240,242,238,.35));backdrop-filter:blur(14px) saturate(1.1);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.8);box-shadow:0 20px 50px -30px rgba(30,40,20,.25)}'
  +'#jz-intro .c span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;font-size:13px;letter-spacing:.02em;color:rgba(30,30,30,.7);padding:7px 14px;border-radius:99px;border:1px solid rgba(30,30,30,.12);background:rgba(255,255,255,.45)}'
  +'#jz-intro .c:not(.g) span{top:auto;bottom:14px;color:#fff;border-color:rgba(255,255,255,.4);background:rgba(20,20,20,.25);backdrop-filter:blur(6px)}'
  +'#jz-intro .txt{position:absolute;left:clamp(24px,5vw,72px);bottom:clamp(84px,11vh,120px);max-width:min(860px,88vw);z-index:4;font-size:clamp(24px,3vw,44px);line-height:1.18;letter-spacing:-.02em;font-weight:400;color:#141414}'
  +'#jz-intro .txt em{font-style:normal;color:rgba(20,20,20,.45)}'
  +'#jz-intro .txt .w{display:inline-block;opacity:0;transform:translateY(.5em);filter:blur(6px);transition:opacity .9s,transform .9s cubic-bezier(.22,.8,.2,1),filter .9s}'
  +'#jz-intro.on .txt .w{opacity:1;transform:none;filter:none}'
  +'#jz-intro .name{position:absolute;left:clamp(24px,5vw,72px);top:clamp(24px,4vh,44px);z-index:4;font-size:18px;letter-spacing:-.01em}'
  +'#jz-intro .name i{font-style:normal;color:rgba(20,20,20,.45);margin-left:8px;font-size:14px}'
  +'#jz-intro .go{position:absolute;left:50%;bottom:clamp(22px,4vh,40px);transform:translateX(-50%);z-index:4;font:inherit;font-size:15px;color:#333;background:rgba(255,255,255,.55);border:1px solid rgba(20,20,20,.16);border-radius:99px;padding:12px 26px;cursor:pointer;backdrop-filter:blur(8px);transition:background .3s,transform .3s}'
  +'#jz-intro .go:hover{background:#fff;transform:translateX(-50%) translateY(-2px)}'
  +'#jz-intro .go b{display:inline-block;margin-left:8px;font-weight:400;animation:jzb 1.8s ease-in-out infinite}'
  +'@keyframes jzb{50%{transform:translateY(3px)}}'
  +'@media (max-width:760px){#jz-intro .rail{top:34%;transform:rotateX(6deg) rotateY(42deg)}#jz-intro .txt{bottom:96px}}'
  +'@media (prefers-reduced-motion:reduce){#jz-intro .txt .w{transition:none}}';
  var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);

  var o=d.createElement('div');o.id='jz-intro';o.setAttribute('role','dialog');o.setAttribute('aria-label','Intro');
  var sentence='Jingyi Zhang is an AI-native designer exploring how technology can make human experiences more meaningful.';
  var words=sentence.split(' ').map(function(w,i){var dim=(i==2||i==3||(i>=6&&i<=10)); return '<span class="w" style="transition-delay:'+(300+i*55)+'ms">'+(dim?'<em>'+w+'</em>':w)+'</span>'}).join(' ');
  o.innerHTML='<div class="scene"><div class="rail"></div></div><div class="vig"></div>'
    +'<div class="name">Jingyi Zhang<i>Portfolio 2026</i></div>'
    +'<p class="txt">'+words+'</p>'
    +'<button class="go" type="button">Enter portfolio<b>↓</b></button>';
  R.style.overflow='hidden';
  (d.body?go:function(){d.addEventListener('DOMContentLoaded',go)})();
  function go(){d.body.appendChild(o);requestAnimationFrame(function(){o.classList.add('on')});build()}

  var cards=[],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function build(){
    var rail=o.querySelector('.rail');
    items.forEach(function(it){var c=d.createElement('div');c.className='c'+(it[0]?'':' g');
      c.innerHTML=(it[0]?'<img alt="" src="'+B+it[0]+'.jpg">':'')+'<span>'+it[1]+'</span>';rail.appendChild(c);cards.push(c)});
    size();addEventListener('resize',size);requestAnimationFrame(loop);
  }
  var cw=260,gap=190;
  function size(){cw=Math.max(140,Math.min(280,innerWidth*.16));gap=cw*.9;o.style.setProperty('--cw',cw+'px')}
  var t0=performance.now();
  function loop(now){
    if(!o.isConnected)return;
    var n=cards.length,span=n*gap,sp=reduce?0:22; /* px per second */
    var off=((now-t0)/1000*sp)%span;
    cards.forEach(function(c,i){
      var x=span/2-((i*gap+off)%span);               /* flows away, left → right */
      var u=x/(span/2);                                /* -1..1 */
      var a=1-Math.pow(Math.min(1,Math.abs(u)*1.15),3);
      var y=Math.sin(now/2600+i)*5;
      var z=(c.classList.contains('g')?30:0);
      c.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,'+z+'px)';
      c.style.opacity=Math.max(0,a).toFixed(3);
      c.style.zIndex=Math.round(1000-x);
    });
    requestAnimationFrame(loop);
  }

  var closed=false;
  function close(){if(closed)return;closed=true;try{sessionStorage.setItem('jz-intro','1')}catch(e){}
    o.classList.add('out');R.style.overflow='';scrollTo(0,0);
    setTimeout(function(){o.remove()},1200);
    removeEventListener('wheel',onW);removeEventListener('keydown',onK);removeEventListener('touchstart',onTs);removeEventListener('touchmove',onTm)}
  function onW(e){if(e.deltaY>8)close()}
  function onK(e){if(['ArrowDown','PageDown',' ','Enter','Escape'].indexOf(e.key)>-1){e.preventDefault();close()}}
  var ty=null;function onTs(e){ty=e.touches[0].clientY}function onTm(e){if(ty!==null&&ty-e.touches[0].clientY>30)close()}
  addEventListener('wheel',onW,{passive:true});addEventListener('keydown',onK);addEventListener('touchstart',onTs,{passive:true});addEventListener('touchmove',onTm,{passive:true});
  d.addEventListener('click',function(e){if(e.target.closest('#jz-intro .go'))close()});
})();
