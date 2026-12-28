/* 자동완성·붙여넣기 번호 정리: +82 10-1234-5678 → 01012345678 */
window.VLtel=function(v){var d=String(v||'').replace(/\D/g,'');if(/^0082/.test(d))d=d.slice(2);if(/^820?1\d{8,9}$/.test(d))d='0'+d.slice(2).replace(/^0/,'');else if(/^1[016789]\d{7,8}$/.test(d)&&d.length>=9)d='0'+d;return d.slice(0,11)};
// VL르웨스트 안내 — 인트로·히어로 필름 위치 자막·실제 비용 계산기·갤러리·탭·모션·글자 크기
window.VLG=(function(){
  // 열린 창마다 뒤로가기 한 칸 (열 때 손가락으로 누른 순간에만 기록 → 크롬이 건너뛰지 않음)
  var S=[],ign=0,L={};
  try{if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}
  function is(id){return !!(L[id]&&L[id].is())}
  function open(id){if(S.indexOf(id)>-1)return;try{history.pushState({vlg:id},'');S.push(id)}catch(e){}}
  function prune(){var n=0;while(S.length&&!is(S[S.length-1])){S.pop();n++}if(n){ign++;history.go(-n)}}
  function release(){setTimeout(prune,0)}
  window.addEventListener('popstate',function(){
    if(ign>0){ign--;window.__vlgT=Date.now();return}
    if(!S.length){mainBack();return}
    window.__vlgT=Date.now();
    var id=S.pop(),k=0;
    while(!is(id)&&S.length){id=S.pop();k++}
    if(k){ign++;history.go(-k)}
    if(is(id))L[id].close();
    setTimeout(function(){if(!ign)prune()},0);
  });
  // 메인 화면에서 뒤로가기: 한 번은 안내만 띄우고, 이어서 한 번 더 누르면 나감 (세부 화면은 위 코드대로 그냥 한 칸 뒤로)
  var gT=0,toast=null,tt=0;
  function arm(){try{history.pushState({vlg:'guard'},'')}catch(e){}}
  function tip(){try{if(!toast){toast=document.createElement('div');toast.className='bk-tip';toast.setAttribute('role','status');toast.textContent='한 번 더 누르면 홈페이지에서 나갑니다';document.body.appendChild(toast)}
    toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2500)}catch(e){}}
  function mainBack(){var now=Date.now(),st=history.state,mine=!!(st&&st.vlg);
    if(location.hash&&!mine)return;
    if(now-gT<2500){if(!mine){gT=0;history.back()}return}
    gT=now;tip();if(!mine)arm()}
  // 브라우저는 '손가락으로 누른 순간'에 기록한 칸만 뒤로가기에서 인정함 → 누름이 끝나는 순간(touchend·pointerup·click)에 기록
  var armed=false;function first(){if(armed)return;try{var ua=navigator.userActivation;if(ua&&!ua.isActive)return}catch(e){}
    armed=true;if(!(history.state&&history.state.vlg))arm()}
  ['pointerup','touchend','mousedown','click','keydown'].forEach(function(n){window.addEventListener(n,first,{capture:true,passive:true})});
  // 뒤로·앞으로 가기로 페이지가 되살아날 때 화면이 잠겨 멈춘 것처럼 보이지 않게 정리
  window.addEventListener('pageshow',function(e){if(e.persisted){document.body.style.overflow='';var v=document.querySelector('.veil');if(v)v.classList.remove('on');S=[];ign=0}});
  return {open:open,release:release,depth:function(){return S.length},reg:function(id,is,close){L[id]={is:is,close:close}}};
})();
(function(){
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body=document.body;

  // 인트로 커튼 → 화면 열림
  function ready(){body.classList.add('ready');setTimeout(function(){body.classList.add('seen')},3800)}
  if(reduce){ready()}else{setTimeout(ready,900)}

  // 헤더: 스크롤하면 아이보리로
  var hd=$('.hd'),hero=$('.hero');
  var HH=hero.offsetHeight,tick=false,touchDev=window.matchMedia('(hover: none)').matches,hv=document.getElementById('heroVid');
  function onScroll(){tick=false;var y=window.scrollY,h=HH,lim=h-120;
    // 세부 페이지(단독 화면)에서는 그 페이지의 큰 사진을 지나면 바로 밝은 띠로
    if(body.classList.contains('sec-on')){var sh=document.querySelector('main>section.show'),hi=sh&&sh.querySelector('.sv-hero,.vr-full');lim=hi?hi.offsetHeight-80:-1}
    hd.classList.toggle('solid',y>lim);hdDark();body.classList.toggle('past',y>h*.6);
    if(!touchDev)par()}
  // 휴대폰: 메뉴 바 배경이 투명하므로 아래 화면이 어두우면 글씨를 밝게
  var dkSecs=$$('.hero,.sec.dark,.band,.cta,.ft,.sv-hero,.vr-full,.lf-fr,.lf-mi,#tour'),mqM=window.matchMedia('(max-width:900px)');
  // PC: 메뉴 바 바탕이 투명 → 로고·전화번호 바로 아래 화면을 실제로 읽어 어두우면 밝은 글씨, 밝으면 어두운 글씨
  function pcLum(x,y){var els=document.elementsFromPoint(x,y);
    for(var i=0;i<els.length;i++){var e=els[i];if(hd.contains(e))continue;var t=e.tagName;
      if(t==='IMG'||t==='VIDEO'||t==='CANVAS'||t==='PICTURE'||t==='IFRAME')return 0;
      var cs=getComputedStyle(e);if(cs.position==='fixed'&&!e.closest('main'))continue;
      var bi=cs.backgroundImage,src=(bi&&bi!=='none')?bi:cs.backgroundColor;
      if(bi&&bi.indexOf('url(')>-1)return 0;
      var m=/rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s\/]+([\d.]+))?/.exec(src);
      if(!m||(m[4]!==undefined&&parseFloat(m[4])<.5))continue;
      return .299*m[1]+.587*m[2]+.114*m[3]}
    return 255}
  function pcDk(){var y=hd.offsetHeight/2,dk=false,q=[hd.querySelector('.hd-logo'),hd.querySelector('.hd-tel')];
    for(var i=0;i<q.length;i++){if(!q[i])continue;var r=q[i].getBoundingClientRect();if(!r.width)continue;if(pcLum(r.left+r.width/2,y)<150)dk=true}
    return dk}
  function hdDark(){if(!mqM.matches){hd.classList.toggle('ondk',pcDk());return}var p=hd.offsetHeight/2,dk=false;
    for(var i=0;i<dkSecs.length;i++){var r=dkSecs[i].getBoundingClientRect();if(r.top<=p&&r.bottom>p){dk=true;break}}hd.classList.toggle('ondk',dk)}
  // 스크롤 이벤트마다 계산하지 않고 화면 1프레임에 한 번만 → 끊김 방지
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});

  // 전체 메뉴
  var nav=$('#nav'),mb=$('.menu-btn');
  function navOpen(o){nav.classList.toggle('on',o);mb.setAttribute('aria-expanded',o);body.style.overflow=o?'hidden':'';if(o){$('a',nav).focus();VLG.open('nav')}else VLG.release()}
  VLG.reg('nav',function(){return nav.classList.contains('on')},function(){navOpen(false)});
  mb.addEventListener('click',function(){navOpen(true)});
  $('.x',nav).addEventListener('click',function(){navOpen(false)});
  $$('a',nav).forEach(function(a){a.addEventListener('click',function(){navOpen(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('on'))navOpen(false)});

  // 히어로 필름 + 장면별 위치 자막
  var v=$('#heroVid');
  if(v){
    // 시설 제공 영상을 자르지 않고 그대로 사용. 큰 화면은 4K, 그 외는 1080p
    var big=Math.max(screen.width,screen.height)*(window.devicePixelRatio||1)>=2560&&window.innerWidth>=1100;
    // 첫 화면 사진(포스터)이 먼저 뜨도록, 영상은 페이지가 다 열린 뒤에 불러옴 (느린 휴대폰망에서 사진이 늦게 뜨던 문제)
    var vStart=function(){if(vStart.done)return;vStart.done=1;v.preload='auto';v.src=big?'media/hero-4k.mp4':'media/hero-d.mp4';v.addEventListener('canplay',function(){v.play().catch(function(){})},{once:true});v.load()};
    if(!reduce){if(document.readyState==='complete')setTimeout(vStart,200);else window.addEventListener('load',function(){setTimeout(vStart,200)});setTimeout(vStart,4000)}
    // 화면 밖이면 멈춰서 배터리 절약
    if('IntersectionObserver' in window&&!reduce){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)v.play().catch(function(){});else v.pause()})}).observe(hero)}
  }

  // 첫 화면: 한 줄 문구가 아래에서 올라오며 바뀜
  var rot=$$('#heroRot span'),ri=0;
  if(rot.length>1&&!reduce){setInterval(function(){var o=rot[ri];o.classList.remove('on');o.classList.add('off');setTimeout(function(){o.classList.remove('off')},900);
    ri=(ri+1)%rot.length;rot[ri].classList.add('on')},3200)}

  // 첫 화면 호텔식 메뉴: 누르면 세부 목록이 펼쳐짐 (한 번에 하나만)
  var hmRows=$$('.hm-row');
  function hmSet(b,o){var d=$('#'+b.getAttribute('aria-controls'));b.setAttribute('aria-expanded',o);b.parentNode.classList.toggle('open',o);
    d.setAttribute('aria-hidden',!o);$$('a,button',d).forEach(function(x){x.tabIndex=o?0:-1})}
  hmRows.forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';hmRows.forEach(function(x){hmSet(x,false)});hmSet(b,o);document.body.classList.toggle('hm-open',o);$$('.hero').forEach(function(h){h.classList.toggle('hm-on',o&&h.contains(b))});var hh=b.closest('.hero');if(o&&hh&&hh.id!=='top'){var ty=hh.getBoundingClientRect().top+window.scrollY;if(Math.abs(ty-window.scrollY)>2)window.scrollTo({top:ty,behavior:reduce?'auto':'smooth'})}if(o)VLG.open('hm');else VLG.release()})});
  VLG.reg('hm',function(){return body.classList.contains('hm-open')},function(){var r=$('.hm-row[aria-expanded="true"]');if(r)r.click();else{body.classList.remove('hm-open');$$('.hero').forEach(function(h){h.classList.remove('hm-on')})}});
  // 식단표·프로그램은 본문의 사진 확대 창으로 바로 열기
  $$('.hm-sl').forEach(function(s){var im=$$('.hm-sl-v img',s),k=0,c=$('.hm-sl-c b',s);if(im.length<2)return;
    function go(n,dir){if(n===k)return;var a=im[k],b=im[n];s.dataset.dir=dir;a.classList.remove('on');a.classList.add(dir>0?'outl':'outr');b.classList.remove('outl','outr');b.classList.add('on');
      setTimeout(function(){a.classList.remove('outl','outr')},650);k=n;c.textContent=String(k+1).padStart(2,'0')}
    $('.hm-ar.pv',s).addEventListener('click',function(){go((k-1+im.length)%im.length,-1)});
    $('.hm-ar.nx',s).addEventListener('click',function(){go((k+1)%im.length,1)});
    var x0=0;s.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
    s.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go((k+(d<0?1:-1)+im.length)%im.length,d<0?1:-1)})});
  $$('.hm-go[data-open]').forEach(function(b){b.addEventListener('click',function(){var t=$('[data-full][data-g="'+b.dataset.open+'"]');if(t)t.click()})});

  // 1인/2인 월 이용료 토글
  $$('.toggle button').forEach(function(b){b.addEventListener('click',function(){
    $$('.toggle button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
    var k=b.dataset.k; $$('[data-p1]').forEach(function(el){el.textContent=el.dataset[k]});
    $$('.mlabel').forEach(function(el){el.textContent=k==='p1'?'월 이용료 1인':'월 이용료 2인'});
  })});

  // ===== 실제 비용 계산기 (단위: 만원) =====
  var T=window.VL_TYPES||[],st={t:0,p:1,mand:1,well:0,wn:1};
  // 세대별 난방·전기료 평균 범위(만원): 51 → 5~10, 79 → 10~20, 97 → 15~30. 103·149는 97타입 기준을 그대로 적용
  var UTIL={'51':[5,10],'79':[10,20],'97':[15,30],'103':[15,30],'149':[15,30]};
  var MEAL=1.5,MAND=30;
  function wonF(m){ // 만원 단위 숫자 → "1억 2,345만 5,000원"
    var w=Math.round(m*10000);if(w<=0)return '0원';var e=Math.floor(w/1e8),mn=Math.floor(w%1e8/1e4),r=w%1e4,s=[];
    if(e)s.push(e+'억');if(mn)s.push(mn.toLocaleString('ko-KR')+'만');if(r)s.push(r.toLocaleString('ko-KR'));
    return s.join(' ')+'원'}
  function won(m){return wonF(Math.round(m))}
  function num(id){var el=$('#'+id),x=Math.round(parseFloat(el.value));if(isNaN(x)||x<0)x=0;var mx=parseFloat(el.max);if(x>mx)x=mx;return x}
  var ct=$('#cType');
  if(ct&&T.length){
    var add={meal:0,well:0,golf:0};
    function put(id,txt){var el=$('#'+id);if(el)el.textContent=txt}
    function man(m){return (Math.round(m*10)/10).toLocaleString('ko-KR')+'만원'}
    T.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.innerHTML='<b>'+t.t+'</b><span><i>실사용</i>'+t.sz+'</span>';b.setAttribute('aria-pressed',i===0);b.setAttribute('aria-label',t.t+'타입 (실사용 '+t.sz+')');
      b.addEventListener('click',function(){st.t=i;$$('button',ct).forEach(function(x,j){x.setAttribute('aria-pressed',j===i)});calc()});ct.appendChild(b)});
    $$('#cPpl button').forEach(function(b){b.addEventListener('click',function(){st.p=+b.dataset.v;$$('#cPpl button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});calc()})});
    $$('#cAdd button').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.k;add[k]=add[k]?0:1;
      if(k==='well'&&add.well)add.golf=0;if(k==='golf'&&add.golf)add.well=0;
      $$('#cAdd button').forEach(function(x){x.setAttribute('aria-pressed',!!add[x.dataset.k])});calc()})});
    function calc(){
      var t=T[st.t],p=st.p,base=p===1?t.p1:t.p2;
      var meal=MAND*MEAL*p,well=120/12*p,golf=170/12*p,w=add.well?well:add.golf?golf:0;
      var sum=base+(add.meal?meal:0)+w;
      put('pp1',man(t.p1));put('pp2',man(t.p2));
      put('aMeal','+ '+man(meal));put('aWell','+ '+man(well));put('aGolf','+ '+man(golf));
      put('fType',t.t+'타입 · '+(p===1?'1인':'2인'));
      put('tMonth',(Math.round(sum*10)/10).toLocaleString('ko-KR'));
      put('rBaseN','식사 '+MAND*p+'식 포함');put('rBase',man(base));
      var per=MAND*(add.meal?2:1);put('rInc','1인당 월 '+per+'식'+(p===2?' · 2인 '+per*2+'식':''));put('rMealP','(1인당 +'+MAND+'식)');
      $('#liMeal').hidden=!add.meal;put('rMealN','월 '+MAND*p+'식');put('rMeal',man(meal));
      $('#liWell').hidden=!w;put('rWellT',add.golf?'골프 + 헬스 + 사우나':'헬스 + 사우나');put('rWell',man(w));
      put('oDep',won(t.lo)+' ~ '+won(t.hi));
    }
    var sec=$('#calc');
    window.__calcOnly=function(tt){var k=-1;T.forEach(function(x,i){if(x.t===String(tt))k=i});if(k<0)return;
      st.t=k;$$('button',ct).forEach(function(x,n){x.setAttribute('aria-pressed',n===k)});
      sec.classList.add('only');put('onlyT',T[k].t+'타입 생활비');put('onlyS','실사용 '+T[k].sz);put('pplNo','1');calc()};
    var ox=$('#onlyX');if(ox)ox.addEventListener('click',function(){sec.classList.remove('only');put('pplNo','2')});
    calc();
  }

  // 사진 확대 (라이트박스)
  var lb=$('.lb'), lbImg=$('.lb img'), lbCap=$('.lb p'), list=[], idx=0;
  // PC에서는 식단표·프로그램표·체험숙박표를 16:9로 새로 만든 표로 크게 보여줌
  var mqPC=window.matchMedia('(min-width:901px)');
  var lbT;
  // 크게 보기에서 휠·두 손가락·더블클릭으로 확대, 확대 중에는 끌어서 이동
  var zm={z:1,x:0,y:0};
  function zApply(){lb.classList.toggle('zoomed',zm.z>1.01);var t=zm.z>1.01?'translate('+zm.x+'px,'+zm.y+'px) scale('+zm.z+')':'';
    if(lb.classList.contains('tilt')&&(tl.rx||tl.ry))t='perspective(1100px) rotateX('+tl.rx+'deg) rotateY('+tl.ry+'deg) '+t;lbImg.style.transform=t}
  function zr(){zm.z=1;zm.x=0;zm.y=0;tl.rx=0;tl.ry=0;zApply()}
  // 3D 평면도: 끌면 각도가 기울어져 입체로 돌려볼 수 있음 (확대 중에는 이동)
  var tl={rx:0,ry:0,s:null};
  function tlOk(){return lb.classList.contains('tilt')&&zm.z<=1.01}
  function tlStart(x,y){tl.s={x:x,y:y,rx:tl.rx,ry:tl.ry};lb.classList.add('tilting')}
  function tlMove(x,y){if(!tl.s)return;tl.ry=Math.max(-35,Math.min(35,tl.s.ry+(x-tl.s.x)*.25));tl.rx=Math.max(-30,Math.min(40,tl.s.rx-(y-tl.s.y)*.25));zApply()}
  function tlEnd(){tl.s=null;lb.classList.remove('tilting')}
  function zTo(z,cx,cy){var r=lbImg.getBoundingClientRect(),ox=cx-(r.left+r.width/2),oy=cy-(r.top+r.height/2),nz=Math.max(1,Math.min(3,z)),k=nz/zm.z;
    zm.x=zm.x+(1-k)*(ox);zm.y=zm.y+(1-k)*(oy);if(nz<=1.01){zm.x=0;zm.y=0}zm.z=nz;zApply()}
  lbImg.addEventListener('wheel',function(e){e.preventDefault();zTo(zm.z*(e.deltaY<0?1.08:1/1.08),e.clientX,e.clientY)},{passive:false});
  lbImg.addEventListener('dblclick',function(e){zTo(zm.z>1.01?1:1.8,e.clientX,e.clientY)});
  var drag=null;
  lbImg.addEventListener('pointerdown',function(e){if(tlOk()&&e.pointerType!=='touch'){e.preventDefault();tlStart(e.clientX,e.clientY);lbImg.setPointerCapture(e.pointerId);return}if(zm.z<=1.01||e.pointerType==='touch')return;e.preventDefault();drag={x:e.clientX-zm.x,y:e.clientY-zm.y};lbImg.setPointerCapture(e.pointerId)});
  lbImg.addEventListener('pointermove',function(e){if(tl.s&&e.pointerType!=='touch'){tlMove(e.clientX,e.clientY);return}if(!drag)return;zm.x=e.clientX-drag.x;zm.y=e.clientY-drag.y;zApply()});
  lbImg.addEventListener('pointerup',function(){drag=null;tlEnd()});
  var pin=null,pan=null,tapT=0;
  lb.addEventListener('touchstart',function(e){var t=e.touches;
    if(t.length===2){pin={d:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY),z:zm.z,cx:(t[0].clientX+t[1].clientX)/2,cy:(t[0].clientY+t[1].clientY)/2};pan=null}
    else if(t.length===1&&zm.z>1.01){pan={x:t[0].clientX-zm.x,y:t[0].clientY-zm.y}}
    else if(t.length===1&&tlOk()&&e.target===lbImg){tlStart(t[0].clientX,t[0].clientY)}
    if(t.length===2)tlEnd();
    if(t.length===1&&e.target===lbImg){var n=Date.now();if(n-tapT<300){zTo(zm.z>1.01?1:1.8,t[0].clientX,t[0].clientY);tapT=0}else tapT=n}},{passive:true});
  lb.addEventListener('touchmove',function(e){var t=e.touches;
    if(pin&&t.length===2){var d=Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);zTo(pin.z*(1+(d/pin.d-1)*.5),pin.cx,pin.cy)}
    else if(pan&&t.length===1){zm.x=t[0].clientX-pan.x;zm.y=t[0].clientY-pan.y;zApply()}
    else if(tl.s&&t.length===1){tlMove(t[0].clientX,t[0].clientY)}},{passive:true});
  lb.addEventListener('touchend',function(e){if(e.touches.length<2)setTimeout(function(){pin=null},0);if(!e.touches.length){pan=null;tlEnd()}});
  function show(i,first){zr();idx=(i+list.length)%list.length;var it=list[idx];
    $('.lb .cnt').textContent=String(idx+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0');$('.lb .bar i').style.width=((idx+1)/list.length*100)+'%';
    function swap(){lbImg.onload=function(){lbImg.classList.remove('sw')};var tl=it.tall&&!mqPC.matches&&window.innerHeight>window.innerWidth*1.3,src=(it.wide&&mqPC.matches)?it.wide:(tl?it.tall:it.full);lb.classList.toggle('wide',src===it.wide);lb.classList.toggle('tilt',/plan3d-/.test(src));var zh=$('.lb .zhint');if(zh){zh.dataset.d=zh.dataset.d||zh.textContent;zh.textContent=/plan3d-/.test(src)?'끌어서 각도 돌리기 · 두 손가락 확대':zh.dataset.d}lb.classList.toggle('tall',!!tl);lbImg.src=src;lbImg.alt=it.cap;lbCap.textContent=it.cap;lbCalc(it.cap);if(lbImg.complete)lbImg.classList.remove('sw')}
    clearTimeout(lbT);if(first||reduce){swap();return}lbImg.classList.add('sw');lbT=setTimeout(swap,260)}
  function items(g){return $$('[data-full][data-g="'+g+'"]').filter(function(e){return !e.hidden})}
  var lbCb=$('.lb-calc');
  function lbCalc(cap){if(!lbCb)return;var m=/^(\d+)[A-Z]?타입 평면도/.exec(cap||''),ok=m&&!lb.classList.contains('nocalc')&&(window.VL_TYPES||[]).some(function(x){return x.t===m[1]});
    lbCb.hidden=!ok;if(ok){lbCb.dataset.t=m[1];lbCb.textContent='보증금 · 월 이용료 보기'}}
  if(lbCb)lbCb.addEventListener('click',function(e){e.stopPropagation();var tt=lbCb.dataset.t;if(window.__secOpen)window.__secOpen();shutLb();
    setTimeout(function(){var s=$('#calc');if(!s)return;if(window.__secIs&&!window.__secIs())return;s.classList.add('show');if(window.__calcOnly)window.__calcOnly(tt);
      window.scrollTo(0,s.getBoundingClientRect().top+window.scrollY)},450)});
  function open(g,el){lb.classList.toggle('big',!!(el&&el.closest('.hero')));lb.classList.toggle('nocalc',/^t-/.test(g||''));var a=items(g),tm=!mqPC.matches&&window.innerHeight>window.innerWidth*1.3,st=0;list=[];a.forEach(function(e){if(e===el)st=list.length;var d=e.dataset;if(tm&&d.tall)d.tall.split(',').forEach(function(t){list.push({full:t,tall:t,cap:d.cap})});else list.push({full:d.full,wide:d.wide,cap:d.cap})});show(st,true);lb.classList.add('on');body.style.overflow='hidden';$('.lb .x').focus();
    // 휴대폰 뒤로가기를 누르면 사이트를 나가지 않고 크게 보기만 닫히도록 기록을 하나 남김
    VLG.open('lb')}
  function shutLb(){zr();lb.classList.remove('on');body.style.overflow=nav.classList.contains('on')?'hidden':''}
  function close(){shutLb();VLG.release()}
  VLG.reg('lb',function(){return lb.classList.contains('on')},shutLb);
  $$('[data-full]').forEach(function(el){el.addEventListener('click',function(){open(el.dataset.g,el)})});
  $('.lb .x').addEventListener('click',close);$('.lb .pv').addEventListener('click',function(){show(idx-1)});$('.lb .nx').addEventListener('click',function(){show(idx+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
  var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50&&!lb.classList.contains('zoomed')&&!lb.classList.contains('tilt')&&!pin)show(idx+(d<0?1:-1))});

  // 사진 더 보기
  $$('[data-more]').forEach(function(b){b.addEventListener('click',function(){$$('[hidden]',$(b.dataset.more)).forEach(function(x,i){x.hidden=false;x.classList.add('pop');x.style.animationDelay=(i*.07)+'s'});b.parentNode.remove()})});

  // 탭
  $$('.tabs').forEach(function(t){var btns=$$('button',t);btns.forEach(function(b){b.addEventListener('click',function(){
    btns.forEach(function(x){x.setAttribute('aria-selected',x===b);$('#'+x.getAttribute('aria-controls')).hidden=x!==b})})})});

  // 영상: 그 자리에서 재생 / 목록 → 큰 화면
  function embed(el,id,title){el.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&rel=0" title="'+title+'" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'}
  var mv=$('#mainv');
  if(mv)mv.addEventListener('click',function(e){e.preventDefault();embed(mv,mv.dataset.yt,'VL르웨스트 소개 영상')});
  $$('.vthumb[data-yt-swap]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();
    embed(mv,a.dataset.ytSwap,a.dataset.title);$('#mainvt').textContent=a.dataset.title;$$('.vthumb').forEach(function(x){x.classList.toggle('on',x===a)});
    mv.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})})});

  // 패럴랙스 배경
  var pars=$$('[data-par]');
  // 주소창이 접혔다 펴질 때 높이가 바뀌어 화면이 밀리지 않도록, 가로 폭이 바뀔 때만 높이를 다시 잼
  var VH=window.innerHeight,VW=window.innerWidth;
  window.addEventListener('resize',function(){if(window.innerWidth!==VW){VW=window.innerWidth;VH=window.innerHeight;HH=hero.offsetHeight}});
  function par(){if(reduce)return;var h=VH;pars.forEach(function(el){var r=el.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var p=(r.top+r.height/2-h/2)/h;el.style.transform='translate3d(0,'+(p*-9)+'%,0)'})}

  // 숫자 카운트 + 등장 모션
  function count(el){var to=parseFloat(el.dataset.to),dec=(el.dataset.to.split('.')[1]||'').length,t0=null,dur=1600;
    function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);el.textContent=(to*e).toLocaleString('ko-KR',{minimumFractionDigits:dec,maximumFractionDigits:dec});if(p<1)requestAnimationFrame(f)}
    if(reduce){return}requestAnimationFrame(f)}
  var targets=$$('.rv,.reveal,.head');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');$$('[data-to]',e.target).forEach(count);io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    targets.forEach(function(el){io.observe(el)});
  } else { targets.forEach(function(el){el.classList.add('in')}) }

  // 글자 크게 (기억)
  var root=document.documentElement;
  // 쇼츠: 누르면 카드 안에서 바로 재생
  $$('[data-short]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();a.classList.add('playing');
    a.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+a.dataset.short+'?autoplay=1&rel=0&playsinline=1" title="VL르웨스트 쇼츠 영상" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'})});

  // ===== 부드러운 이동 (손가락·휠을 대면 즉시 멈춤 → 스크롤과 싸우지 않음) =====
  var moving=false,gid=0;
  function stopGlide(){gid++;moving=false}
  function glide(to,dur){if(reduce)return;
    var from=window.scrollY,d=to-from,t0=null,my=++gid;if(Math.abs(d)<2)return;moving=true;
    (function f(t){if(my!==gid)return;if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);window.scrollTo(0,from+d*e);
      if(p<1)requestAnimationFrame(f);else setTimeout(function(){if(my===gid)moving=false},80)})(performance.now())}
  ['wheel','touchstart','mousedown','keydown'].forEach(function(ev){window.addEventListener(ev,stopGlide,{passive:true})});

  // ===== 메뉴·버튼으로 섹션 이동할 때 장막 전환 효과 =====
  var veil=$('.veil');
  $$('a[href^="#"]').forEach(function(a){var id=a.getAttribute('href');if(id.length<2)return;a.addEventListener('click',function(e){var t=$(id);if(!t)return;e.preventDefault();
    if(reduce){window.scrollTo(0,t.offsetTop);return}
    veil.classList.add('on');setTimeout(function(){stopGlide();moving=true;window.scrollTo(0,id==='#top'?0:t.getBoundingClientRect().top+window.scrollY);
      setTimeout(function(){veil.classList.remove('on');moving=false;history.replaceState(null,'',id)},140)},560)})});

  // ===== 섹션 자동 고정 =====
  // 스크롤이 멈췄을 때만 동작. 다음 섹션이 화면의 절반 이상 올라와 있으면 그 섹션 맨 위로 맞춤.
  // 절반이 안 되면: 한 화면짜리 섹션(첫 화면·사진 띠·쇼츠)일 때만 되돌리고, 긴 섹션은 읽는 중이므로 건드리지 않음.
  var secs=$$('main > section, .ft'),snapT,touching=false,snapY=window.scrollY;
  window.addEventListener('touchstart',function(){touching=true;clearTimeout(snapT)},{passive:true});
  window.addEventListener('touchend',function(){touching=false;queueSnap(420)},{passive:true});
  window.addEventListener('touchcancel',function(){touching=false},{passive:true});
  function queueSnap(ms){clearTimeout(snapT);snapT=setTimeout(snap,ms||220)}
  function snap(){
    if(document.documentElement.classList.contains('snap'))return; // 메인 화면은 아래 v40 스냅이 담당
    if(window.matchMedia&&window.matchMedia('(min-width:901px)').matches)return; // v127: PC에서는 자동 고정 없음
    if(reduce||moving||touching||nav.classList.contains('on')||lb.classList.contains('on')||document.body.classList.contains('hm-open'))return;
    var a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;
    // 위쪽 고정 머리글 아래에 섹션 첫 줄이 딱 맞게
    var off=hd?hd.offsetHeight:0,h=window.innerHeight-off,y=window.scrollY,top=null;
    if(y<4||y+window.innerHeight>=document.documentElement.scrollHeight-4)return;
    for(var i=0;i<secs.length;i++){var t=secs[i].getBoundingClientRect().top-(secs[i].classList.contains('hero')?0:off);if(t>6&&t<h-6){top=t;break}}
    if(top===null){snapY=y;return}
    // PC: 다음 페이지가 화면의 80% 이상 올라왔을 때만 그 페이지에 고정 (그 전에는 자유롭게 스크롤)
    if(!touchDev){var cur=secs[i-1],dir=y-snapY,to=null;
      if(dir>=0&&top<=h*.2)to=y+top;
      else if(dir<0&&top>=h*.8&&cur&&(cur.classList.contains('hero')||cur.classList.contains('band')))to=y+cur.getBoundingClientRect().top-(cur.classList.contains('hero')?0:off);
      if(to!==null){snapY=to;glide(to,Math.min(620,260+Math.abs(to-y)*.9))}else snapY=y;
      return}
    // 다음 섹션이 화면 절반 이상 올라왔을 때만 그 섹션 맨 위로 맞춤 (덜 올라왔으면 읽는 중이므로 그대로)
    if(top<=h*.5){snapY=y+top;glide(y+top,Math.min(620,260+top*.9))}else snapY=y;
  }
  window.addEventListener('scroll',function(){if(moving||touching)return;queueSnap(touchDev?320:220)},{passive:true});


  // 식단표·프로그램표: 화면 가운데로 올수록 커지는 스크롤 확대
  var zs=$$('.board img[data-full]');
  function zScroll(){var vh=innerHeight;zs.forEach(function(im){var r=im.getBoundingClientRect();if(!r.height)return;
    var p=1-Math.min(1,Math.abs(r.top+r.height/2-vh/2)/(vh/2+r.height/2));im.style.transform='scale('+(.96+.04*Math.min(1,p*1.6)).toFixed(4)+')'})}
  if(!reduce&&!touchDev&&zs.length){addEventListener('scroll',function(){requestAnimationFrame(zScroll)},{passive:true});addEventListener('resize',zScroll);
    $$('.tabs [role=tab]').forEach(function(t){t.addEventListener('click',function(){setTimeout(zScroll,30)})});zScroll()}
  onScroll();
})();

