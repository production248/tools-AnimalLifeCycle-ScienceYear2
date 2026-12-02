(() => {
  'use strict';
  const C=window.LifeContent,M=window.LifeModels,V=window.LifeScenes,A=window.LifeAudio,B=window.LifeBehavior,$=id=>document.getElementById(id);
  const reduced=matchMedia('(prefers-reduced-motion:reduce)'),STAGE_SECONDS=6;
  const state={lang:'ms',animal:'frog',stage:0,elapsed:0,clock:0,auto:'idle',finished:false,assetsReady:false,action:null,actionCooldown:0,actionCount:0};
  let frame=0,last=0,lastPaint=-1,focusBeforeDialog=null;
  const t=key=>C.text[key]?.[state.lang]??key;
  const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const animal=()=>C.animals[state.animal];
  const duration=()=>V.transitionSeconds(state.animal,state.stage);
  const progress=()=>M.clamp(state.elapsed/duration());
  function staticText(){
    document.documentElement.lang=state.lang==='zh'?'zh-Hans':state.lang;
    document.title=t('title')+' · Animal Life Cycle Lab';
    document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
    document.querySelectorAll('[data-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.label)));
    document.querySelectorAll('[data-lang]').forEach(b=>{const on=b.dataset.lang===state.lang;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)});
    document.querySelectorAll('[data-animal-name]').forEach(el=>el.textContent=C.animals[el.dataset.animalName].name[state.lang]);
    document.querySelectorAll('[data-animal]').forEach(b=>{const on=b.dataset.animal===state.animal;b.classList.toggle('active',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
    $('lab-panel').setAttribute('aria-labelledby','tab-'+state.animal);
    $('activity-title').textContent=animal().title[state.lang];$('instruction').textContent=t('observeHint');
    const settings=A.settings;
    $('sound').setAttribute('aria-pressed',settings.sound);$('sound').setAttribute('aria-label',t(settings.sound?'soundOn':'muted'));$('sound-text').textContent=t('sound');$('sound-icon').textContent=settings.sound?'♪':'♪̸';
    $('music').setAttribute('aria-pressed',settings.music);$('music').setAttribute('aria-label',t(settings.music?'musicOn':'musicOff'));$('music-text').textContent=t('music');$('music-icon').textContent=settings.music?'♫':'♫̸';
    const full=Boolean(document.fullscreenElement||document.body.classList.contains('viewport-fullscreen'));
    $('fullscreen').setAttribute('aria-pressed',full);$('fullscreen-text').textContent=t(full?'exitFullscreen':'fullscreen');
    $('stage-counter').textContent=(state.stage+1)+' / '+animal().stages.length;$('stage-counter').setAttribute('aria-label',t('stage')+' '+$('stage-counter').textContent);
    if($('info-dialog').open)infoContent($('info-dialog').dataset.kind);
  }
  function cycleHTML(){return `<h3 class="cycle-heading">${e(t('cycle'))}</h3><div class="cycle-flow" style="--count:${animal().stages.length}">${animal().stages.map((s,i)=>`<div class="cycle-item">${M.thumbnail(state.animal,i)}<span>${e(s[state.lang])}</span></div>`).join('')}</div><div class="return-arrow" role="img" aria-label="${e(t('nextGeneration'))}"></div><p class="generation-note">${e(t('nextGeneration'))}</p>`}
  function renderControls(){
    const focused=$('stage-steps').contains(document.activeElement)?document.activeElement.dataset.stage:null,a=animal();
    $('stage-steps').style.setProperty('--count',a.stages.length);
    $('stage-steps').innerHTML=a.stages.map((s,i)=>`<button type="button" data-stage="${i}" ${i===state.stage?'aria-current="step"':''}><b aria-hidden="true">${i+1}</b><span>${e(s[state.lang])}</span></button>`).join('');
    $('previous').disabled=state.stage===0;$('next').disabled=state.stage===a.stages.length-1;
    const key=state.auto==='playing'?'pause':state.auto==='paused'?'resume':state.finished?'replay':'auto';
    $('auto-play').innerHTML=`<span aria-hidden="true">${state.auto==='playing'?'Ⅱ':state.finished?'↻':'▶'}</span> <span>${e(t(key))}</span>`;
    $('auto-play').setAttribute('aria-pressed',state.auto==='playing');$('auto-play').setAttribute('aria-label',t(key));
    $('scene-tag').textContent=a.stages[state.stage][state.lang];$('scene-note').textContent=t(a.note);
    $('scene').setAttribute('aria-label',a.title[state.lang]+': '+a.stages[state.stage][state.lang]+'. '+a.hints[state.stage][state.lang]);
    $('teaching').textContent=a.hints[state.stage][state.lang];$('observation-cycle').hidden=!state.finished;
    if(state.finished)$('observation-cycle').innerHTML=cycleHTML();
    if(focused!==null)$('stage-steps').querySelector(`[data-stage="${focused}"]`)?.focus({preventScroll:true});
  }
  function canInteract(){return state.assetsReady&&progress()>=1&&state.auto!=='paused'&&!state.action&&state.clock>=state.actionCooldown&&!document.hidden&&!$('info-dialog').open&&(state.auto!=='playing'||STAGE_SECONDS-state.elapsed>=1.65)}
  function paint(){V.draw(state.animal,state.stage,progress(),state.clock,state.finished,reduced.matches,state.action);const actor=$('current-animal');if(actor){const ready=canInteract();actor.setAttribute('role','button');actor.setAttribute('tabindex',ready?'0':'-1');actor.setAttribute('aria-disabled',!ready);actor.setAttribute('aria-label',animal().stages[state.stage][state.lang]+'. '+t('interactAnimal'))}}
  function render(rebuild=false){staticText();if(rebuild||!$('subject')){$('scene').innerHTML=V.build(state.animal);V.mount(state.animal,state.stage)}renderControls();paint()}
  function schedule(){if(!frame&&!document.hidden&&state.auto!=='paused'&&!$('info-dialog').open){last=performance.now();frame=requestAnimationFrame(tick)}}
  function stopFrame(){cancelAnimationFrame(frame);frame=0}
  function startStage(index,{auto='idle',silent=false}={}){
    if(index<0||index>=animal().stages.length)return;
    stopFrame();A.stop();Object.assign(state,{stage:index,elapsed:0,clock:0,auto,finished:false,action:null,actionCooldown:0});
    V.mount(state.animal,state.stage);staticText();renderControls();paint();A.begin(state.animal,index,duration(),silent);schedule();
  }
  function tick(now){
    frame=0;const dt=Math.min(.15,Math.max(0,(now-last)/1000));last=now;
    if(document.hidden||$('info-dialog').open||state.auto==='paused')return;
    state.clock+=dt;state.elapsed=Math.min(STAGE_SECONDS,state.elapsed+dt);
    if(state.action){state.action.elapsed+=dt;A.advance(state.action.elapsed);if(state.action.elapsed>=state.action.duration){state.action=null;A.clearCues()}}else A.advance(state.elapsed);
    const completionTime=state.animal==='cow'?STAGE_SECONDS:duration()+.25;
    if(state.stage===animal().stages.length-1&&state.elapsed>=completionTime&&!state.finished){state.finished=true;if(!state.action)A.play('complete');renderControls()}
    if(state.auto==='playing'&&state.elapsed>=STAGE_SECONDS){
      if(state.stage<animal().stages.length-1){startStage(state.stage+1,{auto:'playing'});return}
      state.auto='idle';renderControls();
    }
    if(now-lastPaint>=33){paint();lastPaint=now}
    if(state.elapsed<STAGE_SECONDS||!reduced.matches||state.action||state.clock<state.actionCooldown)frame=requestAnimationFrame(tick);
  }
  function reset(){stopFrame();A.stop();if($('info-dialog').open)$('info-dialog').close();startStage(0,{silent:true})}
  function switchAnimal(key){if(key===state.animal)return;stopFrame();A.stop();state.animal=key;Object.assign(state,{stage:0,elapsed:0,clock:0,auto:'idle',finished:false,action:null,actionCooldown:0});render(true);A.begin(key,0,duration());schedule()}
  function interact(){if(!canInteract())return;A.unlock();const length=Math.min(B.duration(state.animal,state.stage),state.auto==='playing'?STAGE_SECONDS-state.elapsed-.15:Infinity);state.action={elapsed:0,duration:length};state.actionCooldown=state.clock+length+.2;state.actionCount++;A.beginBehavior(state.animal,state.stage,length);paint();schedule()}
  $('scene').addEventListener('click',ev=>{if(ev.target.closest('#current-animal'))interact()});
  $('scene').addEventListener('keydown',ev=>{if(['Enter',' '].includes(ev.key)&&ev.target.closest('#current-animal')){ev.preventDefault();interact()}});
  function toggleAuto(){
    if(state.auto==='playing'){state.auto='paused';stopFrame();A.stop();renderControls();paint();return}
    if(state.auto==='paused'){state.auto='playing';renderControls();paint();schedule();return}
    startStage(0,{auto:'playing'});
  }
  function infoContent(kind){
    $('info-title').textContent=t(kind==='teacher'?'teacher':'help');
    $('info-content').innerHTML=kind==='teacher'?`<p>${e(t('teacherScope'))}</p><h3>${e(animal().title[state.lang])}</h3><p>${e(animal().teacher[state.lang])}</p><p>${e(t('teacherActivity'))}</p><p>${e(t('teacherQuestions'))}</p><h3>${e(t('assumptionsTitle'))}</h3><p class="assumption">${e(t('assumptions'))}</p><p>${e(t('reduced'))}</p><p>${e(t('references'))}: <a href="https://github.com/production248/tools-SmartGeometryLab-MathYear2" target="_blank" rel="noopener noreferrer">SmartGeometryLab</a> · Plant Growth Lab</p><p><a href="assets/CREDITS.md" target="_blank" rel="noopener noreferrer">${e(t('assetCredits'))}</a></p>`:`<h3>${e(animal().title[state.lang])}</h3><ol>${t('helpSteps').map(s=>`<li>${e(s)}</li>`).join('')}</ol>`;
  }
  function openInfo(kind){stopFrame();A.suspend(true);focusBeforeDialog=document.activeElement;$('info-dialog').dataset.kind=kind;infoContent(kind);$('info-dialog').showModal()}
  $('info-dialog').addEventListener('close',()=>{A.suspend(false);last=performance.now();if(focusBeforeDialog?.isConnected)focusBeforeDialog.focus({preventScroll:true});schedule()});
  $('info-dialog').addEventListener('click',ev=>{if(ev.target!==$('info-dialog'))return;const r=ev.target.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)ev.target.close()});
  // Audio is unlocked only by an actual user gesture; never start music on page load.
  document.addEventListener('pointerdown',()=>A.unlock(),{passive:true});
  document.addEventListener('keydown',ev=>{if(['Enter',' ','ArrowRight','ArrowLeft','Home','End'].includes(ev.key))A.unlock()});
  document.addEventListener('click',async ev=>{
    const b=ev.target.closest('button');if(!b||b.disabled)return;A.unlock();
    if(b.dataset.lang){state.lang=b.dataset.lang;render();return}
    if(b.dataset.animal){switchAnimal(b.dataset.animal);A.play('ui');return}
    if(b.dataset.close){$(b.dataset.close).close();return}
    if(b.dataset.stage!==undefined){startStage(Number(b.dataset.stage));A.play('ui');return}
    switch(b.id){
      case 'sound':A.toggle('sound');A.play('ui');staticText();break;
      case 'music':A.toggle('music');A.play('ui');staticText();break;
      case 'fullscreen':try{if(document.fullscreenElement)await document.exitFullscreen();else if(document.body.classList.contains('viewport-fullscreen'))document.body.classList.remove('viewport-fullscreen');else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else document.body.classList.add('viewport-fullscreen')}catch{document.body.classList.toggle('viewport-fullscreen')}staticText();break;
      case 'reset':reset();A.play('ui');break;
      case 'help':case 'teacher':openInfo(b.id);break;
      case 'previous':startStage(state.stage-1);A.play('ui');break;
      case 'next':startStage(state.stage+1);A.play('ui');break;
      case 'auto-play':toggleAuto();A.play('ui');break;
    }
  });
  document.querySelector('[role=tablist]').addEventListener('keydown',ev=>{const tabs=[...document.querySelectorAll('[data-animal]')],i=tabs.indexOf(document.activeElement);if(i<0)return;const n=ev.key==='ArrowRight'?(i+1)%4:ev.key==='ArrowLeft'?(i+3)%4:ev.key==='Home'?0:ev.key==='End'?3:null;if(n!==null){ev.preventDefault();switchAnimal(tabs[n].dataset.animal);tabs[n].focus()}});
  document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&document.body.classList.contains('viewport-fullscreen')){document.body.classList.remove('viewport-fullscreen');staticText()}});
  document.addEventListener('fullscreenchange',staticText);
  document.addEventListener('visibilitychange',()=>{A.visibility();if(document.hidden)stopFrame();else schedule()});
  reduced.addEventListener('change',()=>{paint();schedule()});
  document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=M.icon(el.dataset.icon));
  render(true);schedule();M.preload().then(()=>{state.assetsReady=true;paint()});
  window.AnimalLifeCycleLab=Object.freeze({snapshot:()=>JSON.parse(JSON.stringify({...state,progress:progress(),transitionSeconds:duration(),stageSeconds:STAGE_SECONDS,reducedMotion:reduced.matches,...A.snapshot()}))});
})();
