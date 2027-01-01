function box(x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function poly(pts,col){c.fillStyle=col;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.fill()}
function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function art(t){
  const ink='#1d302c';
  box(-28,-26,56,56,9,'#00000055');box(-28,-28,56,54,9,COL[t]);box(-23,-24,46,6,3,'#ffffff40');
  if(!'XSTZ'.includes(t))for(const x of [-20,20])for(const y of [-18,18])disc(x,y,2.5,'#00000055');
  if(t=='P'){poly([[-14,-16],[2,0],[-14,16],[-8,0]],ink);poly([[2,-16],[18,0],[2,16],[8,0]],ink)}
  if(t=='F'){box(-18,-14,14,28,3,ink);box(-4,-5,12,10,0,ink);poly([[6,-14],[20,0],[6,14]],ink)}
  if(t=='S'||t=='Z'){
    c.save();c.rotate((t=='S'?1:-1)*performance.now()/700);
    for(let i=0;i<8;i++){c.rotate(Math.PI/4);box(-4,-21,8,10,2,ink)}
    disc(0,0,15,ink);disc(0,0,7,COL[t]);c.restore();
    c.save();if(t=='Z')c.scale(-1,1);c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.arc(0,0,11,-2.4,1.2);c.stroke();poly([[0,14],[8,8],[8,16]],'#fff');c.restore();
  }
  if(t=='C'){c.strokeStyle='#766b52';c.lineWidth=5;c.strokeRect(-16,-16,32,32);c.beginPath();c.moveTo(-16,-16);c.lineTo(16,16);c.stroke()}
  if(t=='R'){box(-20,-11,40,5,2,ink);box(-20,6,40,5,2,ink);for(const x of [-12,0,12])box(x-2,-15,4,30,1,'#766b52')}
  if(t=='W')for(let i=0;i<3;i++){box(-24,-16+i*13,i%2?0:8,10,2,'#42514f');box(i%2?0:8,-16+i*13,i%2?24:16,10,2,'#42514f')}
  if(t=='X')for(const [r,col] of [[21,'#33474a'],[14,'#1c2a2b'],[7,'#000']])disc(0,0,r,col);
  if(t=='T'){disc(0,0,19,'#f4e9d0');disc(0,0,13,COL.T);disc(0,0,6,'#f4e9d0');disc(0,0,2.5,ink)}
  if(t=='B'){
    box(-18,-18,36,36,5,'#173d2b');
    for(let i=0;i<4;i++){c.save();c.rotate(i*Math.PI/2);box(-5,-24,10,15,3,'#d7ffe0');c.restore()}
    disc(0,0,8,'#d7ffe0');disc(0,0,3,'#173d2b');
  }
}
function draw(now){
  const k=Math.min(1,(now-at)/160);
  c.clearRect(0,0,cv.width,cv.height);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)box(x*64+2,y*64+2,60,60,6,mode>=0&&x<4?'#4a6b55':'#263f39');
  g.forEach((r,y)=>r.forEach((p,x)=>{
    if(!p)return;c.save();c.translate((p.x+(x-p.x)*k)*64+32,(p.y+(y-p.y)*k)*64+32);
    let turn=(p.d-p.a+4)%4;if(turn==3)turn=-1;
    if(!'WXTSZB'.includes(p.t))c.rotate((p.a+turn*k)*Math.PI/2);
    art(p.t);c.restore();
  }));
  requestAnimationFrame(draw);
}