/* 영상 속 좌측 상단 로고 위에 선명도·빛 효과를 맞춰 올림 (PC) */
(function(){
  var lg=document.querySelector('.vlogo'),hero=document.querySelector('.hero'),v=document.getElementById('heroVid');
  if(!lg||!hero)return;
  var X0=.012,X1=.086,Y0=.018,Y1=.125;
  function place(){
    var W=hero.clientWidth,H=hero.clientHeight,vw=(v&&v.videoWidth)||1920,vh=(v&&v.videoHeight)||1080;
    var k=Math.max(W/vw,H/vh),dw=vw*k,dh=vh*k,ox=window.innerWidth>900?0:(W-dw)/2,oy=(H-dh)/2; // PC는 영상을 왼쪽 기준으로 맞춰 로고가 잘리지 않게
    lg.style.left=(ox+X0*dw)+'px';lg.style.top=(oy+Y0*dh)+'px';
    lg.style.width=((X1-X0)*dw)+'px';lg.style.height=((Y1-Y0)*dh)+'px';lg.style.setProperty('--h',((Y1-Y0)*dh)+'px');
  }
  place();window.addEventListener('resize',place);if(v)v.addEventListener('loadedmetadata',place);
})();

/* 주간 식단표를 펼치면 쇼츠를 단독 배너로 자동재생 + 소리 켜기 (막히면 무음 재생 후 소리 켜기 버튼 강조) */
(function(){
  var VIDS={hm1:{id:'mQUDBXPU_vo',t:'VL르웨스트 식사 쇼츠 영상'},hm2:{id:'zeIvoH2NBT0',t:'VL르웨스트 12월 프로그램 쇼츠 영상'},hm3:{id:'1253339928',t:'VL르웨스트 체험 숙박 영상',vm:1}};
  var ID='',cur=null,bn=document.querySelector('.vbanner'),glass=document.querySelector('.hero-glass');
  if(!bn)return;
  var box=bn.querySelector('.vb-v'),snd=bn.querySelector('.vb-snd'),x=bn.querySelector('.vb-x'),f=null,loud=true,closed=false,tries=0,st=-1,tm=[];
  var VM=false;
  function srcOf(id){if(VM)return 'https://player.vimeo.com/video/'+id+'?autoplay=1&muted=1&loop=1&playsinline=1&title=0&byline=0&portrait=0&dnt=1';return 'https://www.youtube.com/embed/'+id+'?autoplay=1&mute=1&loop=1&playlist='+id+'&playsinline=1&rel=0&modestbranding=1&enablejsapi=1&origin='+encodeURIComponent(location.origin)}
  var mq=window.matchMedia('(min-width:901px)');
  function vpost(m,v){if(!f)return;try{f.contentWindow.postMessage(JSON.stringify(v===undefined?{method:m}:{method:m,value:v}),'*')}catch(e){}}
  function cmd(fn,args){if(!f)return;
    if(VM){if(fn==='playVideo')vpost('play');else if(fn==='mute'){vpost('setMuted',true);vpost('setVolume',0)}else if(fn==='unMute'){vpost('setMuted',false);vpost('setVolume',1)}return}
    try{f.contentWindow.postMessage(JSON.stringify({event:'command',func:fn,args:args||[]}),'*')}catch(e){}}
  function label(){snd.textContent=loud?'소리 끄기':'소리 켜기';snd.setAttribute('aria-pressed',loud);snd.classList.toggle('hint',!loud)}
  function wantSound(){loud=true;cmd('unMute');cmd('setVolume',[100]);cmd('playVideo');label()}
  function silent(){loud=false;cmd('mute');cmd('playVideo');label()}
  window.addEventListener('message',function(e){
    if(!f||e.source!==f.contentWindow)return;var d=e.data;if(typeof d==='string'){try{d=JSON.parse(d)}catch(_){return}}
    if(VM&&d&&d.event){if(d.event==='ready'){['play','pause','playProgress'].forEach(function(n){vpost('addEventListener',n)})}
      else if(d.event==='play'||d.event==='playProgress')st=1;else if(d.event==='pause')st=2;else return}
    else{if(!d||!d.info||d.info.playerState===undefined)return;st=d.info.playerState}
    if(loud&&(st===2||st===-1||st===5)&&tries>0){silent()}
  });
  function place(){if(!mq.matches||!glass){bn.style.left='';return}var vp=document.querySelector('.vpanel.on'),r=(vp||glass).getBoundingClientRect();bn.style.left=Math.round(r.right+(vp?20:28))+'px'}window.__vbPlace=place;
  var touchDev=false;try{touchDev=window.matchMedia('(hover:none),(pointer:coarse)').matches}catch(e){}
  function open(k){
    if(f&&cur!==k)shut();
    cur=k;ID=VIDS[k].id;VM=!!VIDS[k].vm;bn.classList.toggle('wide',VM);bn.setAttribute('aria-label',VIDS[k].t);
    place();bn.classList.add('on');VLG.open('bn');
    if(!f){box.innerHTML='<iframe src="'+srcOf(ID)+'" title="'+VIDS[k].t+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';f=box.firstChild;loud=true;tries=0;label();
      var fl=0,me=f;f.addEventListener('load',function(){
        // 영상 창이 스스로 뒤로 이동하면(휴대폰 뒤로가기) 배너를 닫아 빈 화면·멈춤처럼 보이지 않게
        if(++fl>1){if(f===me&&bn.classList.contains('on')){closed=true;shut()}return}
        try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:'vb'}),'*')}catch(e){}
        cmd('playVideo');tm.push(setTimeout(function(){cmd('playVideo')},500));
        // 휴대폰에서는 소리를 자동으로 켜려다 영상이 멈추는 일이 있어, 소리 없이 바로 재생하고 '소리 켜기'는 버튼으로
        // 처음부터 소리 켜기 (휴대폰 포함). 브라우저가 막아 영상이 멈추면 자동으로 무음 재생 + '소리 켜기' 버튼 강조
        tm.push(setTimeout(function(){tries=1;wantSound()},touchDev?600:900));
        tm.push(setTimeout(function(){if(loud&&st!==1)silent()},3200));
        tm.push(setTimeout(function(){if(st!==1)cmd('playVideo')},4500));
      })}
    setTimeout(place,700);
  }
  function shut(){var was=bn.classList.contains('on');tm.forEach(clearTimeout);tm=[];bn.classList.remove('on');box.innerHTML='';f=null;st=-1;cur=null;if(was)VLG.release()}
  VLG.reg('bn',function(){return bn.classList.contains('on')},function(){closed=true;shut()});
  function sync(){var k=null;Object.keys(VIDS).forEach(function(c){var r=document.querySelector('[aria-controls="'+c+'"]');if(r&&r.getAttribute('aria-expanded')==='true')k=c});
    if(k&&!closed)open(k);else shut();if(!k)closed=false}
  document.querySelectorAll('.hm-row').forEach(function(b){b.addEventListener('click',function(){closed=false;setTimeout(sync,0)})});
  x.addEventListener('click',function(){closed=true;shut()});
  snd.addEventListener('click',function(){if(loud)silent();else{tries=0;wantSound()}});
  window.addEventListener('resize',place);
})();

