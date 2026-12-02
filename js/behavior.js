/* Shared visual/sound event times. Every action uses the existing animation clock. */
(() => {
  'use strict';
  const pulse=(age,peak,span=.65)=>{const d=Math.abs(age-peak)/(span/2);return d>=1?0:Math.cos(d*Math.PI/2)**2};
  const feeding=age=>Math.max(pulse(age,.45),pulse(age,1.1));
  function duration(a,s){
    if(a==='frog')return [1.2,1.8,1.8,3.2][s];
    if(a==='butterfly')return [1.2,2,1.6,2.2][s];
    if(a==='cow')return s===0?2.6:s===2?3.5:2.9;
    return [1.3,2.8,3.6,3.6][s];
  }
  function stageCues(a,s,d){
    const plans={
      frog:[[[.8,'bubble']],[[.3,'hatch'],[.9,'water']],[[.5,'growth'],[1.8,'water']],[[d*.84,'splash'],[d+.65,'frog']]],
      butterfly:[[[.3,'hatch']],[[1,'nibble'],[1.65,'nibble']],[[.55,'growth']],[[.5,'hatch'],[1.35,'wings'],[d,'growth']]],
      cow:[[[.7,'calf',.8]],[[d+.35,'calf']],[[d+.35,'cow']]],
      chicken:[[[.45,'shell']],[[.5,'shell'],[1.25,'chick'],[d,'hatch']],[[2.65,'peck'],[3.3,'peck'],[3.9,'chick']],[[2.65,'peck'],[3.3,'peck'],[3.9,'hen']]]
    };return plans[a][s];
  }
  function actionCues(a,s){
    if(a==='frog')return s===3?[[.7,'splash'],[1.15,'frog']]:s===0?[[.3,'bubble']]:[[.25,'bubble']];
    if(a==='butterfly')return s===1?[[.45,'nibble'],[1.1,'nibble']]:s===3?[[.15,'wings'],[.75,'wings']]:[];
    if(a==='cow')return [[.75,s===2?'cow':'calf',s===0?.8:1]];
    return s===0?[[.35,'shell']]:s===1?[[.35,'shell'],[.9,'chick']]:[[.45,'peck'],[1.1,'peck'],[1.7,s===2?'chick':'hen']];
  }
  function sample(a,s,time,action,reduced){
    const active=Boolean(action),age=active?action.elapsed:time-(a==='butterfly'?.55:2.2);
    const quietAge=active?age:((age%9)+9)%9;
    return {active,age,phase:active?Math.min(1,age/action.duration):0,
      feed:reduced?0:feeding(quietAge),
      swim:active&&!reduced?Math.sin(Math.min(1,age/Math.min(1.8,action.duration))*Math.PI)**2:0,
      hop:active&&a==='frog'&&s===3&&!reduced?pulse(age,.35,.7):0,
      shake:active&&!reduced?Math.sin(age*9)*Math.sin(Math.min(1,age/duration(a,s))*Math.PI):0};
  }
  window.LifeBehavior=Object.freeze({duration,stageCues,actionCues,sample});
})();
