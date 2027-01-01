const DX=[1,0,-1,0],DY=[0,1,0,-1],$=i=>document.getElementById(i),cv=$('cv'),c=cv.getContext('2d');
const NAMES={P:'Piston',F:'Press',S:'Spin CW',Z:'Spin CCW',C:'Crate',R:'Rail',W:'Wall',X:'Pit',T:'Target',B:'Replicator'};
const COL={P:'#f2a93b',F:'#3ff6f0',S:'#e5708a',Z:'#a592e8',C:'#c9bfa6',R:'#c9bfa6',W:'#5b6b69',X:'#0e1716',T:'#d8453c',B:'#71d68a'};
const LEVELS=[
['First shove','P,0,1,1 T,0,8,3'],
['Crate line','C,0,0,0 F,0,1,5 T,0,6,3 T,0,7,3 T,0,8,3'],
['Turn down','P,0,1,4 S,0,7,1 T,0,6,5 W,0,5,3 W,0,5,4'],
['Turn up','P,0,1,0 Z,0,7,5 T,0,6,1 W,0,5,2 W,0,5,3'],
['Mind the pit','P,0,0,3 P,0,2,3 X,0,5,3 T,0,8,2 T,0,8,4']
];
let W,H,g,saved,mode=0,running=false,brush='P',bd=0,pick=null,at=0;
const empty=()=>Array.from({length:H},()=>Array(W).fill(null));
const inside=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
const cell=(t,d,x,y)=>({t,d,x,y,a:d});
const pack=()=>{const o=[];g.forEach((r,y)=>r.forEach((p,x)=>p&&o.push([p.t,p.d,x,y].join(','))));return o.join(' ')};
function unpack(s){g=empty();s.split(' ').filter(Boolean).forEach(q=>{const [t,d,x,y]=q.split(',');if(NAMES[t]&&inside(+x,+y))g[+y][+x]=cell(t,+d&3,+x,+y)})}
function store(){if(mode<0)try{localStorage.setItem('gearyard',pack())}catch(e){}}
function load(m){
  mode=m;running=false;saved=pick=null;W=m<0?20:10;H=m<0?14:7;
  let s='';
  if(m<0){try{s=localStorage.getItem('gearyard')||''}catch(e){}}
  else s=LEVELS[m][1];
  unpack(s);cv.width=W*64;cv.height=H*64;ui();
}
