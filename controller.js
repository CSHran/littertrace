/* LitterTrace. Saved particle endpoints and independent simulated wind pairs. */
(() => {
  'use strict';
  const id = name => document.getElementById(name);
  const cn = document.documentElement.lang.startsWith('zh');
  const tr = (en, zh) => cn ? zh : en;
  const data = window.LAB_DATA;
  const buttons = [...id('experiment').querySelectorAll('button')];
  const slider = id('slider'), replay = id('replay');
  const initialIntro = id('labintro').textContent;
  const windIntro = tr('Backtrack from the same point twice. The two lines stop when each simulation first reaches shore. The faint lines show the other runs.', '从同一发现点按两种风偏假设反向追踪。每条线在首次触岸时停止，淡色线为其他模拟轨迹。');
  const pad = n => String(n).padStart(2,'0');
  const rad = deg => deg * Math.PI / 180;
  function separation([x,y], [a,b]) {
    const h = Math.sin(rad(y-b)/2)**2 + Math.cos(rad(y))*Math.cos(rad(b))*Math.sin(rad(x-a)/2)**2;
    return 12742000*Math.asin(Math.sqrt(h));
  }
  const contacts = new Map();
  for (const {properties:p} of window.MODEL) {
    if (!contacts.has(p.particle)) contacts.set(p.particle, {});
    contacts.get(p.particle)[p.scenario] = p.contact;
  }
  const pairs = [...contacts].map(([key, {current, wind1}]) => ({
    key, distance:separation(current.xy, wind1.xy), hours:Math.max(current.hours, wind1.hours)
  })).sort((a,b) => b.distance-a.distance);
  const state = {cn, wind:false, source:1, pair:pairs[0].key, t:1, zoom:1};
  const selected = () => pairs.find(p => p.key === state.pair);
  data.sources.forEach((s,i) => id('places').add(new Option(tr(s.en,s.name),i)));
  id('places').value=String(state.source);
  for(const p of pairs){
    const name = p.key === 'center' ? tr('Center','中心点') : tr('Point ','发现点 ')+p.key.slice(1);
    id('pair').add(new Option(name+'  ·  '+Math.round(p.distance)+' m', p.key));
  }
  let anim = null;
  function labelPlay(){
    replay.textContent = anim!==null ? tr('Pause','暂停') : state.t===1 ? tr('Replay','重播') : tr('Play','播放');
  }
  function stop(){
    if(anim!==null) cancelAnimationFrame(anim);
    anim=null;
    labelPlay();
  }
  function draw() {
    slider.value=Math.round(state.t*1000);
    const min = Math.round(state.wind ? state.t*selected().hours*60 : 480+state.t*720);
    const stamp=(state.wind?'−':'')+pad(Math.floor(min/60))+':'+pad(min%60);
    id('clock').textContent=stamp;
    slider.setAttribute('aria-valuetext',stamp+(state.wind?tr(' from discovery',' 相对发现时间'):' UTC+8'));
    window.plotTrace(state);
  }
  function play(){
    if(anim!==null) return stop();
    if(state.t===1) state.t=0;
    const start = performance.now()-state.t*8000;
    function next(now) {
      state.t=Math.min(1, Math.max(0,(now-start)/8000));
      draw();
      if (state.t>=1) stop();
      else anim = requestAnimationFrame(next);
    }
    anim = requestAnimationFrame(next);
    labelPlay();
  }
  function refresh(){
    state.zoom=1; state.t=1; stop();
    const source=data.sources[state.source], total=data.particles.length, pct=100*source.count/total;
    id('fraction').textContent=pct.toFixed(1)+'%';
    const n=source.count+' / '+total.toLocaleString('en-US');
    id('count').textContent=tr(n+' endpoints within 3 km','3 公里内的粒子终点占 '+n);
    document.querySelector('#ensemble .meter > div').style.width=pct+'%';
    id('dist').textContent=Math.round(selected().distance)+' m';
    draw();
  }
  function setMode(wind) {
    state.wind=wind;
    id('ensemble').hidden=wind;
    id('wind').hidden=!wind;
    buttons.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===Number(wind))));
    id('labintro').textContent=wind?windIntro:initialIntro;
    const legend=wind ? [
      ['#62eed2',tr('Current only','仅海流')],['#ffb457',tr('Current + 1% wind','海流 + 1% 风偏')]
    ] : [
      ['#f8fcff',tr('GPS · UTC+8','GPS · 北京时间')],['#ffb457',tr('Endpoints','回溯终点')],['#62eed2',tr('Stranded','触岸点')]
    ];
    id('legend').innerHTML=legend.map(([color,label])=>'<span><i style="background:'+color+'"></i>'+label+'</span>').join('');
    refresh();
  }
  replay.addEventListener('click',play);
  slider.addEventListener('input',()=>{ state.t=slider.valueAsNumber/1000;stop();draw(); });
  buttons.forEach((b,i) => b.addEventListener('click',()=>setMode(i===1)));
  id('places').addEventListener('change',e=>{state.source=Number(e.target.value);refresh();});
  id('pair').addEventListener('change',e=>{state.pair=e.target.value;refresh();});
  for(const [key,factor] of [['plus',1.25],['minus',.8],['reset',0]]) {
    id(key).addEventListener('click',()=>{
      state.zoom=factor ? Math.max(.75,Math.min(2.5,factor*state.zoom)) : 1;
      draw();
    });
  }
  id('method').addEventListener('click',()=>{
    const el=id('methodtext');
    el.open=true;
    el.querySelector('summary').focus({preventScroll:true});
    el.scrollIntoView({block:'center'});
  });
  document.addEventListener('visibilitychange',()=>{ if(document.hidden)stop(); });
  setMode(false);
  if('ResizeObserver' in window) new ResizeObserver(draw).observe(id('sea'));
  else window.addEventListener('resize',draw);
})();
