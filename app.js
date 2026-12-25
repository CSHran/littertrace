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
const views=all('#cads button'),cad=$('#cadpic');
views.forEach(b=>b.onclick=()=>{
 views.forEach(view=>view.setAttribute('aria-pressed',view===b));
 cad.src='assets/media/cad'+b.dataset.view+'.webp';
 cad.alt=b.dataset.alt;
 $('#cad-note').textContent=b.dataset.note;
});
all('.enlarge,.build-zoom').forEach(b=>b.onclick=()=>{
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
