'use strict';
let scene=0,index=0,selected=0,tour=false,timer=null;
const current=()=>scenes[scene][index];
const opposite=()=>scene===3 && index?scenes[3][3-index]:null;
const draw=()=>geometry(current(),selected,opposite());
const pad=n=>String(n).padStart(2,'0');
$('list').innerHTML=titles.map((t,i)=>`<button><span>${pad(i+1)}</span>${t}</button>`).join('');
function render(){
  const start=performance.now(),f=current(),frames=scenes[scene],other=opposite();
  const [yes,no]=totals(f),wideView=!f.budgets;
  [...$('list').children].forEach((b,i)=>b.classList.toggle('active',i===scene));
  $('mode').textContent=wideView?'128D / Component marginals':f.d+'D / Discrete states · '+(f.d===3?'ABC':'AB');
  $('title').textContent=titles[scene];
  $('story').textContent=stories[scene]+(tour?' '+tourNotes[scene][index]:'');
  $('mapping').textContent=wideView?'Component 127 is labeled DX in the decision.':'Only vertices are states. Faces and edges are guides. 1 = down, 0 = up.';
  $('contextTitle').textContent=tour?'Guided tour · '+(scene+1)+' of 6':'What to watch';
  $('counts').innerHTML=`<div><b class="cyan">${yes}</b>Feasible</div><div><b class="${f.abstain?'red':''}">${no}</b>Eliminated</div>`;
  $('stats').innerHTML=pair('Observations',f.observations.length)+pair('Errors left after earlier reports',f.allowance+' / 1')+
    pair('Branch',f.branch)+pair('Decision',f.abstain?'<span class="red">Conflict review</span>':f.decision)+
    pair('Abstained',f.abstain?'<span class="red">Yes</span>':'No')+
    (other?pair('Other branch','<span class="violet">'+other.branch+' · '+other.decision+'</span>'):'');
  const budget=f.budgets?.[selected];
  const message=wideView?{possible:'Down is possible.',limited:'Down consumes the one allowed error.',fixed:'Confirmed up. Down is excluded.'}[component(f,selected)]:
    budget===null?'Eliminated · no compatible history.':'Feasible · '+budget+' error'+(budget===1?'':'s')+' remaining at best.';
  $('selection').innerHTML='<h3>'+(wideView?'Component '+selected:'State '+bits(selected,f.d))+'</h3><p>'+message+'</p>';
  $('log').innerHTML=f.observations.map(([t,r],i)=>pair(pad(i+1)+' · '+(t?'Current':'Earlier'),report(r))).join('')||'<p>No reports yet</p>';
  $('hint').textContent=wideView?'Individual possibilities only · joint states omitted':'Drag to rotate · Shift + drag to pan · Scroll to zoom';
  $('legend').innerHTML=wideView?'<span class="cyan">Down possible</span><span class="amber">Uses error</span><span>Fixed up</span>':
    '<span class="cyan">1 error left</span><span class="amber">0 left</span><span class="'+(f.abstain?'red':'')+'">Eliminated</span>'+(other?'<span class="violet">Other branch</span>':'');
  $('counter').textContent='Frame '+pad(index+1)+' / '+pad(frames.length);
  $('step').textContent=notes[scene][index];
  $('seek').max=frames.length-1;$('seek').value=index;
  $('prev').disabled=index===0;$('next').disabled=index===frames.length-1;
  $('special').hidden=![2,3].includes(scene);
  $('special').textContent=scene===2?(index?'Original history':'Apply correction'):(index===1?'View B':'View A');
  draw();
  const elapsed=performance.now()-start;
  $('timing').textContent='Local display time · '+(elapsed<.01?'<0.01':elapsed.toFixed(2))+' ms (excludes paint)';
  $('reference').textContent='Recorded latency and memory →';
}
function pause(){
  clearTimeout(timer);timer=null;$('play').textContent='▶';
}
function schedule(){
  pause();$('play').textContent='Ⅱ';
  timer=setTimeout(()=>{
    if(index+1<scenes[scene].length)index++;
    else if(tour&&scene<5)load(scene+1);
    else {stop();render();return;}
    render();schedule();
  },(tour?12000:2400)/parseFloat($('speed').value));
}
function stop(){
  pause();tour=false;$('guide').textContent='▷  Guided tour · 4 min';
}
function load(i){
  scene=i;index=0;selected=i===5?127:0;home(current().d);
}
function seek(i){
  pause();index=Math.max(0,Math.min(i,scenes[scene].length-1));render();
}
function tab(showBench){
  stop();$('bench').hidden=!showBench;$('explorer').hidden=showBench;
  $('lab').classList.toggle('active',!showBench);$('results').classList.toggle('active',showBench);
  if(!showBench)render();
}
[...$('list').children].forEach((b,i)=>b.onclick=()=>{stop();load(i);render();});
$('first').onclick=()=>{load(scene);seek(0);};
$('prev').onclick=()=>seek(index-1);
$('next').onclick=()=>seek(index+1);
$('seek').oninput=e=>seek(+e.target.value);
$('special').onclick=()=>seek(scene===2?1-index:index===1?2:1);
$('play').onclick=()=>{
  if(timer)return pause();
  if(!tour&&index===scenes[scene].length-1)seek(0);
  schedule();
};
$('speed').onchange=()=>{if(timer)schedule();};
$('guide').onclick=()=>{
  if(tour){stop();render();return;}
  tab(false);load(0);tour=true;$('speed').value='1×';$('guide').textContent='End tour';
  render();schedule();
};
$('full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
  catch{$('full').textContent='Use F11';}
};
$('reference').onclick=()=>{
  $('dim').value=128;
  $('metric').value='correction_ns';$('length').value=65536;chart();tab(true);
};
$('lab').onclick=()=>tab(false);$('results').onclick=()=>tab(true);
bindCamera(draw,i=>{selected=i;render();});
setupBench();tab(false);
