'use strict';
const $ = id => document.getElementById(id);
const {scenes,bench} = recordings;
const titles = ['Uncertainty contraction','Contradictory evidence','Historical correction','Alternative histories','Hypothesis restoration','128 dimensions'];
const stories = [
'Each vertex represents a current configuration. A bit of 1 means a component is down. Watch repeated observations narrow eight possibilities to three.',
'One false report is allowed across both time windows. Once the earlier reports use that allowance, incompatible current reports force the system to abstain.',
'An earlier alarm was recorded incorrectly. Replace it with a clear report. The current reports stay unchanged, yet four possibilities return.',
'Two alternatives begin from the same information. Confirming A or B gives different safe choices. Violet rings show the other branch’s feasible states.',
'Undo the second confirmation. With only one report, A could still be down because that report might be false. Two excluded states return.',
'Each tile asks whether that component could be down. The second confirmation fixes component 127 up. This map discards joint information. Totals are exact here because only component 127 can be constrained by these reports.'
];
const notes = [
['All states admitted','Alarm · origin spends one error','Repeated alarm excludes origin','A reported up','B reported up','C reported up'],
['Earlier · clear','Earlier · alarm','Current · clear','Current · alarm'],
['Original conflict','Earlier alarm changed to clear'],
['Shared origin','A confirmed up','B confirmed up'],
['A confirmed up','Second report removed'],
['No constraints','127 reported up','127 confirmed up']
];
const bits = (i,d) => Array.from({length:d},(_,j)=>(i>>j)&1).join('');
const report = r => typeof r==='string'?r:(r[0]<26?String.fromCharCode(65+r[0]):r[0])+(r[1]?' down':' up');
const pair = (label,value) => '<div class="pair"><span>'+label+'</span><b>'+value+'</b></div>';
function totals(f){
  if(f.budgets){
    const n=f.budgets.filter(x=>x!==null).length;
    return [n,f.budgets.length-n];
  }
  return f.counts;
}
function component(f,i){
  return i===127?f.lastTile:'possible';
}
const tourNotes=[
  ['All three components can independently be up or down.',
   'An alarm claims at least one component is down. The all-up state survives only if the alarm is false.',
   'Both alarms would have to be false to admit 000.',
   'Amber states remain possible but have no allowance left.',
   'A and B cannot both be down. That would contradict two reports.',
   'In every remaining state, exactly one component is down. None can be guaranteed safe individually.'],
  ['A clear report claims all components are up.',
   'Clear and alarm cannot both be true. We must spend the allowance here.',
   'The current clear must now be true, so both components can be used.',
   'The new alarm leaves no compatible history. Conflict review is mandatory.'],
  ['The original record remains available for comparison.',
   'Both earlier reports now agree. Either current report can be false.'],
  ['The next two frames are siblings, not consecutive observations.',
   'The first branch rules out a failure of A.',
   'The second branch rules out a failure of B. The shared state is 00.'],
  ['Two matching reports rule out failure of A.',
   'Restoration changes which actions the evidence supports.'],
  ['There are two choices per component across 128 positions.',
   'Tile 127 turns amber. Failure remains possible at a cost of one error.',
   'Half the assignments remain. The other 127 components are free.']
];
