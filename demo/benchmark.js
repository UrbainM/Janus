'use strict';
const metrics={
  correction_ns:'Historical correction',insertion_ns:'Observation',construction_ns:'Construction',
  projection_ns:'Projection',fork_ns:'Branch creation',retained_bytes:'Retained memory',
  peak_bytes:'Peak memory',correction_live_bytes:'Correction retained',correction_peak_bytes:'Correction peak'
};
function samples(r,k){
  if(k.endsWith('bytes'))return '1 trace';
  if(k==='construction_ns')return (r.events<4096?9:3)+' runs';
  const slow=['list masks','symbolic counts','face unions'].includes(r.backend);
  return (slow && r.events>=4096 && ['correction_ns','insertion_ns'].includes(k)?3:21)+' runs';
}
function chart(){
  const k=$('metric').value,unit=k.endsWith('bytes')?'bytes':'ns';
  const rows=bench.results.filter(r=>r.dimension===+$('dim').value&&r.events===+$('length').value);
  const max=Math.max(...rows.map(r=>r[k]||0));
  $('bars').innerHTML=rows.map(r=>{
    const value=r[k];
    const text=value===null?(r.skip?'Skipped · '+r.skip:'Unavailable · no named fork'):
      value.toLocaleString('en-US')+' '+unit+' · '+samples(r,k);
    return pair(r.backend==='integrated'?'JANUS · integrated':r.backend,text)+(value===null?'':`<div class="bar"><i class="${r.backend==='integrated'?'highlight':''}" style="display:block;width:${100*value/max}%"></i></div>`);
  }).join('');
}
function setupBench(){
  function picker(id,label,options){
    return `<label>${label}<select id="${id}">${Object.entries(options).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>`;
  }
  const values=key=>Object.fromEntries(bench.results.map(r=>[r[key],r[key]]));
  $('bench').innerHTML=`<h3 class="cyan">Recorded · synthetic workload · ${bench.runtime}</h3>
    <h1>Performance comparison</h1><p>JANUS is the integrated model. Median time or traced allocations. Linear bars scale to the largest measured value in this selection.</p>
    <div class="row">${picker('metric','Measurement',metrics)}${picker('dim','Components',values('dimension'))}${picker('length','Observations',values('events'))}</div>
    <div class="chart" id="bars"></div><h3>Method & limits</h3><p>${bench.methodology.join(' ')}</p><p>${bench.limitations.join(' ')} Each memory field comes from one allocation trace. Only the two-component case supports both mask references. These are recorded measurements, independent of browser rendering.</p>`;
  $('dim').value=128;$('length').value=65536;
  $('bench').onchange=chart;
  chart();
}