/* PC: 메뉴 이미지를 박스 오른쪽에 크게 (이미지 요소를 옮겨서 확대 보기·화살표 그대로 사용) — 첫 화면·2페이지 각각 */
(function(){
  if(!document.querySelector('.vpanel'))return;
  var mq=window.matchMedia('(min-width:901px)'),moved=null,home=null,cvp=null,KEYS=['hm1','hm2','hm3','hm5','hm6','hm7','hm8','hm12','hm14'];
  function back(){if(moved&&home){home.appendChild(moved)}moved=null;home=null;if(cvp)cvp.classList.remove('on');cvp=null;var bn=document.querySelector('.vbanner');if(bn){bn.style.height='';bn.style.width=''}if(window.__vbPlace)window.__vbPlace()}
  function lay(){
    if(!moved||!cvp)return;
    var hero=cvp.parentNode,glass=hero.querySelector('.hero-glass');
    var g=glass.getBoundingClientRect(),h=hero.getBoundingClientRect(),left=g.right-h.left+28;
    var avail=window.innerWidth-(g.right+28)-24;
    if(hero.classList.contains('hero2')){
      // 2페이지: 가로 사진이라 4:3 가로형
      var wd=Math.floor(Math.min(860,avail-4,(window.innerHeight-170)*4/3));
      cvp.style.left=Math.round(left)+'px';cvp.style.width=wd+'px';cvp.style.height=Math.round(wd*.75)+'px';return}
    var bn=document.querySelector('.vbanner'),wide=moved.getAttribute('data-k')==='hm3',ht,bw;
    if(wide){bw=Math.min(640,Math.max(260,avail-20-448));ht=Math.floor(Math.min(560,window.innerHeight-170,(avail-20-bw)/.8))}
    else{ht=Math.floor(Math.min(560,window.innerHeight-170,(avail-20)/1.3625))}
    cvp.style.left=Math.round(left)+'px';cvp.style.width=Math.round(ht*.8)+'px';cvp.style.height=ht+'px';
    if(bn){if(wide){bn.style.width=bw+'px';bn.style.height=Math.round(bw*9/16)+'px'}else{bn.style.width='';bn.style.height=ht+'px'}}
  }
  function sync(){
    var k=null;KEYS.forEach(function(c){var r=document.querySelector('[aria-controls="'+c+'"]');if(r&&r.getAttribute('aria-expanded')==='true')k=c});
    if(!mq.matches||!k){back();return}
    var hero=document.querySelector('[aria-controls="'+k+'"]').closest('.hero'),vp=hero&&hero.querySelector('.vpanel');
    if(!vp){back();return}
    var sl=document.querySelector('#'+k+' .hm-sl')||vp.querySelector('.hm-sl[data-k="'+k+'"]');
    if(moved&&moved!==sl)back();
    cvp=vp;
    if(!moved&&sl){home=sl.parentNode;sl.setAttribute('data-k',k);vp.appendChild(sl);moved=sl}
    vp.classList.add('on');lay();if(window.__vbPlace)window.__vbPlace();
  }
  document.querySelectorAll('.hm-row').forEach(function(b){b.addEventListener('click',function(){setTimeout(sync,0)})});
  window.addEventListener('resize',function(){sync();lay()});
  if(mq.addEventListener)mq.addEventListener('change',sync);
})();

/* 비용 계산기: 항목을 누르면 고르는 칸이 펼쳐짐 (한 번에 하나), 고르면 자동으로 접힘 */
(function(){
  var qs=[].slice.call(document.querySelectorAll('#calc .cq'));if(!qs.length)return;
  function set(c,o){c.classList.toggle('open',o);c.querySelector('.cq-h').setAttribute('aria-expanded',o)}
  qs.forEach(function(c){
    c.querySelector('.cq-h').addEventListener('click',function(){var o=!c.classList.contains('open');qs.forEach(function(x){set(x,false)});set(c,o)});
    c.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){
      setTimeout(function(){var n=c.querySelector('#cWellN');if(n&&!n.hidden&&b.parentNode.id==='cWell')return;set(c,false)},350)})});
  });
})();

/* 2페이지 글 박스 폭 = 첫 화면 글 박스 폭 (크기·위치를 똑같이) */
(function(){
  var a=document.querySelector('#top .hero-glass'),bs=document.querySelectorAll('.hero2 .hero-glass');if(!a||!bs.length)return;
  function fit(){if(document.getElementById('top').classList.contains('hm-on'))return;[].forEach.call(bs,function(b){b.style.setProperty('--w',a.offsetWidth+'px')})}
  fit();window.addEventListener('resize',fit);window.addEventListener('load',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();

/* 휴대폰 브라우저가 예전에 저장해 둔 페이지를 보여주면, 최신판인지 확인하고 한 번만 새로고침 */
(function(){try{
  var m=document.querySelector('meta[name="vl-build"]');if(!m||!window.fetch)return;var cur=m.content,k='vl-build-reload';
  fetch(location.pathname+'?nc='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.text():''}).then(function(t){
    var x=t.match(/name="vl-build" content="([a-f0-9]+)"/);if(!x||x[1]===cur)return;
    if(sessionStorage.getItem(k)===x[1])return;sessionStorage.setItem(k,x[1]);location.reload();
  }).catch(function(){});
}catch(e){}})();

// 휴대폰: 뒤로 가기를 두 번 눌러야 홈페이지를 나감
(function(){
  if(!window.matchMedia||!matchMedia('(pointer:coarse)').matches)return;
  var armed=false,last=0,toast=null,tt=null;
  // 기록 한 칸은 '실제로 화면을 누른 순간'에만 넣음. 스크롤만 하다 손을 뗀 순간(누른 것으로 치지 않음)에 넣으면
  // 크롬·삼성 인터넷이 그 칸을 건너뛰어 뒤로 가기 한 번에 바로 나가 버리고, 그 뒤로는 다시 막을 수도 없게 됨
  function arm(e){if(armed)return;
    var u=navigator.userActivation;
    if(u){if(!u.isActive)return}else if(e&&e.type==='touchend')return;
    if(history.state&&history.state.vlg)return;
    armed=true;try{history.pushState({vlg:'guard'},'')}catch(_){armed=false}}
  ['pointerup','touchend','mousedown','click','keydown'].forEach(function(ev){window.addEventListener(ev,arm,{capture:true,passive:true})});
  function say(t){if(!toast){toast=document.createElement('div');toast.className='bk-toast';toast.setAttribute('role','status');document.body.appendChild(toast)}
    toast.textContent=t;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2400)}
  window.addEventListener('popstate',function(e){
    if(!armed)return;
    // 상세 화면(계산기·사진 크게 보기·펼친 메뉴 등)을 닫는 뒤로 가기에는 안내를 띄우지 않음.
    // 브라우저가 기록 한 칸을 건너뛰어 맨 처음 칸까지 내려온 경우에는 조용히 한 칸만 다시 채움
    if(window.__vlgT&&Date.now()-window.__vlgT<400){if(!(e.state&&e.state.vlg)&&!location.hash)armed=false;return}
    if((e.state&&e.state.vlg)||location.hash)return;
    if(document.body.classList.contains('sec-on')||document.body.classList.contains('hm-open')||document.querySelector('.lb.on,.nav.on'))return;
    var now=Date.now();
    // 안내만 띄우고 맨 처음 칸에 그대로 머묾 → 한 번 더 누르면 나감.
    // (누른 동작 없이 칸을 다시 넣으면 브라우저가 건너뛰는 칸이 되므로, 다음에 화면을 누를 때 다시 채움)
    last=now;armed=false;say('뒤로 가기를 한 번 더 누르면 홈페이지를 나가요');
  });
  window.addEventListener('pageshow',function(e){if(e.persisted){armed=false;last=0}});
})();

// 2페이지 배경 영상: 처음 볼 때 한 번만 재생하고 마지막 장면에서 정지 화면으로 멈춤 (반복 재생 없음)
(function(){
  var v=document.getElementById('spVid'),sec=document.getElementById('spaces');if(!v||!sec)return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var on=false,done=false;
  var big=Math.max(screen.width,screen.height)*(window.devicePixelRatio||1)>=2560&&window.innerWidth>=1100;
  function load(){if(v.src)return;v.src=big?'media/spaces-4k.mp4':'media/spaces-d.mp4';v.load()}
  function play(){if(on&&!done){var p=v.play();if(p&&p.catch)p.catch(function(){})}}
  v.addEventListener('canplay',play,{once:true});
  v.addEventListener('ended',function(){done=true;v.pause()});
  if('IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)load()})},{rootMargin:'400px 0px'}).observe(sec);
    new IntersectionObserver(function(es){es.forEach(function(e){on=e.isIntersecting;if(on){load();play()}else if(!done)v.pause()})},{threshold:.5}).observe(sec);
  }else{on=true;load()}
})();

/* 대표 사진을 누르면 아래 사진 펼쳐보기 (세대 내부·커뮤니티 시설) */
(function(){[].forEach.call(document.querySelectorAll('.ucover'),function(c){var m=document.getElementById(c.getAttribute('aria-controls')),t=c.querySelector('.ucover-t');if(!m)return;
  c.addEventListener('click',function(){var o=!m.classList.contains('open');m.classList.toggle('open',o);c.setAttribute('aria-expanded',o);
    if(t)t.textContent=o?'접기':'펼쳐보기';
    if(o)setTimeout(function(){try{m.scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}},350)})});
})();

/* 1~3페이지 아래 구역은 숨김. 메뉴·버튼으로 찾아갈 때만 그 구역을 펼쳐서 보여 줌.
   들어갈 때 뒤로 가기 한 칸을 기록해 두고, 뒤로 가면 구역을 다시 접고 보던 메뉴 화면으로 돌아감 */
(function(){var on=false,ret=0;
  function secs(){return Array.prototype.slice.call(document.querySelectorAll('main>section.show:not(.hero)'))}
  var bk=document.createElement('button');bk.type='button';bk.className='sec-back';bk.innerHTML='<span aria-hidden="true">←</span> 뒤로가기';document.body.appendChild(bk);
  bk.addEventListener('click',function(){if(!on)return;if(window.__cvBack&&window.__cvBack()){VLG.release();return}shut();VLG.release()});
  function enter(){if(on)return;on=true;ret=window.scrollY;document.body.classList.add('sec-on');VLG.open('sec');setTimeout(function(){try{window.dispatchEvent(new Event('scroll'))}catch(e){}},120);setTimeout(function(){try{window.dispatchEvent(new Event('scroll'))}catch(e){}},600)}
  window.__secOpen=enter;window.__secIs=function(){return on};
  VLG.reg('sec',function(){return on},shut);
  function shut(){on=false;document.body.classList.remove('sec-on');setTimeout(function(){try{window.dispatchEvent(new Event('scroll'))}catch(e){}},120);if(window.__cvReset)window.__cvReset();
    var x=document.getElementById('onlyX'),c=document.getElementById('calc');if(x&&c&&c.classList.contains('only'))x.click();
    secs().forEach(function(s){s.classList.remove('show')});
    var v=document.querySelector('.veil');if(v)v.classList.remove('on');
    window.scrollTo(0,ret);setTimeout(function(){window.scrollTo(0,ret)},60)}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
    var id=a.getAttribute('href').slice(1);if(!id)return;var s=document.getElementById(id);if(!s)return;
    var sec=s.closest('main>section');if(sec&&!sec.classList.contains('hero')){enter();
      // 서비스 세부 페이지는 한 번에 하나만 보이게 (탭으로 넘길 때 앞의 것이 쌓이지 않도록)
      if(sec.classList.contains('svc')||document.querySelector('main>section.svc.show'))secs().forEach(function(x){if(x!==sec)x.classList.remove('show')});
      sec.classList.add('show')}},true);
  // 주소 뒤 #이름으로 들어오면 해당 화면을 바로 연다 (옛 주소 이전용)
  var h='';try{h=decodeURIComponent(location.hash.slice(1))}catch(_){}
  var s=h&&document.getElementById(h);
  if(s){try{history.replaceState(null,'',location.pathname+location.search)}catch(_){}
    if(/^hm\d+$/.test(h)){var rw=document.querySelector('.hm-row[aria-controls="'+h+'"]');if(rw)setTimeout(function(){if(rw.getAttribute('aria-expanded')!=='true')rw.click()},900)}
    else{var sec=s.closest('main>section');if(sec&&!sec.classList.contains('hero'))setTimeout(function(){var a=document.createElement('a');a.href='#'+h;a.style.display='none';a.addEventListener('click',function(e){e.preventDefault()});document.body.appendChild(a);a.click();document.body.removeChild(a)},60)}}
})();

