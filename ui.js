const $=id=>document.getElementById(id);
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
const value=id=>Number($(id).value);
function draw(){
  const options=Object.fromEntries(['clients','capacity','buffer','timeout'].map(id=>{
    $(id+'-val').textContent=value(id);return [id,value(id)];
  }));
  options.jitter=$('jitter').value==='true';
  const r=simulate(options);
  ctx.clearRect(0,0,960,340);
  const x=t=>50+860*t/239, max=Math.max(options.clients,...r.samples.map(s=>s.arrivals));
  const y=n=>290-250*n/max;
  ctx.fillStyle='#28344a';ctx.fillRect(x(0),40,x(30)-x(0),250);
  ctx.font='16px monospace';for(let i=0;i<=4;i++){const n=Math.round(max*i/4);ctx.fillStyle='#b9cadf';ctx.fillText(n,4,y(n));ctx.strokeStyle='#33455c';ctx.beginPath();ctx.moveTo(50,y(n));ctx.lineTo(910,y(n));ctx.stroke();}
  for(let t=0;t<=200;t+=40){ctx.fillStyle='#b9cadf';ctx.fillText(t+' ms',x(t),320);ctx.strokeStyle='#33455c';ctx.beginPath();ctx.moveTo(x(t),40);ctx.lineTo(x(t),290);ctx.stroke();}
  for(const [key,color] of [['arrivals','#ff9973'],['queued','#79afef'],['completed','#7fe6bf']]){
    ctx.strokeStyle=color;ctx.lineWidth=3;ctx.beginPath();
    r.samples.forEach((s,i)=>i===0?ctx.moveTo(x(s.t),y(s[key])):ctx.lineTo(x(s.t),y(s[key])));ctx.stroke();
  }
  $('stats').innerHTML=[['Completed',r.completed+'/'+options.clients],['Dropped attempts',r.dropped],['Retries',r.retries],['Wasted service',r.wasted]].map(([k,v])=>'<div><small>'+k+'</small><br><b>'+v+'</b></div>').join('');
}
document.querySelectorAll('input,select').forEach(e=>e.addEventListener('input',draw));draw();
