/* Track-space simulation. Distances are in metres; lateral x is relative to road centre. */
'use strict';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const tracks=[['Neon Borough',1600,0x252848,0x353958],['Alpine Divide',2100,0x467b84,0x274c43],['Copper Basin',1850,0xb96d53,0x90513c],['Apex Park',1750,0x3a738b,0x365842]];
const cars=[['Pulse',54,12,'#19e8cb',0],['Vortex',60,13,'#ff9b54',180],['Spectre',66,14,'#ee66ff',420]];
const modes=['Quick Race','Championship','Time Trial','AI Challenge','Free Drive'];
function bend(s,t){const a=s/tracks[t][1]*Math.PI*2;return .65*Math.sin(a*(t===1?4:3)+t)+.35*Math.sin(a*7);}
class Race{
 constructor(t,m,d,c,u){Object.assign(this,{t,m,d,c,u,len:tracks[t][1],time:0,lapStart:0,best:Infinity,laps:0,done:false,hit:0});this.goal=[2,2,3,1,Infinity][m];this.p={s:0,x:0,v:0,n:1,side:0};this.ai=Array.from({length:m===2||m===4?0:m===3?1:5},(_,i)=>({s:-8-i*8,x:i%2?3:-3,v:0,lane:i%2?3:-3,i,color:['#ff4e67','#ffbd56','#768bff','#e477ff','#e4efff'][i]}));}
 rank(){return 1+this.ai.filter(a=>a.finish!=null&&(this.p.finish==null||a.finish<=this.p.finish)||this.p.finish==null&&a.s>this.p.s).length;}
 step(dt,k){if(this.done)return;this.time+=dt;this.hit=Math.max(0,this.hit-dt);if(this.time<3)return;const p=this.p, car=cars[this.c],curve=bend(p.s,this.t),boost=k.n&&k.a&&p.n>0;
 const steer=(k.r?1:0)-(k.l?1:0), drift=k.b&&p.v>17&&steer!==0;
 const off=Math.abs(p.x)>7, max=(car[1]+this.u*2+(boost?16:0))*(off?.61:1);
 p.v=clamp(p.v+dt*((k.a?car[2]+(boost?14:0):0)-(k.b?(p.v>0?24:6):0)-p.v*(off?.24:.045)-(drift?4:0)),-7,max);
 p.n=clamp(p.n+dt*(boost?-.31:.11),0,1);
 p.side+=(steer*p.v*(drift?.30:.23)-curve*p.v*.075-p.side)*Math.min(1,dt*(drift?3:7));p.x+=p.side*dt;
 if(Math.abs(p.x)>9){p.x=Math.sign(p.x)*9;if(this.hit===0){p.v*=.69;this.hit=.35;}p.side*= -.35;}
 p.s=Math.max(-12,p.s+p.v*dt);
 for(const a of this.ai){if(a.finish!=null)continue;const turn=Math.abs(bend(a.s+32,this.t));let target=([34,43,51,58][this.d]+(this.m===3?4:0)-a.i*1.4)*(1-turn*.26);const neighbors=[p,...this.ai].filter(o=>o!==a);const front=neighbors.find(o=>o.s>a.s&&o.s-a.s<18&&Math.abs(o.x-a.x)<2.5);
 if(front){const options=[-4.3,0,4.3].filter(x=>Math.abs(x-a.x)>2.6&&neighbors.every(o=>Math.abs(o.s-a.s)>12||Math.abs(o.x-x)>2.6));if(options.length)a.lane=options[0];target=Math.min(target,Math.max(8,front.v+1));}
 a.x+=(a.lane-a.x)*Math.min(1,dt*1.55);a.v+=clamp(target-a.v,-19*dt,(8+a.i*.45)*dt);a.s+=a.v*dt;
 if(Math.abs(a.s-p.s)<4.5&&Math.abs(a.x-p.x)<2.05&&this.hit===0){p.v*=.76;a.v*=.87;p.x=clamp(p.x+(p.x>=a.x?1:-1)*.85,-9,9);this.hit=.45;}
 if(a.s>=this.goal*this.len)a.finish=this.time;
 }
 if(p.s>=(this.laps+1)*this.len){this.laps++;const stamp=this.time-3;this.best=Math.min(this.best,stamp-this.lapStart);this.lapStart=stamp;if(this.laps>=this.goal){p.finish=this.time;this.done=true;}}
 }
}
if(typeof module!=='undefined')module.exports={Race,tracks,cars,bend};
