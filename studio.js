const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const black=0x27252b,white=0xf6ead1,orange=0xff572c,blue=0x4963bc,yellow=0xffbd08
let index=0,angle=-.47,start,parts=[]
const box=(x,y,z,w,h,d,col)=>parts.push({x,y,z,w,h,d,col})
function model(){
 parts=[]
 if(index===0){
 box(0,0,0,5,3,1.6,black)
 box(0,1.19,0,5,.65,1.62,white)
 box(-1.55,1.64,0,.75,.27,.62,orange)
 box(1.46,1.12,.84,1,.43,.12,black)
 box(1.46,1.12,.92,.7,.25,.06,blue)
 box(-1.8,.35,.84,.38,.38,.1,yellow)
 for(const [z,s,c] of [[1,2.25,white],[1.35,1.93,black],[1.64,1.46,0x56505b],[1.8,1.16,black],[1.9,.86,0x29366a]])box(.28,-.27,z,s,s,.3,c)
 box(.1,-.06,2.08,.25,.25,.07,white)
 }else if(index===1){
 box(0,-.35,0,5.1,3.1,1.5,orange)
 for(const x of [-1.8,1.8])box(x,1.73,0,.24,1.2,.32,black)
 box(0,2.28,0,3.84,.28,.32,black)
 box(-.95,-.37,.81,2.45,2.45,.17,black)
 for(let i=0;i<11;i++)box(-.95,.65-i*.205,.93,2.18,.066,.09,0x88756c)
 box(1.36,.34,.81,1.62,.77,.18,white)
 box(1.36,.34,.93,1.42,.47,.08,black)
 box(1.02,.34,1,.065,.47,.06,yellow)
 for(const x of [.98,1.78])box(x,-.82,.94,.59,.59,.4,white)
 }else{
 box(0,0,0,4,4,.42,blue)
 box(.03,1.17,.25,2.65,1.66,.12,white)
 box(.78,1.19,.32,.54,1.22,.05,black)
 box(0,-.94,.24,2.98,2.1,.1,white)
 box(0,-.15,.31,2.98,.5,.05,orange)
 for(let i=0;i<3;i++)box(-.25,-.68-i*.36,.31,1.94,.055,.05,black)
 for(const x of [-1.73,1.73])box(x,-1.58,.24,.22,.28,.09,black)
 }
 document.querySelector('#number').textContent='0'+(index+1)+' / 03'
 document.querySelector('#name').textContent=['Pocket camera','Portable radio','Floppy disk'][index]
 draw()
}
function draw(){
 const c=Math.cos(angle),s=Math.sin(angle),k=.32,v=Math.sqrt(1-k*k)
 ctx.clearRect(0,0,960,800)
 ctx.fillStyle='#36240018';ctx.beginPath();ctx.ellipse(480,677,302,45,0,0,7);ctx.fill()
 const scale=119
 for(const {x,y,z,w,h,d,col} of [...parts].sort((a,b)=>a.z-b.z||a.y-b.y-s*(a.x-b.x))){
 const pts=Array.from({length:8},(_,i)=>{
 const X=x+(i&1?w:-w)/2,Y=y+(i&2?h:-h)/2,Z=z+(i&4?d:-d)/2
 return [480+scale*(X*c+Z*s),390+scale*(-Y*v+k*(Z*c-X*s))]
 })
 function face(ids,light){
 ctx.beginPath();ids.forEach(i=>ctx.lineTo(...pts[i]));ctx.closePath()
 ctx.fillStyle='rgb('+[16,8,0].map(n=>Math.round(((col>>n)&255)*light)).join(',')+')';ctx.fill()
 }
 face(s<0?[1,3,7,5]:[0,2,6,4],.69)
 face([2,3,7,6],1.09);face([4,5,7,6],.94)
 }
}
function rotate(n){angle=Math.max(-1.12,Math.min(1.12,n));draw()}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);start=[e.clientX,angle]}
canvas.onpointermove=e=>{if(start)rotate(start[1]+(e.clientX-start[0])*3/canvas.clientWidth)}
canvas.onlostpointercapture=()=>start=null
canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))rotate(angle+(e.key==='ArrowLeft'?-.14:.14))}
document.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{index=(index+(i?1:2))%3;angle=-.47;model()})
model()