/* 상단 메뉴표: 누르면 해당 페이지로 가면서 그 메뉴 줄을 펼침 */
(function(){document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-hm]');if(!a)return;
  var r=document.querySelector('.hm-row[aria-controls="'+a.getAttribute('data-hm')+'"]');
  if(r&&r.getAttribute('aria-expanded')!=='true')r.click();
  var h=r&&r.closest('.hero');if(h)[700,1100].forEach(function(ms){setTimeout(function(){var y=h.id==='top'?0:h.offsetTop;if(Math.abs(window.scrollY-y)<60&&window.scrollY!==y)window.scrollTo(0,y)},ms)})},true)})();

/* 방문 예약 폼: 확인 → 구글 앱스 스크립트 웹앱으로 전송 (주소·메일은 웹앱 쪽에만 있음) */
(function(){var f=document.getElementById('vrForm');if(!f)return;
  var URL_='https://script.google.com/macros/s/AKfycbxMDlRB4PNLtyFxepKD2jPlbIzJ8m4BGzJbm7BemIs6In_9erInn_JxeQkNzqC5BoBAGg/exec';
  var $=function(i){return document.getElementById(i)},ph=$('vrPhone'),dt=$('vrDate'),tm=$('vrTime'),go=$('vrGo'),fail=$('vrFail'),done=$('vrDone'),busy=false;
  function p2(n){return (n<10?'0':'')+n}
  function tomorrow(){var d=new Date();d.setDate(d.getDate()+1);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())}
  dt.min=tomorrow();
  var ml=$('vrMeal'),mn=$('vrMealN');
  function times(){var keep=tm.value,L=[],m;if(ml&&ml.checked)L=['16:00','17:00'];else for(m=600;m<=1080;m+=30)L.push(p2(Math.floor(m/60))+':'+p2(m%60));
    while(tm.options.length>1)tm.remove(1);
    L.forEach(function(v){var o=document.createElement('option');o.value=v;o.textContent=(ml&&ml.checked)?(v==='16:00'?'오후 4시 (16:00)':'오후 5시 (17:00)'):v;tm.appendChild(o)});
    tm.value=L.indexOf(keep)>-1?keep:'';if(mn)mn.hidden=!(ml&&ml.checked)}
  times();if(ml)ml.addEventListener('change',times);
  ph.addEventListener('input',function(){var d=window.VLtel(ph.value);
    ph.value=d.length<4?d:d.length<8?d.slice(0,3)+'-'+d.slice(3):d.length<11?d.slice(0,3)+'-'+d.slice(3,6)+'-'+d.slice(6):d.slice(0,3)+'-'+d.slice(3,7)+'-'+d.slice(7)});
  function mark(box,bad){var e=box.querySelector('.vr-e');box.classList.toggle('bad',bad);if(e)e.hidden=!bad;return bad}
  function vals(n){return Array.prototype.slice.call(f.querySelectorAll('[name="'+n+'"]:checked')).map(function(x){return x.value})}
  function check(){var first=null;
    function t(box,bad){if(mark(box,bad)&&!first)first=box}
    ['vrName'].forEach(function(i){var el=$(i);t(el.closest('.vr-q'),!el.value.trim())});
    t(ph.closest('.vr-q'),!/^01[016789]-\d{3,4}-\d{4}$/.test(ph.value));
    var dbad=!!dt.value&&dt.value<tomorrow();if(dbad){var md=f.querySelector('.vr-more');if(md)md.open=true}t(dt.closest('.vr-q'),dbad);
    t($('vrAgree'),!vals('agree').length);
    return first}
  f.addEventListener('input',function(e){var b=e.target.closest('.vr-q');if(b&&b.classList.contains('bad'))mark(b,false)});
  f.addEventListener('change',function(e){var b=e.target.closest('.vr-q');if(b&&b.classList.contains('bad'))mark(b,false)});
  f.addEventListener('submit',function(e){e.preventDefault();if(busy)return;fail.hidden=true;
    var bad=check();if(bad){try{bad.scrollIntoView({behavior:'smooth',block:'center'})}catch(_){bad.scrollIntoView()}var x=bad.querySelector('input,select,textarea');if(x)try{x.focus({preventScroll:true})}catch(_){}return}
    var b=new URLSearchParams();
    b.append('name',$('vrName').value.trim());b.append('phone',ph.value);b.append('people',vals('people').join(', '));b.append('residence',$('vrRes').value.trim());
    b.append('plan',vals('plan')[0]||'');b.append('types',vals('types').join(', '));b.append('visitDate',dt.value);b.append('visitTime',tm.value);
    var meal=!!(ml&&ml.checked),msg=$('vrMsg').value.trim();b.append('meal',meal?'식사 체험 신청':'');b.append('message',(meal?'[식사 체험 신청] ':'')+msg);b.append('agree','동의합니다');b.append('page',location.href);b.append('website',f.elements.website.value);
    busy=true;go.disabled=true;go.textContent='접수하는 중입니다…';
    fetch(URL_,{method:'POST',body:b}).then(function(r){return r.json()}).then(function(j){if(!j||j.result!=='ok')throw 0;
      if(window.VLconv)window.VLconv('lead');
      f.hidden=true;done.hidden=false;try{done.scrollIntoView({block:'center'});done.focus({preventScroll:true})}catch(_){}
    }).catch(function(){fail.hidden=false;try{fail.scrollIntoView({behavior:'smooth',block:'center'})}catch(_){}
    }).then(function(){busy=false;go.disabled=false;go.textContent='상담 신청하기'});
  });
})();

/* 서비스 세부 페이지 사진 넘겨보기 */
(function(){Array.prototype.slice.call(document.querySelectorAll('.sv-sl')).forEach(function(sl){
  var tr=sl.querySelector('.sv-tr'),n=tr.children.length,ct=sl.querySelector('.sv-ct b');if(n<2)return;
  function cur(){return Math.round(tr.scrollLeft/(tr.clientWidth||1))}
  function go(i){i=(i+n)%n;tr.scrollTo({left:i*tr.clientWidth,behavior:'smooth'})}
  sl.querySelector('.pv').addEventListener('click',function(){go(cur()-1)});
  sl.querySelector('.nx').addEventListener('click',function(){go(cur()+1)});
  tr.addEventListener('scroll',function(){if(ct)ct.textContent=cur()+1},{passive:true});
})})();

/* 서비스 세부 페이지(밝은 바탕)의 본문 위에 있을 때 우측 버튼·뒤로가기 버튼을 밝은 바탕용으로 */
(function(){var tk=false;
  function upd(){tk=false;var s=document.querySelector('main>section.svc.show,main>section.vrl.show,main>section.cl.show'),on=false;
    if(s){var y=window.innerHeight-170,r=s.getBoundingClientRect(),he=s.querySelector('.sv-hero,.vr-full'),h=he?he.getBoundingClientRect():{bottom:-1};on=r.top<y&&r.bottom>y&&h.bottom<y}
    document.body.classList.toggle('on-light',on);document.body.classList.toggle('svc-on',!!s)}
  function q(){if(!tk){tk=true;requestAnimationFrame(upd)}}
  window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);
  document.addEventListener('click',function(){[60,500,1100].forEach(function(ms){setTimeout(upd,ms)})},true);
  window.addEventListener('popstate',function(){setTimeout(upd,120)});
})();
/* 우측 버튼을 2·3페이지에도 하나씩 두어, 페이지를 넘길 때 화면과 함께 움직이게 */
(function(){var o=document.querySelectorAll('#top>.orbit');['spaces','guide'].forEach(function(id){var h=document.getElementById(id);if(!h)return;
  for(var i=0;i<o.length;i++)(function(src){var c=src.cloneNode(true);h.appendChild(c);
    // 복제한 버튼도 원래 버튼과 똑같이 동작하게 (페이지 안 이동 버튼만)
    if((c.getAttribute('href')||'').charAt(0)==='#')c.addEventListener('click',function(e){e.preventDefault();src.click()})})(o[i])})})();

/* 1페이지 메뉴 전환: 공간 메뉴(기본) ↔ 르웨스트 소식 메뉴(소식 항목이 열려 있는 동안) */
(function(){var top=document.getElementById('top');if(!top)return;
  var NW=['hm1','hm2','hm3','hm4'],SP=['hm5','hm6','hm13','hm14'];
  function ex(k){var r=document.querySelector('.hm-row[aria-controls="'+k+'"]');return !!r&&r.getAttribute('aria-expanded')==='true'}
  function sync(){top.classList.toggle('news-on',NW.some(ex));top.classList.toggle('hero2',SP.some(ex))}
  if(window.MutationObserver){var mo=new MutationObserver(sync);NW.concat(SP).forEach(function(k){var r=document.querySelector('.hm-row[aria-controls="'+k+'"]');if(r)mo.observe(r,{attributes:true,attributeFilter:['aria-expanded']})})}
  sync();
})();
/* 르웨스트 소식 패널: 상단 가운데 버튼을 누르면 4개 메뉴가 열림 */
(function(){var p=document.getElementById('nwp'),b=document.querySelector('.vlet');if(!p||!b)return;
  function isOn(){return p.classList.contains('on')}
  function show(){p.classList.add('on');p.setAttribute('aria-hidden','false');b.setAttribute('aria-expanded','true');VLG.open('nw');var f=p.querySelector('ol button');if(f)try{f.focus({preventScroll:true})}catch(e){}}
  function hide(){var was=isOn();p.classList.remove('on');p.setAttribute('aria-hidden','true');b.setAttribute('aria-expanded','false');if(was)VLG.release()}
  VLG.reg('nw',isOn,hide);
  b.addEventListener('click',function(){if(isOn())hide();else show()});
  p.addEventListener('click',function(e){
    var it=e.target.closest('[data-nw]');
    if(it){var k=it.getAttribute('data-nw');hide();
      setTimeout(function(){var r=document.querySelector('.hm-row[aria-controls="'+k+'"]');if(!r)return;
        if(window.scrollY>2)window.scrollTo(0,0);
        if(r.getAttribute('aria-expanded')!=='true')r.click()},380);return}
    if(e.target===p||e.target.closest('.nwp-x'))hide()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&isOn())hide()});
})();

/* 계산기 '이 조건으로 상담 신청' → 방문 예약 폼 (고른 조건을 미리 채움, 뒤로 가면 계산기로) */
(function(){var btn=document.querySelector('.calc-visit'),calc=document.getElementById('calc'),vis=document.getElementById('visit');if(!btn||!calc||!vis)return;
  var on=false,y0=0;
  function fill(){
    var ft=(document.getElementById('fType')||{}).textContent||'',m=/^(\d+)타입/.exec(ft),tp=m?m[1]:'';
    var two=!!document.querySelector('#cPpl button[data-v="2"][aria-pressed="true"]');
    var adds=[].map.call(document.querySelectorAll('#cAdd button[aria-pressed="true"] .nm'),function(n){return n.firstChild?n.firstChild.textContent.trim():''}).filter(Boolean);
    var tot=(document.getElementById('tMonth')||{}).textContent||'';
    [].forEach.call(vis.querySelectorAll('input[name="types"]'),function(c){c.checked=!!tp&&c.value.indexOf(tp+'타입')===0});
    var pe=document.querySelector('#vrPeople input[value="'+(two?'2인':'1인')+'"]');if(pe)pe.checked=true;
    var line='[생활비 계산기] '+(tp?tp+'타입':'')+' · '+(two?'2인':'1인')+' · 추가: '+(adds.length?adds.join(', '):'없음')+' · 한 달 예상 생활비 '+tot+'만원';
    var ms=document.getElementById('vrMsg');if(ms){var rest=ms.value.split('\n').filter(function(l){return l.indexOf('[생활비 계산기]')!==0}).join('\n').replace(/^\n+/,'');ms.value=line+(rest?'\n'+rest:'')}
    [].forEach.call(vis.querySelectorAll('.vr-e'),function(e){e.hidden=true});
  }
  function top(el){return el.getBoundingClientRect().top+window.scrollY}
  function back(){if(!on)return false;on=false;vis.classList.remove('show');calc.classList.add('show');window.scrollTo(0,y0);setTimeout(function(){window.scrollTo(0,y0)},60);return true}
  window.__cvBack=back;window.__cvReset=function(){on=false};
  VLG.reg('cv',function(){return on},back);
  btn.addEventListener('click',function(){if(on)return;if(window.__secOpen)window.__secOpen();
    y0=window.scrollY;fill();on=true;calc.classList.remove('show');vis.classList.add('show');
    window.scrollTo(0,top(vis));setTimeout(function(){window.scrollTo(0,top(vis))},60);VLG.open('cv')});
})();

