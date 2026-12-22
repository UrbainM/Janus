'use strict';
const plot=$('plot'), wide=$('wide');
const camera={};
function home(d=3){
  Object.assign(camera,{yaw:-.67,pitch:d===2?1.1:.43,x:0,y:0,zoom:1});
}
home();
function project(index,d){
  const x=(index&1)-.5, y=((index>>1)&1)-.5, z=d===3?((index>>2)&1)-.5:0;
  const {yaw,pitch}=camera;
  const u=x*Math.cos(yaw)-y*Math.sin(yaw), v=x*Math.sin(yaw)+y*Math.cos(yaw);
  return [u,-z*Math.cos(pitch)-v*Math.sin(pitch),v*Math.cos(pitch)-z*Math.sin(pitch)];
}
function geometry(f,selected,other){
  plot.style.display=f.budgets?'block':'none';
  wide.hidden=!!f.budgets;
  $('reset').hidden=!f.budgets;
  if(!f.budgets){
    wide.innerHTML=Array.from({length:128},(_,i)=>`<button data-id="${i}" class="${component(f,i)} ${selected===i?'chosen':''}">${i}</button>`).join('');
    return;
  }
  const w=plot.clientWidth,h=plot.clientHeight;
  const scale=Math.min(w*.49,h*.54)*camera.zoom;
  const points=f.budgets.map((budget,i)=>{
    const [u,v,depth]=project(i,f.d);
    return {i,budget,depth,x:w/2+camera.x+scale*u,y:h/2+camera.y+scale*v};
  });
  const faces=f.d===3?[[0,1,3,2],[4,5,7,6],[0,4,6,2],[1,5,7,3],[0,1,5,4],[2,3,7,6]]:[[0,1,3,2]];
  let svg='<defs><radialGradient id="halo"><stop stop-color="#48e8f6" stop-opacity=".42"/><stop offset="1" stop-color="#48e8f6" stop-opacity="0"/></radialGradient></defs>';
  for(const face of faces){
    const coords=face.map(i=>points[i].x+','+points[i].y).join(' ');
    svg+=`<polygon points="${coords}" fill="${f.abstain?'#f25770':'#3ad7ec'}" fill-opacity=".037" stroke="none"/>`;
  }
  for(const p of points) for(let j=0;j<f.d;j++){
    const q=points[p.i^(1<<j)];
    if(p.i>q.i)continue;
    const dim=p.budget===null||q.budget===null;
    svg+=`<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" stroke="${dim?'#566575':'#54cfdf'}" opacity=".66" stroke-width="1.4" stroke-dasharray="${dim?'5 5':'none'}"/>`;
  }
  for(const {x,y,i,budget} of points.sort((a,b)=>b.depth-a.depth)){
    const color=budget===null?(f.abstain?'#ff7382':'#738499'):budget?'#60e6ef':'#ffc16b';
    const ring=other && other.budgets[i]!==null;
    const label=bits(i,f.d);
    svg+=`<g transform="translate(${x} ${y})" tabindex="0" role="button" aria-label="State ${label}" data-id="${i}">
      ${budget===1?'<circle r="31" fill="url(#halo)"/>':''}
      ${ring?'<circle r="21" fill="none" stroke="#bd9bff" stroke-width="3"/>':''}
      <circle r="15" stroke="${selected===i?'white':color}" fill="none" stroke-opacity="${selected===i?1:.4}"/>
      <circle r="8" fill="${budget===null?'#111820':color}" stroke="${color}" stroke-width="2"/>
      ${budget===null?'<path d="M-4 -4 4 4M-4 4 4 -4" stroke="'+color+'"/>':''}
      <rect x="19" y="-11" width="40" height="22" rx="5" fill="#101c27"/>
      <text x="39" y="5" text-anchor="middle" font-family="monospace" font-size="14" fill="${color}">${label}</text></g>`;
  }
  plot.innerHTML=svg;
}
function bindCamera(draw,select){
  let drag;
  plot.onpointerdown=e=>{
    drag={x:e.clientX,y:e.clientY,pan:e.shiftKey||e.button===2,id:e.target.closest('[data-id]')?.dataset.id,start:{...camera}};
    plot.setPointerCapture(e.pointerId);
  };
  plot.oncontextmenu=e=>e.preventDefault();
  plot.onpointermove=e=>{
    if(!drag)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.hypot(dx,dy)<4)return;
    drag.moved=true;
    if(drag.pan){camera.x=drag.start.x+dx;camera.y=drag.start.y+dy;}
    else {camera.yaw=drag.start.yaw+dx*.009;camera.pitch=drag.start.pitch+dy*.009;}
    draw();
  };
  plot.onpointerup=()=>{if(drag&&!drag.moved&&drag.id!==undefined)select(+drag.id);drag=null;};
  plot.onpointercancel=()=>drag=null;
  plot.onkeydown=e=>{if(e.key==='Enter'&&e.target.dataset.id)select(+e.target.dataset.id);};
  plot.onwheel=e=>{e.preventDefault();camera.zoom=Math.min(3,Math.max(.35,camera.zoom*Math.exp(-e.deltaY*.001)));draw();};
  wide.onclick=e=>{if(e.target.dataset.id)select(+e.target.dataset.id);};
  $('reset').onclick=()=>{home(current().d);draw();};
  new ResizeObserver(draw).observe(plot);
}
