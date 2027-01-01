function btn(parent,label,on,fn){const b=document.createElement('button');b.textContent=label;b.className=on?'on':'';b.onclick=fn;$(parent).append(b)}
function ui(keep){
  $('modes').textContent=$('pal').textContent='';
  LEVELS.forEach((l,i)=>btn('modes',(i+1)+'. '+l[0],mode==i,()=>load(i)));
  btn('modes','Sandbox',mode<0,()=>load(-1));
  if(mode<0){
    for(const t in NAMES)btn('pal',NAMES[t],brush==t,()=>{brush=t;ui()});
    btn('pal','Erase',brush=='',()=>{brush='';ui()});
    btn('pal','Facing '+['right','down','left','up'][bd],false,()=>{bd=(bd+1)%4;ui()});
    btn('pal','Clear all',false,()=>{running=false;saved=null;g=empty();store();ui()});
  }
  $('io').hidden=mode>=0;
  $('run').textContent=running?'Pause':'Run';
  if(!keep)$('msg').textContent=mode<0?'':'Move parts inside the lit zone, then Run.';
}
function edit(e,erase){
  e.preventDefault();
  if(saved)return $('msg').textContent='Reset before editing.';
  const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*W),y=Math.floor((e.clientY-r.top)/r.height*H);
  if(!inside(x,y))return;
  const p=g[y][x];
  if(mode<0){
    if(erase||!brush)g[y][x]=null;
    else if(p&&p.t==brush)p.a=p.d=(p.d+1)%4;
    else g[y][x]=cell(brush,bd,x,y);
    store();
  }else if(x<4){
    if(p)pick=p;
    else if(pick){const q=find(pick);g[q[1]][q[0]]=null;g[y][x]=pick;pick.x=x;pick.y=y;pick=null}
  }
}
function reset(){running=false;pick=null;if(saved){unpack(saved);saved=null}ui()}
cv.onclick=e=>edit(e);cv.oncontextmenu=e=>edit(e,true);
$('run').onclick=()=>{pick=null;running=!running;ui()};
$('step').onclick=()=>{pick=null;running=false;ui();tick()};
$('reset').onclick=reset;
$('exp').onclick=()=>{$('code').value=pack();$('code').select()};
$('imp').onclick=()=>{reset();unpack($('code').value.trim());store()};
onkeydown=e=>{if(e.target.tagName=='INPUT')return;if(e.code=='Space'){e.preventDefault();$('run').click()}if(e.key=='r'){bd=(bd+1)%4;ui(true)}};
setInterval(()=>running&&tick(),220);
load(0);requestAnimationFrame(draw);
