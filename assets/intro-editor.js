/* Intro editor: only loaded on /intro-preview/. Tweak the card stream live, swap images, export settings. */
(function(){
  var d=document,J=window.JZIntro;if(!J)return;
  var LIB=['assets/intro/knotboard.jpg','assets/intro/reelshort.jpg','assets/intro/somniloquy.jpg','assets/intro/hexagram.jpg','assets/intro/coreloop.jpg','assets/intro/addendum.jpg','assets/intro/vibe.jpg','assets/intro/bouquet.jpg','assets/intro/silverbloom.jpg'];
  ['aasignals-pink','aasignals-yellow','afterglow','cake-oclock','dollhouse','flower-stool','giant-flower','hearts','lamb','metal-bouquet','metal-chair','organza','peony','second-skin','silver-bloom','stone-garden','to-dream'].forEach(function(n){LIB.push('assets/projects/knotboard-v2/mood/'+n+'.jpg')});
  var cfg=JSON.parse(JSON.stringify(J.cfg()));
  var RAT=[['','Shape: default'],['1.333','Portrait 3:4'],['1.25','Portrait 4:5'],['1','Square 1:1'],['0.75','Landscape 4:3'],['0.5625','Wide 16:9'],['img','Fit image']];
  var S=[['angle','Direction (line angle)',-60,60,1,'°'],['rotY','Card turn',-70,70,1,'°'],['rotZ','Card tilt',-30,30,1,'°'],
    ['size','Card size',6,30,.5,'%'],['ratio','Default shape (height ÷ width)',.5,1.8,.02,''],['spacing','Spacing',15,140,1,'%'],
    ['speed','Speed',-60,60,1,''],['x','Position X',10,90,1,'%'],['y','Position Y',10,90,1,'%'],['fade','Edge fade',0,40,1,'%'],
    ['radius','Corner radius',0,40,1,'px'],['glassBlur','Glass blur',0,40,1,'px']];

  var css='#jz-editor{position:fixed;top:16px;right:16px;bottom:16px;width:340px;z-index:2147483600;background:rgba(255,255,255,.92);backdrop-filter:blur(18px);border:1px solid rgba(0,0,0,.1);border-radius:16px;box-shadow:0 20px 60px -20px rgba(0,0,0,.3);font:13px/1.35 "Diatype Variable",Inter,system-ui,sans-serif;color:#1a1a1a;display:flex;flex-direction:column;overflow:hidden;transition:transform .35s}'
  +'#jz-editor.min{transform:translateX(calc(100% - 44px))}'
  +'#jz-editor header{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid rgba(0,0,0,.08)}'
  +'#jz-editor header b{flex:1;font-weight:600;font-size:14px}'
  +'#jz-editor button{font:inherit;border:1px solid rgba(0,0,0,.14);background:#fff;border-radius:8px;padding:6px 10px;cursor:pointer}'
  +'#jz-editor button:hover{background:#f2f2f0}#jz-editor button.pri{background:#141414;color:#fff;border-color:#141414}'
  +'#jz-editor .bd{overflow:auto;padding:6px 14px 14px;flex:1}'
  +'#jz-editor h4{margin:16px 0 8px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#888;font-weight:500}'
  +'#jz-editor .row{display:grid;grid-template-columns:1fr 54px;gap:2px 8px;align-items:center;margin:8px 0}'
  +'#jz-editor .row label{grid-column:1/-1;display:flex;justify-content:space-between;color:#444}#jz-editor .row label i{font-style:normal;color:#111;font-variant-numeric:tabular-nums}'
  +'#jz-editor input[type=range]{grid-column:1/-1;width:100%;accent-color:#141414}'
  +'#jz-editor .presets{display:flex;flex-wrap:wrap;gap:6px}'
  +'#jz-editor .it{display:grid;grid-template-columns:46px 1fr auto;gap:8px;align-items:center;padding:8px;border:1px solid rgba(0,0,0,.08);border-radius:10px;margin:6px 0;background:#fff}'
  +'#jz-editor .th{width:46px;height:58px;border-radius:6px;background:linear-gradient(160deg,#fff,#e7e9e5);border:1px solid rgba(0,0,0,.1);background-size:cover;background-position:center;cursor:pointer}'
  +'#jz-editor .it input[type=text]{width:100%;font:inherit;border:1px solid rgba(0,0,0,.12);border-radius:6px;padding:5px 7px}'
  +'#jz-editor .it .bt{display:flex;flex-direction:column;gap:3px}#jz-editor .it .bt button{padding:2px 7px;font-size:12px}'
  +'#jz-editor .it select{width:100%;margin-top:5px;font:inherit;font-size:12px;border:1px solid rgba(0,0,0,.12);border-radius:6px;padding:4px 6px;background:#fff}'
  +'#jz-editor .it small{display:block;color:#888;font-size:11px;margin-top:3px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
  +'#jz-pick{position:fixed;inset:0;z-index:2147483700;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}'
  +'#jz-pick>div{width:min(720px,92vw);max-height:84vh;overflow:auto;background:#fff;border-radius:16px;padding:18px;font:13px "Diatype Variable",Inter,sans-serif}'
  +'#jz-pick .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;margin:12px 0}'
  +'#jz-pick .g div{aspect-ratio:3/4;border-radius:8px;background-size:cover;background-position:center;cursor:pointer;border:2px solid transparent}#jz-pick .g div:hover{border-color:#141414}'
  +'#jz-pick .g .glass{background:linear-gradient(160deg,#fff,#e7e9e5);display:flex;align-items:center;justify-content:center;color:#666}'
  +'#jz-editor textarea{width:100%;height:90px;font:11px/1.4 ui-monospace,monospace;border:1px solid rgba(0,0,0,.12);border-radius:8px;padding:8px;margin-top:6px}'
  +'#jz-editor,#jz-editor *,#jz-pick,#jz-pick *{cursor:auto!important}#jz-editor button,#jz-editor [data-pick],#jz-pick .g div,#jz-pick label,#jz-pick button{cursor:pointer!important}#jz-editor input[type=range]{cursor:grab!important}#jz-editor input[type=range]:active{cursor:grabbing!important}'+'#jz-editor input[type=range]{-webkit-appearance:none;appearance:none;height:22px;background:transparent;margin:0}'+'#jz-editor input[type=range]::-webkit-slider-runnable-track{height:4px;border-radius:4px;background:#e3e3df}'+'#jz-editor input[type=range]::-moz-range-track{height:4px;border-radius:4px;background:#e3e3df}'+'#jz-editor input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:50%;background:#141414;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.3)}'+'#jz-editor input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#141414;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.3)}'+'body.jz-editing .cd-dot,body.jz-editing .cd-halo{display:none!important}html.cd-on body.jz-editing,html.cd-on body.jz-editing *{cursor:auto}'
  +'@media (max-width:760px){#jz-editor{top:auto;left:8px;right:8px;width:auto;height:52vh}#jz-editor.min{transform:translateY(calc(100% - 46px))}}';
  var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);

  var P=d.createElement('div');P.id='jz-editor';d.body.appendChild(P);d.body.classList.add('jz-editing');
  function push(){J.set(JSON.parse(JSON.stringify(cfg)))}
  function render(){
    var h='<header><b>Intro editor</b><button data-a="min" title="Hide panel">⇥</button></header><div class="bd">';
    h+='<h4>Presets</h4><div class="presets"><button data-p="flat">Horizontal</button><button data-p="rise">Diagonal ↗</button><button data-p="fan">Fan</button><button data-p="tight">Tight stack</button><button data-p="reset">Reset</button></div><div class="presets" style="margin-top:6px"><button data-o="1.333">All portrait</button><button data-o="0.75">All landscape</button><button data-o="mix">Mixed</button><button data-o="img">Fit images</button></div>';
    h+='<h4>Layout & motion</h4>';
    S.forEach(function(s){h+='<div class="row"><label>'+s[1]+'<i>'+(+cfg[s[0]]).toFixed(s[4]<1?2:0)+s[5]+'</i></label><input type="range" data-k="'+s[0]+'" min="'+s[2]+'" max="'+s[3]+'" step="'+s[4]+'" value="'+cfg[s[0]]+'"></div>'});
    h+='<div class="row"><label>Show labels on cards<input type="checkbox" data-k="labels"'+(cfg.labels?' checked':'')+'></label></div>';
    h+='<h4>Cards ('+cfg.items.length+')</h4>';
    cfg.items.forEach(function(it,i){
      var src=it.img?(it.img.slice(0,5)==='data:'?'uploaded image':it.img.split('/').pop()):'frosted glass';
      h+='<div class="it"><div class="th" data-pick="'+i+'" title="Change image" style="'+(it.img?'background-image:url(&quot;'+it.img.replace(/"/g,'')+'&quot;)':'')+'"></div>'
       +'<div><input type="text" data-l="'+i+'" value="'+(it.label||'').replace(/"/g,'&quot;')+'" placeholder="Label">'+'<select data-r="'+i+'">'+RAT.map(function(x){return '<option value="'+x[0]+'"'+(String(it.ratio||'')===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select><small>'+src+'</small></div>'
       +'<div class="bt"><button data-up="'+i+'" title="Move up">↑</button><button data-dn="'+i+'" title="Move down">↓</button><button data-del="'+i+'" title="Remove">✕</button></div></div>';
    });
    h+='<div class="presets"><button data-a="addimg">+ Image card</button><button data-a="addglass">+ Glass card</button></div>';
    h+='<h4>Save</h4><div class="presets"><button class="pri" data-a="copy">Copy settings</button><button data-a="replay">Replay text</button></div>';
    h+='<textarea readonly id="jz-out"></textarea><p style="color:#888;font-size:11px;margin-top:6px">Changes are saved in this browser. To put them on the live site, click “Copy settings” and paste the text in chat.</p></div>';
    P.innerHTML=h;out();
  }
  function out(){var t=d.getElementById('jz-out');if(t){var c=JSON.parse(JSON.stringify(cfg));c.items=c.items.map(function(x){return x.img&&x.img.slice(0,5)==='data:'?{img:'(uploaded: '+(x.name||'image')+')',label:x.label}:x});t.value=JSON.stringify(c)}}

  P.addEventListener('input',function(e){
    var k=e.target.dataset.k;
    if(k){cfg[k]=e.target.type==='checkbox'?e.target.checked:+e.target.value;
      if(e.target.type==='range'){var s=S.filter(function(x){return x[0]===k})[0];e.target.previousElementSibling.querySelector('i').textContent=(+cfg[k]).toFixed(s[4]<1?2:0)+s[5]}
      push();out();return}
    if(e.target.dataset.l!==undefined){cfg.items[+e.target.dataset.l].label=e.target.value;push();out()}
    if(e.target.dataset.r!==undefined){var it=cfg.items[+e.target.dataset.r],v=e.target.value;if(!v)delete it.ratio;else it.ratio=(v==='img'?'img':+v);push();out()}
  });
  P.addEventListener('click',function(e){
    var b=e.target.closest('button,[data-pick]');if(!b)return;var ds=b.dataset,I=cfg.items;
    if(ds.a==='min'){P.classList.toggle('min');return}
    if(ds.p){var D=JSON.parse(JSON.stringify(J.def));
      if(ds.p==='reset')cfg=D;
      if(ds.p==='flat')Object.assign(cfg,{angle:0,rotY:-30,rotZ:0,spacing:50,y:40});
      if(ds.p==='rise')Object.assign(cfg,{angle:18,rotY:-30,rotZ:-1,spacing:50,y:42});
      if(ds.p==='fan')Object.assign(cfg,{angle:0,rotY:-55,rotZ:0,spacing:32,y:42});
      if(ds.p==='tight')Object.assign(cfg,{angle:0,rotY:-40,rotZ:0,spacing:24,y:42});
      push();render();return}
    if(ds.o){I.forEach(function(it,k){if(ds.o==='mix')it.ratio=[1.333,0.75,1,0.5625,1.25][k%5];else it.ratio=(ds.o==='img'?'img':+ds.o)});push();render();return}
    if(ds.pick!==undefined){pick(+ds.pick);return}
    if(ds.up!==undefined){var i=+ds.up;if(i>0){I.splice(i-1,0,I.splice(i,1)[0]);push();render()}return}
    if(ds.dn!==undefined){var j=+ds.dn;if(j<I.length-1){I.splice(j+1,0,I.splice(j,1)[0]);push();render()}return}
    if(ds.del!==undefined){I.splice(+ds.del,1);push();render();return}
    if(ds.a==='addglass'){I.push({img:'',label:'New'});push();render();return}
    if(ds.a==='addimg'){I.push({img:LIB[0],label:'New'});push();render();pick(I.length-1);return}
    if(ds.a==='copy'){var t=d.getElementById('jz-out');t.select();try{navigator.clipboard.writeText(t.value)}catch(_){d.execCommand('copy')}b.textContent='Copied ✓';setTimeout(function(){b.textContent='Copy settings'},1500);return}
    if(ds.a==='replay'){var o=d.getElementById('jz-intro');o.classList.remove('on');setTimeout(function(){o.classList.add('on')},80)}
  });

  function pick(i){
    var m=d.createElement('div');m.id='jz-pick';
    var g='<div><b style="font-size:15px">Choose an image for card '+(i+1)+'</b><div class="g"><div class="glass" data-u="">Glass</div>';
    LIB.forEach(function(u){g+='<div data-u="'+u+'" style="background-image:url(&quot;'+u+'&quot;)"></div>'});
    g+='</div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><label style="border:1px solid rgba(0,0,0,.14);border-radius:8px;padding:6px 10px;cursor:pointer">Upload your own…<input type="file" accept="image/*" hidden></label>'
     +'<input type="text" placeholder="…or paste an image URL" style="flex:1;min-width:180px;border:1px solid rgba(0,0,0,.14);border-radius:8px;padding:6px 10px"><button data-ok style="border:1px solid #141414;background:#141414;color:#fff;border-radius:8px;padding:6px 10px">Use URL</button>'
     +'<button data-x style="border:1px solid rgba(0,0,0,.14);background:#fff;border-radius:8px;padding:6px 10px">Cancel</button></div></div>';
    m.innerHTML=g;d.body.appendChild(m);
    function set(u,name){cfg.items[i].img=u;if(name)cfg.items[i].name=name;else delete cfg.items[i].name;push();render();m.remove()}
    m.addEventListener('click',function(e){var t=e.target;
      if(t===m||t.dataset.x!==undefined){m.remove();return}
      if(t.dataset.u!==undefined){set(t.dataset.u);return}
      if(t.dataset.ok!==undefined){var v=m.querySelector('input[type=text]').value.trim();if(v)set(v)}});
    m.querySelector('input[type=file]').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;
      var img=new Image(),r=new FileReader();r.onload=function(){img.onload=function(){var c=d.createElement('canvas'),s=Math.min(1,720/Math.max(img.width,img.height));c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);set(c.toDataURL('image/jpeg',.82),f.name)};img.src=r.result};r.readAsDataURL(f)});
  }
  render();
})();
