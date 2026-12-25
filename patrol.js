(() => {
'use strict';
const $=q=>document.querySelector(q), all=q=>Array.from(document.querySelectorAll(q));
const cn=document.documentElement.lang.startsWith('zh'), L=(en,zh)=>cn?zh:en;
const data={"detect":[[1060.677,483.797,207,0.398],[1067.062,485.838,207.097,0.395],[1071.96,489.081,208.027,0.39],[1075.202,493.446,209.905,0.383],[1076.645,498.824,212.688,0.374],[1076.177,505.079,216.334,0.364],[1073.723,512.057,220.8,0.352],[1069.253,519.582,226.041,0.339],[1062.78,527.468,232.017,0.326],[1054.366,535.516,238.683,0.311],[1044.12,543.527,245.996,0.296],[1032.197,551.3,253.914,0.28],[1018.796,558.641,262.393,0.264],[1004.156,565.366,271.391,0.249],[988.55,571.309,280.865,0.233],[972.276,576.32,290.771,0.219],[955.657,580.275,301.066,0.205],[939.025,583.074,311.708,0.192],[922.716,584.648,322.654,0.181],[907.064,584.958,333.86,0.171],[892.386,583.995,345.283,0.162],[878.982,581.785,356.882,0.156],[867.121,578.381,368.611,0.151],[857.038,573.869,380.429,0.148],[848.93,568.362,392.293,0.147],[842.948,561.998,404.16,0.148],[839.197,554.934,415.986,0.151],[837.735,547.347,427.728,0.156],[838.571,539.427,439.344,0.163],[841.671,531.372,450.791,0.171],[846.957,523.383,462.025,0.181],[853.724,515.658,473.004,0.192],[861.266,508.391,483.684,0.205],[869.34,501.764,494.023,0.219],[877.69,495.942,503.978,0.234],[886.05,491.069,513.505,0.249],[894.154,487.269,522.562,0.264],[901.743,484.635,531.105,0.28],[908.576,483.233,539.092,0.296],[914.434,483.099,546.48,0.311],[919.132,484.236,553.225,0.326],[922.52,486.615,559.285,0.34],[924.489,490.177,564.616,0.352],[924.977,494.834,569.176,0.364],[923.969,500.468,572.922,0.374],[921.496,506.939,575.81,0.383],[917.638,514.086,577.798,0.39],[912.517,521.73,578.843,0.395]],"track":[[176.0,829.11,864.0,571.06],[189.41,826.82,874.5,563.14],[202.75,823.75,884.96,554.06],[215.94,819.93,895.35,543.89],[228.93,815.36,905.62,532.69],[241.64,810.08,915.75,520.56],[254.03,804.1,925.7,507.6],[266.03,797.46,935.44,493.94],[277.61,790.2,944.93,479.71],[288.74,782.34,954.16,465.03],[299.4,773.94,963.1,450.06],[309.57,765.03,971.73,434.95],[319.26,755.67,980.04,419.85],[328.47,745.89,988.01,404.9],[337.22,735.76,995.63,390.26],[345.56,725.31,1002.91,376.06],[353.51,714.62,1009.83,362.43],[361.12,703.72,1016.41,349.5],[368.45,692.69,1022.66,337.38],[375.57,681.57,1028.57,326.15],[382.54,670.43,1034.18,315.9],[389.43,659.31,1039.49,306.69],[396.31,648.28,1044.54,298.56],[403.25,637.39,1049.34,291.55],[410.33,626.7,1053.93,285.66],[417.62,616.26,1058.34,280.89],[425.17,606.12,1062.6,277.21],[433.05,596.33,1066.75,274.59],[441.3,586.95,1070.82,272.97],[449.97,578.0,1074.85,272.3],[459.08,569.54,1078.87,272.49],[468.67,561.61,1082.93,273.47],[478.75,554.24,1087.07,275.14],[489.31,547.47,1091.31,277.42],[500.34,541.32,1095.7,280.21],[511.84,535.82,1100.26,283.42],[523.76,530.99,1105.04,286.95],[536.07,526.86,1110.05,290.74],[548.72,523.43,1115.33,294.69],[561.65,520.73,1120.89,298.74],[574.81,518.74,1126.77,302.84],[588.13,517.49,1132.97,306.93],[601.53,516.96,1139.5,310.98],[614.95,517.16,1146.38,314.97],[628.3,518.07,1153.61,318.89],[641.53,519.68,1161.19,322.74],[654.57,521.99,1169.11,326.55],[667.34,524.96,1177.37,330.34],[679.79,528.59,1185.96,334.15],[691.88,532.84,1194.86,338.02],[703.55,537.69,1204.06,342.01],[714.77,543.1,1213.52,346.19],[725.53,549.05,1223.22,350.6],[735.8,555.51,1233.15,355.33],[745.58,562.42,1243.25,360.43],[754.88,569.77,1253.51,365.96],[763.73,577.5,1263.88,371.98],[772.15,585.58,1274.34,378.54],[780.17,593.97,1284.83,385.67],[787.84,602.61,1295.34,393.41],[795.23,611.48,1305.8,401.77],[802.39,620.53,1316.2,410.75],[809.38,629.71,1326.49,420.35],[816.28,638.98,1336.64,430.53],[823.15,648.3,1346.62,441.25],[830.08,657.62,1356.38,452.46],[837.13,666.91,1365.91,464.09],[844.37,676.12,1375.18,476.04],[851.86,685.22,1384.16,488.23],[859.67,694.17,1392.83,500.53],[867.84,702.93,1401.18,512.84],[876.42,711.46,1409.2,525.03],[885.44,719.74,1416.87,536.96],[894.94,727.74,1424.19,548.51],[904.91,735.41,1431.16,559.53],[915.37,742.74,1437.79,569.9],[926.31,749.71,1444.07,579.48],[937.72,756.28,1450.03,588.16],[949.56,762.44,1455.68,595.82],[961.79,768.16,1461.03,602.36],[974.38,773.44,1466.11,607.69],[987.26,778.25,1470.94,611.75],[1000.38,782.59,1475.56,614.48],[1013.67,786.44,1479.99,615.83],[1027.06,789.8,1484.27,615.8],[1040.48,792.66,1488.43,614.37],[1053.85,795.01,1492.51,611.56],[1067.12,796.85,1496.54,607.42],[1080.19,798.19,1500.56,601.99],[1093.02,799.02,1504.62,595.35],[1105.55,799.35,1508.74,587.58],[1117.71,799.18,1512.96,578.78],[1129.46,798.51,1517.33,569.06],[1140.78,797.36,1521.87,558.55],[1151.63,795.74,1526.62,547.36],[1162.0,793.64,1531.6,535.65]],"coverage":20.4,"px":[46768,229412]};
const frames=$('#scope'), c=frames.getContext('2d',{alpha:false}), monitor=$('#theater');
const chapters=all('#chapters button'),controls=all('#layerSwitch button');
const mint='#65f3d3',gold='#ffca78',white='#f6fffe',pale='#b9d8de',ink='#062532';
const clamp=t=>Math.max(0,Math.min(1,t)), frac=(t,a,b)=>clamp((t-a)/(b-a));
function ease(t){let k=clamp(t);return k*k*(3-2*k)}
const info=[
 [4,L('Aerial survey','空中巡查'),L('A wide view of the water','从空中搜索水面'),L('The quadcopter enters the survey area. Its onboard camera looks for small objects moving differently from the waves.','四旋翼无人机飞入巡查水域。机载云台转向水面，寻找随波漂动的可疑目标。'),L('Patrol area','巡查区域'),L('Nanhui, Shanghai','上海南汇近岸')],
 [4.6,L('Gimbal camera','云台相机'),L('Lock onto one bottle','锁定蓝盖瓶'),L('The camera closes in on a clear bottle. Its blue cap and crushed body help the operator confirm the same object across frames.','云台转动，画面切换到机载视角。相机放大目标，操作员根据蓝色瓶盖和凹陷瓶身确认是同一只瓶子。'),L('Target','目标编号'),'PET–01'],
 [5.8,L('Rotary release','转盘投放'),L('One boat drops through the base','转盘对位，单船入水'),L('The servo turns the opening beneath the selected bay. One solar boat clears the hatch, touches down and settles on the water.','舵机带动底盘旋转，投放口对准指定船舱。一艘太阳能跟踪船脱离舱口，落水后恢复平稳。'),L('Release sequence','投放状态'),''],
 [6.8,L('Tracking','目标跟踪'),L('Two tracks, one target','从船位推算瓶子的位置'),L('The boat changes heading to follow the bottle. Its GPS gives the green track. The camera adds bearing and distance to estimate the gold track.','瓶子随水流漂移，小船调整航向跟随。绿色轨迹来自船载 GPS，结合相机估算的相对方位和距离，得到金色的瓶子轨迹。'),L('Animation frames','模拟跟踪帧'),''],
 [5.4,L('Surface analysis','藻类识别'),L('Trace the patches of algae','沿瓶身识别附着斑块'),L('Scan the bottle’s lower edge and base. The mask picks out green patches within the visible plastic, excluding the blue cap and surrounding water.','扫描瓶底和下沿的绿色斑块，避开蓝色瓶盖和周围水面。用标记区域的像素数除以可见瓶身的像素数，得到示例覆盖率。'),L('Sample coverage','示例覆盖率'),data.coverage+'%'],
 [5.6,L('Neural network','神经网络估时'),L('How long in the water?','累计浸水了多久？'),L('The proposed network combines algae coverage, water temperature and water quality. We use the film’s 10-day example here. The model still needs local calibration.','模型把藻类覆盖率、水温和水质一起输入神经网络，估算累计浸水时间。这里沿用视频的 10 天假设，实际预测还需当地样本校准。'),L('Example estimate','案例估时'),''],
 [8.8,L('Source comparison','位置修正'),L('Is the first shore contact the source?','第一次触岸就是源头吗？'),L('Without timing, the search stops at A after only hours. The 10-day clue suggests earlier stranding and refloating. In this simulation, C becomes a candidate to check.','不加估时，回溯几小时就在 A 点触岸。若累计浸水约 10 天，瓶子可能曾搁浅又被潮水带走。继续回推，C 岸段成为优先核查的候选位置。'),L('Candidate shore','候选岸段'),'']
];
const start=[0]; for(const s of info)start.push(start.at(-1)+s[0]);
const duration=start.at(-1),clock=$('#scrub');clock.max=duration;
let position=0, running=false, finished=false, active=-1, playId=0, prev=0, touched=false;
let maskView=-1, sourceView=-1, pending=false, waitingSince=0, awake=false;
const images=new Map(), path='assets/patrol/';
function bitmap(name){
 if(!images.has(name)){
   if(images.size>=7){
     for(const [key,asset] of images){
       if(asset.complete){images.delete(key);break}
     }
   }
   const im=new Image(); im.decoding='async'; images.set(name,im);
   im.onload=()=>{if(!running)requestAnimationFrame(redraw)};
   im.onerror=()=>{if(!im.dataset.retry){im.dataset.retry=1;im.src=im.src+'?load=2'}};
   im.src=name==='bay'?'assets/media/bay.webp':path+name+'.webp';
 }
 const value=images.get(name);images.delete(name);images.set(name,value);return value
}
function need(name){
 const im=bitmap(name);
 if(im.complete && im.naturalWidth)return im;
 if(!im.complete)pending=true;
 else {c.fillStyle=ink;c.fillRect(0,0,960,540);txt(L('Could not load this scene. Try replay.','画面未载入，请重播。'),480,254,26,white,'center')}
 return null
}
function sequence(name,n,r){
 const frame=Math.round(clamp(r)*(n*16-1)), sheet=frame>>4;
 const im=need(name+sheet);
 if(running && sheet+1<n)bitmap(name+(sheet+1));
 if(im){
  const x=(frame%4)*704,y=((frame>>2)%4)*396;
  c.drawImage(im,x+1,y+1,702,394,0,0,960,540)
 }
 return frame
}
function preload(i){
 const list=[['sky0','sky1'],['eye0','seek0'],['bay','drop0','wet0'],['drift0','drift1'],['near0','inspect','segmented'],[],[]];
 (list[i]||[]).forEach(bitmap)
}
function txt(str,x,y,size=24,col=white,align='left',weight=650){
 c.fillStyle=col;c.font=weight+' '+size+'px DM,"Microsoft YaHei",sans-serif';
 c.textBaseline='middle';c.textAlign=align;c.fillText(str,x,y)
}
function line(points,col,width=2,dash=[]){
 c.beginPath();points.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));c.lineWidth=width;c.strokeStyle=col;c.setLineDash(dash);c.stroke();c.setLineDash([])
}
function dot(x,y,r,col,edge,w=2){
 c.beginPath();c.arc(x,y,Math.max(.1,r),0,Math.PI*2);if(col){c.fillStyle=col;c.fill()}
 if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
}
function ring(x,y,r,col,alpha=1){
 c.save();c.globalAlpha=alpha;dot(x,y,r,null,col,2);c.restore()
}
function grid(){
 const g=c.createRadialGradient(520,274,5,470,240,570);g.addColorStop(0,'#0b3a43');g.addColorStop(1,'#031b29');
 c.fillStyle=g;c.fillRect(0,0,960,540);
 for(let i=0;i<960;i+=48)line([[i,0],[i,540]],'#69caba12',1);
 for(let j=0;j<540;j+=48)line([[0,j],[960,j]],'#69caba12',1)
}
function caption(text,part,photo=true){
 if(photo){
 const fill=c.createLinearGradient(0,0,0,120);fill.addColorStop(0,'#001622cf');fill.addColorStop(1,'#00162200');c.fillStyle=fill;c.fillRect(0,0,960,120)
 }
 dot(40,40,6,mint);txt(text,59,41,24);txt('0'+(part+1)+' / 07',920,41,23,pale,'right')
}
function brackets(x,y,w,h,col){
 for(const i of [-1,1])for(const j of [-1,1]){
 const dx=x+i*w/2,dy=y+j*h/2;
 line([[dx-i*28,dy],[dx,dy],[dx,dy-j*28]],col,4)
 }
}
function box(x,y,w,h,bg='#031d29db'){
 c.fillStyle=bg;c.beginPath();c.roundRect(x,y,w,h,10);c.fill()
}
function label(s,x,y,col=white,size=23){
 c.font='650 '+size+'px DM,"Microsoft YaHei",sans-serif';
 const w=c.measureText(s).width;
 box(x-14,y-22,w+28,44);txt(s,x,y,size,col)
}
function find(t){
 if(t<1.26){sequence('eye',1,t/1.26);caption(L('Onboard camera · prototype','实机云台 · 转向'),1);return}
 const r=frac(t,1.26,4.6),f=sequence('seek',3,r);
 const [a,b,s]=data.detect[f],x=a/2,y=b/2,w=s*.54+260*(1-ease(r*2.6));
 const locked=r>.44;
 if(!locked){
  const v=32+905*ease(r/.44);
  line([[v,65],[v,540]],'#8affd6ac',2)
 }
 brackets(x,y,w,w*.72,locked?mint:white);
 if(locked){label('PET–01',x-w/2+10,y-w*.36-33,mint);dot(x,y,4,mint)}
 caption(locked?L('Target confirmed','目标已确认'):L('Scanning the surface','水面扫描'),1)
}
function turn(r){
 grid();const im=need('bay');if(!im)return;
 const x=303,y=280,R=209,theta=-2.95+2.95*ease((r-.07)/.70);
 c.save();c.translate(x,y);c.beginPath();c.arc(0,0,R,0,Math.PI*2);c.clip();
 c.drawImage(im,-R-3,-R-3,2*R+6,2*R+6);
 c.save();c.rotate(theta);
 c.beginPath();c.arc(0,0,R,.142,Math.PI*2-.142);c.arc(0,0,43,-.142,-Math.PI*2+.142,true);c.closePath();
 c.fillStyle='rgba(3,25,38,.45)';c.fill();
 c.beginPath();c.arc(0,0,R-14,-.142,.142);c.arc(0,0,48,.142,-.142,true);c.closePath();
 c.strokeStyle=mint;c.lineWidth=4;c.stroke();c.fillStyle='#57ebc04d';c.fill();
 dot(197,0,6,mint);c.restore();c.restore();
 ring(x,y,R+6,'#a3e6d78f');
 for(let j=0;j<20;j++){
 const a=j*Math.PI/10;
 line([[x+(R+10)*Math.cos(a),y+(R+10)*Math.sin(a)],[x+(R+18)*Math.cos(a),y+(R+18)*Math.sin(a)]],j===0?gold:'#ffffff73',j===0?5:2)
 }
 line([[x,y-3],[475,126],[566,126]],white);dot(x,y-3,5,ink,white);
 txt(L('Center servo','中心舵机'),588,126,26,white);
 line([[478,280],[566,280]],gold,2,[6,4]);dot(478,280,6,gold);
 txt(L('Selected bay','待投放船位'),588,280,26,gold);
 txt(r<.77?L('Aligning…','投放口旋转中…'):L('Aligned','底部开口已对齐'),588,418,33,mint);
 caption(L('Bottom plate · cutaway','底盘动作 · 透视示意'),2,false)
}
function deploy(t){
 if(t<2.75)return turn(t/2.75);
 if(t<4.16){sequence('drop',1,(t-2.75)/1.41);caption(L('Underbody hatch','底部舱口'),2)}
 else{sequence('wet',2,(t-4.16)/1.64);caption(L('Water entry','跟踪船入水'),2)}
}
function chase(t){
 const f=sequence('drift',6,t/6.8),[sx,sy,bx,by]=data.track[f].map(n=>n/2);
 const past=data.track.slice(0,f+1);
 c.save();c.shadowColor='#04202b';c.shadowBlur=5;
 for(const k of [0,2]){
  const col=k?gold:mint;
  const points=past.map(v=>[v[k]/2,v[k+1]/2]);
  line(points,col,3);points.forEach(([x,y],j)=>{if(j%9===0)dot(x,y,4,col)})
 }
 line([[sx,sy],[bx,by]],'#f5fcffd9',2.5,[8,8]);
 const u=(t*1.4)%1;
 dot(sx+(bx-sx)*u,sy+(by-sy)*u,4,white);ring(sx,sy,12+u*24,mint,1-u);
 dot(sx,sy,7,mint,ink);dot(bx,by,7,gold,ink);
 brackets(bx,by,178,150,gold);
 c.restore();
 label(L('Boat GPS','小船定位'),sx-40,Math.min(506,sy+90),mint);
 label(L('Bottle','瓶子轨迹'),Math.min(bx-37,815),Math.max(76,by-108),gold);
 caption(L('Position + relative bearing','船位与相对方位'),3)
}


