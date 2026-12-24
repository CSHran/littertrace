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
 $('#heroImg img').src=b.querySelector('img').src;
})
const dialog=$('#film'),video=$('video')
all('[data-film]').forEach(b=>b.onclick=()=>{dialog.showModal();video.currentTime=0;video.play().catch(()=>{})})
$('#close').onclick=()=>{video.pause();dialog.close()}
dialog.onclick=e=>{if(e.target===dialog){video.pause();dialog.close()}}
dialog.oncancel=dialog.onclose=()=>video.pause()
const steps=all('#steps details')
steps.forEach(s=>s.ontoggle=()=>{if(!s.open)return;
 steps.forEach(d=>{if(d!==s)d.open=false})
 $('#techpic').src='assets/media/p'+s.dataset.pic+'.webp';
 $('#techpic').alt=s.querySelector('summary').textContent
})
const notes=[
 T('The detector picked up the background around the bag. Even a near-perfect score can describe the wrong surface.','算法选中了袋子周围的背景。即使分数接近满分，分析的也可能是错误的表面。'),
 T('The selected dark patch is too small to represent the item. A person needs to outline the plastic first.','模型选中的暗色小块无法代表整个目标。应由人工先标注塑料所在区域。'),
 T('A low score here tells us little. With so few pixels on the target, we cannot rule out attached growth.','低分并不能说明附着物少。检测到的目标像素太少，无法排除表面生长的可能。'),
 T('The detector covered only part of the object. Inspect the missing edges before drawing conclusions about growth.','检测框仅覆盖部分物体。需要先核对遗漏的边缘，再判断表面的附着情况。')
]
const samples=window.LAB_DATA.samples,box=$('#samples')
samples.forEach((s,i)=>{
 const b=document.createElement('button'),im=new Image();im.alt='';im.src=s.input;
 b.append(im,document.createTextNode(T('Sample ','样图 ')+String(s.id).padStart(2,'0')));box.append(b);
 b.onclick=()=>{
  all('#samples button').forEach(x=>x.setAttribute('aria-pressed',b===x))
  $('#input').src=s.input;$('#result').src=s.result;
  $('#caseid').textContent=T('Sample 0','样图 0')+s.id+T('   /   Review needed','   /   待复核')
  $('#conf').textContent=s.confidence.toFixed(2)
  $('#score').textContent=s.score.toFixed(1)+' / 100'
  $('#assessment').textContent=notes[i]
 }
})
box.firstElementChild.click()
$('#download').onclick=()=>{
 const headings=T('Site,Date,Observer code,Route type,Survey ID,Tide,Wind,Start time,End time,Targeted search km,Model candidate,Uncertainty radius km,Sluice log reference,Matching litter,Contrary evidence,Verified leads,Verification record,Trackers launched,Trackers recovered,Mandatory patrol completed,Notes','地点,日期,观察员编号,路线类型,调查编号,潮汐,风况,开始时间,结束时间,专项排查里程（公里）,模型候选点,不确定半径（公里）,闸门记录编号,同类垃圾,相反证据,已核实线索数,核实凭证,投放船数,回收船数,规定巡查已完成,备注')
 const rows=[headings];for(const site of ['A','B'])for(const mode of [T('Usual','常规'),T('Model-guided','模型引导')])rows.push([site,'','',mode,...Array(17).fill('')].join(','))
 const u=URL.createObjectURL(new Blob(['\ufeff'+rows.join('\r\n')],{type:'text/csv;charset=utf-8'}))
 const a=document.createElement('a');a.href=u;a.download='LitterTrace-'+T('Pilot','现场核查表')+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)
}
})()

;(()=>{
const pic=document.querySelector('#cadpic'),buttons=document.querySelectorAll('#cads button');
buttons.forEach(b=>b.onclick=()=>{
 buttons.forEach(el=>el.setAttribute('aria-pressed',el===b));
 pic.src='assets/media/cad'+b.dataset.view+'.webp';pic.alt=b.textContent;
})
const full=document.querySelector('#full'),close=full.querySelector('button')
close.onclick=()=>full.close()
full.onclick=e=>{if(e.target===full)full.close()}
document.querySelectorAll('#input,#result,#cadpic').forEach(im=>{
 const show=()=>{full.querySelector('img').src=im.src;full.querySelector('img').alt=im.alt;full.querySelector('span').textContent=im.alt;full.showModal()}
 im.tabIndex=0;im.setAttribute('role','button')
 im.setAttribute('aria-label',(document.documentElement.lang=='en'?'Enlarge image · ':'放大图片 · ')+im.alt)
 im.onclick=show;im.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();show()}}
})
})()
