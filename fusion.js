(() => {
 'use strict';
 const root=document.getElementById('fusion');
 if(!root || !window.SHORE)return;
 const cn=document.documentElement.lang.startsWith('zh'), L=(en,zh)=>cn?zh:en;
 const node=id=>document.getElementById('fx-'+id);
 const steps=[...root.querySelectorAll('.fx-step')];
 const svgNS='http://www.w3.org/2000/svg';
 function add(parent,tag,attributes,content){
   const el=document.createElementNS(svgNS,tag);
   for(const [key,value] of Object.entries(attributes))el.setAttribute(key,value);
   if(content!=null)el.textContent=content;
   parent.append(el);return el;
 }
 const mint='#67f4ce',gold='#ffcf82',white='#e2f6fb';
 const xy=([lon,lat])=>[+(5400*(lon-121.828)).toFixed(1),+(252-(lat-30.847)*6290).toFixed(1)];
 const land=window.SHORE[0],shore=land.map(xy);
 // Same shoreline contact indices as the inspection. The paths are illustrative.
 const A=shore[688], B=shore[576], C=shore[416], found=[795,349];
 const segment=shore.slice(355,800);
 const coast='M'+segment.join('L');
 node('coast').setAttribute('d',coast+'L1000 -150H-500Z');
 node('seaShape').setAttribute('d',coast+'L1050 -90V520H-500Z');
 const line=(parent,d,color,width,attrs={})=>add(parent,'path',{d,stroke:color,'stroke-width':width,fill:'none','stroke-linecap':'round','stroke-linejoin':'round',...attrs});
 for(let i=0;i<8;i++){
   line(node('depth'),coast,'#5fe6d7',1.2,{opacity:.17-i*.015,transform:'translate(0 '+(i*i*2+7*i+8)+')'});
 }
 for(let j=0;j<9;j++){
   const y=35+52*j;
   for(let i=0;i<10;i++){
     const x=24+92*i+22*(j%2),v=Math.sin((i-j)*.75)*13;
     line(node('flow'),'M'+x+' '+y+'q18 1 29 '+v+'m-7 -2l7 2 -4 6',white,1.5,{opacity:.13,transform:'rotate(-15 '+x+' '+y+')'});
   }
 }
 function dot(parent,pt,r,fill,other={}){
   return add(parent,'circle',{cx:pt[0],cy:pt[1],r,fill,...other});
 }
 function text(parent,pt,msg,size,tone,align='middle'){
   return add(parent,'text',{x:pt[0],y:pt[1],fill:tone,'font-size':size,'text-anchor':align,'dominant-baseline':'central'},msg);
 }
 const states=[
   [L('Drift model alone','仅用漂移模型'),L('3 possible areas','3 处候选岸段'),L('Three possible entry points','三段岸线都可能是入水点'),L('Different wind exposure can send two bottles on different paths. The discovery location alone cannot tell us which route this one took.','即使从同一点出发，受风面积不同的瓶子也会走上不同路径。只凭发现位置，很难判断这只瓶子经过了哪段岸线。')],
   [L('After tracking','轨迹修正'),L('A few hours back','回溯几小时'),L('The last shore contact was at A','最近一次触岸在 A 岸段'),L('The route through A best matches the observed drift in this example. The bottle could have entered the water here, or an incoming tide could have lifted it off the shore.','在示例中，经过 A 的路径最符合小船记录的漂移方向和速度。瓶子可能在这里入水，也可能只是被潮水重新带离岸边。')],
   [L('Combined prediction','综合回溯预测'),L('About 10 days in water','累计浸水约 10 天'),L('Check shoreline C first','优先核查上海南汇 C 岸段'),L('A explains only the last few hours. Allowing for earlier stranding and refloating, the route through B to C fits the longer time in water. C is a lead for a field check.','从 A 漂到发现点只需几小时，难以解释约 10 天的浸水时间。沿潮汐继续回推，B 可能是一次搁浅，C 更符合入水时间。')]
 ];
 let active=2;
 function choose(stage){
   active=stage;
   node('mobile').textContent=steps[stage].querySelector('.fx-sentence>span').textContent;
   steps.forEach((b,i)=>{
     b.setAttribute('aria-pressed',String(i===stage));
     b.classList.toggle('included',i<stage);
   });
   ['kind','ref','title','detail'].forEach((k,i)=>node(k).textContent=states[stage][i]);
   const fg=node('traces'),labels=node('labels');
   fg.replaceChildren();labels.replaceChildren();
   node('map').setAttribute('aria-label',states[stage][2]+'。'+states[stage][3]);
   const main='M'+found+'C730 311 706 218 '+A;
   const earlier='C640 343 488 405 '+B+'C287 410 164 426 '+C;
   const choices=[main,'M'+found+'C621 422 493 230 '+B,'M'+found+'C506 463 353 329 '+C];
   const route=stage===2?main+earlier:main;
   for(let j=0;j<3;j++){
     const end=[A,B,C][j],xx=end[0],yy=end[1];
     const opacity=stage===0?.35:.12;
     for(let i=-4;i<=4;i++){
       const yy0=yy+5*Math.sin(i*12+j);
       const d='M'+found+' Q'+(xx+(795-xx)*.48+i*13)+' '+((yy0+349)/2+58+20*i)+' '+end;
       line(fg,d,'#8ec7d5',1.5,{opacity:opacity*.6});
     }
     if(stage===0||j>0)line(fg,choices[j],'#bddde5',stage===0?3:2,{'stroke-dasharray':'7 9',opacity:stage===0?.85:.32});
   }
   if(stage>0){
     line(fg,route,mint,13,{opacity:.16});
     const arc=line(fg,route,mint,4.4,{class:'fx-path',pathLength:1});
     const length=arc.getTotalLength();
     const count=stage===1?4:13;
     for(let i=1;i<=count;i++){
       const k=i/(count+1), p=arc.getPointAtLength(length*k),q=arc.getPointAtLength(length*k+1);
       if([A,B,C].some(([x,y])=>Math.hypot(x-p.x,y-p.y)<40))continue;
       if(i%2===0){
         const angle=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;
         add(fg,'path',{d:'M-8 -7 4 0 -8 7',transform:'translate('+p.x+' '+p.y+')rotate('+angle+')',stroke:mint,'stroke-width':4,fill:'none',class:'fx-mark',style:'--delay:'+k+'s'});
       }else dot(fg,[p.x,p.y],4.8,'#083448',{stroke:mint,'stroke-width':3,class:'fx-mark',style:'--delay:'+k+'s'});
     }
   }
   const key=stage===1?0:stage===2?2:-1;
   const name=['A','B','C'];
   [A,B,C].forEach((point,j)=>{
     const [x,y]=point,hi=j===key,pass=stage===2&&j<2;
     const tone=hi?gold:pass?mint:white;
     if(hi){
       dot(labels,point,56,gold,{opacity:'.22',filter:'url(#fx-blur)'});
       dot(labels,point,37,'none',{stroke:gold,'stroke-width':2,'stroke-dasharray':'3 6'});
       dot(labels,point,50,'none',{stroke:gold,'stroke-width':1,opacity:.5});
     }
     dot(labels,point,hi?24:20,hi?tone:'#093242',{stroke:tone,'stroke-width':2.7});
     text(labels,[x,y],name[j],hi?27:24,hi?'#062634':tone);
     if(stage>0&&(j===0||stage===2)){
       const word=j===0?L('Last contact','最近触岸'):j===1?L('Possible stop','可能再漂浮'):L('Check first','优先核查');
       const align=j===0?'end':'middle';
       text(labels,j===0?[x-53,y-4]:[x,y-(hi?72:48)],word,23,tone,align);
     }
   });
   dot(labels,found,16,'#f5fffc25',{stroke:white,'stroke-width':2});
   dot(labels,found,7,'white');
   text(labels,[found[0]+2,found[1]+36],L('Found','发现点'),22,white);
   const caption=stage===0?L('Possible paths','可能路径'):stage===1?L('Best track match','轨迹匹配'):L('Time-constrained route','时间修正后的路径');
   line(labels,'M34 406H82',stage===0?white:mint,3.5,stage===0?{'stroke-dasharray':'6 6'}:{});
   text(labels,[98,406],caption,21,white,'start');
 }
 steps.forEach((btn,i)=>{
  btn.onclick=()=>choose(i);
  btn.onkeydown=e=>{
   if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();
   const next=(i+(['ArrowUp','ArrowLeft'].includes(e.key)?2:1))%3;
   steps[next].focus();choose(next);
  }
 });
 choose(active);
})();