/* 오시는 길 약도 위 표시: VL르웨스트 핀, 지하철 출구, 걸어오는 길 (약도와 같은 좌표 1600×1200) */
(function(){
  var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches,N=0;
  function svg(){var u='mo'+(++N),an=!RM;
    function route(id,d,col,cas,dur){
      var s='<path d="'+d+'" fill="none" stroke="'+cas+'" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" opacity=".92"/>'+
        '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="22 18" opacity="'+(an?'.3':'1')+'"/>';
      if(an)s+='<mask id="'+u+id+'m" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1200"><path d="'+d+'" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100 100" stroke-dashoffset="100"><animate attributeName="stroke-dashoffset" values="100;0;0" keyTimes="0;0.85;1" dur="'+dur+'s" repeatCount="indefinite"/></path></mask>'+
        '<g mask="url(#'+u+id+'m)"><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="22 18"/></g>';
      return s}
    function walker(d,col,dur){if(!an)return '';
      return '<g><animateMotion dur="'+dur+'s" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.85;1" calcMode="linear" path="'+d+'"/>'+
        '<circle r="27" fill="'+col+'" stroke="#fff" stroke-width="5"/><circle cy="-12" r="5.5" fill="#fff"/>'+
        '<path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M0 -5V5M-8 0L0 -3L8 1"/>'+
        '<path fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M0 5L-7 15M0 5L7 15"><animate attributeName="d" values="M0 5L-7 15M0 5L7 15;M0 5L-1 16M0 5L2 16;M0 5L-7 15M0 5L7 15" dur=".7s" repeatCount="indefinite"/></path></g>'}
    function pulse(x,y,col,r0,r1,dur,w){if(!an)return '';
      return '<circle cx="'+x+'" cy="'+y+'" r="'+r0+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"><animate attributeName="r" values="'+r0+';'+r1+'" dur="'+dur+'s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="'+dur+'s" repeatCount="indefinite"/></circle>'}
    function exit(x,y,col){return pulse(x,y,col,14,40,2.2,5)+'<circle cx="'+x+'" cy="'+y+'" r="15" fill="'+col+'" stroke="#fff" stroke-width="5"/><circle cx="'+x+'" cy="'+y+'" r="5" fill="#fff"/>'}
    var BL='#1f86cc',GD='#c9a04e',PU='#7a4fa6',R1='M1116 301L1004 548L890 676',R2='M883 1062V745H734V724';
    return '<svg class="map-ov" viewBox="0 0 1600 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">'+
      route('a',R1,BL,GD,5.6)+route('b',R2,PU,'#fff',4.6)+
      exit(1116,301,BL)+exit(883,1062,PU)+
      // 라벨
      '<g font-weight="700" text-anchor="middle">'+
      '<rect x="1186" y="436" width="400" height="110" rx="14" fill="#fff" stroke="'+BL+'" stroke-width="4"/><rect x="1186" y="436" width="400" height="12" rx="6" fill="'+GD+'"/>'+
      '<text x="1386" y="490" font-size="38" fill="#1c1a17">마곡나루역 5번 출구</text><text x="1386" y="530" font-size="33" fill="'+BL+'">도보 약 4분</text>'+
      '<rect x="905" y="812" width="552" height="68" rx="14" fill="#fff" stroke="'+PU+'" stroke-width="4"/>'+
      '<text x="1181" y="859" font-size="37" fill="#1c1a17">마곡역 2번 출구 · <tspan fill="'+PU+'">도보 약 3분</tspan></text>'+
      '<rect x="34" y="894" width="540" height="66" rx="33" fill="#1c1a17" stroke="#e2bf78" stroke-width="3"/>'+
      '<text x="304" y="939" font-size="33" fill="#f1dfb4">지하 2층 공공보행통로로도 연결</text>'+
      '</g>'+
      walker(R1,BL,5.6)+walker(R2,PU,4.6)+
      // VL르웨스트 핀 + 말풍선
      pulse(742,600,GD,18,80,2.4,7)+(an?'<circle cx="742" cy="600" r="18" fill="none" stroke="'+GD+'" stroke-width="7" opacity="0"><animate attributeName="r" values="18;80" dur="2.4s" begin="1.2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="2.4s" begin="1.2s" repeatCount="indefinite"/></circle>':'')+
      '<path d="M742 600C742 600 706 556 706 530a36 36 0 1 1 72 0C778 556 742 600 742 600Z" fill="'+GD+'" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><circle cx="742" cy="530" r="13" fill="#fff"/>'+
      '<g text-anchor="middle"><path d="M728 480L742 494L756 480Z" fill="#1c1a17"/><rect x="566" y="376" width="352" height="106" rx="14" fill="#1c1a17" stroke="#e2bf78" stroke-width="3"/>'+
      '<text x="742" y="423" font-size="40" font-weight="700" fill="#fff">VL르웨스트</text><text x="742" y="464" font-size="32" fill="#f1dfb4">마곡중앙3로 16</text></g>'+
      '</svg>'}
  // 메뉴 안 약도
  [].forEach.call(document.querySelectorAll('.hm-sl-v img[src*="yakdo-vl"]'),function(im){im.insertAdjacentHTML('afterend',svg())});
  // 오시는 길 페이지 약도 (v186: 지하철 도보 모션 다시 표시)
  [].forEach.call(document.querySelectorAll('.pg-map img[src*="yakdo-vl"]'),function(im){im.insertAdjacentHTML('afterend',svg().replace('xMidYMid slice','xMidYMid meet'))});
  // 크게 보기 화면
  var lb=document.querySelector('.lb'),im=lb&&lb.querySelector('img');if(!lb||!im)return;
  var box=document.createElement('div');box.className='lb-map';box.hidden=true;lb.appendChild(box);var has=false;
  function sync(){var isMap=(im.getAttribute('src')||'').indexOf('yakdo-vl')>-1&&lb.classList.contains('on');
    if(!isMap){if(has){box.innerHTML='';has=false}box.hidden=true;return}
    if(!has){box.innerHTML=svg().replace('xMidYMid slice','xMidYMid meet');has=true}
    box.hidden=false;box.style.left=im.offsetLeft+'px';box.style.top=im.offsetTop+'px';box.style.width=im.offsetWidth+'px';box.style.height=im.offsetHeight+'px';
    box.style.transform=im.style.transform;box.classList.toggle('sw',im.classList.contains('sw'))}
  if(window.MutationObserver){new MutationObserver(sync).observe(im,{attributes:true,attributeFilter:['src','style','class']});new MutationObserver(sync).observe(lb,{attributes:true,attributeFilter:['class']})}
  im.addEventListener('load',sync);window.addEventListener('resize',sync);
})();

/* 르웨스트 소식이 열려 있을 때: 뒤로 가기·영상 닫기·ESC·뒤로가기 버튼 어느 쪽이든 소식을 닫고 메인 메뉴로 */
(function(){var top=document.getElementById('top'),bn=document.querySelector('.vbanner');if(!top)return;
  var NW=['hm1','hm2','hm3','hm4'];
  function row(){for(var i=0;i<NW.length;i++){var r=document.querySelector('.hm-row[aria-controls="'+NW[i]+'"]');if(r&&r.getAttribute('aria-expanded')==='true')return r}return null}
  function home(){var r=row();if(r)r.click()}
  var bk=document.createElement('button');bk.type='button';bk.className='sec-back nw-back';bk.innerHTML='<span aria-hidden="true">←</span> 뒤로가기';document.body.appendChild(bk);
  bk.addEventListener('click',home);
  var hb=document.querySelector('.nw-home');if(hb)hb.addEventListener('click',home);
  function mode(){document.body.classList.toggle('nw-on',!!row())}
  if(window.MutationObserver){var mo=new MutationObserver(mode);NW.forEach(function(k){var r=document.querySelector('.hm-row[aria-controls="'+k+'"]');if(r)mo.observe(r,{attributes:true,attributeFilter:['aria-expanded']})});
    // 영상 창이 닫혔는데(× 또는 뒤로 가기) 소식 항목이 그대로면 함께 닫음. 다른 소식 항목으로 넘어가는 중이면 영상이 곧 다시 열리므로 그대로 둠
    if(bn){var was=bn.classList.contains('on'),xAt=0,vx=bn.querySelector('.vb-x');
      if(vx)vx.addEventListener('click',function(){xAt=Date.now()},true);
      new MutationObserver(function(){var now=bn.classList.contains('on');
      if(was&&!now){var keep=Date.now()-xAt<700&&window.matchMedia('(max-width:900px)').matches; // 휴대폰에서 ×를 눌렀으면 영상만 닫고 소식 내용은 남김
        if(!keep)setTimeout(function(){var lb=document.querySelector('.lb');if(!bn.classList.contains('on')&&row()&&!(lb&&lb.classList.contains('on')))home()},120)}
      was=now}).observe(bn,{attributes:true,attributeFilter:['class']})}}
  document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var lb=document.querySelector('.lb'),np=document.getElementById('nwp'),nv=document.getElementById('nav');
    if((lb&&lb.classList.contains('on'))||(np&&np.classList.contains('on'))||(nv&&nv.classList.contains('on')))return;home()});
  mode();
})();

/* ESC = 뒤로 가기 한 단계 (메인 화면에서는 아무 일도 없음). 입력 중이어도 동작하고 입력 내용은 그대로 둠 */
(function(){var last=0;
  document.addEventListener('keydown',function(e){if(e.key!=='Escape'&&e.key!=='Esc')return;
    if(e.repeat){e.preventDefault();e.stopImmediatePropagation();return}
    if(window.VLG&&VLG.depth&&VLG.depth()>0){e.preventDefault();e.stopImmediatePropagation();
      var n=Date.now();if(n-last<250)return;last=n;history.back();return}
    var r=document.querySelector('.hm-row[aria-expanded="true"]');
    if(r){e.preventDefault();e.stopImmediatePropagation();r.click()}
  },true);
})();

/* 하단 "개인정보 처리방침" 작은 창 */
(function(){var d=document.getElementById('pvd'),b=document.querySelector('.ft-pvb');if(!d||!b)return;
  var box=d.querySelector('.pvd-b'),src=document.querySelector('.vr-pv'),x=d.querySelector('.pvd-x');
  if(src&&box)box.appendChild(src.cloneNode(true));
  function isOn(){return d.classList.contains('on')}
  function show(){d.hidden=false;d.offsetWidth;d.classList.add('on');if(window.VLG)VLG.open('pv');if(x)x.focus()}
  function hide(){if(!isOn())return;d.classList.remove('on');setTimeout(function(){if(!isOn())d.hidden=true},260);if(window.VLG)VLG.release();try{b.focus({preventScroll:true})}catch(e){}}
  if(window.VLG)VLG.reg('pv',isOn,hide);
  b.addEventListener('click',show);
  d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.pvd-x'))hide()});
})();

/* 첫 페이지 메뉴의 바로가기 항목(입주 상담팀장)은 다른 항목과 같은 줄 모양으로 */
(function(){var l=document.querySelectorAll('.hm-lk');for(var i=0;i<l.length;i++)l[i].classList.add('hm-row')})();

/* 휴대폰 상단 왼쪽 VL 로고: 누르면 첫 화면으로 */
(function(){var l=document.querySelector('.hd-logo');if(!l)return;
  // 열려 있는 화면을 뒤로 가기와 같은 방식으로 하나씩 닫고 첫 화면 맨 위로
  function home(n){if(window.VLG&&VLG.depth&&VLG.depth()>0&&n<10){history.back();setTimeout(function(){home(n+1)},200);return}
    var r=document.querySelector('.hm-row[aria-expanded="true"]');if(r)r.click();
    window.scrollTo(0,0);setTimeout(function(){window.scrollTo(0,0)},120)}
  // VL 로고 = 뒤로가기: 열린 화면이 있으면 한 단계 뒤로, 없으면 첫 화면 맨 위로
  l.addEventListener('click',function(){var pc=window.matchMedia&&window.matchMedia('(min-width:901px)').matches;
    // PC: 열린 화면을 모두 닫고 첫 메인 화면 맨 위로 / 휴대폰: 한 단계 뒤로
    if(!pc&&window.VLG&&VLG.depth&&VLG.depth()>0){history.back();return}home(0)});
  l.setAttribute('aria-label','뒤로 가기 · 첫 화면으로')})();

/* 사진·글 저장·복사 막기: 오른쪽 버튼·길게 누르기 메뉴, 복사·잘라내기, 끌어서 가져가기, 저장·인쇄·소스 보기 단축키. 입력칸 안에서는 평소대로 */
(function(){
  function fld(t){return !!(t&&t.closest&&t.closest('input,textarea,select,[contenteditable]'))}
  document.addEventListener('contextmenu',function(e){if(!fld(e.target))e.preventDefault()});
  ['copy','cut'].forEach(function(n){document.addEventListener(n,function(e){if(!fld(e.target))e.preventDefault()})});
  document.addEventListener('dragstart',function(e){if(!fld(e.target))e.preventDefault()});
  document.addEventListener('selectstart',function(e){if(!fld(e.target))e.preventDefault()});
  document.addEventListener('keydown',function(e){if(!(e.ctrlKey||e.metaKey))return;var k=(e.key||'').toLowerCase();
    if(k==='s'||k==='u'||k==='p'||((k==='c'||k==='x'||k==='a')&&!fld(e.target)))e.preventDefault()});
})();

/* 2페이지 입주민 일상: 영상 재생 버튼, 메뉴에서 바로 가기, 슬라이드 앨범 */
(function(){var sec=document.getElementById('album');if(!sec)return;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  // 영상
  var vid=document.getElementById('lfVid'),held=false;
  if(vid){vid.muted=true;vid.addEventListener('contextmenu',function(e){e.preventDefault()});
    vid.addEventListener('click',function(){if(vid.paused){held=false;var p=vid.play();if(p&&p.catch)p.catch(function(){})}else{held=true;vid.pause()}});
    if(reduce){vid.controls=true}
    else if('IntersectionObserver' in window){new IntersectionObserver(function(en){var on=en[0].isIntersecting&&en[0].intersectionRatio>=.35;
      if(on&&!held&&v.hidden){var p=vid.play();if(p&&p.catch)p.catch(function(){})}else if(!on&&!vid.paused)vid.pause()},{threshold:[0,.35,.6]}).observe(vid)}}
  // 앨범: 큰 대표 사진(테두리·유리·줌 효과) + 아래 작은 사진 2장만 가로 자동 슬라이드
  var FR=[];
  Array.prototype.forEach.call(sec.querySelectorAll('.lf-al'),function(al,k){
    var fr=al.querySelector('.lf-fr'),segs=fr.querySelector('.lf-gl').children,R=segs.length,tm=null,t2=null,vis=false,DUR=3600+k*210;
    fr.style.setProperty('--dur',DUR+'ms');
    var M=Array.prototype.map.call(al.querySelectorAll('.lf-mi'),function(b){var tk=b.querySelector('.lf-tk'),m={b:b,tk:tk,base:+b.getAttribute('data-base')||0,pos:0};
      if(R>1)tk.appendChild(tk.children[0].cloneNode(true));return m});
    function load(m,j){var c=m.tk.children[j%(R+1)],im=c&&c.querySelector('img');if(im&&!im.getAttribute('src')&&im.getAttribute('data-src'))im.src=im.getAttribute('data-src')}
    function set(m){m.tk.style.transform='translateX('+(-m.pos*100)+'%)';m.b.setAttribute('data-i',((m.pos%R)+m.base)%R+1)}
    function step(m){if(R<2)return;load(m,m.pos+1);load(m,m.pos+2);m.pos++;set(m);
      if(m.pos>=R)setTimeout(function(){if(m.pos<R)return;m.tk.classList.add('nt');m.pos=0;set(m);void m.tk.offsetWidth;m.tk.classList.remove('nt')},1000)}
    function paint(){var i=M[0]?M[0].pos%R:0;for(var j=0;j<R;j++){segs[j].classList.remove('on');segs[j].classList.toggle('dn',j<i)}
      void fr.offsetWidth;if(vis&&!reduce&&R>1)segs[i].classList.add('on');else segs[i].classList.add('dn')}
    function tick(){step(M[0]);paint();fr.classList.remove('sw');void fr.offsetWidth;fr.classList.add('sw');
      clearTimeout(t2);t2=setTimeout(function(){if(tm)step(M[1])},DUR/2)}
    function run(){clearInterval(tm);clearTimeout(t2);tm=null;if(vis&&!reduce&&v.hidden&&R>1)tm=setInterval(tick,DUR);al.classList.toggle('go',!!tm)}
    if('IntersectionObserver' in window){new IntersectionObserver(function(en){vis=en[0].isIntersecting;
      if(vis){fr.classList.add('in');al.classList.add('in');setTimeout(function(){if(!reduce)fr.classList.add('fl')},1400);paint()}run()},{threshold:.12}).observe(al)}
    else{vis=true;fr.classList.add('in');al.classList.add('in')}
    paint();FR.push({run:run})});
  function runAll(){FR.forEach(function(f){f.run()})}
  // 메뉴 → 2페이지
  function goAlbum(){var y=sec.getBoundingClientRect().top+window.scrollY;window.scrollTo({top:y,behavior:reduce?'auto':'smooth'})}
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-lf]');if(!a)return;e.preventDefault();
    var nav=document.querySelector('.nav.on');
    if(nav){var x=nav.querySelector('.x');if(x)x.click();setTimeout(function(){if(window.__secIs&&window.__secIs()){history.back();setTimeout(goAlbum,450)}else goAlbum()},380)}
    else{var open=document.querySelector('.hm-row[aria-expanded="true"]');if(open){open.click();setTimeout(goAlbum,380)}else goAlbum()}});
  // 밝은 바탕 위에서 상단·우측 버튼 색
  var tk=false;
  function upd(){tk=false;if(document.querySelector('main>section.svc.show,main>section.vrl.show,main>section.cl.show'))return;
    var r=sec.getBoundingClientRect(),y=window.innerHeight-170;
    document.body.classList.toggle('on-light',r.top<y&&r.bottom>y);document.body.classList.toggle('svc-on',r.top<=70&&r.bottom>70)}
  function q(){if(!tk){tk=true;requestAnimationFrame(function(){requestAnimationFrame(upd)})}}
  window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);
  document.addEventListener('click',function(){[90,540,1150].forEach(function(ms){setTimeout(upd,ms)})},true);
  window.addEventListener('popstate',function(){setTimeout(upd,160)});q();
  // 슬라이드 앨범
  var v=document.getElementById('lfv'),tr=document.getElementById('lfvTr'),th=document.getElementById('lfvTh'),ci=document.getElementById('lfvI'),cn=document.getElementById('lfvN'),
      au=document.getElementById('lfvAuto'),on=false,n=0,cur=0,tm=null,last=null;
  function idx(){return Math.round(tr.scrollLeft/(tr.clientWidth||1))}
  function mark(i){if(i===cur&&th.querySelector('.on'))return;cur=i;ci.textContent=i+1;
    Array.prototype.forEach.call(th.children,function(b,k){b.classList.toggle('on',k===i);if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
    var b=th.children[i];if(b)th.scrollTo({left:b.offsetLeft-th.clientWidth/2+b.offsetWidth/2,behavior:reduce?'auto':'smooth'})}
  function go(i,instant){i=(i+n)%n;lock=Date.now()+650;tr.scrollTo({left:i*tr.clientWidth,behavior:(instant||reduce||Math.abs(i-cur)>1)?'auto':'smooth'});mark(i)}
  function auto(o){clearInterval(tm);tm=null;au.setAttribute('aria-pressed',o?'true':'false');au.textContent=o?'자동 넘김 끄기':'자동 넘김';if(o)tm=setInterval(function(){go(cur+1)},4000)}
  var AL={club:[10,'VL르웨스트 동호회','2026. 10'],health:[4,'건강강좌 「성공적 노화의 비밀」','2026. 5. 12'],wine:[5,'와인 클래스','2026. 6'],chef:[6,'롯데호텔 마스터 셰프스 테이블','2026. 10'],parents:[6,'어버이날 특별 행사','2026. 5'],chuseok:[5,'추석맞이 특별 행사','2026. 10']};
  function open(c){var k=c.getAttribute('data-al'),m=AL[k],at=+c.getAttribute('data-i')||0;if(!m)return;n=m[0];last=c;tr.innerHTML='';th.innerHTML='';
    document.getElementById('lfvT').textContent=m[1];document.getElementById('lfvD').textContent=m[2];cn.textContent=n;
    for(var i=1;i<=n;i++){var f=k+'_'+(i<10?'0':'')+i+'.jpg',s=document.createElement('div');s.className='lfv-s';
      var im=document.createElement('img');im.src='img/life/'+f;im.alt=m[1]+' 사진 '+i+' / '+n;im.draggable=false;im.width=1080;im.height=1350;if(Math.abs(i-1-at)>1)im.loading='lazy';s.appendChild(im);tr.appendChild(s);
      var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','사진 '+i+' 보기');b.innerHTML='<img src="img/life/t/'+f+'" alt="'+m[1]+' 작은 사진 '+i+'" draggable="false">';
      (function(j){b.addEventListener('click',function(){auto(false);go(j)})})(i-1);th.appendChild(b)}
    v.hidden=false;document.body.classList.add('lfv-on');on=true;runAll();cur=-1;lock=Date.now()+400;tr.scrollLeft=at*tr.clientWidth;mark(at);VLG.open('lf');try{document.getElementById('lfvX').focus({preventScroll:true})}catch(_){}}
  function shut(){on=false;auto(false);v.hidden=true;runAll();if(vid&&!held&&!reduce){var r=vid.getBoundingClientRect();if(r.bottom>80&&r.top<window.innerHeight-80){var pp=vid.play();if(pp&&pp.catch)pp.catch(function(){})}}document.body.classList.remove('lfv-on');tr.innerHTML='';th.innerHTML='';if(last)try{last.focus({preventScroll:true})}catch(_){}}
  VLG.reg('lf',function(){return on},shut);
  Array.prototype.forEach.call(sec.querySelectorAll('.lf-b'),function(c){c.addEventListener('click',function(){if(vid&&!vid.paused)vid.pause();open(c)})});
  document.getElementById('lfvX').addEventListener('click',function(){shut();VLG.release()});
  document.getElementById('lfvP').addEventListener('click',function(){auto(false);go(cur-1)});
  document.getElementById('lfvNx').addEventListener('click',function(){auto(false);go(cur+1)});
  au.addEventListener('click',function(){auto(au.getAttribute('aria-pressed')!=='true')});
  var st=null,lock=0;tr.addEventListener('scroll',function(){clearTimeout(st);st=setTimeout(function(){if(Date.now()<lock)return;mark(idx())},90)},{passive:true});
  tr.addEventListener('touchstart',function(){auto(false);lock=0},{passive:true});
  window.addEventListener('resize',function(){if(on)tr.scrollLeft=cur*tr.clientWidth});
  document.addEventListener('keydown',function(e){if(!on)return;if(e.key==='ArrowLeft'){auto(false);go(cur-1)}else if(e.key==='ArrowRight'){auto(false);go(cur+1)}});
})();

