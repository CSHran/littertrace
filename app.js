(()=>{
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],cn=document.documentElement.lang.startsWith('zh'),T=(e,z)=>cn?z:e;
const hdr=$('header'), menu=$('.menu'), nav=all('nav a');
function onscroll(){
 hdr.classList.toggle('dark',scrollY>35)
 let a=nav.filter(x=>$(x.hash).getBoundingClientRect().top<innerHeight*.4).pop();
 if(scrollY+innerHeight>document.documentElement.scrollHeight-6)a=nav[nav.length-1];
 nav.forEach(x=>x.classList.toggle('active',x===a))
}
addEventListener('scroll',onscroll,{passive:true});onscroll();
function expand(bool){hdr.classList.toggle('open',bool);menu.setAttribute('aria-expanded',bool)}
menu.onclick=()=>expand(!hdr.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)})
all('[data-ref]').forEach(a=>{a.href=window.CITE[a.dataset.ref];a.target='_blank';a.rel='noopener noreferrer'})
all('[data-shot]').forEach(b=>b.onclick=()=>{
 all('[data-shot]').forEach(x=>x.setAttribute('aria-pressed',b===x))
 $('#heroImg').classList.toggle('other',b.dataset.shot!=='1')
 $('#heroImg').dataset.image=b.dataset.shot;
 $('#heroImg img').src=b.querySelector('img').src;
})

