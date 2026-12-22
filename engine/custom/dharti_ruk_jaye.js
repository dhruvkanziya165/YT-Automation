// hand-made scenes. SPANS = window.EPISODE.shots
const Y='#ffe14d', RD='#ff4141', CY='#7ee8ff';
const rnd=(i,k=1)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v);};
function reset(c){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;}
function bg(c,a,b){reset(c);const g=c.createLinearGradient(0,0,0,1920);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,1080,1920);}
function stars(c,t,dx=0){for(let i=0;i<130;i++){const x=((rnd(i)*1080+t*dx*(.3+rnd(i,3)))%1080+1080)%1080,y=rnd(i,2)*1920;c.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));c.fillStyle='#fff';circle(c,x,y,1.5+rnd(i,4)*3);c.fill();}c.globalAlpha=1;}
function big(c,s,x,y,size,col,lt,d=0,rot=0){const p=clamp((lt-d)/.28);if(p<=0)return;c.save();c.translate(x,y);c.rotate(rot);const k=backOut(p);c.scale(k,k);c.font=`700 ${size}px Poppins`;while(c.measureText(s).width>900)c.font=`700 ${--size}px Poppins`;c.shadowColor='rgba(0,0,0,.5)';c.shadowOffsetY=12;c.shadowBlur=20;text(c,s,0,0,size,col,INK,24);c.shadowColor='transparent';text(c,s,0,0,size,col,INK,0);c.restore();}
function globe(c,x,y,r,spin){const g=c.createRadialGradient(x,y,r*.9,x,y,r*1.35);g.addColorStop(0,'rgba(90,190,255,.55)');g.addColorStop(1,'rgba(90,190,255,0)');c.fillStyle=g;circle(c,x,y,r*1.35);c.fill();circle(c,x,y,r);fillStroke(c,'#2585dd',10);c.save();circle(c,x,y,r-5);c.clip();c.fillStyle='#4cc267';for(let i=0;i<14;i++){const px=(((rnd(i)*4*r+spin*r)%(4*r))+4*r)%(4*r)-2*r,py=(rnd(i,2)-.5)*1.7*r;ellipse(c,x+px,y+py,r*(.14+rnd(i,3)*.24),r*(.08+rnd(i,4)*.17),rnd(i,5)*3);c.fill();}const s=c.createRadialGradient(x-r*.4,y-r*.4,r*.2,x,y,r*1.1);s.addColorStop(0,'rgba(255,255,255,.18)');s.addColorStop(.6,'rgba(0,0,30,0)');s.addColorStop(1,'rgba(0,0,30,.6)');c.fillStyle=s;c.fillRect(x-r,y-r,2*r,2*r);c.restore();}
function speedLines(c,t,a=.6,n=28){c.save();c.globalAlpha=a;for(let i=0;i<n;i++){const y=rnd(i)*1700+60,l=120+rnd(i,2)*360,x=((rnd(i,3)*1800+t*(1800+rnd(i,4)*1600))%2000)-400;line(c,x,y,x+l,y,4+rnd(i,5)*9,'#fff');}c.restore();}
function guy(c,x,y,s,t,mood,rot=0,pose){c.save();c.translate(x,y-s*.4);c.rotate(rot);const scared=mood==='scared';const p=pose||(scared?POSE.handsUp:POSE.idle);drawStick(c,{x:0,y:s*.4,s,cols:PAL.red,arms:p.arms,legs:p.legs,shadow:!rot,face:{eyes:'normal',mouth:scared?'o':'smile',eyeR:scared?.055:.043,look:[0,-.2]}});c.restore();}
function ground(c,col,y=1500){c.fillStyle=col;c.fillRect(-300,y,1700,700);line(c,-300,y,1400,y,10,INK);}
function building(c,x,y,w,h,col,rot=0){c.save();c.translate(x,y);c.rotate(rot);rrect(c,-w/2,-h,w,h,10);fillStroke(c,col,8);for(let r=0;r<Math.floor(h/80)-1;r++)for(let q=0;q<Math.floor(w/60);q++){c.fillStyle=rnd(r*7+q,x|0)>.4?'#ffe9a0':'#2b3150';c.fillRect(-w/2+18+q*60,-h+30+r*80,30,44);}c.restore();}
function car(c,x,y,col,rot){c.save();c.translate(x,y);c.rotate(rot);rrect(c,-110,-60,220,70,26);fillStroke(c,col,8);rrect(c,-60,-115,120,62,24);fillStroke(c,col,8);for(const s of[-65,65]){circle(c,s,14,30);fillStroke(c,'#333',8);}c.restore();}
function zoom(c,k,cx=540,cy=900,sh=0,t=0){c.translate(cx+Math.sin(t*67)*sh,cy+Math.cos(t*53)*sh);c.scale(k,k);c.translate(-cx,-cy);}
const SCENES=[
 (c,lt,t,d)=>{const stop=lt>d*.55;bg(c,'#060620',stop?'#4a0a14':'#1d1a55');stars(c,t);zoom(c,1+.1*lt/d+(stop?.08:0),540,900,stop?16:0,t);
   globe(c,540,900,390,stop?d*.55*1.4:lt*1.4);big(c,'DHARTI RUK GAYI?',540,330,100,Y,lt+.4);
   if(stop){big(c,'5 SEC',540,900,260,RD,lt,d*.55,-.08);}big(c,'AAP NAHI BACHOGE',540,1450,88,'#fff',lt,d*.72);},
 (c,lt,t)=>{bg(c,'#ffb35c','#ffe3b0');const m=clamp((lt-1.1)/.3);if(m>0)speedLines(c,t,.8*m);ground(c,'#57b368');
   rrect(c,380,1310,300,50,14);fillStroke(c,'#8b5a2b',8);line(c,410,1360,410,1500,22);line(c,650,1360,650,1500,22);guy(c,530,1400,520,t,'idle',0);
   big(c,'BAITHE HO?',540,380,130,'#fff',lt);big(c,'NAHI. BHAAG RAHE HO!',540,560,90,RD,lt,1.2);},
 (c,lt,t,d)=>{bg(c,'#10123a','#2a1b5e');stars(c,t,-80);const v=Math.round(1500*easeOut(clamp(lt/(d*.6))));c.save();c.translate(540,940);
   circle(c,0,0,390);fillStroke(c,'#14163a',16);for(let i=0;i<=30;i++){const a=Math.PI*.75+i/30*Math.PI*1.5;line(c,Math.cos(a)*310,Math.sin(a)*310,Math.cos(a)*360,Math.sin(a)*360,i%5?7:16,i/30<v/1600?(i>22?RD:Y):'#555a80');}
   const a=Math.PI*.75+v/1600*Math.PI*1.5+(lt>d*.6?Math.sin(t*40)*.02:0);line(c,0,0,Math.cos(a)*290,Math.sin(a)*290,22,RD);circle(c,0,0,40);fillStroke(c,'#fff',10);
   text(c,String(v),0,170,130,'#fff',INK,14);text(c,'km/h',0,270,60,CY,INK,8);c.restore();big(c,'BHARAT KI SPEED',540,370,100,Y,lt);},
 (c,lt,t,d)=>{bg(c,'#2f9ae8','#bfe9ff');for(let i=0;i<6;i++)drawCloud(c,((rnd(i)*1400-t*500*(.5+rnd(i,2)))%1400+1400)%1400-150,300+rnd(i,3)*1100,70+rnd(i,4)*60,i+1);speedLines(c,t,.5,14);
   const px=lerp(150,520,clamp(lt/d));c.save();c.translate(px,720);ellipse(c,0,0,230,60);fillStroke(c,'#fff',10);path(c,[[-20,20],[-130,190],[-60,190],[90,20]]);fillStroke(c,'#d8dde8',10);path(c,[[-180,-30],[-240,-150],[-180,-150],[-110,-45]]);fillStroke(c,RD,10);for(let i=0;i<6;i++){circle(c,-80+i*42,-8,11);c.fillStyle='#2b3150';c.fill();}c.restore();
   const gx=lerp(120,900,easeIn(clamp(lt/d))*.4+clamp(lt/d)*.6);guy(c,gx,1330,420,t,'scared',1.25);
   big(c,'PLANE: ~900',540,480,80,'#fff',lt,.1);big(c,'AAP: ~1500!',540,1385,110,Y,lt,.5);},
 (c,lt,t,d)=>{const hit=lt>d*.6;bg(c,'#14060a',hit?'#a5121a':'#3a0d20');stars(c,t,hit?0:-200);zoom(c,hit?1.15:1+lt*.05,540,900,hit?34*(1-clamp((lt-d*.6)/.8))+6:0,t);
   globe(c,540,940,330,hit?d*.6*2.4:lt*2.4);if(hit){burst(c,540,940,520,18,'rgba(255,225,77,.35)',4,.62);big(c,'BRAKE!',540,940,240,Y,lt,d*.6,-.1);}big(c,'AB SOCHO...',540,370,110,'#fff',lt);},
 (c,lt,t,d)=>{bg(c,'#ff7a45','#ffd59a');speedLines(c,t,.9,40);const go=clamp((lt-d*.45)/(d*.55));ground(c,'#6b4a3a');
   line(c,330,1500,330,1330,26);rrect(c,190,1200,280,140,24);fillStroke(c,RD,10);text(c,'STOP',330,1272,70,'#fff',INK,10);
   guy(c,lerp(360,900,easeIn(go)),lerp(1500,800,easeOut(go)),440,t,'scared',go*5);
   big(c,'DHARTI RUKI',540,420,120,'#fff',lt);big(c,'AAP NAHI!',540,590,150,RD,lt,d*.45);},
 (c,lt,t,d)=>{bg(c,'#3a1c5c','#e8644a');speedLines(c,t,.6);zoom(c,1.03,540,900,14,t);const f=(o)=>clamp((lt-o)/(d-o));
   [[170,420,'#8fa3c9'],[430,560,'#c98f8f'],[720,380,'#9cc98f'],[950,500,'#b59ad1']].forEach((b,i)=>{const p=easeIn(f(.3+i*.25));building(c,b[0]+p*700,1500-p*700,180,b[1],b[2],p*(1.6+i*.3));});
   ground(c,'#4a3b52');const q=f(.2);car(c,100+q*1100,1250-Math.sin(q*3)*500,'#ffcf3a',q*7);car(c,-200+f(.9)*1400,900-f(.9)*300,CY,-f(.9)*6);guy(c,200+f(.6)*850,900-f(.6)*350,260,t,'scared',t*8);
   big(c,'SAB KUCH',540,330,130,'#fff',lt);big(c,'POORAB KI TARAF →',540,500,86,Y,lt,.8);},
 (c,lt,t)=>{bg(c,'#31405c','#8d9bb5');zoom(c,1.04,540,900,20,t);for(let i=0;i<9;i++){c.save();c.globalAlpha=.55;c.beginPath();const y=640+i*95;for(let x=-100;x<=1200;x+=60){const yy=y+Math.sin(x*.012-t*16+i)*55;x<0?c.moveTo(x,yy):c.lineTo(x,yy);}c.lineWidth=10+rnd(i)*20;c.strokeStyle='#e8f1ff';c.stroke();c.restore();}
   for(let i=0;i<26;i++){const x=((rnd(i)*1500+t*(1500+rnd(i,2)*900))%1500)-200,y=600+rnd(i,3)*900+Math.sin(t*6+i)*60;c.save();c.translate(x,y);c.rotate(t*9+i);ellipse(c,0,0,34,15);fillStroke(c,i%3?'#5aa84f':'#c9a86a',5);c.restore();}
   ground(c,'#4d5a48');guy(c,540+Math.sin(t*5)*40,1250,330,t,'scared',-1.3+Math.sin(t*11)*.2);
   big(c,'HAWA = BOMB',540,370,130,'#fff',lt);big(c,'TOOFAN SE KAI GUNA TEZ',540,520,66,Y,lt,.9);},
 (c,lt,t,d)=>{bg(c,'#16243f','#56749c');[[200,520],[420,700],[640,460],[860,620]].forEach((b,i)=>building(c,b[0]+160,1500,170,b[1],['#8fa3c9','#c98f8f','#9cc98f','#b59ad1'][i]));ground(c,'#3d4b3a');
   const p=clamp(lt/(d*.85));const wx=lerp(-480,470,easeOut(p));zoom(c,1,540,900,p*22,t);
   const wave=(off,col,h)=>{c.beginPath();c.moveTo(wx-900,1920);c.lineTo(wx-900,1500-h);c.quadraticCurveTo(wx+100+off,1500-h-180,wx+460+off,1500-h+60);c.quadraticCurveTo(wx+620+off,1500-h+240,wx+420+off,1500-h+330);c.quadraticCurveTo(wx+450+off,1500-h+160,wx+310+off,1500-h+170);c.quadraticCurveTo(wx+500+off,1350,wx+720+off,1920);c.closePath();fillStroke(c,col,12);};
   wave(90,'#0d6f99',760);wave(0,'#1ea3cf',640);for(let i=0;i<24;i++){circle(c,wx+150+rnd(i)*380+Math.sin(t*9+i)*20,720+rnd(i,2)*260,8+rnd(i,3)*24);c.fillStyle='#e9fbff';c.fill();}
   big(c,'SAMUNDAR',540,350,140,'#fff',lt);big(c,'SHEHRON PAR!',540,520,110,Y,lt,.6);},
 (c,lt,t,d)=>{bg(c,'#04101f','#12406a');stars(c,t);zoom(c,1+.25*ease(clamp(lt/d)),540,640);globe(c,540,940,360,.6);
   c.save();circle(c,540,940,355);c.clip();ellipse(c,540,600,230,75);c.fillStyle='#f4fbff';c.fill();ellipse(c,540,1280,230,75);c.fill();c.restore();
   const b=Math.sin(t*7)*16;path(c,[[540,590+b],[480,500+b],[515,500+b],[515,410+b],[565,410+b],[565,500+b],[600,500+b]]);fillStroke(c,Y,10);
   big(c,'SABSE KAM KHATRA',540,270,84,'#fff',lt);big(c,'POLES KE PAAS',540,1385,110,CY,lt,d*.45);},
 (c,lt,t)=>{bg(c,'#38b6ff','#d9f4ff');drawSun(c,840,420,110,t);drawCloud(c,200+t*12,620,110,2);ground(c,'#57b368');guy(c,540,1500-Math.abs(Math.sin(t*6))*90,560,t,'idle',0,POSE.handsUp);
   for(let i=0;i<40;i++){const y=(rnd(i,2)*1500+lt*420*(.5+rnd(i,3)))%1500;c.save();c.translate(rnd(i)*1080,y);c.rotate(t*5+i);c.fillStyle=[RD,Y,'#7a4bc4','#3fa35b'][i%4];c.fillRect(-12,-7,24,14);c.restore();}
   big(c,'RELAX!',540,370,170,'#fff',lt);big(c,'AISA NAHI HOGA',540,550,90,Y,lt,.6);},
 (c,lt,t,d)=>{bg(c,'#060620','#1d1a55');stars(c,t);zoom(c,1.08-.08*clamp(lt/d),540,900);globe(c,540,900,390,lt*1.4);big(c,'AAP KAHAN HOTE?',540,330,100,Y,lt);big(c,'COMMENT KARO',540,900,120,'#fff',lt,.9,-.06);
   const k=1+.05*Math.sin(t*9);c.save();c.translate(540,1380);c.scale(k,k);if(lt>d*.6){rrect(c,-270,-70,540,140,70);fillStroke(c,RD,10);text(c,'+ FOLLOW',0,6,76,'#fff',INK,10);}c.restore();},
];
SHOTS=window.EPISODE.shots.map((s,i)=>({start:s.start,end:s.end,tr:[0,3,5,6,7,9].includes(i)?'whip':'cut',draw(c,lt,t){const d=s.end-s.start;c.save();SCENES[i](c,lt,t,d);c.restore();
  if(i&&lt<.14){reset(c);c.globalAlpha=.7*(1-lt/.14);c.fillStyle='#fff';c.fillRect(0,0,1080,1920);c.globalAlpha=1;}}}));