/* 첫 화면 메뉴가 아래 숫자 띠와 겹치면 줄 간격을 필요한 만큼만 줄임 */
(function(){var g=document.querySelector('#top .hero-glass'),fb=document.querySelector('#top .figbar'),rows=document.querySelectorAll('#top .hmenu.sp>ol>li>.hm-row');if(!g||!fb||!rows.length)return;
  var t=null;
  function fit(){if(document.querySelector('#top .hm-row[aria-expanded="true"]')||document.getElementById('top').classList.contains('news-on')){g.style.top='';return}
    var i;for(i=0;i<rows.length;i++){rows[i].style.paddingTop='';rows[i].style.paddingBottom=''}g.style.marginTop='';g.style.top='';
    // 메뉴 줄 사이 간격을 기본보다 조금 좁게
    var base=Math.max(1,(parseFloat(getComputedStyle(rows[0]).paddingTop)||0)*.68);
    for(i=0;i<rows.length;i++){rows[i].style.paddingTop=base+'px';rows[i].style.paddingBottom=base+'px'}
    var over=(oy(g)+g.offsetHeight)-(oy(fb)-8);if(over<=0){if(over<0)g.style.top=(-over)+'px';return}
    var v=Math.max(1,base-over/(rows.length*2));
    for(i=0;i<rows.length;i++){rows[i].style.paddingTop=v+'px';rows[i].style.paddingBottom=v+'px'}
    var rest=(oy(g)+g.offsetHeight)-(oy(fb)-8);if(rest>0)g.style.marginTop=(-Math.min(rest,40))+'px'}
  function oy(e){var y=0,top=document.getElementById('top');while(e&&e!==top){y+=e.offsetTop;e=e.offsetParent}return y}
  function q(){clearTimeout(t);t=setTimeout(fit,120)}
  if(window.MutationObserver){var mo=new MutationObserver(function(){if(document.querySelector('#top .hm-row[aria-expanded="true"]')||document.getElementById('top').classList.contains('news-on'))g.style.top='';else{q();setTimeout(fit,700);setTimeout(fit,1400)}});for(var k=0;k<rows.length;k++)mo.observe(rows[k],{attributes:true,attributeFilter:['aria-expanded']});mo.observe(document.getElementById('top'),{attributes:true,attributeFilter:['class']})}
  fit();[600,1800,3600].forEach(function(ms){setTimeout(fit,ms)});window.addEventListener('load',fit);window.addEventListener('resize',q);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
})();

/* 전환 추적: 네이버(예약 lead · 전화 custom001 · 카카오톡 custom002) + 스마트로그(예약) — 실패해도 화면 동작에는 영향 없음 */
(function(){
  function nv(t){try{if(!window.wcs)return;if(!window.wcs_add)window.wcs_add={};window.wcs_add.wa='s_151443f8e1b4';var _conv={};_conv.type=t;window.wcs.trans(_conv)}catch(e){}}
  window.VLconv=function(t){nv(t);
    if(t==='lead'){try{window.hpt_trace_info={'_mode':'q','_memid':''};var s=document.createElement('script');s.src='//cdn.smlog.co.kr/core/smart.js';s.charset='utf-8';document.body.appendChild(s)}catch(e){}}};
  document.addEventListener('click',function(e){try{var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';
    if(h.indexOf('tel:')===0)nv('custom001');else if(h.indexOf('pf.kakao.com')>-1)nv('custom002')}catch(_){}},true);
})();
/* 스크롤을 조금이라도 내리면 body.scr (모바일 상단에서 소식·전화번호 숨김용) */
(function(){function u(){try{document.body.classList.toggle('scr',(window.scrollY||0)>40)}catch(e){}}
  window.addEventListener('scroll',u,{passive:true});window.addEventListener('pageshow',u);u()})();
/* 스크롤하는 동안 body.scrl (둥근 버튼 흐리게) → 멈추고 2.2초 뒤 해제 */
(function(){var t=0,last=window.scrollY||0;
  window.addEventListener('scroll',function(){var y=window.scrollY||0;if(Math.abs(y-last)<2)return;last=y;
    try{document.body.classList.add('scrl');clearTimeout(t);t=setTimeout(function(){document.body.classList.remove('scrl')},2200)}catch(e){}},{passive:true});
})();

/* v40: 메인 화면 — 첫 화면 · 2페이지 · 3페이지(앨범 줄)마다 부드럽게 고정. 브라우저 기본 스냅이라 휴대폰에서도 흔들림 없음 */
(function(){
  var de=document.documentElement,b=document.body,hd=document.querySelector('header.hd'),als=[].slice.call(document.querySelectorAll('.lf-al'));
  function mark(){var last=-99;als.forEach(function(li){var t=li.offsetTop;li.classList.toggle('snap-pt',Math.abs(t-last)>4);last=t});
    de.style.setProperty('--snap-top',((hd?hd.offsetHeight:70)+12)+'px')}
  function ok(){var c=b.classList;if(window.matchMedia&&window.matchMedia('(min-width:901px)').matches)return false;return !(c.contains('sec-on')||c.contains('hm-open'))&&!document.querySelector('#nav.on,.lb.on,.lfv.on')}
  function sync(){var on=ok();if(on!==de.classList.contains('snap'))de.classList.toggle('snap',on)}
  mark();sync();
  if('MutationObserver' in window){var mo=new MutationObserver(sync);[b,document.getElementById('nav'),document.querySelector('.lb'),document.querySelector('.lfv')].forEach(function(el){if(el)mo.observe(el,{attributes:true,attributeFilter:['class']})})}
  window.addEventListener('resize',function(){mark();sync()});window.addEventListener('load',mark);
  // 숨은 화면(상담소개·방문예약 등) 사진은 첫 화면이 다 뜬 뒤 미리 받아 둠
  window.addEventListener('load',function(){setTimeout(function(){[].forEach.call(document.querySelectorAll('img[data-later]'),function(im){im.loading='eager'})},1500)});
})();

/* v42: 평면도 크게 보기 — 이미지 안 타입 이름 옆에 'VR보기'·'생활비 계산하기'(PC) 작은 버튼. VR은 롯데캐슬 사이버모델하우스 51·79·97타입 */
(function(){
  var lb=document.querySelector('.lb'),im=lb&&lb.querySelector('img');if(!lb||!im)return;
  var BASE='https://vr.lottecastle.co.kr/2023/230302_magok/',MAP={'51':'type1','79':'type2','97':'type3'};
  var cb=lb.querySelector('.lb-calc'),home=cb?cb.nextSibling:null,pc=window.matchMedia('(min-width:701px)');
  var tg=document.createElement('div');tg.className='lb-tg';tg.hidden=true;
  var bt=document.createElement('button');bt.type='button';bt.className='lb-vr';bt.innerHTML='<span>VR보기</span>';bt.setAttribute('aria-label','360도 VR로 집 안 둘러보기');
  tg.appendChild(bt);lb.appendChild(tg);
  var ov=document.createElement('div');ov.className='vrv';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','VR 사이버모델하우스');
  ov.innerHTML='<div class="vrv-h"><b></b><span>화면을 끌어서 둘러보세요 · 화살표나 평면도를 누르면 방 이동</span><button type="button" class="vrv-x" aria-label="VR 닫기">닫기 ×</button></div><div class="vrv-b"></div>';
  document.body.appendChild(ov);
  var box=ov.querySelector('.vrv-b'),ttl=ov.querySelector('.vrv-h b'),cur=null;
  function plan(){return /plan-\d+/.test(im.getAttribute('src')||'')}
  function typeOf(){var m=/plan-(\d+)/.exec(im.getAttribute('src')||'');return m&&MAP[m[1]]?m[1]:null}
  function place(){if(tg.hidden)return;var b=im.getBoundingClientRect(),l=lb.getBoundingClientRect();if(!b.width)return;
    // object-fit:contain 이라 실제 그림 영역을 계산
    var nw=im.naturalWidth||b.width,nh=im.naturalHeight||b.height,k=Math.min(b.width/nw,b.height/nh),r={width:nw*k,height:nh*k};r.left=b.left+(b.width-r.width)/2;r.top=b.top+(b.height-r.height)/2;
    // 평면도 이미지 머리말(타입 이름과 '실사용 평수' 사이) 빈칸에 맞춤
    var e=/plan-(103|149)/.test(im.getAttribute('src')||'')?.6:.655; // 103·149는 '실사용' 글자가 더 왼쪽에서 시작
    tg.style.right=Math.round(l.right-(r.left+r.width*e))+'px';tg.style.top=Math.round(r.top-l.top+r.height*.142)+'px';tg.style.maxWidth=Math.round(r.width*.36)+'px'}
  function sync(){var on=lb.classList.contains('on'),t=on?typeOf():null;cur=t;bt.hidden=!t;
    if(cb){var inTg=pc.matches&&on&&plan()&&!cb.hidden;if(inTg&&cb.parentNode!==tg)tg.appendChild(cb);else if(!inTg&&cb.parentNode===tg)lb.insertBefore(cb,home)}
    tg.hidden=!(on&&plan()&&(t||(cb&&cb.parentNode===tg)));lb.classList.toggle('has-tg',!tg.hidden);place()}
  function isOn(){return ov.classList.contains('on')}
  var small=function(){try{return window.innerWidth<=900||window.matchMedia('(hover:none),(pointer:coarse)').matches}catch(e){return window.innerWidth<=900}};
  function open(){if(!cur)return;
    // 휴대폰은 VR 전용 모바일 화면이 창 안에서 깨져서 새 창으로 엶
    if(small()){window.open(BASE+'?direct='+MAP[cur]+'-entrance','_blank','noopener');return}
    ttl.textContent=cur+'타입 VR 모델하우스';
    box.innerHTML='<iframe src="'+BASE+'?direct='+MAP[cur]+'-entrance" title="VL르웨스트 '+cur+'타입 VR 모델하우스" allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking" allowfullscreen></iframe>';
    ov.classList.add('on');if(window.VLG)VLG.open('vr');try{ov.querySelector('.vrv-x').focus({preventScroll:true})}catch(e){}}
  function close(){if(!isOn())return;ov.classList.remove('on');box.innerHTML='';if(window.VLG)VLG.release();try{bt.focus({preventScroll:true})}catch(e){}}
  if(window.VLG)VLG.reg('vr',isOn,close);
  bt.addEventListener('click',function(e){e.stopPropagation();open()});
  tg.addEventListener('click',function(e){e.stopPropagation()});
  ov.querySelector('.vrv-x').addEventListener('click',function(){if(window.VLG&&VLG.depth&&VLG.depth()>0)history.back();else close()});
  ov.addEventListener('keydown',function(e){e.stopPropagation()});
  if('MutationObserver' in window){var mo=new MutationObserver(function(){setTimeout(sync,0)});mo.observe(im,{attributes:true,attributeFilter:['src']});mo.observe(lb,{attributes:true,attributeFilter:['class']});if(cb)mo.observe(cb,{attributes:true,attributeFilter:['hidden']})}
  im.addEventListener('load',place);im.addEventListener('transitionend',place);window.addEventListener('resize',sync);if(pc.addEventListener)pc.addEventListener('change',sync);
  sync();
})();

