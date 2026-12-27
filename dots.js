'use strict';
// Line art for the storefront: pictures cut into white lines on near-black, in Darkroom's carved silver look.
// Drawn live at the canvas's own device pixels, never scaled.
// Pictures are original functions of light, or packaged photos read as brightness.
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const line=(d,w)=>1-smooth(w*.5,w,Math.abs(d));
const turn=(u,v,a)=>[u*Math.cos(a)-v*Math.sin(a),u*Math.sin(a)+v*Math.cos(a)];
const box=(x,y,w,h)=>Math.max(Math.abs(x)-w,Math.abs(y)-h);
const seg=(x,y,ax,ay,bx,by)=>{
 const dx=bx-ax,dy=by-ay,t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy));
 return Math.hypot(x-ax-t*dx,y-ay-t*dy);
};
function ball(u,v,cx,cy,rx,ry,skin){
 const x=(u-cx)/rx,y=(v-cy)/ry,q=x*x+y*y;
 if(q>1)return null;
 const z=Math.sqrt(1-q),lit=clamp(-.55*x-.6*y+.58*z);
 return clamp((.13+lit*.87)*(skin?skin(x,y,z):1)+.3*Math.pow(1-z,2.5));
}
// Light from 0 to 1. The frame is one unit tall: u to the right, v down, 0,0 in the middle.
const PICTURES={
 globe:(u,v)=>{
  const s=ball(u,v,0,.05,.4,.4,(x,y,z)=>{
   const [X,Y]=turn(x,y,.4),lat=Math.asin(clamp(Y,-1,1)),lon=Math.atan2(X,z);
   return .3+.9*Math.max(line(Math.sin(lat*6),.17),line(Math.sin(lon*6)*Math.cos(lat),.17));
  });
  return s??line(Math.hypot(u*.55+v*.3,(v-.05)*1.5-u*.35)-.36,.012)*.8;
 },
 basketball:(u,v)=>ball(u,v,.02,0,.41,.41,(x,y)=>{
  const [X,Y]=turn(x,y,.5);
  return 1-.96*Math.max(line(X,.045),line(Y,.045),line(Math.abs(X)-.42-.42*Y*Y,.05));
 })??0,
 baseball:(u,v)=>ball(u,v,.02,0,.4,.4,(x,y)=>{
  const [X,Y]=turn(x,y,-.45),d=Math.abs(X)-.38-.45*Y*Y;
  return 1-.9*Math.max(line(d,.03),Math.abs(d)<.12&&Math.sin(Y*46)>.35?.9:0);
 })??0,
 football:(u,v)=>{
  const [a,b]=turn(u,v,.42),r=.27*Math.sqrt(clamp(1-Math.pow(Math.abs(a)/.52,1.75)));
  if(r<=.005||Math.abs(b)>r)return 0;
  return ball(b/r*.4,a,0,0,.4,.56,()=>1)*(Math.abs(Math.abs(a)-.34)<.022?.12:1)*(Math.abs(b+.05)<.012&&Math.abs(a)<.17?.05:1)
   *(Math.abs(b+.05)<.05&&Math.abs(a)<.17&&Math.cos(a*110)>.45?.1:1);
 },
 puck:(u,v)=>{
  const top=(u/.52)**2+((v+.08)/.2)**2;
  if(top<1)return top>.86?1:.2+.12*(1-u)+.55*line(Math.sqrt(top)-.55,.05);
  const low=(u/.52)**2+((v-.12)/.2)**2;
  if(low<1||(Math.abs(u)<.52&&v>-.08&&v<.12))return clamp(.62-.55*(u+.5))*(Math.sin(u*90+v*60)*Math.sin(u*90-v*60)>.1?1:.55)+.06;
  return 0;
 },
 tyre:(u,v)=>{
  const x=u/.78,r=Math.hypot(x,v),t=Math.atan2(v,x);
  if(r>.43)return 0;
  if(r>.24){
   const q=(r-.335)/.095;let l=clamp(.12+.75*Math.sqrt(clamp(1-q*q))*(.5+.5*Math.cos(t+2.2)));
   if(Math.abs(r-.3)<.012&&Math.sin(t*2)>-.6)l=1;
   return r>.4?l*(.45+.55*(Math.sin(t*44)>0)):l;
  }
  if(r<.045)return .95;
  if(r>.215)return .9;
  return Math.abs(((t/(2*Math.PI)*10)%1+1)%1-.5)<.13+.02/r?.75*(.55+.45*Math.cos(t+2.2)):.04;
 },
 mast:(u,v)=>{
  const y=v+.5,w=.02+.13*smooth(.2,1,y),r=Math.hypot(u,v+.27);let l=1-smooth(.018,.032,r);
  if(y>.24){
   l=Math.max(l,line(Math.abs(u)-w,.013));
   const k=(y*9)%1,s=Math.floor(y*9)%2?1:-1;
   if(Math.abs(u)<w)l=Math.max(l,line(u/w-s*(k*2-1),.16)*.75);
  }
  if(Math.abs(u)>Math.abs(v+.27)*.75)for(let i=1;i<7;i++)l=Math.max(l,line(r-i*.115,.02)*(1.05-i*.13));
  return l;
 },
 sun:(u,v)=>{
  const h=.16,r=Math.hypot(u,v-.06);
  if(v<h)return r<.31?.98-.5*smooth(-.1,.2,v)*((v*42)%1>.62?1:0):clamp(.42*Math.exp(-(r-.31)*5));
  const d=(v-h)/.34,n=Math.sin(v*150+Math.sin(u*19)*1.4);
  return Math.abs(u)<.31*(1-d*.55)+.05*n?.35+.6*(n>0?1:0)*(1-d*.5):.05+.12*(n>.7?1:0);
 },
 moon:(u,v)=>ball(u,v,0,0,.41,.41,(x,y)=>{
  let k=1;
  for(const [a,b,r] of [[-.3,-.25,.24],[.2,-.42,.15],[-.45,.25,.17],[.1,.15,.29],[.42,.02,.12],[-.05,.6,.16]]){
   const d=Math.hypot(x-a,y-b)/r;
   if(d<1)k*=.5+.2*d;else if(d<1.18)k*=1.18;
  }
  return k;
 })??0,
 vinyl:(u,v)=>{
  const r=Math.hypot(u,v),t=Math.atan2(v,u);
  if(r>.45||r<.013)return 0;
  if(r<.15)return r>.135?.2:.88-.25*(Math.abs(r-.09)<.008);
  const s=Math.pow(Math.abs(Math.cos(t+.75)),14)+.35*Math.pow(Math.abs(Math.cos(t-.5)),30);
  return clamp(.1+.07*Math.sin(r*230)+s*(.75+.25*Math.sin(r*230)));
 },
 clock:(u,v)=>{
  const r=Math.hypot(u,v),t=(Math.atan2(u,-v)/(2*Math.PI)+1)%1;
  if(r>.45)return 0;
  if(r>.425)return .9;
  if(Math.min(seg(u,v,0,0,.2,-.1),seg(u,v,0,0,-.13,-.3)+.004)<.014||r<.028)return 1;
  if(r>.35&&Math.abs((t*12+.5)%1-.5)<.055)return .95;
  if(r>.39&&Math.abs((t*60+.5)%1-.5)<.16)return .55;
  return .05+.16*clamp(.5-u-v);
 },
 timer:(u,v)=>{
  const r=Math.hypot(u,v),t=(Math.atan2(u,-v)/(2*Math.PI)+1)%1;
  if(r>.36&&r<.44&&Math.abs((t*60)%1-.5)>.28)return t<.7?1:.2;
  if(r>.32&&r<=.36&&Math.abs((t*12+.5)%1-.5)<.09)return .8;
  if(r>.29)return 0;
  const a=.7*2*Math.PI;
  if(seg(u,v,0,0,.25*Math.sin(a),-.25*Math.cos(a))<.012||r<.03)return 1;
  return t<.7?.36*(r/.29):.05;
 },
 ring:(u,v)=>{
  let l=0;const r=Math.hypot(u,v),t=(Math.atan2(u,-v)/(2*Math.PI)+1)%1;
  [[.4,.97],[.29,.63],[.18,.34]].forEach(([R,part])=>{if(Math.abs(r-R)<.04)l=t<part?.55+.45*t/part:.12});
  return l;
 },
 market:(u,v)=>{
  const d=v-(.12-.16*(u+.89)-.09*Math.sin(u*7.3)-.045*Math.sin(u*17+1)-.02*Math.sin(u*41));
  return d<0?line(d,.018):Math.max(line(d,.018),clamp(1-d*2.7)*.62);
 },
 calendar:(u,v)=>{
  const [x,y]=turn(u,v,-.13);
  if(box(x,y,.36,.4)>0)return box(x-.03,y-.035,.36,.4)<0?.2:0;
  if(y<-.22)return Math.abs(Math.abs(x)-.2)<.02&&y<-.29?0:.5;
  const c=(x+.36)/.72*7,r=(y+.22)/.62*5,i=Math.floor(c),j=Math.floor(r),f=c-i,g=r-j;
  if(f<.14||f>.86||g<.16||g>.84)return .93;
  return i===2&&j===2?.02:(j===0&&i<1)||(j===4&&i>3)?.93:.62;
 },
 list:(u,v)=>{
  if(box(u,v,.34,.43)>0)return 0;
  if(box(u,v,.32,.41)>0)return .8;
  const row=Math.floor((v+.36)/.18),y=(v+.36)-row*.18-.09;
  if(row<0||row>3)return .07;
  const x=u+.21;
  if(row<2&&Math.min(seg(x,y,-.045,0,-.01,.04),seg(x,y,-.01,.04,.06,-.05))<.014)return 1;
  if(box(x,y,.05,.05)<0&&box(x,y,.036,.036)>0)return row<2?.4:.95;
  return x>.1&&x<.1+[.3,.24,.34,.2][row]&&Math.abs(y)<.018?(row<2?.4:.9):.07;
 },
 film:(u,v)=>{
  const [x,y]=turn(u,v,-.14);
  if(Math.abs(y)>.4)return 0;
  if(Math.abs(y)>.29)return Math.abs(((x*7.5)%1+1)%1-.5)<.25&&Math.abs(y)<.375&&Math.abs(y)>.315?.95:.16;
  const frame=Math.abs(((x+.45)/.9%1+1)%1-.5)*.9;
  if(frame>.43)return .1;
  if(Math.abs(x)<.45&&x>-.12&&x<.18&&Math.abs(y)<(.18-x)*.62)return 1;
  return .3+.18*(-y+.3)+.05*Math.sin(x*40);
 },
 terminal:(u,v)=>{
  if(box(u,v,.6,.4)>0)return 0;
  if(box(u,v,.585,.385)>0)return .75;
  if(v<-.29)return Math.hypot((u+.53)%.07,v+.337)<.015&&u<-.36?1:.2;
  if(Math.min(seg(u,v,-.42,-.12,-.26,.03),seg(u,v,-.26,.03,-.42,.18))<.03)return 1;
  return box(u+.02,v-.17,.14,.022)<0?1:.05;
 },
 radar:(u,v)=>{
  const r=Math.hypot(u,v),t=(Math.atan2(v,u)/(2*Math.PI)+1)%1;
  if(r>.45)return 0;
  const sweep=(t-.86+1)%1;let l=.03;
  for(const R of [.15,.3,.44])l=Math.max(l,line(r-R,.012)*.65);
  l=Math.max(l,line(u,.007)*.3,line(v,.007)*.3,sweep>.75?(sweep-.75)*2.6:0);
  for(const [a,b] of [[.18,-.2],[-.21,.09],[.05,.3]])l=Math.max(l,1-smooth(.014,.03,Math.hypot(u-a,v-b)));
  return l;
 },
 planet:(u,v)=>{
  const [x,y]=turn(u,v,-.32),e=Math.hypot(x,y*3.6),front=y>0;
  const s=ball(u,v,0,0,.27,.27,(X,Y)=>.72+.28*Math.sin(turn(X,Y,-.32)[1]*17));
  const ring=e>.4&&e<.62&&Math.abs(e-.53)>.012?.35+.5*Math.abs(Math.sin(e*44)):0;
  return front&&ring?ring:s??ring;
 },
 ascent:(u,v)=>{
  const s=ball(u,v,0,1.12,.95,.95,(x,y)=>.55+.25*Math.sin(x*14+Math.sin(y*22)*2));
  if(s!=null)return s*.75;
  const t=clamp((u+.62)/1.12),y=.2-.55*Math.sin(t*1.45);let l=line(v-y,.018)*(u>-.62&&u<.5?.35+.65*t:0);
  l=Math.max(l,1-smooth(.022,.045,Math.hypot(u-.5,v+.346)));
  return Math.max(l,.4*Math.exp(-((Math.hypot(u,v-1.12)-.95)*16)));
 },
 quake:(u,v)=>{
  const a=.36*Math.exp(-Math.pow((u+.08)*4.2,2))+.025,y=a*Math.sin(u*70)*Math.cos(u*23+.4),slope=Math.abs(a*70)*.9;
  const l=Math.abs(v-y)<.012+slope*.0035?1:0;
  return Math.max(l,Math.abs(((v*8)%1+1)%1-.5)<.035?.16:0);
 },
 cloud:(u,v)=>{
  let l=0;
  const sun=Math.hypot(u-.22,v+.17);
  if(sun<.17)l=.95;else if(sun<.27&&sun>.2&&Math.cos(Math.atan2(v+.17,u-.22)*10)>.2)l=.75;
  for(const [a,b,r] of [[-.3,.1,.15],[-.1,-.02,.22],[.13,.07,.18],[.3,.13,.12]]){
   const s=ball(u,v,a,b,r,r);if(s!=null&&v<.24)l=Math.max(.3,s*.8+.12);
  }
  return Math.abs(u)<.32&&v>.08&&v<.25?Math.max(.34,l>.9?.34:l):l;
 },
 house:(u,v)=>{
  if(v>.36)return v<.375?.7:.06;
  if(v<-.04)return Math.abs(u)<(v+.42)*1.12?.55+.35*((v*26)%1>-.45?1:.4)*(u<0?1:.55):box(u-.24,v+.28,.04,.1)<0?.6:0;
  if(Math.abs(u)>.34)return 0;
  if(box(u,v-.24,.065,.13)<0)return .08;
  if(box(Math.abs(u)-.2,v-.13,.07,.07)<0)return Math.abs(Math.abs(u)-.2)<.008||Math.abs(v-.13)<.008?.2:1;
  return u<0?.38:.26;
 },
 cup:(u,v)=>{
  const w=.27-.05*smooth(-.02,.36,v);
  if(v>-.03&&v<.34&&Math.abs(u)<w)return clamp(.95-.95*(u+w)/(2*w))+.08;
  if((u/.27)**2+((v+.03)/.05)**2<1)return .3;
  if(Math.abs(Math.hypot(u-.27,(v-.12)*1.05)-.1)<.024&&u>.2)return .6;
  if((u/.42)**2+((v-.37)/.045)**2<1)return .5;
  for(const s of [-.11,.02,.15])if(v<-.12&&v>-.44&&Math.abs(u-s-.03*Math.sin(v*21+s*9))<.016)return .75*(1-Math.abs(v+.28)/.18);
  return 0;
 },
 book:(u,v)=>{
  const a=Math.abs(u),bend=.06*Math.sin(clamp(a/.55)*Math.PI),y=v+bend;
  if(a>.55||Math.abs(y)>.31)return a<.58&&y>-.28&&y<.35?.3:0;
  if(a<.012)return .1;
  const row=((y+.31)*12)%1;
  return a>.08&&a<.47&&y>-.23&&y<.23&&row<.38?.22:(u<0?.95:.78)-.35*Math.exp(-a*16);
 },
 letter:(u,v)=>{
  if(box(u,v,.5,.32)>0)return 0;
  const d=Math.min(seg(u,v,-.5,-.32,0,.08),seg(u,v,.5,-.32,0,.08));
  if(d<.014||box(u,v,.485,.305)>0)return 1;
  return v<.08-Math.abs(u)*.8?.5:.22+.1*(v<.32-Math.abs(u)*.6?1:0);
 },
 grid:(u,v)=>{
  const c=Math.floor((u+.68)/.34),r=Math.floor((v+.36)/.36);
  if(c<0||c>3||r<0||r>1)return 0;
  const x=u+.68-c*.34-.17,y=v+.36-r*.36-.18,d=box(x,y,.12,.13);
  if(d>0)return 0;
  if(d>-.014)return .85;
  return c===1&&r===0?.9:Math.hypot(x,y)<.045?.8:.12;
 },
 dice:(u,v)=>{
  for(const [a,b,t,pips] of [[-.25,.06,-.22,5],[.27,-.04,.3,3]]){
   const [x,y]=turn(u-a,v-b,t);
   if(box(x,y,.2,.2)>0)continue;
   for(const [i,j] of [[0,0],[-1,-1],[1,1],[-1,1],[1,-1]].slice(0,pips))if(Math.hypot(x-i*.11,y-j*.11)<.036)return .03;
   return clamp(.85-.8*(x+y));
  }
  return 0;
 },
 brackets:(u,v)=>{
  const a=Math.abs(u);
  if(Math.min(seg(a,v,.36,-.26,.6,0),seg(a,v,.6,0,.36,.26))<.032)return 1;
  return seg(u,v,.1,-.32,-.1,.32)<.026?.7:0;
 }
};
// Packaged art, read as brightness. rocket: SpaceX photo, CC0. The rest is original.
const PLATES={
 // Lab machines: rack photo by Derrick Coetzee, CC0. Drawn with waves, running light and quiet static.
 'lab-rack':{file:'lab-rack-cables.jpg',gain:1.05,focus:.5,y:.5,low:.28,lab:true},
 'lab-panel':{file:'lab-control-panel.jpg',gain:1.5,focus:.45,y:.5,low:.28,lab:'light'},
 // Lab pictures on cards. Sources are in REFERENCES.md.
 'chip-die':{file:'card-chip-die.jpg',gain:1.2,focus:0.5,y:.5,low:.3},'chip-city':{file:'card-chip-city.jpg',gain:1.2,focus:0.5,y:.5,low:.3},'chip-pins':{file:'card-chip-pins.jpg',gain:1.2,focus:0.5,y:.5,low:.3},'circuit':{file:'card-circuit.jpg',gain:1.2,focus:0.5,y:.5,low:.3},'control-panel':{file:'card-control-panel.jpg',gain:1.2,focus:0.45,y:.5,low:.3},'patch-board':{file:'card-patch-board.jpg',gain:1.2,focus:0.6,y:.5,low:.3},'rack-cables':{file:'card-rack-cables.jpg',gain:1.2,focus:0.5,y:.5,low:.3},'scope':{file:'card-scope.jpg',gain:1.2,focus:0.2,y:.5,low:.3},'server-aisle':{file:'card-server-aisle.jpg',gain:1.2,focus:0.5,y:.5,low:.3},'slots':{file:'card-slots.jpg',gain:1.2,focus:0.5,y:.5,low:.3},'socket':{file:'card-socket.jpg',gain:1.2,focus:0.5,y:.5,low:.3},'test-chamber':{file:'card-test-chamber.jpg',gain:1.2,focus:0.5,y:.5,low:.3},'vacuum-chamber':{file:'card-vacuum-chamber.jpg',gain:1.2,focus:0.5,y:.5,low:.3},
 // Statues and masks, Art Institute of Chicago open access, CC0. See REFERENCES.md.
 lion:{file:'statue-lion.jpg',gain:1.1,focus:.5,y:.5,low:.4,wide:{y:.45}},paris:{file:'statue-paris.jpg',gain:1,focus:.5,y:.3,low:.4},helmet:{file:'statue-helmet.jpg',gain:1.05,focus:.5,y:.5,low:.4},
 mask:{file:'statue-mask.jpg',gain:1,focus:.5,y:.5,low:.4},listener:{file:'statue-listen.jpg',gain:1,focus:.5,y:.3,low:.4},
 rocket:{file:'rocket.jpg',red:true,black:.22,gain:1.3,gamma:1.25,focus:.387,y:.2,wide:{zoom:1.02,focus:.42,y:.25,black:.17,gain:1.3,gamma:1.3}},
 'cut-aurora':{file:'cut-aurora.jpg',gain:1.7,focus:.5,y:.4},'cut-forest-mist':{file:'cut-forest-mist.jpg',gain:.95,gamma:1.6,focus:.5,y:.5},'cut-synth-horizon':{file:'cut-synth-horizon.jpg',gain:1.6,focus:.5,y:.4},
 koi:{file:'koi.svg',gain:1.3,gamma:1.5,focus:.55,y:.5,card:{zoom:1.9,focus:.72,y:.42}},
 pet:{file:'pet-happy.png',fit:true,gain:1,focus:.5,y:.5},
 plant:{file:'plant-bloom.png',fit:true,gain:1.25,focus:.5,y:.5}
};
const plateImages={};
function plateImage(name){
 return plateImages[name]??=new Promise((done,fail)=>{
  const i=new Image();i.onload=()=>done(i);i.onerror=()=>fail(Error('Missing art '+name));i.src=PLATES[name]?asset('assets/art/'+PLATES[name].file):wallAsset(name);
 });
}
// Carved lines: hard white lines that wrap around a picture. Adapted from Darkroom's own `carve` layer (fx.js).
const CARVE=`#version 300 es
precision highp float;
uniform sampler2D pic;uniform vec2 size;uniform float sp,R,relief,ripple,dash,low,flow;out vec4 o;
const float TAU=6.2831853;
float at(vec2 p){return texture(pic,p/size).r;}
float blur(vec2 p,float r){float a=at(p)*2.;for(int i=0;i<8;i++){float t=TAU*float(i)/8.;vec2 d=vec2(cos(t),sin(t));a+=at(p+d*r)+at(p+d*r*.5);}return a/18.;}
void main(){
 vec2 px=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
 float l=clamp((at(px)-.5)*1.3+.5,0.,1.),h=blur(px,R),w=blur(px,R*3.5);
 float edge=smoothstep(.015,.16,abs(h-w));
 float p=(px.y+px.x*.12)/sp-h*relief+edge*ripple*.45*sin(TAU*(w*5.+px.x/(sp*7.)+flow))-flow;
 float aa=clamp(fwidth(p)*1.6,.04,.9),tri=abs(fract(p)-.5)*2.,duty=mix(.3,.84,smoothstep(.12,.8,l));
 float v=1.-smoothstep(duty-aa,duty+aa,tri);
 float q=fract(px.x/(sp*dash)+(floor(p)+flow)*.382),dl=mix(.6,1.15,smoothstep(.1,.32,l)),da=1.5/(sp*dash);
 v*=dl>1.?1.:smoothstep(0.,da,q)*(1.-smoothstep(dl-da,dl,q));
 v*=mix(low,1.,smoothstep(.04,.34,l));
 o=vec4(mix(vec3(4.,5.,6.),vec3(244.,248.,255.),clamp(v,0.,1.))/255.,1.);
}`;
// Lab banner, adapted from Darkroom's `wavecrash`, `carve` and `hush` layers. Pass 1: waves run at each other and bend the picture.
const HASH='float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}\n';
const WAVES=`#version 300 es
precision highp float;
uniform sampler2D pic;uniform vec2 size,small;uniform float unit,phase,bands;out vec4 o;
const float TAU=6.2831853;
float form(float k,float u){
 float f=fract(u),s=sin(TAU*u);
 if(k<.5)return s;
 if(k<1.5)return clamp(s*7.,-1.,1.);
 if(k<2.5)return f<.86?f/.43-1.:1.-(f-.86)/.07;
 if(k<3.5){float a=(f-.45)/.035,b=(f-.54)/.03,c=(f-.2)/.07;return clamp(1.15*exp(-a*a)-.75*exp(-b*b)+.22*exp(-c*c)-.05,-1.,1.);}
 if(k<4.5)return s*sin(TAU*u*5.)*.95;
 return abs(f-.5)*4.-1.;
}
float sq(float x){return x*x;}
void main(){
 vec2 px=gl_FragCoord.xy*size/small,push=vec2(0.);
 float bh=size.y/bands,len=210.*unit,th=17.*unit,glow=0.,line=0.,trav=phase*6.;
 for(int i=0;i<3;i++){
  float r=float(i);if(r>=bands)break;
  float t=fract(phase+r*.37),cy=(r+.5)*bh,mx=size.x*(.5+.17*sin(r*2.4+.6)),go=smoothstep(0.,.42,t);go*=go;
  float hit=exp(-sq((t-.44)/.05)),after=smoothstep(.42,.5,t),leave=smoothstep(.72,1.,t),x=px.x,dm=abs(x-mx);
  float xl=mix(-len,mx,go),xr=mix(size.x+len,mx,go),a=mod(r*2.,6.),b=mod(r*2.+1.,6.),c=mod(r*2.+3.,6.);
  float el=1.-smoothstep(xl-len*.5,xl,x),er=smoothstep(xr,xr+len*.5,x),grow=smoothstep(.42,.72,t);
  float spread=after*(1.-smoothstep(size.x*.5*grow,size.x*.75*grow+1.,dm));
  float A=bh*.31,e=1.5/len,y[2];
  for(int j=0;j<2;j++){
   float d=float(j)*e;
   y[j]=mix(form(a,x/len-trav+d)*el+form(b,x/len+trav+d)*er,form(c,dm/len-trav+d),spread)*(1.+hit*1.1*exp(-dm/(len*.9)));
  }
  float slope=(y[1]-y[0])*A/1.5,d=abs(px.y-cy-y[0]*A)/sqrt(1.+slope*slope),edge=size.x*.5*(1.-leave);
  float on=max(max(el,er)*(1.-after),spread*(1.-leave*smoothstep(edge-len,edge+len,size.x*.5-dm)));
  line=max(line,on*(1.-smoothstep(th*.6,th,d)));glow=max(glow,on*exp(-d/(th*2.2))*.5);
  vec2 q=px-vec2(mx,cy);float R=length(q),sh=exp(-sq((R-smoothstep(.43,.85,t)*size.x*.55)/(len*.22)))*step(.43,t)*(1.-smoothstep(.6,.85,t));
  push+=normalize(q+.001)*sh*len*.22;glow=max(glow,sh*.42);line=max(line,hit*(1.-smoothstep(0.,len*.42,R)));
  push.y+=y[0]*on*exp(-d/(th*5.))*th*1.2;
 }
 float l=texture(pic,(px-push)/size).r*mix(.78,1.,min(1.,glow*1.6));
 l*=1.-smoothstep(.15,.6,glow)*(1.-line)*.55;
 o=vec4(vec3(clamp(max(l,line)+glow*.18,0.,1.)),1.);
}`;
// Pass 2: light runs through the machine, the lines are cut, and soft static gathers in the picture and in drifting shapes.
const LAB=CARVE.replace('void main(){',HASH+`uniform float unit,phase;
float live(vec2 p,float l){
 vec2 d=abs(p-size*vec2(.5,.48));float lane=hash(vec2(floor((d.x>d.y?p.y:p.x)/(26.*unit)),d.x>d.y?1.:2.));
 float t=fract((d.x+d.y)/(420.*unit)+lane*.55-phase*(1.+floor(lane*1.99))),head=smoothstep(.72,.97,t)*(1.-smoothstep(.97,1.,t));
 return clamp(l*(.62+.38*head)+head*smoothstep(.05,.3,l)*.75,0.,1.);
}
float poly(vec2 p,float n){float a=atan(p.x,p.y),b=TAU/n;return cos(floor(.5+a/b)*b-a)*length(p);}
float shape(vec2 p,float k){k=mod(k,4.);return k<.5?length(p):k<1.5?poly(p,3.)*1.5:k<2.5?poly(p,4.)*1.12:poly(p,6.)*1.05;}
float grain(vec2 c,float k){k=mod(k,30.);return hash(c+vec2(k*17.3,k*5.7));}
float hush(vec2 p,float v,float h){
 // Each grain changes at its own moment, so the static never pulses as a whole.
 vec2 c=floor(p/max(1.,3.*unit));float k=phase*30.+hash(c+3.)*30.,n=mix(grain(c,floor(k)),grain(c,floor(k)+1.),smoothstep(0.,1.,fract(k))),inside=0.,rim=0.,near=smoothstep(.12,.55,h);
 for(int i=0;i<3;i++){
  float r=float(i),a=TAU*(phase+r/3.),w=sin(TAU*phase+r)*.5,s=phase*4.+r;
  vec2 q=mat2(cos(w),-sin(w),sin(w),cos(w))*(p-size*vec2(.5+.33*sin(a),.5+.24*sin(a*2.+r*2.1)));
  float d=mix(shape(q,floor(s)+r),shape(q,floor(s)+1.+r),smoothstep(.55,1.,fract(s)))/(size.y*.3*(r<1.?1.:.68));
  inside=max(inside,1.-smoothstep(.9,1.02,d));d=(d-.96)/.05;rim=max(rim,exp(-d*d));
 }
 float want=.12+.3*near+.7*(.42*inside+.38*rim),dot0=smoothstep(.92-want*.8,1.1-want*.8,n);
 return v*(1.-.12*(1.-n)*near)+.45*dot0*(.45+.4*want+.35*max(inside*.7,rim))*(1.-v);
}
void main(){`).replace('h=blur(px,R)','h=blur(px,R);l=live(px,l);float z=0.').replace(' o=vec4',' v=hush(px,v,h);\n o=vec4');
let carver;
function carveGL(){
 if(carver!==undefined)return carver;
 const c=document.createElement('canvas'),g=c.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});
 if(!g)return carver=null;
 const prog=program(g,CARVE,['size','sp','R','relief','ripple','dash','low','flow']);if(!prog)return carver=null;
 g.bindTexture(g.TEXTURE_2D,g.createTexture());
 for(const [k,v] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);
 c.addEventListener('webglcontextlost',()=>{carver=undefined;setTimeout(repaintDots,300)});
 return carver={c,g,prog,loaded:null};
}
function program(g,code,names){
 const id=g.createProgram(),u={};
 for(const [type,text] of [[g.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0.,1.);}'],[g.FRAGMENT_SHADER,code]]){
  const sh=g.createShader(type);g.shaderSource(sh,text);g.compileShader(sh);
  if(!g.getShaderParameter(sh,g.COMPILE_STATUS)){console.error(g.getShaderInfoLog(sh));return null}
  g.attachShader(id,sh);
 }
 g.linkProgram(id);for(const n of names)u[n]=g.getUniformLocation(id,n);
 return {id,u};
}
// The waves are soft, so they are drawn at half size and the lines are cut from them at full size.
function labWaves(k,W,H,unit,phase,waves){
 const {g}=k,w=Math.ceil(W/2),h=Math.ceil(H/2);
 if(k.lab===undefined){
  const wave=program(g,WAVES,['size','small','unit','phase','bands']),cut=program(g,LAB,['size','sp','R','relief','ripple','dash','low','flow','unit','phase']);
  k.lab=wave&&cut?{wave,cut,pic:g.getParameter(g.TEXTURE_BINDING_2D),tex:g.createTexture(),fbo:g.createFramebuffer()}:null;
 }
 const l=k.lab;if(!l)return null;
 if(l.w!==w||l.h!==h){
  g.bindTexture(g.TEXTURE_2D,l.tex);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
  for(const [n,v] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,n,v);
  g.bindFramebuffer(g.FRAMEBUFFER,l.fbo);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,l.tex,0);
  g.bindTexture(g.TEXTURE_2D,l.pic);l.w=w;l.h=h;
 }
 g.bindFramebuffer(g.FRAMEBUFFER,l.fbo);g.viewport(0,0,w,h);g.useProgram(l.wave.id);
 const u=l.wave.u;g.uniform2f(u.size,W,H);g.uniform2f(u.small,w,h);g.uniform1f(u.unit,unit);g.uniform1f(u.phase,phase);
 // Two waves on a phone, three on wider screens, none where only light runs through the machine.
 g.uniform1f(u.bands,!waves?0:W/unit<800?2:3);g.drawArrays(g.TRIANGLES,0,3);
 g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,l.tex);
 return l;
}
function carve(canvas,flow=0){
 const k=carveGL(),{source,hero,picture}=canvas.dots,low=PLATES[picture]?.low||.3;if(!k||!source)return false;
 const {g}=k,W=canvas.width,H=canvas.height,dpr=devicePixelRatio||1;
 if(k.c.width!==W||k.c.height!==H){k.c.width=W;k.c.height=H}
 g.viewport(0,0,W,H);
 if(k.loaded!==source){g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,source);k.loaded=source}
 // The lab banner repeats every 8 seconds.
 const unit=.7*dpr,phase=flow/4%1,lab=hero===true&&PLATES[picture]?.lab?labWaves(k,W,H,unit,phase,PLATES[picture].lab===true):null,{id,u}=lab?lab.cut:k.prog;
 g.viewport(0,0,W,H);g.useProgram(id);g.uniform2f(u.size,W,H);
 if(lab){g.uniform1f(u.unit,unit);g.uniform1f(u.phase,phase);flow=phase*2}
 // Line spacing is a set width in CSS pixels, drawn on exact device pixels.
 for(const [n,v] of Object.entries(lab?{sp:5.6*dpr,R:4.2*dpr,relief:3,ripple:.5,dash:2.6,low}:hero?{sp:(hero==='page'?4:5.6)*dpr,R:(hero==='page'?3.4:4.8)*dpr,relief:5,ripple:.8,dash:2.4,low}:{sp:Math.max(3,2.5*dpr),R:1.8*dpr,relief:3.2,ripple:.6,dash:2.2,low}))g.uniform1f(u[n],v);
 g.uniform1f(u.flow,flow);g.drawArrays(g.TRIANGLES,0,3);if(lab)g.bindTexture(g.TEXTURE_2D,lab.pic);
 canvas.getContext('2d').drawImage(k.c,0,0);return true;
}
// The picture in plain gray, before it is cut into lines. Cards keep the subject above the layout.
function graySource(name,image,W,H,hero,high){
 const step=image?1:2,nx=Math.ceil(W/step),ny=Math.ceil(H/step),c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
 c.width=nx;c.height=ny;
 const mid=high?.31:.5,size=high?.66:.94;
 if(!image){
  const draw=PICTURES[name],im=g.createImageData(nx,ny),z=step/(H*size);
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
   const v=255*clamp(draw((i+.5-nx/2)*z,(j+.5-ny*mid)*z)),q=(j*nx+i)*4;
   im.data[q]=im.data[q+1]=im.data[q+2]=v;im.data[q+3]=255;
  }
  g.putImageData(im,0,0);return c;
 }
 const base=PLATES[name]||{gain:1.35,gamma:1.1,focus:.5,y:.5},o=hero?{...base,...base.wide}:{...base,zoom:1,...base.card};
 const iw=image.naturalWidth||900,ih=image.naturalHeight||480;
 const s=o.fit?ny*size*.95/ih:Math.max(nx/iw,ny/ih)*(o.zoom||1),w=iw*s,h=ih*s;
 let x=nx*.5-w*o.focus;if(!o.fit)x=clamp(x,nx-w,0);
 g.fillStyle='#000';g.fillRect(0,0,nx,ny);g.imageSmoothingQuality='high';
 g.drawImage(image,x,o.fit?ny*mid-h/2:(ny-h)*o.y,w,h);
 const im=g.getImageData(0,0,nx,ny),d=im.data;
 for(let q=0;q<d.length;q+=4){
  const l=(o.red?d[q]:d[q]*.3+d[q+1]*.59+d[q+2]*.11)/255;
  d[q]=d[q+1]=d[q+2]=255*Math.pow(clamp((l-(o.black||0))*o.gain),o.gamma||1);
 }
 g.putImageData(im,0,0);return c;
}
async function paintDots(canvas){
 const {picture,hero}=canvas.dots,host=canvas.parentNode;
 if(!host||!canvas.isConnected)return;
 let image=null;
 if(!PICTURES[picture]){
  try{image=await plateImage(picture)}catch(e){console.error(e);return}
  if(!canvas.isConnected)return;
 }
 const dpr=window.devicePixelRatio||1,r=host.getBoundingClientRect();
 const X=(r.left+scrollX)*dpr,Y=(r.top+scrollY)*dpr,W=Math.ceil(r.width*dpr)+1,H=Math.ceil(r.height*dpr)+1;
 if(W<8||H<8)return;
 // Start on a whole device pixel so the browser copies the lines without resampling.
 Object.assign(canvas.style,{width:W/dpr+'px',height:H/dpr+'px',left:(Math.floor(X)-X)/dpr-host.clientLeft+'px',top:(Math.floor(Y)-Y)/dpr-host.clientTop+'px'});
 canvas.width=W;canvas.height=H;
 canvas.dots.source=graySource(picture,image,W,H,hero,!hero&&host.classList.contains('high'));
 // Without WebGL there are no lines, so show the plain picture instead of a black box.
 if(!carve(canvas,hero?flowNow:canvas.dots.flow||0))canvas.getContext('2d').drawImage(canvas.dots.source,0,0,W,H);
 canvas.dataset.painted=picture;
}
// The banner's lines flow over a still subject: two line spacings every 4 seconds.
let flowNow=0,flowLast=0,flowSlow=0,flowPaused=false;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
try{flowPaused=localStorage.getItem('mod.still')==='1'}catch{}
function setStill(on){flowPaused=on;try{localStorage.setItem('mod.still',on?'1':'0')}catch{}}
function flowFrame(now){
 requestAnimationFrame(flowFrame);
 if(now-flowLast<1000/24-2)return;
 const late=now-flowLast,gap=Math.min(100,late);flowLast=now;
 if(flowPaused||calm.matches||document.hidden||document.querySelector('dialog[open]'))return;
 // The card under the pointer or keyboard focus flows too.
 const near=document.querySelector('.entry:is(:hover,:focus-within) .art>canvas');
 if(near?.dots?.source&&flowSlow<=12)carve(near,near.dots.flow=((near.dots.flow||0)+gap/2000)%840);
 const c=document.querySelector('.heroArt canvas');if(!c?.dots?.source)return;
 const r=c.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
 // A device that cannot keep up shows the still picture.
 if(flowSlow>12)return;
 flowSlow=late>90&&late<1000?flowSlow+1:Math.max(0,flowSlow-1);
 flowNow=(flowNow+gap/2000)%840;carve(c,flowNow);
}
requestAnimationFrame(flowFrame);
const dotWatch=new ResizeObserver(entries=>{
 for(const {target} of entries){
  if(!target.isConnected){dotWatch.unobserve(target);continue}
  for(const c of target.querySelectorAll(':scope>canvas'))paintDots(c);
  target.fitLabels?.();
 }
});
function dotArt(host,picture,hero=false){
 const c=el('canvas');c.dots={picture,hero};host.prepend(c);dotWatch.observe(host);return c;
}
function repaintDots(){document.querySelectorAll('canvas').forEach(c=>c.dots&&paintDots(c))}
let lastRatio=0;
function ratioChanged(){if(lastRatio!==devicePixelRatio){lastRatio=devicePixelRatio;repaintDots()}}
addEventListener('resize',ratioChanged);