// The patrol illustrates the team's bottle case. Each stage can be inspected independently.
const stages=[
 [T('Aerial survey','无人机俯视'),T('Find the blue cap','锁定蓝盖瓶'),T('The drone scans the water. An operator checks the blue cap and crushed shape, then records the time and position of this bottle.','无人机俯视扫描水面。操作员核对蓝色瓶盖和凹陷的瓶身，记录首次发现的时间和位置。')],
 [T('Rotary bay','旋转投放舱'),T('Release a single boat','从底部投放一艘船'),T('A servo moves the opening under one bay. The selected boat drops through the base. The other boats stay in their slots.','中心舵机带动底盘旋转，让底部开口对准指定船舱。只有这一艘船从下方落水，其余小船留在舱内。')],
 [T('Solar tracker','跟踪船定位'),T('Follow the same bottle','跟住同一个目标'),T('The bow camera points at the bottle. We combine the boat’s GPS position and heading with the bottle’s bearing and range to estimate its path.','船头镜头对准瓶子。将小船的 GPS 坐标和航向，与镜头测得的目标方位及估算距离结合，逐点还原瓶子的漂移轨迹。')],
 [T('Illustrative algae mask','藻类附着区域示意'),T('Read the waterline','观察水线附近的藻类'),T('Green patches cluster along the lower edge. The proposed model combines the fraction of visible surface covered by algae with temperature and water quality.','瓶身下沿有成片的绿色附着物。计划用藻类覆盖面积占可见瓶身的比例，结合水温和水质，估算累计浸水天数。')],
 [T('Time comparison','时间线索对照'),T('Was this its first landfall?','它可能不止一次靠岸'),T('In this example, algae suggest about 10 days in water. Backtracking reaches shore in just hours. The bottle may have stranded and floated off again, so we would check earlier tides too.','案例中，藻类提示累计浸水约 10 天，轨迹只需回溯几小时就触岸。瓶子可能曾经搁浅，后来又被潮水带走。还要继续核查更早的潮汐和岸段。')]
];
const stageButtons=all('#stepsNew button'),scenes=all('#monitor .scene'),go=$('#patrol'),screen=$('#monitor');
const dayBar=$('.days'),duration=[4000,3800,4700,4800,2400];
for(let d=1;d<=10;d++){const marker=document.createElement('span'); marker.textContent=d;dayBar.append(marker)}
let pos=0,progress=0,playing=false,started=false,done=false,last=0,rafId;
const play='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M7 4 20 12 7 20Z"/></svg>';
const pause='<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke-width="4" d="M8 5v14m8-14v14"/></svg>';
function paint(){
 const k=progress;
 stageButtons[pos].style.setProperty('--done',100*k+'%');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const p=reduced?1:k;
 if(pos===0){
   $('.aerial .beam').style.left=(7+p*86)+'%';
   $('.aerial .cross').style.transform='scale('+(1+.5*(1-p)**3)+')';
   $('.aerial img').style.transform='scale('+(1+p*.11)+')';
 }else if(pos===1){
   $('.sector').style.transform='rotate('+(-119+144*(1-(1-Math.min(1,p*1.6))**3))+'deg)';
   $('.launch').style.transform='translateY('+(-115*Math.max(0,1-Math.max(0,p-.60)*3))+'px)';
   $('.launch').style.opacity=Math.max(0,(p-.6)*7);
 }else if(pos===2){
   $('.range').style.strokeDashoffset=-p*109;
   $('.signal').setAttribute('r',10+24*((p*4)%1));
   $('.signal').style.opacity=1-(p*4)%1;
 }else if(pos===3){
   const x= Math.min(1,p*1.26);
   $('.algae .beam').style.left=(x*100)+'%';
   $('#wipe').setAttribute('width',600*x);
 }else{
   const elapsed=Math.round(Math.min(p*1.4,1)*10);
   Array.from(dayBar.children).forEach((el,i)=>el.classList.toggle('lit',i<elapsed));
 }
}
function labels(){
 go.innerHTML=(playing?pause:play)+(done?T('Replay patrol','重新巡检'):playing?T('Pause','暂停巡检'):started?T('Resume','继续巡检'):T('Start patrol','开始巡检'));
 $('#nextFrame').hidden=pos===4;$('#toLab').hidden=pos!==4;
}
function show(i){
 pos=i;progress=0;done=false;
 screen.dataset.frame=i;
 const [cam,title,desc]=stages[i];
 $('#frameNo').textContent='0'+(i+1)+' / 05';$('#viewName').textContent=cam;
 $('#stepTitle').textContent=title;$('#explain').textContent=desc;
 scenes.forEach((s,j)=>s.hidden=i!==j);
 stageButtons.forEach((btn,j)=>{btn.setAttribute('aria-pressed',i===j);btn.style.setProperty('--done',j<i?'100%':'0%')});
 labels();paint()
}
function run(now){
 if(!playing)return;
 progress=Math.min(1,progress+Math.min(now-last,100)/duration[pos]);last=now;paint();
 if(progress>=1){
  if(pos===4){playing=false;done=true;labels();return}
  show(pos+1)
 }
 rafId=requestAnimationFrame(run)
}
function begin(i){
 cancelAnimationFrame(rafId);started=true;playing=true;
 if(i!==undefined)show(i);
 last=performance.now();labels();rafId=requestAnimationFrame(run);
}
function stop(){playing=false;cancelAnimationFrame(rafId);labels()}
stageButtons.forEach((b,i)=>b.onclick=()=>begin(i));
$('#nextFrame').onclick=()=>begin(Math.min(pos+1,4));
go.onclick=()=>playing?stop():begin(done?0:undefined);
$('[data-start]').onclick=()=>{$('#system').scrollIntoView({block:'start'});begin(0)};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});
show(0);
const objects=[
['bottle',10,T('A band of growth','水线附近有一条附着带'),T('The blue cap confirms the target. The close-up shows a green band caught in the ridges along the underside.','蓝色瓶盖帮助确认目标。侧面近照里，瓶底朝下的几道凹槽间有一条绿色附着带。')],
['float',18,T('A dense fringe','下缘有厚密的附着层'),T('The top looks orange and relatively bare. At the waterline, a thick fringe covers much of the lower face.','俯视时，浮球顶部仍是橙色。从水面看，下半部却有大面积、厚密的附着物。')],
['cup',2,T('Scattered flecks','杯沿只有零散斑点'),T('The dark ring is the lid. A few green specks are visible along the wet edge of the cup.','深色的一圈是杯盖。靠近水面后，才能看到杯身浸水边缘的少量绿色斑点。')],
['can',6,T('Patchy growth','桶身下沿有断续的附着斑'),T('The handle and yellow cap identify the canister. Green patches interrupt the white surface near the waterline.','黄色桶盖和把手便于辨认。桶身露在水面上的部分大多仍是白色，靠近水线处有断续的绿色斑块。')]
];
const picks=all('#objects button');
picks.forEach((btn,i)=>btn.onclick=()=>{
 picks.forEach(b=>b.setAttribute('aria-pressed',btn===b));
 const [id,days,what,why]=objects[i];
 [$('#above'),$('#beside')].forEach((im,j)=>{
 im.src='assets/media/'+(j?'side-':'air-')+id+'.webp';
 im.alt=btn.textContent+' · '+im.parentNode.querySelector('span').textContent;
 im.parentNode.setAttribute('aria-label',T('Enlarge ','放大')+im.alt)
 });
 $('#age').textContent=cn?'约 '+days+' 天':'≈ '+days+' days';
 $('#growth').textContent=what;$('#observation').textContent=why;
 $('#origin').textContent=i===0?T('Pitch film · concept frames','项目视频 · 概念画面'):T('AI-generated comparison','AI 生成 · 模拟对照');
});
picks[0].click();
const full=$('#full');
all('.enlarge').forEach(b=>b.onclick=()=>{
 const im=b.querySelector('img');full.querySelector('img').src=im.src;
 full.querySelector('img').alt=im.alt;full.querySelector('span').textContent=im.alt;full.showModal();
});
full.querySelector('button').onclick=()=>full.close();full.onclick=e=>{if(e.target===full)full.close()};
const bays=$('#bays');
bays.oninput=()=>{
 const n=Number(bays.value);$('#nBays').textContent=n;
 $('#revenue').textContent='¥'+(n*20000).toLocaleString('en-US');
 bays.setAttribute('aria-valuetext',n+T(' bays',' 个海湾'));
};bays.oninput();
const observe=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('seen');observe.unobserve(entry.target)}
}));observe.observe($('.bars'));


$('#download').onclick=()=>{
 const headings=T('Site,Date,Observer code,Route type,Survey ID,Tide,Wind,Start time,End time,Targeted search km,Model candidate,Uncertainty radius km,Sluice log reference,Matching litter,Contrary evidence,Verified leads,Verification record,Trackers launched,Trackers recovered,Mandatory patrol completed,Notes','地点,日期,观察员编号,路线类型,调查编号,潮汐,风况,开始时间,结束时间,专项排查里程（公里）,模型候选点,不确定半径（公里）,闸门记录编号,同类垃圾,相反证据,已核实线索数,核实凭证,投放船数,回收船数,规定巡查已完成,备注')
 const rows=[headings];for(const site of ['A','B'])for(const mode of [T('Usual','常规'),T('Model-guided','模型引导')])rows.push([site,'','',mode,...Array(17).fill('')].join(','))
 const u=URL.createObjectURL(new Blob(['\ufeff'+rows.join('\r\n')],{type:'text/csv;charset=utf-8'}))
 const a=document.createElement('a');a.href=u;a.download='LitterTrace-'+T('Pilot','现场核查表')+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)
}
})()
