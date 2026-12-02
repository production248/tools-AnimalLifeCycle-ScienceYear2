/* Predecoded local WAV effects remove per-event HTML media startup latency.
   One independent music player survives animal, language and Reset changes. */
(() => {
  'use strict';
  const storeKey='animal-lab-audio-v1',defaults={sound:true,music:true};
  let settings={...defaults};try{settings={...defaults,...JSON.parse(localStorage.getItem(storeKey)||'{}')}}catch{}
  const music=new Audio('assets/music/discovery.wav');music.loop=true;music.volume=.12;music.preload='auto';
  const buffers={},active=new Map(),played=[];
  const levels=Object.freeze({ui:.18,stage:.16,growth:.15,complete:.17,water:.04,bubble:.07,splash:.07,hatch:.16,shell:.18,nibble:.2,wings:.12,peck:.22,cow:.34,calf:.33,frog:.34,chick:.34,hen:.34});
  const names=Object.keys(levels),animalCalls=new Set(['cow','calf','frog','chick','hen']);
  let context=null,unlocked=false,cues=[],fired=new Set(),suspended=false,lastError='';
  try{const AudioEngine=window.AudioContext||window.webkitAudioContext;if(AudioEngine)context=new AudioEngine({latencyHint:'interactive'})}catch{}
  if(context)for(const name of names){try{const data=Uint8Array.from(atob(window.LifeSoundBank[name]),c=>c.charCodeAt(0));context.decodeAudioData(data.buffer).then(buffer=>{buffers[name]=buffer},()=>{lastError='Audio decode: '+name})}catch{lastError='Audio data: '+name}}
  function persist(){try{localStorage.setItem(storeKey,JSON.stringify(settings))}catch{}}
  function release(voice){try{const at=context.currentTime;voice.gain.gain.cancelScheduledValues(at);voice.gain.gain.setValueAtTime(voice.gain.gain.value,at);voice.gain.gain.linearRampToValueAtTime(0,at+.012);voice.source.stop(at+.015)}catch{}}
  function stop(){for(const voice of active.values())release(voice);active.clear()}
  function musicState(){if(unlocked&&settings.music&&!document.hidden&&!suspended)music.play().catch(()=>{});else music.pause()}
  function resumeContext(){if(unlocked&&!document.hidden&&!suspended&&context?.state==='suspended')context.resume().catch(()=>{})}
  function unlock(){unlocked=true;resumeContext();musicState()}
  function play(name,level=1){
    if(!settings.sound||!unlocked||document.hidden||suspended||!context||!buffers[name])return;
    resumeContext();for(const [key,voice]of active){if(key===name||(animalCalls.has(name)&&animalCalls.has(key))){release(voice);active.delete(key)}}
    if(active.size>=3){const old=[...active.keys()].find(n=>n!=='ui');if(old){release(active.get(old));active.delete(old)}}
    const source=context.createBufferSource(),gain=context.createGain(),at=context.currentTime;
    source.buffer=buffers[name];gain.gain.value=levels[name]*level;
    source.connect(gain);gain.connect(context.destination);const voice={source,gain};active.set(name,voice);
    source.onended=()=>{if(active.get(name)===voice)active.delete(name);source.disconnect();gain.disconnect()};
    source.start(at);played.push({name,at:performance.now(),audioTime:at,gain:gain.gain.value,scheduledDelayMs:0});if(played.length>40)played.shift();
  }
  function begin(animal,stage,duration,silent=false){
    stop();fired.clear();cues=[[0,'stage']];
    cues.push(...window.LifeBehavior.stageCues(animal,stage,duration));if(silent)cues=[];advance(0);
  }
  function beginBehavior(animal,stage,length){stop();fired.clear();cues=window.LifeBehavior.actionCues(animal,stage).filter(([at,name])=>!animalCalls.has(name)||at+(buffers[name]?.duration||0)<=length);advance(0)}
  function clearCues(){cues=[];fired.clear()}
  function advance(seconds){for(let i=0;i<cues.length;i++)if(!fired.has(i)&&seconds>=cues[i][0]){fired.add(i);play(cues[i][1],cues[i][2]??1)}}
  function toggle(key){settings[key]=!settings[key];persist();if(key==='sound'&&!settings.sound)stop();if(key==='music')musicState();return settings[key]}
  function suspend(value){suspended=value;if(value){stop();context?.suspend().catch(()=>{})}else resumeContext();musicState()}
  function visibility(){if(document.hidden){stop();context?.suspend().catch(()=>{})}else resumeContext();musicState()}
  function snapshot(){return{...settings,unlocked,musicPlaying:!music.paused,musicTime:music.currentTime,musicVolume:music.volume,musicPlayers:1,activeVoices:active.size,activeSounds:[...active.keys()],ready:Object.keys(buffers).length,audioState:context?.state||'unavailable',audioTime:context?.currentTime||0,outputLatencyMs:Math.round(((context?.baseLatency||0)+(context?.outputLatency||0))*1000),levels,played:played.slice(),lastError}}
  window.LifeAudio=Object.freeze({play,begin,beginBehavior,clearCues,advance,stop,unlock,toggle,suspend,visibility,snapshot,get settings(){return{...settings}}});
})();