/* v94 메뉴판·아래 고정 바·타입별 한 장 화면. 뒤로 가기: 계산기 → 타입 화면 → 세대 목록 → 메뉴판 → 첫 화면 */
(function(){var MAP={hm5:'p-res',hm6:'p-com',hm13:'service',hm14:'p-loc',hm1:'n-menu',hm2:'n-prog',hm3:'n-stay',hm4:'n-meal'},LY={pgsub:{on:false,ret:'menu'},pgtype:{on:false,ret:'p-res'},pgsvc:{on:false,ret:'service'},pgcalc:{on:false,ret:''}},before='';
  var VR='https://vr.lottecastle.co.kr/2023/230302_magok/',VM={'51':'type1','79':'type2','97':'type3'};
  function shown(id){var s=document.getElementById(id);return !!(s&&s.classList.contains('show'))}
  function cur(){var s=document.querySelector('main>section.svc.show');return s?s.id:''}
  function top0(){window.scrollTo(0,0);setTimeout(function(){window.scrollTo(0,0)},80)}
  function go(id){var a=document.createElement('a');a.href='#'+id;a.style.display='none';a.addEventListener('click',function(e){e.preventDefault()});document.body.appendChild(a);a.click();document.body.removeChild(a);top0()}
  // 한 단계 뒤로: 돌아갈 화면만 다시 보여 줌
  function back(id){var m=document.getElementById(id);if(!m)return;var c=document.getElementById('calc'),x=document.getElementById('onlyX');if(c&&c.classList.contains('only')&&x)x.click();
    if(window.__cvReset)try{window.__cvReset()}catch(_){}
    Array.prototype.forEach.call(document.querySelectorAll('main>section.show:not(.hero)'),function(s){if(s!==m)s.classList.remove('show')});m.classList.add('show');top0()}
  Object.keys(LY).forEach(function(k){if(window.VLG)VLG.reg(k,function(){return LY[k].on},function(){LY[k].on=false;back(LY[k].ret)})});
  function push(k,ret){if(!window.VLG||LY[k].on)return;if(ret)LY[k].ret=ret;LY[k].on=true;VLG.open(k)}
  function clear(){var any=false;Object.keys(LY).forEach(function(k){if(LY[k].on){LY[k].on=false;any=true}});if(any&&window.VLG)VLG.release()}
  function goHome(cb,n){n=n||0;if(window.VLG&&VLG.depth()>0&&n<12){history.back();setTimeout(function(){goHome(cb,n+1)},220);return}top0();if(cb)cb()}
  function vr(k){if(!VM[k])return;var u=VR+'?direct='+VM[k]+'-entrance',ov=document.querySelector('.vrv'),small=false;
    try{small=window.innerWidth<=900||window.matchMedia('(hover:none),(pointer:coarse)').matches}catch(_){small=window.innerWidth<=900}
    if(small||!ov){window.open(u,'_blank','noopener');return}
    ov.querySelector('.vrv-h b').textContent=k+'타입 VR 모델하우스';
    ov.querySelector('.vrv-b').innerHTML='<iframe src="'+u+'" title="VL르웨스트 '+k+'타입 VR 모델하우스" allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking" allowfullscreen></iframe>';
    ov.classList.add('on');if(window.VLG)VLG.open('vr')}
  // 계산기가 없는 타입은 계산 단추를 전화 안내로 바꿈
  Array.prototype.forEach.call(document.querySelectorAll('[data-calc]'),function(b){var ok=(window.VL_TYPES||[]).some(function(x){return x.t===b.getAttribute('data-calc')});
    if(!ok){var a=document.createElement('a');a.className='pg-big';a.href=(document.querySelector('.bb a[data-bb="tel"]')||{}).href||'#visit';a.textContent='이 타입 생활비는 전화로 안내해 드립니다 ›';b.parentNode.replaceChild(a,b)}});
  function toMenuPos(){var m=document.getElementById('menu');if(!m)return;var y=m.getBoundingClientRect().top+window.scrollY;window.scrollTo(0,y);setTimeout(function(){window.scrollTo(0,m.getBoundingClientRect().top+window.scrollY)},160)}
  window.addEventListener('click',function(e){before=cur();var a=e.target&&e.target.closest&&e.target.closest('a[href="#menu"]');if(!a)return;
    e.preventDefault();e.stopPropagation();
    if(document.body.classList.contains('sec-on')||(window.VLG&&VLG.depth()>0))goHome(function(){setTimeout(toMenuPos,260)});
    else{var m=document.getElementById('menu');try{m.scrollIntoView({behavior:'smooth',block:'start'})}catch(_){toMenuPos()}}},true);
  document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;
    var r=t.closest('.hm-row[aria-controls]');
    if(r){var id=MAP[r.getAttribute('aria-controls')];if(id&&document.getElementById(id)){e.preventDefault();e.stopImmediatePropagation();go(id)}return}
    if(t.closest('[data-bb="home"]')){e.preventDefault();goHome();return}
    var nb=t.closest('[data-mnw]');
    if(nb){var k=nb.getAttribute('data-mnw');goHome(function(){setTimeout(function(){var rw=document.querySelector('.hm-row[aria-controls="'+k+'"]');if(rw&&rw.getAttribute('aria-expanded')!=='true')rw.click()},380)});return}
    var j=t.closest('[data-jump]');if(j){var el=document.getElementById(j.getAttribute('data-jump'));if(el)try{el.scrollIntoView({behavior:'smooth',block:'start'})}catch(_){el.scrollIntoView()}return}
    var v=t.closest('[data-vr]');if(v){vr(v.getAttribute('data-vr'));return}
    var vm=t.closest('[data-vm]');if(vm){var bx=document.createElement('div');bx.className='nwd-vmb';bx.innerHTML='<iframe src="https://player.vimeo.com/video/'+vm.getAttribute('data-vm')+'?autoplay=1&playsinline=1" title="VL르웨스트 체험 숙박 영상" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>';vm.parentNode.replaceChild(bx,vm);return}
    var cb=t.closest('[data-calc]');
    if(cb){var c=document.getElementById('calc');if(!c||!window.__calcOnly)return;var ret=cb.getAttribute('data-ret');
      Array.prototype.forEach.call(document.querySelectorAll('main>section.show:not(.hero)'),function(s){s.classList.remove('show')});c.classList.add('show');window.__calcOnly(cb.getAttribute('data-calc'));push('pgcalc',ret);top0();return}
    var a=t.closest('a[href^="#"]');if(!a)return;var s=document.getElementById(a.getAttribute('href').slice(1));if(!s)return;
    var sec=s.closest('main>section');if(!sec||sec.classList.contains('hero'))return;
    // 새로 만든 단추는 주소 기록을 남기지 않고 화면만 바꿈 (뒤로 가기 순서가 꼬이지 않게)
    if(a.closest('.mn-c,.nw-c,.bb,.ty-card,.pg-next,.tyd-bk,.tyd-sw,.hc-b')){e.preventDefault();top0()}
    var isS=/^svc-/.test(sec.id);
    if(isS&&before==='service')push('pgsvc','service');
    else if(!isS&&sec.id==='service'&&LY.pgsvc.on&&/^svc-/.test(before)){LY.pgsvc.on=false;if(window.VLG)VLG.release()}
    if(a.closest('.bb'))Array.prototype.forEach.call(document.querySelectorAll('main>section.show:not(.hero)'),function(x){if(x!==sec)x.classList.remove('show')});
    var isT=/^t-/.test(sec.id);
    if(isT&&before==='p-res')push('pgtype','p-res');
    else if(!isT&&sec.id==='p-res'&&LY.pgtype.on&&/^t-/.test(before)){LY.pgtype.on=false;if(LY.pgcalc.on)LY.pgcalc.on=false;if(window.VLG)VLG.release()}},true);
  var bb=document.getElementById('bb');
  function sync(){var on=document.body.classList.contains('sec-on'),mn=document.getElementById('menu'),r=!on&&mn?mn.getBoundingClientRect():null,m=!!r&&r.top<window.innerHeight*.5&&r.bottom>window.innerHeight*.3;
    if(!on)Object.keys(LY).forEach(function(k){LY[k].on=false});if(!bb)return;
    var c=m?'menu':(!on?'home':(shown('visit')&&document.querySelectorAll('main>section.show:not(.hero)').length===1?'visit':(shown('contract')?'contract':'')));
    Array.prototype.forEach.call(bb.querySelectorAll('a'),function(x){var v=x.getAttribute('data-bb')===c;x.classList.toggle('on',v);if(v)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')})}
  try{var mo=new MutationObserver(sync);mo.observe(document.querySelector('main'),{subtree:true,attributes:true,attributeFilter:['class']});mo.observe(document.body,{attributes:true,attributeFilter:['class']})}catch(_){}
  var tk=0;window.addEventListener('scroll',function(){if(tk)return;tk=setTimeout(function(){tk=0;sync()},120)},{passive:true});
  sync()})();
/* v106 누른 칸 표시: 손을 떼도 잠깐 색이 남아 어느 칸을 눌렀는지 보이게 */
(function(){var S='.mn-c,.nw-c,.ty-card',t;
  document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest(S);if(!c)return;
    Array.prototype.forEach.call(document.querySelectorAll('.is-tap'),function(x){x.classList.remove('is-tap')});
    c.classList.add('is-tap');clearTimeout(t);t=setTimeout(function(){c.classList.remove('is-tap')},1500)},true);
})();
/* v108 가격표: 타입 쪽에서 넘어오면 그 타입 줄을 표시 */
(function(){var sec=document.getElementById('calc');if(!sec||!sec.querySelector('.pr-t'))return;
  window.__calcOnly=function(tt){var hit=null;Array.prototype.forEach.call(sec.querySelectorAll('tr[data-pt]'),function(r){var on=r.getAttribute('data-pt')===String(tt);r.classList.toggle('pick',on);if(on)hit=r});
    if(hit)setTimeout(function(){if(!sec.classList.contains('show')||!hit.offsetParent)return;window.scrollTo(0,Math.max(0,hit.getBoundingClientRect().top+window.scrollY-Math.round(window.innerHeight*.3)))},400)};
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#calc"]');if(a)Array.prototype.forEach.call(sec.querySelectorAll('tr.pick'),function(r){r.classList.remove('pick')})},true);
})();
/* v108 검색: 아래 줄 돋보기 단추 → 검색창. 홈페이지 안의 글에서 찾아 해당 쪽으로 이동 */
(function(){var ov=document.getElementById('sx'),btn=document.querySelector('.bb [data-bb="search"]');if(!ov||!btn)return;
  var q=ov.querySelector('#sxq'),out=ov.querySelector('#sxr'),on=false,idx=null,last=null;
  var P={calc:['입주비용','보증금 월 이용료 한 달 생활비 가격 비용 금액 얼마 생활비 월세 관리비 이용료 의무식'],consult:['상담절차','상담소개 상담 절차 순서 팀장 문의 연락'],'p-res':['주거공간','세대구성 세대 집 타입 평면도 평수 방 구조 세대'],
    't-51':['51타입',''],'t-79a':['79A타입',''],'t-97a':['97A타입',''],'t-97b':['97B타입',''],'t-103':['103타입',''],'t-149':['149타입',''],
    'p-com':['부대시설','커뮤니티 시설 편의시설'],service:['생활서비스','서비스'],'svc-life':['생활 서비스','청소 하우스키핑 컨시어지 세탁'],'svc-health':['건강 관리','병원 간호 의료 건강 운동'],
    'svc-culture':['문화 · 여가','취미 강좌 영화 프로그램'],'svc-fnb':['식사','식당 레스토랑 밥 식단 메뉴'],'svc-fit':['운동 · 사우나','헬스 수영 골프 사우나 피트니스'],
    'p-loc':['오시는 길','위치 주소 지하철 버스 주차 길 지도 마곡'],'n-menu':['주간 식단표','식단 메뉴 차림표 밥 반찬 식사'],'n-prog':['12월 프로그램','프로그램 강좌 일정 수업 원데이'],
    'n-stay':['체험 숙박','체험 숙박 하루 묵기'],'n-meal':['식사 체험','식사 체험 시식'],faq:['자주 묻는 질문','질문 궁금'],visit:['방문 예약','예약 방문 신청 상담 견학']};
  function norm(t){return (t||'').replace(/\s+/g,' ').trim()}
  function txt(el){var o=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null,false),n;while((n=w.nextNode())){var v=n.nodeValue.replace(/\s+/g,' ').trim();if(v)o.push(v)}return o.join(' ')}
  function build(){idx=[];Object.keys(P).forEach(function(id){var s=document.getElementById(id);if(!s)return;var seen={};
      idx.push({id:id,el:null,t:P[id][0],show:'',head:2});idx.push({id:id,el:null,t:P[id][1],show:'',head:1});
      Array.prototype.forEach.call(s.querySelectorAll('h2,h3,h4,li,p,dt,dd,td,th,summary,figcaption,.ty-n,label'),function(el){
        if(el.closest('.sx,script,style,[hidden],.pr-t'))return;if(el.querySelector('li,p,h3,h4,td,dd'))return;var t=txt(el);if(el.tagName==='H2'&&t.replace(/\s/g,'')===P[id][0].replace(/\s/g,''))return;if(t.length<2||t.length>160||seen[t])return;seen[t]=1;idx.push({id:id,el:el,t:t,show:t})})})}
  function esc(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function mark(t,w){var lo=t.toLowerCase(),i=lo.indexOf(w);if(i<0)return esc(t);return esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+w.length))+'</mark>'+esc(t.slice(i+w.length))}
  function find(){var raw=norm(q.value),w=raw.toLowerCase().replace(/\s/g,'');out.innerHTML='';if(!w){return}
    if(!idx)build();var g={},order=[];
    idx.forEach(function(it){var hay=it.t.toLowerCase().replace(/\s/g,'');if(hay.indexOf(w)<0)return;if(!g[it.id]){g[it.id]={head:0,rows:[]};order.push(it.id)}
      if(it.head)g[it.id].head=Math.max(g[it.id].head,it.head);else if(g[it.id].rows.length<3)g[it.id].rows.push(it)});
    var pos={};order.forEach(function(id,i){pos[id]=i});order.sort(function(a,b){return (g[b].head-g[a].head)||(pos[a]-pos[b])});
    if(!order.length){out.innerHTML='<p class="sx-no"><b>“'+esc(raw)+'”</b> 에 맞는 내용을 찾지 못했습니다.<br>다른 말로 찾아 보시거나 전화로 물어보세요.</p><a class="sx-tel" href="'+((document.querySelector('.bb a[data-bb="tel"]')||{}).href||'#')+'">전화로 물어보기</a>';return}
    var h='<p class="sx-cnt"><b>'+order.length+'</b>곳에서 찾았습니다. 누르면 그 쪽으로 갑니다.</p>';
    order.slice(0,12).forEach(function(id){var rows=g[id].rows;
      h+='<button type="button" class="sx-it" data-id="'+id+'" data-n="-1"><b>'+mark(P[id][0],raw.toLowerCase())+'</b>'+(rows.length?'':'<span>이 쪽 보기</span>')+'<i aria-hidden="true">›</i></button>';
      rows.forEach(function(r){h+='<button type="button" class="sx-it sub" data-id="'+id+'" data-n="'+idx.indexOf(r)+'"><span>'+mark(r.show,raw.toLowerCase())+'</span><i aria-hidden="true">›</i></button>'})});
    out.innerHTML=h}
  function hide(){on=false;ov.hidden=true;document.body.classList.remove('sx-on');btn.classList.remove('on');if(last&&last.focus)try{last.focus({preventScroll:true})}catch(_){}}
  function close(){if(!on)return;if(window.VLG&&VLG.depth&&VLG.depth()>0)history.back();else hide()}
  function open(){if(on)return;last=document.activeElement;on=true;ov.hidden=false;document.body.classList.add('sx-on');btn.classList.add('on');if(window.VLG)VLG.open('search');setTimeout(function(){try{q.focus()}catch(_){}} ,60)}
  if(window.VLG)VLG.reg('search',function(){return on},hide);
  btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();on?close():open()});
  ov.querySelector('.sx-x').addEventListener('click',close);
  ov.addEventListener('click',function(e){if(e.target===ov){close();return}var c=e.target.closest('.sx-c button');if(c){q.value=c.textContent;find();return}
    var it=e.target.closest('.sx-it');if(it){var id=it.getAttribute('data-id'),n=+it.getAttribute('data-n');hideThenGo(id,n)}});
  function hideThenGo(id,n){var wasLayer=window.VLG&&VLG.depth&&VLG.depth()>0;close();setTimeout(function(){var a=document.createElement('a');a.href='#'+id;a.style.display='none';a.addEventListener('click',function(e){e.preventDefault()});document.body.appendChild(a);a.click();document.body.removeChild(a);window.scrollTo(0,0);
      var el=n>=0&&idx&&idx[n]?idx[n].el:null;if(!el)return;setTimeout(function(){if(!el.offsetParent)return;var y=el.getBoundingClientRect().top+window.scrollY-Math.round(window.innerHeight*.3);window.scrollTo(0,Math.max(0,y));el.classList.add('sx-hit');setTimeout(function(){el.classList.remove('sx-hit')},2600)},700)},wasLayer?320:30)}
  ov.querySelector('.sx-f').addEventListener('submit',function(e){e.preventDefault();find();try{q.blur()}catch(_){}});
  var tm;q.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(find,180)});
  document.addEventListener('keydown',function(e){if(on&&e.key==='Escape')close()});
})();
/* v124 둘러보기 영상: 화면에 들어오면 소리 없이 자동 재생, 벗어나면 멈춤.
   재생 중에는 조정 단추를 숨겨 두고, 영상을 누를 때만 잠깐(4초) 보여 줌 */
(function(){var box=document.querySelector('#tour .tv-b');if(!box)return;var id=box.getAttribute('data-yt'),fr=null,playing=false,muted=true,bar=null,tm=0;
  function cmd(f,a){if(fr&&fr.contentWindow)try{fr.contentWindow.postMessage(JSON.stringify({event:'command',func:f,args:a||[]}),'*')}catch(_){}}
  function paint(){if(!bar)return;bar.querySelector('[data-a=play]').textContent=playing?'⏸ 멈춤':'▶ 재생';bar.querySelector('[data-a=snd]').textContent=muted?'🔊 소리 켜기':'🔇 소리 끄기'}
  function hide(){clearTimeout(tm);box.classList.remove('ctl')}
  function show(){box.classList.add('ctl');clearTimeout(tm);tm=setTimeout(function(){if(playing)hide()},4000)}
  function play(on){playing=on;cmd(on?'playVideo':'pauseVideo');box.classList.toggle('pz',!on);paint()}
  function load(){if(fr)return;fr=document.createElement('iframe');fr.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&mute=1&loop=1&playlist='+id+'&playsinline=1&rel=0&controls=0&disablekb=1&iv_load_policy=3&modestbranding=1&enablejsapi=1';
    fr.title='VL르웨스트 둘러보기 영상';fr.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';fr.setAttribute('allowfullscreen','');fr.setAttribute('tabindex','-1');box.appendChild(fr);
    var tap=document.createElement('button');tap.type='button';tap.className='tv-tap';tap.setAttribute('aria-label','영상 조정 단추 보기');box.appendChild(tap);
    bar=document.createElement('div');bar.className='tv-c';var fs=box.requestFullscreen||box.webkitRequestFullscreen;
    bar.innerHTML='<button type="button" data-a="play"></button><button type="button" data-a="snd"></button>'+(fs?'<button type="button" data-a="full">⛶ 크게 보기</button>':'');box.appendChild(bar);
    tap.addEventListener('click',function(){box.classList.contains('ctl')?hide():show()});
    bar.addEventListener('click',function(e){var t=e.target.closest('button');if(!t)return;var k=t.getAttribute('data-a');
      if(k==='play')play(!playing);else if(k==='snd'){muted=!muted;cmd(muted?'mute':'unMute');if(!muted){cmd('setVolume',[100]);if(!playing)play(true)}paint()}
      else if(k==='full'){var d=document;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else try{fs.call(box)}catch(_){}}
      show()});
    playing=true;paint();box.classList.add('on')}
  box.querySelector('.tv-p').addEventListener('click',load);
  if(!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(es){es.forEach(function(e){if(document.body.classList.contains('sec-on'))return;
    if(e.isIntersecting&&e.intersectionRatio>=.6){if(!fr)load();else play(true)}else if(fr){play(false);hide()}})},{threshold:[0,.6]}).observe(box);
})();

