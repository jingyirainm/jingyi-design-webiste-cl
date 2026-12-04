/* Full-screen intro before the homepage. Layout is driven by CFG; /intro-preview/ adds an editor. */
(function(){
  var d=document,R=d.documentElement;
  var PREV=/\/intro-preview\/?/.test(location.pathname);
  if(!PREV&&!/^\/(index\.html)?$/.test(location.pathname))return;
  var skip=false;try{skip=!PREV&&sessionStorage.getItem('jz-intro')==='1'}catch(e){}
  if(skip||/[?&]nointro\b/.test(location.search))return;

  var B='assets/intro/';
  var DEF={
    angle:0,        /* direction of the line, degrees (0 = horizontal, + = rising to the right) */
    rotY:-30,       /* card turn, degrees */
    rotZ:0,         /* card tilt, degrees */
    size:15,        /* card width, % of screen width */
    ratio:1.32,     /* card height / width */
    spacing:50,     /* distance between cards, % of card width */
    speed:10,       /* px per second, negative = reverse */
    x:50, y:40,     /* centre of the line, % of screen */
    fade:10,        /* fade-in / fade-out zone, % of line */
    radius:10,      /* corner radius, px */
    glassBlur:14,   /* frosted card blur, px */
    labels:true,    /* show small labels on cards */
    items:[
      {img:'',label:'Planning'},{img:B+'knotboard.jpg',label:'Knotboard'},{img:'',label:'AI Agent'},
      {img:B+'reelshort.jpg',label:'ReelShort Casting'},{img:B+'somniloquy.jpg',label:'Somniloquy'},
      {img:'',label:'Design Systems'},{img:B+'hexagram.jpg',label:'I Ching · Soundscapes'},{img:B+'coreloop.jpg',label:'Core Loop'}]
  };
  var CFG=JSON.parse(JSON.stringify(window.JZ_INTRO_CFG||DEF));
  if(PREV){try{var sv=localStorage.getItem('jz-intro-cfg');if(sv)CFG=Object.assign({},DEF,JSON.parse(sv))}catch(e){}}

  var css=''
  +'#jz-intro{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(120% 90% at 50% 45%,#f4f5f2 0%,#eceeea 60%,#e3e5e1 100%);overflow:hidden;color:#1a1a1a;font-family:"Diatype Variable",Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;transition:opacity .9s cubic-bezier(.22,.8,.2,1),transform 1.1s cubic-bezier(.7,0,.2,1)}'
  +'#jz-intro.out{opacity:0;transform:translateY(-6%);pointer-events:none}'
  +'#jz-intro .vig{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 160px 40px rgba(255,255,255,.75);z-index:3}'
  +'#jz-intro .scene{position:absolute;inset:0;z-index:1}'
  +'#jz-intro .rail{position:absolute;width:0;height:0}'
  +'#jz-intro .c{position:absolute;left:0;top:0;width:var(--cw);height:calc(var(--cw)*1.32);margin:calc(var(--cw)*-.66) 0 0 calc(var(--cw)*-.5);border-radius:10px;transform-origin:50% 50%;overflow:hidden;will-change:transform,opacity;box-shadow:0 30px 60px -30px rgba(30,40,20,.35)}'
  +'#jz-intro .c img{width:100%;height:100%;object-fit:cover;display:block}'
  +'#jz-intro .c.g{background:linear-gradient(160deg,rgba(255,255,255,.75),rgba(240,242,238,.35));backdrop-filter:blur(14px) saturate(1.1);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.8);box-shadow:0 20px 50px -30px rgba(30,40,20,.25)}'
  +'#jz-intro .c span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;font-size:13px;letter-spacing:.02em;color:rgba(30,30,30,.7);padding:7px 14px;border-radius:99px;border:1px solid rgba(30,30,30,.12);background:rgba(255,255,255,.45)}'
  +'#jz-intro .c:not(.g) span{top:auto;bottom:14px;color:#fff;border-color:rgba(255,255,255,.4);background:rgba(20,20,20,.25);backdrop-filter:blur(6px)}'
  +'#jz-intro .txt{position:absolute;left:clamp(24px,4vw,56px);bottom:clamp(90px,12vh,130px);max-width:min(620px,86vw);z-index:4;font-size:clamp(20px,1.9vw,28px);line-height:1.28;letter-spacing:-.02em;font-weight:400;color:#141414}'
  +'#jz-intro .txt em{font-style:normal;color:rgba(20,20,20,.45)}'
  +'#jz-intro .txt .w{display:inline-block;opacity:0;transform:translateY(.5em);filter:blur(6px);transition:opacity .9s,transform .9s cubic-bezier(.22,.8,.2,1),filter .9s}'
  +'#jz-intro.on .txt .w{opacity:1;transform:none;filter:none}'
  +'#jz-intro .name{position:absolute;left:clamp(24px,5vw,72px);top:clamp(24px,4vh,44px);z-index:4;font-size:18px;letter-spacing:-.01em}'
  +'#jz-intro .name i{font-style:normal;color:rgba(20,20,20,.45);margin-left:8px;font-size:14px}'
  +'#jz-intro .go{position:absolute;left:50%;bottom:clamp(22px,4vh,40px);transform:translateX(-50%);z-index:4;font:inherit;font-size:15px;color:#333;background:rgba(255,255,255,.55);border:1px solid rgba(20,20,20,.16);border-radius:99px;padding:12px 26px;cursor:pointer;backdrop-filter:blur(8px);transition:background .3s,transform .3s}'
  +'#jz-intro .go:hover{background:#fff;transform:translateX(-50%) translateY(-2px)}'
  +'#jz-intro .go b{display:inline-block;margin-left:8px;font-weight:400;animation:jzb 1.8s ease-in-out infinite}'
  +'@keyframes jzb{50%{transform:translateY(3px)}}'
  +'@media (max-width:760px){#jz-intro .txt{bottom:96px}}'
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
  function go(){d.body.appendChild(o);requestAnimationFrame(function(){o.classList.add('on')});build();requestAnimationFrame(loop)}

  var cards=[],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,rail;
  function esc(t){var e=d.createElement('i');e.textContent=t;return e.innerHTML}
  function build(){
    rail=o.querySelector('.rail');rail.innerHTML='';cards=[];
    CFG.items.forEach(function(it){var c=d.createElement('div');c.className='c'+(it.img?'':' g');
      c.innerHTML=(it.img?'<img alt="" onload="window.JZIntro&&JZIntro.apply()" src="'+esc(it.img)+'">':'')+(CFG.labels&&it.label?'<span>'+esc(it.label)+'</span>':'');rail.appendChild(c);cards.push(c)});
    apply();
  }
  var cw=200;
  function apply(){
    var m=innerWidth<760;cw=innerWidth*CFG.size/100*(m?2:1);
    o.style.setProperty('--cw',cw+'px');
    rail.style.left=CFG.x+'%';rail.style.top=CFG.y+'%';
    var H=cw*CFG.ratio;
    cards.forEach(function(c,i){
      var it=CFG.items[i]||{},r=it.ratio;
      if(r==='img'){var im=c.querySelector('img');r=(im&&im.naturalWidth)?im.naturalHeight/im.naturalWidth:CFG.ratio}
      var h,w;
      if(r){h=H;w=H/r; if(w>cw*2.2){w=cw*2.2;h=w*r}}else{w=cw;h=H}
      c.style.width=w+'px';c.style.height=h+'px';c.style.marginTop=(-h/2)+'px';c.style.marginLeft=(-w/2)+'px';
      c.style.borderRadius=CFG.radius+'px';
      if(c.classList.contains('g')){c.style.backdropFilter=c.style.webkitBackdropFilter='blur('+CFG.glassBlur+'px)'}});
  }
  addEventListener('resize',apply);
  var t0=performance.now();
  function loop(now){
    if(!o.isConnected)return;
    var n=cards.length;if(!n){requestAnimationFrame(loop);return}
    var gap=cw*CFG.spacing/100,span=n*gap,sp=reduce?0:CFG.speed;
    var off=(((now-t0)/1000*sp)%span+span)%span;
    var ang=CFG.angle*Math.PI/180,ca=Math.cos(ang),sa=Math.sin(ang),fz=Math.max(.001,CFG.fade/100);
    var tf=' perspective(1200px) rotateY('+CFG.rotY+'deg) rotateZ('+CFG.rotZ+'deg)';
    cards.forEach(function(c,i){
      var p=((i*gap+off)%span)/span, L=(p-.5)*span;
      var x=L*ca, y=-L*sa;
      var a=Math.min(1,p/fz,(1-p)/fz);
      c.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'+tf;
      c.style.opacity=Math.max(0,a).toFixed(3);
      c.style.zIndex=Math.round(p*1000);
    });
    requestAnimationFrame(loop);
  }
  window.JZIntro={cfg:function(){return CFG},def:DEF,set:function(c){CFG=c;try{localStorage.setItem('jz-intro-cfg',JSON.stringify(c))}catch(e){};build()},apply:apply,build:build,PREV:PREV};

  var closed=false;
  function close(){if(closed)return;closed=true;try{sessionStorage.setItem('jz-intro','1')}catch(e){}
    o.classList.add('out');R.style.overflow='';scrollTo(0,0);
    var ed=d.getElementById('jz-editor');if(ed)ed.remove();
    setTimeout(function(){o.remove()},1200);
    removeEventListener('wheel',onW);removeEventListener('keydown',onK);removeEventListener('touchstart',onTs);removeEventListener('touchmove',onTm)}
  function inEd(e){return e.target&&e.target.closest&&e.target.closest('#jz-editor')}
  function onW(e){if(!PREV&&e.deltaY>8)close()}
  function onK(e){if(PREV||inEd(e))return;if(['ArrowDown','PageDown',' ','Enter','Escape'].indexOf(e.key)>-1){e.preventDefault();close()}}
  var ty=null;function onTs(e){ty=inEd(e)?null:e.touches[0].clientY}function onTm(e){if(!PREV&&ty!==null&&ty-e.touches[0].clientY>30)close()}
  addEventListener('wheel',onW,{passive:true});addEventListener('keydown',onK);addEventListener('touchstart',onTs,{passive:true});addEventListener('touchmove',onTm,{passive:true});
  d.addEventListener('click',function(e){if(e.target.closest('#jz-intro .go'))close()});
  if(PREV){var es=d.createElement('script');es.src='assets/intro-editor.js?v='+Date.now();d.head.appendChild(es)}
})();
