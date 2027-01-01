function insert(x,y,d,o){
  const chain=[];let cx=x,cy=y,f=1,end=null;
  for(;;){
    if(!inside(cx,cy))return false;
    const p=g[cy][cx];
    if(!p)break;
    if(p.t=='X'||p.t=='T'){end=p;break}
    if(p.t=='W'||(p.t=='R'&&p.d%2!=d%2))return false;
    if(p.t=='P')f+=p.d==d?1:p.d==(d+2)%4?-1:0;
    if(f<=0)return false;
    chain.push(p);cx+=DX[d];cy+=DY[d];
  }
  const items=[o,...chain];
  if(end){items.pop();if(end.t=='T')g[cy][cx]=null}
  items.forEach((p,i)=>g[y+DY[d]*i][x+DX[d]*i]=p);
  return true;
}
function find(p){for(let y=0;y<H;y++){const x=g[y].indexOf(p);if(x>=0)return [x,y]}}
function each(type,fn){
  for(const d of [0,2,3,1]){
    const l=g.flatMap((r,y)=>r.map((p,x)=>p&&p.t==type&&p.d==d?{p,k:x*DX[d]+y*DY[d]}:null)).filter(Boolean).sort((a,b)=>b.k-a.k);
    for(const {p} of l){const q=find(p);if(q&&p.d==d)fn(p,q[0],q[1])}
  }
}
function tick(){
  if(!saved)saved=pack();
  g.forEach((r,y)=>r.forEach((p,x)=>{if(p){p.x=x;p.y=y;p.a=p.d}}));
  at=performance.now();
  each('F',(p,x,y)=>{
    const d=p.d,bx=x-DX[d],by=y-DY[d],s=inside(bx,by)&&g[by][bx];
    if(s&&s.t!='X'&&s.t!='T')insert(x+DX[d],y+DY[d],d,cell(s.t,s.d,x,y));
  });
  const bloom=g.flat().filter(p=>p&&p.t=='B');
  for(const p of bloom){
    const q=find(p);if(!q)continue;
    const [x,y]=q;
    for(let d=0;d<4;d++){
      const nx=x+DX[d],ny=y+DY[d];
      if(inside(nx,ny)&&(!g[ny][nx]||g[ny][nx].t=='T'))g[ny][nx]=cell('B',p.d,nx,ny);
    }
  }
  for(const t of ['S','Z']){
    const done=new Set();
    g.forEach((r,y)=>r.forEach((p,x)=>{
      if(p&&p.t==t&&!done.has(p)){
        done.add(p);
        for(let i=0;i<4;i++){const q=g[y+DY[i]]?.[x+DX[i]];if(q)q.d=(q.d+(t=='S'?1:3))%4}
      }
    }));
  }
  each('P',(p,x,y)=>{if(insert(x+DX[p.d],y+DY[p.d],p.d,p))g[y][x]=null});
  if(mode>=0&&!g.flat().some(p=>p&&p.t=='T')){running=false;$('#msg').textContent='Yard cleared';ui(true)}
  store.dirty=true;
}