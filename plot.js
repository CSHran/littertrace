/* LitterTrace: local tangent-plane map. Observation playback stays separate from backtrack endpoints. */
(() => {
  'use strict';
  const aqua='#62eed2', gold='#ffb457', white='#f8fcff';
  const lon=95.5, lat=111.2;
  let cache='',staticMap,terrain,port;
  function mixLine(track,h){
    const a=track.geometry.coordinates, end=track.properties.contact;
    if(h>=end.hours) return [...a,end.xy];
    const idx=Math.min(a.length-1,Math.floor(h*4)), next=a[idx+1]||end.xy;
    const w=(h-idx/4)/((idx+1<a.length?(idx+1)/4:end.hours)-idx/4);
    return [...a.slice(0,idx+1),a[idx].map((n,k)=>n+(next[k]-n)*w)];
  }
  window.plotTrace=function({wind=false,source=1,pair='p01',t=1,zoom=1,cn=false}={}){
    const canvas=document.getElementById('sea'),data=window.LAB_DATA;
    if(!canvas||!data)return;
    const w=canvas.clientWidth,h=canvas.clientHeight,small=w<490,px=Math.min(2.5,Math.max(1.25,window.devicePixelRatio||1));
    if(w<80||h<145)return;
    if(pair==='p13')pair='center';
    zoom=Math.min(2.5,Math.max(.75,Number(zoom)||1));
    t=Math.max(0,Math.min(t,1));
    const key=[w,h,px,wind,source,zoom,cn,pair].join('/');
    const target=data.sources[source]||data.sources[1];
    const tracks=wind?window.MODEL.filter(f=>f.properties.particle===pair):[];
    if(wind&&tracks.length!==2)return;
    const hours=wind?Math.max(...tracks.map(f=>f.properties.contact.hours)):12;
    if(key!==cache){
      canvas.width=Math.round(w*px);canvas.height=Math.round(h*px);
      staticMap=document.createElement('canvas');
      staticMap.width=canvas.width;staticMap.height=canvas.height;
      terrain=staticMap.getContext('2d');
      terrain.scale(px,px);
      let l,r,b,u;
      if(wind){
        const list=tracks.flatMap(f=>[f.properties.contact.xy,...f.geometry.coordinates]);
        const xmin=Math.min(...list.map(d=>d[0])),xmax=Math.max(...list.map(d=>d[0]));
        const dy=Math.max(.025,(xmax-xmin)*.55);
        l=xmin-.013;r=xmax+.012;b=30.878-dy*.55;u=30.878+dy*.45;
      }else{
        l=Math.min(121.878,target.lon-3/lon);r=Math.max(122.139,target.lon+3/lon);
        b=Math.min(30.758,target.lat-3/lat);u=Math.max(30.887,target.lat+3/lat);
      }
      const scale=Math.min((w-(small?38:108))/((r-l)*lon),(h-(small?113:128))/((u-b)*lat))*zoom;
      let cx=(l+r)/2,cy=(b+u)/2;
      if(!wind && zoom>1){const k=1-1/zoom;cx+=k*(target.lon-cx);cy+=k*(target.lat-cy)}
      port={scale,cx,cy};
    }
    const {scale,cx,cy}=port;
    const X=x=>w/2+(x-cx)*lon*scale,Y=y=>h/2+2-(y-cy)*lat*scale;
    const P=([x,y])=>[X(x),Y(y)];
    let c=terrain;
    function circle([x,y],r,fill,stroke,width=1){
      c.beginPath();c.arc(x,y,r,0,2*Math.PI);
      if(fill){c.fillStyle=fill;c.fill()}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
    }
    function line(points,color,width=1,dashes=[]){
      c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;
      c.setLineDash(dashes);c.stroke();c.setLineDash([]);
    }
    function text(x,y,s,color,size,align='center',halo=true){
      c.font='600 '+size+'px "DM Sans",Arial,"Microsoft YaHei",sans-serif';c.textAlign=align;c.textBaseline='middle';
      if(halo){c.strokeStyle='rgba(5,33,47,.84)';c.lineWidth=3.6;c.strokeText(s,x,y)}
      c.fillStyle=color;c.fillText(s,x,y);
    }
    function dot(xy,color){
      circle(xy,11,color+'27',color+'99',1);
      circle(xy,5,color,'#03202f',1.5);
      circle(xy,1.8,'#fff');
    }
    if(key!==cache){
      c.lineJoin=c.lineCap='round';
      const sea=c.createLinearGradient(0,0,w,h);
      sea.addColorStop(0,'#13485d');sea.addColorStop(.7,'#062638');sea.addColorStop(1,'#031e30');
      c.fillStyle=sea;c.fillRect(0,0,w,h);
      let coast=new Path2D();
      const polys=wind?window.SHORE.map(r=>[r]):data.land;
      for(const poly of polys)for(const ring of poly){
        let i=0;
        for(const [x,y] of ring){if(i++)coast.lineTo(X(x),Y(y));else coast.moveTo(X(x),Y(y))}
        coast.closePath();
      }
      for(const [s,a] of [[54,.03],[31,.045],[15,.07],[6,.09]]){
        c.strokeStyle='rgba(102,211,209,'+a+')';c.lineWidth=s;c.stroke(coast);
      }
      c.fillStyle='#184959';c.fill(coast,'evenodd');
      c.strokeStyle='#6babb4';c.lineWidth=1.2;c.stroke(coast);
      c.save();c.clip(coast,'evenodd');
      for(let i=-h;i<w;i+=8)line([[i,h],[i+h,0]],'#7bd0d013',.9);
      c.restore();
      const v=[.001,.002,.005,.01,.02,.05,.1,.2,.5,1].find(e=>e*lon*scale>=(small?64:86))||1;
      for(let v0=Math.floor((cx-w/(2*lon*scale))/v)*v;X(v0)<w;v0+=v){
        const a=X(v0);
        line([[a,0],[a,h]],'#c7f4f317',1);
        line([[a,0],[a,6]],'#c7f4f35a',1);
        if(!small&&a>178&&a<w-90)text(a,17,v0.toFixed(v<.01?3:2)+'° E','#aed0d9',12,'center',false);
      }
      for(let v0=Math.floor((cy-h/(2*lat*scale))/v)*v;Y(v0)>0;v0+=v)line([[0,Y(v0)],[w,Y(v0)]],'#c7f4f318');
      const km=[.05,.1,.2,.5,1,2,5,10,20,50].filter(n=>n*scale<(small?62:92)).pop()||.05;
      line([[20,h-21],[20,h-15],[20+km*scale,h-15],[20+km*scale,h-21]],'#cee6ed',1.5);
      text(20,h-32,km<1?(km*1000)+' m':km+' km','#cee6ed',12,'left');
      if(wind){
        for(const track of window.MODEL){
          const pts=[...track.geometry.coordinates,track.properties.contact.xy].map(P);
          const color=track.properties.scenario==='current'?aqua:gold;
          line(pts,color+'3b',1);
          circle(pts[0],2,'#e9f7ff78');
          circle(pts.at(-1),2.5,color+'88');
        }
        const [a,b]=P([121.9601389,30.88075]);
        if(a>35 && a<w-98 && b>85){
          circle([a,b],3,white);
          line([[a,b],[a-12,b-30],[a-33,b-30]],'#cee6ed');
          text(a-17,b-43,cn?'滴水湖出海闸':'Dishui sluice','#d3e4ec',small?12:14);
        }
        if(zoom<=1.1)text(w*.24,h*.22,cn?'南汇嘴':'N A N H U I','#91bcc6',small?12:14);
      }else{
        const halo=document.createElement('canvas');halo.width=w;halo.height=h;
        const hc=halo.getContext('2d');
        const radius=Math.max(5,Math.min(35,scale*.85));
        const spot=document.createElement('canvas');spot.width=spot.height=Math.ceil(radius*2);
        const sc=spot.getContext('2d'),g=sc.createRadialGradient(radius,radius,0,radius,radius,radius);
        g.addColorStop(0,'#fff');g.addColorStop(1,'#ffffff00');sc.fillStyle=g;sc.fillRect(0,0,spot.width,spot.height);
        hc.globalAlpha=.038;
        data.particles.forEach(([x,y])=>hc.drawImage(spot,X(x)-radius,Y(y)-radius));
        const id=hc.getImageData(0,0,w,h),p=id.data;
        for(let i=0;i<p.length;i+=4){
          const f=p[i+3]/255;
          if(!f)continue;
          p[i]=255;p[i+1]=Math.min(233,104+130*f);p[i+2]=43+46*f;p[i+3]=232*f;
        }
        hc.putImageData(id,0,0);c.drawImage(halo,0,0);
        for(const pt of data.particles)circle(P(pt),small ? .82 : 1.13,'#ffc16590');
        for(const pt of data.stranded)circle(P(pt),small?1.55:2.1,aqua);
        const a=X(target.lon),b=Y(target.lat),rr=3*scale;
        c.setLineDash([6,5]);circle([a,b],rr,'#76f6d70a','#a5ffed',1.7);c.setLineDash([]);
        dot([a,b],aqua);
        const short=cn?['大治河','南汇嘴','芦潮港','小洋山','长江口']:['Dazhi River','Nanhui','Luchaogang','Xiaoyangshan','Yangtze estuary'];
        if(a>0 && a<w&&b>0&&b<h){
          const lift=rr>40 && b>rr+44 ? rr+6 : 34;
          const end=b>88?b-lift:b+lift;
          const dir=a>w*.55?-1:1;
          const x0=Math.max(65,Math.min(w-85,a+dir*26));
          line([[a,b+(end>b?12:-12)],[x0,end]],'#a5ffed',1.1);
          text(x0,end+(end>b?13:-13),short[source]+' · 3 km',white,small?12:14);
        }
        const start=P(data.gps[0]);line(data.gps.map(P),'#ffffff66',1.7,[4,5]);
        if(!small || source===1)text(start[0]+12,start[1]-17,cn?'发现点':'GPS start','#fff',13,'left');
        if(!small && source===1 && zoom<=1.1)text(w*.205,h*.224,cn?'上海  浦东':'P U D O N G','#a8cbd2',14);
      }
      cache=key;
    }
    c=canvas.getContext('2d');
    c.setTransform(1,0,0,1,0,0);c.drawImage(staticMap,0,0);
    c.scale(px,px);c.lineJoin=c.lineCap='round';
    if(wind){
      const lines=tracks.map(track=>mixLine(track,t*hours).map(P));
      lines.forEach((pts,i)=>{
        const color=tracks[i].properties.scenario==='current'?aqua:gold;
        line(pts,'#062638aa',5.4);line(pts,color,3.1);
      });
      dot(lines[0][0],white);
      lines.forEach((pts,i)=>{if(t>0)dot(pts.at(-1),tracks[i].properties.scenario==='current'?aqua:gold)});
    }else{
      const a=data.gps,k=t*(a.length-1),idx=Math.floor(k),pts=a.slice(0,idx+1);
      if(idx<a.length-1)pts.push(a[idx].map((v,j)=>v+(a[idx+1][j]-v)*(k-idx)));
      line(pts.map(P),'#06263899',5);line(pts.map(P),white,2.2);
      for(let j=0;j<pts.length;j+=2)circle(P(pts[j]),2.1,white);
      circle(P(a[0]),4.8,'#082537',white,2);
      dot(P(pts.at(-1)),white);
    }
  };
})();