function algae(t){
 if(t<1.4 && maskView<0){
  sequence('near',1,t/1.4);caption(L('Boat camera','跟踪船相机'),4);return
 }
 const raw=need('inspect'),marked=need('segmented');if(!raw||!marked)return;
 const r=maskView<0?ease(frac(t,1.55,4.24)):maskView,x=128+r*712;
 c.drawImage(raw,0,0,960,540);
 c.save();c.beginPath();c.rect(0,0,x,540);c.clip();c.drawImage(marked,0,0,960,540);c.restore();
 brackets(480,256,700,276,white);
 if(r>0&&r<1)line([[x,123],[x,389]],'#5af5ff',3);
 caption(L('Visible bottle surface','可见瓶身'),4);
 if(r>=.995){
  box(32,426,896,85);
  txt(L('Algal mask / visible surface','标记区域 / 可见瓶身'),56,453,24,pale);
  txt(data.px.map(n=>n.toLocaleString('en-US')).join(' / ')+L(' pixels',' 像素'),56,487,24,white);
  txt(data.coverage+'%',902,470,47,'#74eaff','right',760)
 }else{label(r===0?L('Original frame','原始画面'):L('Scanning for attached growth','扫描附着斑块'),58,463,'#96fbff')}
}
function network(t){
 grid();caption(L('Neural network · illustration','神经网络 · 原理演示'),5,false);
 const columns=[[276,3],[421,5],[548,6],[680,4],[793,1]].map(([x,n])=>Array.from({length:n},(_,j)=>[x,267+(j-(n-1)/2)*(n===3?98:58)]));
 const features=[L('Algae','藻类覆盖率')+' '+data.coverage+'%',L('Water temp.','水温'),L('Water quality','水质')];
 features.forEach((name,j)=>txt(name,40,columns[0][j][1],25,t>j*.21?white:pale));
 for(let i=0;i<4;i++){
  const phase=frac(t,.36+i*.76,1.34+i*.76);
  const col=i===3?gold:mint;
  for(const [j,a] of columns[i].entries())for(const [k,b] of columns[i+1].entries()){
   const hot=((j*3+k+i)%4===0||i===3);
   const p=clamp(phase*1.33-.09*((j+k)%4));
   line([a,b],'#84afa829',1.5);
   const q=[a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p];
   line([a,q],hot?col+'bc':col+'5e',hot?2.5:1.4);
   if(hot&&p>0&&p<1)dot(...q,4,white)
  }
 }
 columns.forEach((col,i)=>col.forEach(([x,y],k)=>{
  const active=t>Math.max(.05,.74*i+.1)+k*.055;
  const tone=i===4?gold:mint;
  dot(x,y,i===4?15:9,active?tone:'#214856',active?tone:'#45717b',2);
  if(active)ring(x,y,15+3*Math.sin(t*5+k),tone,.2)
 }));
 txt(L('Inputs','输入'),130,476,22,pale,'center');
 txt(L('Hidden layers','隐藏层'),545,476,22,pale,'center');
 txt(L('Estimate','估时'),860,476,22,pale,'center');
 if(t>3.45){
  txt('≈ 10',868,246,46,gold,'center',760);txt(L('days','天'),868,297,30,gold,'center');
  for(let d=0;d<10;d++)dot(796+d*14,360,4.6,d<(t-3.45)*7?gold:'#426575')
 }
}
// The coast comes from the same OSM outline as the Trace Lab. Contacts and routes are illustrative.
const shore=window.SHORE[0].map(([x,y])=>[(x-121.826)*6300,285-(y-30.847)*7300]);
const p0=[873,397],pA=shore[688],pB=shore[576],pC=shore[416];
const routeLegs=[
 [p0,[774,370],[730,255],pA],
 [pA,[656,402],[551,438],pB],
 [pB,[339,492],[213,465],pC]
];
function curve([a,b,d,e],t){
 const r=1-t;return a.map((v,i)=>v*r**3+3*b[i]*r*r*t+3*d[i]*r*t*t+e[i]*t**3)
}
function shoreScene(t){
 grid();const mode=sourceView<0?(t>=3.12?1:0):sourceView;
 c.beginPath();c.moveTo(-50,-10);
 const coast=shore.slice(350,750);
 coast.forEach(q=>c.lineTo(...q));c.lineTo(1020,-40);c.closePath();
 c.fillStyle='#1f5155';c.fill();line(coast,'#8bbab4',2);
 caption(L('Nanhui · simulated route','上海南汇 · 模拟回溯'),6,false);
 txt(L('Nanhui, Shanghai','南汇近岸'),43,120,30,'#a1cbc7');
 const r=sourceView<0? (mode?1+2*frac(t,3.15,7.5):frac(t,.2,2.12)):mode?3:1;
 let current=p0;
 routeLegs.forEach((leg,k)=>{
  if(r<=k)return;
  const progress=ease(r-k),col=k?mint:gold;
  const pts=Array.from({length:61},(_,n)=>curve(leg,progress*n/60));
  line(pts,col,4,k===0&&mode?[10,7]:[]);
  current=pts.at(-1);
  if(progress>=.998){
   const [x,y]=leg[3];
   dot(x,y,20,col,ink,3);txt('ABC'[k],x,y,25,ink,'center',800);
   const tags=[L('A few hours','几小时'),L('Refloated','可能再漂浮'),L('≈ 10 days','约 10 天')];
   if(k===0)txt(tags[k],x-44,y-6,24,white,'right');else txt(tags[k],x,y-45,24,white,'center');
   if(k===0&&!mode||k===2)ring(x,y,29+3*Math.sin(t*5),col,.8)
  }
 });
 dot(...p0,8,white,ink,2);txt(L('Found','发现点'),p0[0],p0[1]+34,23,white,'center');
 if(r<3&&r!==1)dot(...current,8,white);
 const s=mode?L('With timing · earlier contact','加入估时 · 核查更早的岸段'):L('No timing · first contact','不加估时 · 首次触岸');
 txt(s,43,493,27,mode?mint:gold);
 txt(mode?(r>=3?'A → C':'A → …'):'A',635,493,28,mode?mint:gold,'right');
}
const render=[
 t=>{sequence('sky',4,t/4);caption(L('Nanhui · flight simulation','南汇近岸 · 模拟巡航'),0)},
 find,deploy,chase,algae,network,shoreScene
];
const playIcon='<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M7 4 20 12 7 20Z"/></svg>';
const stopIcon='<svg viewBox="0 0 24 24"><path stroke-width="3.7" d="M8 5v14m8-14v14"/></svg>';
const retryIcon='<svg viewBox="0 0 24 24"><path d="M3 10a9 9 0 1 1 .6 6M3 4v6h6"/></svg>';
function sync(){
 const btn=$('#patrol');
 const title=running?L('Pause','暂停巡检'):finished?L('Replay','重新巡检'):touched?L('Resume','继续巡检'):L('Start patrol','开始巡检');
 btn.innerHTML=running?stopIcon:finished?retryIcon:playIcon;
 btn.title=title;btn.setAttribute('aria-label',title);
 $('#launchPatrol').hidden=touched;
}
function chapter(i){
 active=i;
 chapters.forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);b.classList.toggle('passed',j<i)});
 const [,tag,title,note,indicator]=info[i];
 $('#seq').textContent='0'+(i+1)+'   /   '+tag;
 $('#stepTitle').textContent=title;$('#explain').textContent=note;
 frames.setAttribute('aria-label',title+' · '+note);
 $('#indicator').textContent=indicator;
 $('#nextFrame').hidden=i===6;$('#backStep').disabled=i===0;
 $('#restart').hidden=$('#toLab').hidden=$('#takeaway').hidden=$('#coastCredit').hidden=i!==6;
 $('#layerSwitch').hidden=i!==4&&i!==6;
 if(i===6||i===4){
  const names=i===6?[L('No timing','不加估时'),L('With timing','加入估时')]:[L('Original','原图'),L('Algae mask','藻类标记')];
  controls.forEach((b,k)=>b.textContent=names[k])
 }
 if(touched){preload(i);preload(i+1)}
}
function timecode(v){return '0:'+String(Math.floor(v+.001)).padStart(2,'0')}
function redraw(){
 const i=Math.min(info.length-1,start.findLastIndex(x=>x<=position+.00001));
 if(i!==active)chapter(i);
 const t=position-start[i];
 clock.value=position;clock.style.setProperty('--played',(position/duration*100)+'%');
 $('#runtime').textContent=timecode(position)+' / '+timecode(duration);
 let read=info[i][5];
 if(i===2)read=t<2.75?L('Indexing','转盘对位'):t<4.16?L('Releasing','脱离舱口'):L('Splashdown','落水');
 if(i===3)read=String(1+Math.floor(95*t/6.8)).padStart(2,'0')+' / 96';
 if(i===5)read=t>=3.45?L('≈ 10 days','约 10 天'):L('Processing…','特征传递中…');
 if(i===6||i===4){
   const view=i===4?(maskView<0?Number(t>=1.56):maskView):(sourceView<0?Number(t>=3.12):sourceView);
   controls.forEach((b,j)=>b.setAttribute('aria-pressed',view===j));
   if(i===6) read=view?(sourceView===1||t>=7.5?'A → C':'A → …'):'A';
 }
 $('#reading').textContent=read;
 pending=false;c.save();c.setTransform(1.4,0,0,1.4,0,0);c.lineCap='round';c.lineJoin='round';
 if(!touched){sequence('sky',4,.86);caption(L('Nanhui · flight simulation','南汇近岸 · 模拟巡航'),0)}
 else render[i](t);
 c.restore();
 if(pending){
  waitingSince=waitingSince||performance.now();
  if(performance.now()-waitingSince>260)$('#lag').hidden=false;
 }else{waitingSince=0;$('#lag').hidden=true}
}
function tick(now){
 if(!running)return;
 if(!pending)position=Math.min(duration,position+Math.min(.12,Math.max(0,(now-prev)/1000)));
 prev=now;redraw();
 if(position>=duration&&!pending){finished=true;pause();return}
 playId=requestAnimationFrame(tick)
}
function pause(){running=false;cancelAnimationFrame(playId);sync()}
function run(from){
 cancelAnimationFrame(playId);
 if(from!==undefined)position=from;
 touched=true;running=true;finished=false;
 maskView=sourceView=-1;
 if(position===0)preload(0);redraw();sync();prev=performance.now();playId=requestAnimationFrame(tick)
}
function launch(){run(0);$('#mission').scrollIntoView({block:'start'})}
$('#launchPatrol').onclick=launch;
$('[data-start]').onclick=()=>{$('#mission').scrollIntoView({block:'start'});run(0)};
$('#patrol').onclick=()=>running?pause():run(finished?0:undefined);
chapters.forEach((btn,i)=>btn.onclick=()=>run(start[i]));
$('#nextFrame').onclick=()=>run(start[Math.min(active+1,6)]);
$('#backStep').onclick=()=>run(start[Math.max(0,active-1)]);
$('#restart').onclick=launch;
let resume=false;
clock.addEventListener('pointerdown',()=>{resume=running;pause()});
clock.addEventListener('input',()=>{
 touched=true;maskView=sourceView=-1;position=Number(clock.value);
 finished=position>=duration;pause();redraw()
});
clock.addEventListener('change',()=>{if(resume&&!finished)run();resume=false});
clock.addEventListener('pointercancel',()=>{resume=false});
clock.addEventListener('pointerup',()=>{if(resume&&!finished)run();resume=false});
controls.forEach((b,k)=>b.onclick=()=>{
 finished=false;
 if(active===4){position=start[4]+4.4;maskView=k}
 if(active===6){position=start[6]+(k?8.5:2.8);sourceView=k;finished=k===1}
 pause();redraw()
});
function expand(){
 const big=monitor.classList.toggle('expanded');
 document.body.classList.toggle('watching',big);
 const btn=$('#expandPatrol');
 btn.setAttribute('aria-label',big?L('Close large view','退出放大'):L('Expand scene','放大画面'));
 btn.setAttribute('aria-pressed',big);
 btn.innerHTML=big?'<svg viewBox="0 0 24 24"><path d="M5 5 19 19 M5 19 19 5"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 3H3V8 M16 3H21V8 M8 21H21V16 M16 21H21V16"/></svg>';
 if(!big)monitor.scrollIntoView({block:'nearest'})
}
$('#expandPatrol').onclick=expand;
document.addEventListener('keydown',e=>{
 if(monitor.classList.contains('expanded')){
  if(e.key==='Escape')expand();
  if(e.code==='Space' && !e.target.matches('button,input')){e.preventDefault();$('#patrol').click()}
  if(e.key==='Tab'){
   const buttons=all('#theater button:not([hidden]), #scrub, #coastCredit:not([hidden])');
   if(e.shiftKey&&e.target===buttons[0]||!e.shiftKey&&e.target===buttons.at(-1)){e.preventDefault();buttons[e.shiftKey?buttons.length-1:0].focus()}
  }
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)pause()});
new IntersectionObserver(entries=>{if(entries[0].isIntersecting&&!awake){awake=true;preload(0);bitmap('sky2')}} ,{rootMargin:'340px'}).observe(monitor);
sync();redraw()
})();