/* v136: 본문 속 "VL" 글자도 로고와 같은 모양으로 (글자는 숨겨 두어 검색·복사·읽어주기는 그대로) */
(function(){
  var svg='<svg class="vli" viewBox="60 55 960 700" aria-hidden="true" focusable="false"><path d="M75 80H185Q245 80 275 150L445 495Q465 535 500 525L535 488L405 740Z"/><path d="M575 740V150Q575 75 660 72H715V650Q715 725 775 740Z"/><path d="M825 740Q960 680 1005 535V740Z"/></svg>';
  function walk(root){
    if(!document.createTreeWalker)return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false),a=[],n;
    while((n=w.nextNode())){if(n.nodeValue.indexOf('VL')<0)continue;var p=n.parentNode;
      if(!p||!p.closest||p.closest('script,style,svg,textarea,input,select,option,noscript,.vlx,#sx'))continue;a.push(n)}
    a.forEach(function(n){var parts=n.nodeValue.split('VL'),f=document.createDocumentFragment();
      parts.forEach(function(t,i){
        if(i){var s=document.createElement('span');s.className='vlx';s.innerHTML=svg+'<span class="vlt">VL</span>';f.appendChild(s);if(t&&!/^\s/.test(t))t='\u2060'+t}
        if(t)f.appendChild(document.createTextNode(t))});
      n.parentNode.replaceChild(f,n)})}
  try{walk(document.body)}catch(e){}
})();

/* v143 — PC에서는 전화를 걸 수 없으므로 대표번호(상단·메뉴 창·하단 바)를 누르면 방문 예약으로 */
(function(){var mq=window.matchMedia&&window.matchMedia('(min-width:901px) and (hover:hover) and (pointer:fine)');if(!mq)return;
  document.addEventListener('click',function(e){if(!mq.matches)return;var t=e.target&&e.target.closest&&e.target.closest('.hd-tel,.nav a[href^="tel:"],.bb a[data-bb="tel"]');if(!t)return;
    e.preventDefault();e.stopPropagation();
    var nav=document.getElementById('nav'),mb=document.querySelector('.menu-btn');
    if(nav&&mb&&mb.getAttribute('aria-expanded')==='true'){var x=nav.querySelector('button');if(x)x.click();else mb.click()}
    var go=function(){var a=document.querySelector('.bb a[href="#visit"]')||document.querySelector('main a[href="#visit"]');if(a)a.click();else location.hash='#visit'};
    setTimeout(go,60)},true);
})();

/* 첫 화면 빠른 상담: 전화번호 한 칸 → 방문 예약과 같은 웹앱으로 접수 */
(function(){var f=document.getElementById('hqForm');if(!f)return;
  var URL_='https://script.google.com/macros/s/AKfycbxMDlRB4PNLtyFxepKD2jPlbIzJ8m4BGzJbm7BemIs6In_9erInn_JxeQkNzqC5BoBAGg/exec';
  var ph=document.getElementById('hqPhone'),go=document.getElementById('hqGo'),ag=document.getElementById('hqAgree'),m=document.getElementById('hqMsg'),busy=false;
  function say(t,bad){m.innerHTML=t;m.classList.toggle('bad',!!bad);m.hidden=!t}
  ph.addEventListener('input',function(){var d=window.VLtel(ph.value);
    ph.value=d.length<4?d:d.length<8?d.slice(0,3)+'-'+d.slice(3):d.length<11?d.slice(0,3)+'-'+d.slice(3,6)+'-'+d.slice(6):d.slice(0,3)+'-'+d.slice(3,7)+'-'+d.slice(7);say('')});
  ag.addEventListener('change',function(){say('')});
  f.addEventListener('submit',function(e){e.preventDefault();if(busy)return;
    if(!/^01[016789]-\d{3,4}-\d{4}$/.test(ph.value)){say('휴대폰 번호를 다시 확인해 주세요',true);ph.focus();return}
    if(!ag.checked){say('동의 칸을 눌러 체크해 주세요',true);ag.focus();return}
    var b=new URLSearchParams();
    b.append('name','빠른상담');b.append('phone',ph.value);b.append('message','[첫 화면 빠른 상담] 전화 요청');b.append('agree','동의합니다');b.append('page',location.href);b.append('website',f.elements.website.value);
    busy=true;go.disabled=true;go.textContent='접수 중';say('');
    fetch(URL_,{method:'POST',body:b}).then(function(r){return r.json()}).then(function(j){if(!j||j.result!=='ok')throw 0;
      if(window.VLconv)window.VLconv('lead');
      f.querySelector('.hq-r').hidden=true;f.querySelector('.hq-a').hidden=true;f.querySelector('.hq-p').hidden=true;go.hidden=true;say('접수했습니다. '+ph.value+' 번호로 전화드리겠습니다.');
    }).catch(function(){say('접수가 되지 않았습니다. <a href="tel:1666-9389">1666-9389</a>로 전화 주세요.',true)
    }).then(function(){busy=false;go.disabled=false;go.textContent='전화 받기'});
  });
})();

/* 빠른 상담 카드. PC: 오른쪽 아래 카드 / 모바일: 오른쪽 끝에 붙은 카드, 화살표로 옆으로 접힘. 첫 화면은 펼침, 다른 화면은 접힘 */
(function(){var f=document.getElementById('hqForm'),go=document.getElementById('hqGo');if(!f||!go||!window.matchMedia)return;
  var more=f.querySelector('.hq-p'),ag=f.querySelector('.hq-a'),msg=document.getElementById('hqMsg'),ph=document.getElementById('hqPhone'),mq=window.matchMedia('(min-width:901px)'),B=document.body,pick=null,was=null;
  var x=document.createElement('button');x.type='button';x.className='hq-x';x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>';x.title='접기';x.setAttribute('aria-label','빠른 상담 접기');f.appendChild(x);
  var tab=document.createElement('button');tab.type='button';tab.className='hq-tab';tab.setAttribute('aria-controls','hqForm');tab.setAttribute('aria-label','빠른 상담 열기');
  tab.innerHTML='<svg class="tel" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2L21 14.5v3A2.5 2.5 0 0 1 18.5 20C10.5 20 4 13.5 4 5.5A2.5 2.5 0 0 1 6.5 3z"/></svg><span></span><svg class="up" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14.5l6-6 6 6"/></svg>';
  var lab=tab.querySelector('span'),cp=document.querySelector('#top .hcp');
  f.insertBefore(more,ag.nextSibling);f.insertBefore(msg,more.nextSibling);f.insertBefore(go,msg.nextSibling);B.appendChild(f);B.appendChild(tab);
  function tog(e,c,v){if(e.classList.contains(c)!==v)e.classList.toggle(c,v)}
  /* 모바일 메뉴·소식 화면에서는 버튼이 누르는 칸의 글자를 가리지 않게 숨김 */
  function tiles(){if(B.classList.contains('sec-on'))return false;var y=window.innerHeight-130;return ['menu','news'].some(function(i){var s=document.getElementById(i);if(!s)return false;var r=s.getBoundingClientRect();return r.height>0&&r.top<y&&r.bottom>y})}
  function draw(){var top=!B.classList.contains('sec-on')&&(window.scrollY||0)<window.innerHeight*.4,pc=mq.matches,foc=pc?f.contains(document.activeElement)&&document.activeElement!==x:document.activeElement===ph,open;
    if(pc)open=pick!==null?pick:(foc||(ph.value&&!go.hidden&&!f.classList.contains('hq-off'))||(top&&window.innerWidth>=1200&&window.innerHeight>=640));
    else{if(was!==null&&was!==top&&pick&&!foc)pick=null;was=top;
      open=pick!==null?pick:(foc||(top&&window.innerHeight>=560&&!B.classList.contains('hm-open')))}
    open=!!open;tog(f,'hq-off',!open);tog(tab,'on',!open&&!(!pc&&tiles()));tab.setAttribute('aria-expanded',open?'true':'false');
    if(!pc)B.style.setProperty('--hqh',Math.max(0,Math.min(f.offsetHeight,window.innerHeight-184-(cp?cp.offsetHeight:0)))+'px');tog(B,'hq-open',open&&!pc)}
  function place(){var pc=mq.matches;pick=null;was=null;tog(f,'hq-fix',pc);tog(f,'hq-side',!pc);
    ph.placeholder=pc?'휴대폰 번호를 입력해 주세요':'휴대폰 번호 입력';
    lab.innerHTML=pc?'빠른 상담':'<i>빠른</i><i>상담</i>';tab.insertBefore(tab.querySelector('.up'),pc?null:lab);draw();lift()}
  /* 휴대폰 자판이 올라오면 카드도 자판 위로 */
  var vv=window.visualViewport;
  function lift(){if(mq.matches){tog(f,'hq-kb',false);return}var foc=document.activeElement===ph,k=vv?Math.max(0,Math.round(window.innerHeight-vv.height-vv.offsetTop)):0,ok=!vv||vv.scale<1.05;
    f.style.setProperty('--kb',(k>120?k:0)+'px');tog(f,'hq-kb',foc&&ok&&(k>120||window.innerHeight<460))}
  x.addEventListener('click',function(){pick=false;x.blur();draw();try{tab.focus({preventScroll:true})}catch(e){}});
  tab.addEventListener('click',function(){pick=true;draw();if(mq.matches)try{ph.focus({preventScroll:true})}catch(e){}});
  window.addEventListener('scroll',draw,{passive:true});window.addEventListener('resize',function(){draw();lift()});
  f.addEventListener('focusin',lift);f.addEventListener('focusout',function(){setTimeout(function(){draw();lift()},0)});
  if(vv){vv.addEventListener('resize',lift);vv.addEventListener('scroll',lift)}
  if(window.ResizeObserver)new ResizeObserver(draw).observe(f);
  new MutationObserver(draw).observe(B,{attributes:true,attributeFilter:['class']});
  if(mq.addEventListener)mq.addEventListener('change',place);else mq.addListener(place);
  place();
})();

/* 앱 설치: 설치 창을 띄울 수 있는 브라우저는 바로 띄우고, 나머지는 기기에 맞는 방법을 안내 */
(function(){var d=document.getElementById('ins');if(!d)return;
  var c=d.querySelector('.ins-c'),p=d.querySelector('.ins-p'),last=null,H=document.documentElement,ua=navigator.userAgent||'';
  function app(){return !!(navigator.standalone||(window.matchMedia&&(matchMedia('(display-mode:standalone)').matches||matchMedia('(display-mode:minimal-ui)').matches)))}
  var K='vlInstalled';function got(){try{return localStorage.getItem(K)==='1'}catch(e){return false}}
  function setGot(v){try{if(v)localStorage.setItem(K,'1');else localStorage.removeItem(K)}catch(e){}}
  /* 이미 설치한 기기에서는 브라우저로 열어도 설치 버튼을 숨김. 설치 창이 다시 뜰 수 있으면(=삭제됨) 다시 보임 */
  function mark(){var a=app();if(a)setGot(1);H.classList.toggle('is-app',a||got())}
  if(window.VLbip)setGot(0);
  mark();
  window.addEventListener('vlbip',function(){setGot(0);mark()});
  if(navigator.getInstalledRelatedApps)navigator.getInstalledRelatedApps().then(function(l){if(l&&l.length){setGot(1);mark()}}).catch(function(){});
  if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})});
  var ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),and=/Android/i.test(ua),
      inapp=/NAVER\(|KAKAOTALK|Instagram|FBAN|FBAV|FB_IAB|Line\/|DaumApps|Threads|Barcelona/i.test(ua)||(and&&/; wv\)/.test(ua)),
      sam=/SamsungBrowser/i.test(ua),ff=/Firefox|FxiOS/i.test(ua),mac=/Macintosh/.test(ua)&&/Safari/.test(ua)&&!/Chrome|Chromium|Edg/.test(ua);
  var share='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
  function ol(a){return '<ol>'+a.map(function(x){return '<li><span>'+x+'</span></li>'}).join('')+'</ol>'}
  function note(t){return '<p class="ins-n">'+t+'</p>'}
  var done='이미 설치하셨다면 홈 화면의 <b>르웨스트 상담</b> 아이콘을 눌러 주세요.<br><button type="button" data-had style="margin-top:10px;background:none;border:0;padding:4px 0;text-decoration:underline;color:inherit;font:inherit;cursor:pointer">이미 설치했어요 (설치 버튼 숨기기)</button>';
  function body(){
    if(window.VLbip)return '<button type="button" class="ins-go" data-go>설치하기</button>'+note('버튼을 누른 뒤 나오는 창에서 <b>설치</b>를 한 번 더 눌러 주세요.');
    if(ios&&inapp)return ol(['아래 버튼으로 주소를 복사해 주세요','<b>사파리</b>를 열고 주소창에 붙여넣어 주세요','열린 화면에서 <b>앱 설치</b>를 다시 눌러 주세요'])+'<button type="button" class="ins-go" data-copy style="margin-top:14px">주소 복사하기</button>';
    if(ios)return ol(['화면 아래나 위의 <b>공유</b> '+share+' 버튼을 눌러 주세요','목록에서 <b>홈 화면에 추가</b>를 눌러 주세요','오른쪽 위 <b>추가</b>를 누르면 끝입니다'])+note('공유 버튼이 안 보이면 <b>···</b> 버튼을 먼저 눌러 주세요.');
    if(and&&inapp)return '<a class="ins-go" href="intent://'+location.host+'/?install=1#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(location.origin+'/?install=1')+';end">크롬에서 열고 설치하기</a>'+note('지금 보시는 앱 안에서는 설치할 수 없어 크롬으로 엽니다.');
    if(sam)return ol(['화면 아래 <b>≡</b> 버튼을 눌러 주세요','<b>현재 페이지 추가</b>를 눌러 주세요','<b>홈 화면</b>을 고르고 <b>추가</b>를 눌러 주세요'])+note(done);
    if(and)return ol(['화면 오른쪽 위 <b>⋮</b> 버튼을 눌러 주세요','<b>홈 화면에 추가</b>를 눌러 주세요','<b>설치</b>를 누르면 끝입니다'])+note(done);
    if(mac)return ol(['화면 맨 위 <b>파일</b> 메뉴를 눌러 주세요','<b>Dock에 추가</b>를 눌러 주세요','<b>추가</b>를 누르면 끝입니다']);
    if(ff)return ol(['<b>크롬</b>이나 <b>엣지</b>로 이 홈페이지를 열어 주세요','<b>앱 설치</b> 버튼을 다시 눌러 주세요']);
    return ol(['주소창 오른쪽 끝의 <b>설치</b> 아이콘을 눌러 주세요','나오는 창에서 <b>설치</b>를 누르면 끝입니다'])+note('아이콘이 안 보이면 브라우저 메뉴에서 <b>설치</b>를 찾아 주세요. 이미 설치하셨다면 바탕 화면이나 시작 메뉴에서 여실 수 있습니다.')}
  function is(){return !d.hidden}
  function shut(){if(d.hidden)return;d.hidden=true;document.body.style.overflow='';if(last&&last.offsetParent)try{last.focus({preventScroll:true})}catch(e){}}
  function close(){shut();if(window.VLG)VLG.release()}
  function open(el){last=el||null;c.innerHTML=body();d.hidden=false;document.body.style.overflow='hidden';try{p.focus({preventScroll:true})}catch(e){}if(window.VLG)VLG.open('ins')}
  function ask(){var e=window.VLbip;if(!e)return;window.VLbip=null;
    try{e.prompt();e.userChoice.then(function(r){if(r&&r.outcome==='accepted'&&is())c.innerHTML=note('설치하고 있습니다. 잠시 뒤 홈 화면에서 <b>르웨스트 상담</b> 아이콘을 찾아 주세요.');else if(is())c.innerHTML=body()}).catch(function(){})}catch(x){if(is())c.innerHTML=body()}}
  if(window.VLG)VLG.reg('ins',is,shut);
  document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('[data-ins]');if(!t)return;e.preventDefault();e.stopPropagation();
    var nav=t.closest('.nav');if(nav){var x=nav.querySelector('.x');if(x)x.click();setTimeout(function(){window.VLbip?ask():open(null)},420);return}
    window.VLbip?ask():open(t)},true);
  d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.ins-x')){close();return}
    if(e.target.closest('[data-go]')){ask();return}
    var b=e.target.closest('[data-copy]');if(b){var u=location.origin+'/?install=1',ok=function(){b.textContent='복사했습니다'},no=function(){var i=document.createElement('textarea');i.value=u;i.style.cssText='position:fixed;opacity:0';d.appendChild(i);i.select();try{document.execCommand('copy');ok()}catch(_){}i.remove()};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,no);else no()}});
  document.addEventListener('keydown',function(e){if(!is())return;if(e.key==='Escape'){close();return}
    if(e.key==='Tab'){var a=d.querySelectorAll('button,a[href]'),f=a[0],l=a[a.length-1];if(!d.contains(document.activeElement)||(e.shiftKey&&(document.activeElement===f||document.activeElement===p))){e.preventDefault();l.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus()}}});
  window.addEventListener('vlbip',function(){if(is())c.innerHTML=body()});
  window.addEventListener('appinstalled',function(){window.VLbip=null;if(is())c.innerHTML=note('설치했습니다. 홈 화면의 <b>르웨스트 상담</b> 아이콘으로 여실 수 있습니다.')});
  /* 다른 앱에서 크롬·사파리로 넘어온 경우 안내 창을 바로 엶 */
  if(/[?&]install=1/.test(location.search)&&!app()){try{history.replaceState(history.state,'',location.pathname+location.hash)}catch(e){}setTimeout(function(){open(null)},900)}
  window.addEventListener('appinstalled',function(){setGot(1);setTimeout(mark,4000)});
  d.addEventListener('click',function(e){var t=e.target;if(t&&t.closest&&t.closest('[data-had]')){setGot(1);mark();close()}});
})();
