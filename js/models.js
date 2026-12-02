/* Original supplied artwork, cropped with a border-connected alpha matte.
   All animal pixels come from assets/animals; SVG only positions/clips raster layers. */
(() => {
  'use strict';
  const catalog = {
    frog: [['eggs',272,238],['tadpole',333,152],['froglet',312,214],['adult-frog',302,280]],
    butterfly: [['eggs',229,186],['caterpillar',331,188],['chrysalis',145,299],['adult-butterfly',365,293]],
    cow: [['newborn-calf',324,237],['calf',374,340],['adult-cow',538,430]],
    chicken: [['egg',248,324],['hatching-chick',352,363],['chick',258,353],['adult-hen',355,484]]
  };
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  const mix=(a,b,p)=>a+(b-a)*clamp(p);
  const phase=(p,a,b)=>{const v=clamp((p-a)/(b-a));return v*v*(3-2*v)};
  const asset=(a,i)=>{const[n,w,h]=catalog[a][i];return{src:`assets/animals/${a}/${n}.png`,w,h,name:n}};
  function sprite(a,i,id){
    const {src,w,h}=asset(a,i),image=`<image href="${src}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
    let defs='',parts=image.replace('<image ',`<image id="${id}-frame" `);
    if(a==='frog'&&(i===1||i===2))parts=`<image id="${id}-swim" href="${src}" width="${w}" height="${h}"/>`;
    if(a==='butterfly'&&i===3){
      const left='M0 0H112L127 42L142 78L155 105L172 134L175 147L166 160L177 216L160 293H0Z';
      const right='M366 0H254L239 42L224 78L211 105L194 134L191 147L200 160L189 216L206 293H366Z';
      defs=`<clipPath id="${id}-left-clip"><path d="${left}"/></clipPath><clipPath id="${id}-right-clip"><path d="${right}"/></clipPath><mask id="${id}-body-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="366" height="293"><rect width="366" height="293" fill="white"/><path d="${left}" fill="black"/><path d="${right}" fill="black"/></mask>`;
      parts=`<g id="${id}-left" clip-path="url(#${id}-left-clip)">${image}</g><g id="${id}-right" clip-path="url(#${id}-right-clip)">${image}</g><g mask="url(#${id}-body-mask)">${image}</g>`;
    }
    if(a==='butterfly'&&i===2){
      defs=`<clipPath id="${id}-left-clip"><rect width="74" height="300"/></clipPath><clipPath id="${id}-right-clip"><rect x="74" width="72" height="300"/></clipPath>`;
      parts=`<g id="${id}-left" clip-path="url(#${id}-left-clip)">${image}</g><g id="${id}-right" clip-path="url(#${id}-right-clip)">${image}</g>`;
    }
    // The supplied hatching chick remains whole: its cap overlaps feathers and cannot be safely lifted from a single frame.
    return `<g id="${id}" data-asset="${src}" opacity="0"><defs>${defs}</defs><g id="${id}-local">${parts}</g></g>`;
  }
  function place(id,a,i,x,y,width,{opacity=1,angle=0,sy=1}={}){
    const el=document.getElementById(id);if(!el)return;
    const {w,h}=asset(a,i),s=width/w;
    el.setAttribute('transform',`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(2)}) scale(${s.toFixed(5)} ${(s*sy).toFixed(5)}) translate(${-w/2} ${-h})`);
    el.setAttribute('opacity',clamp(opacity).toFixed(3));
  }
  const part=(id,name,transform)=>document.getElementById(`${id}-${name}`)?.setAttribute('transform',transform);
  function swim(id,index,time,shortening=0){const el=document.getElementById(id+'-swim');if(!el)return;const name=index===1?'tadpole':'froglet',frame=shortening?`tail-short-${Math.min(5,Math.round(shortening*5))}`:`${name}-${Math.floor(time*8)%8}`;const src=`assets/animals/frog/motion/${frame}.webp`;if(el.getAttribute('href')!==src)el.setAttribute('href',src)}
  const motions={butterfly:{1:['caterpillar',9]},chicken:{2:['chick',9],3:['adult-hen',9]},cow:{1:['calf',8],2:['adult-cow',8]}};
  function pose(id,a,s,index){const q=motions[a]?.[s],el=document.getElementById(id+'-frame');if(!q||!el)return;const src=`assets/animals/${a}/motion/${q[0]}-${Math.max(0,Math.min(q[1]-1,Math.round(index)))}.webp`;if(el.getAttribute('href')!==src)el.setAttribute('href',src)}
  function thumbnail(a,i){const s=asset(a,i);return `<img class="model-thumb" src="${s.src}" width="${s.w}" height="${s.h}" alt="" loading="lazy">`}
  function icon(a){return thumbnail(a,catalog[a].length-1)}
  const load=src=>new Promise(resolve=>{const image=new Image();image.onload=image.onerror=resolve;image.src=src;image.decode?.().then(resolve,()=>{})});
  const preload=()=>Promise.all(Object.keys(catalog).flatMap(a=>catalog[a].map((_,i)=>load(asset(a,i).src))).concat(['pond','garden','farm','coop'].map(n=>load(`assets/backgrounds/${n}.webp`)),['tadpole','froglet'].flatMap(n=>Array.from({length:8},(_,i)=>load(`assets/animals/frog/motion/${n}-${i}.webp`))),Array.from({length:6},(_,i)=>load(`assets/animals/frog/motion/tail-short-${i}.webp`)),Object.entries(motions).flatMap(([a,stages])=>Object.values(stages).flatMap(([n,count])=>Array.from({length:count},(_,i)=>load(`assets/animals/${a}/motion/${n}-${i}.webp`))))));
  window.LifeModels=Object.freeze({catalog,asset,clamp,mix,phase,sprite,place,part,swim,pose,thumbnail,icon,preload});
})();
