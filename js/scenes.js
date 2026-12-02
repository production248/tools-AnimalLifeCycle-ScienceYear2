/* One 1376 × 768 coordinate space preserves each supplied environment's composition. */
(() => {
  'use strict';
  const M=window.LifeModels,{mix,phase}=M;
  const backgrounds={frog:'pond',butterfly:'garden',cow:'farm',chicken:'coop'};
  const transitionSeconds=(animal,stage)=>stage===0?.8:(animal==='butterfly'&&stage===3||animal==='chicken'&&stage===1||animal==='frog'&&stage===2?2.5:2.2);
  const attr=(id,key,value)=>document.getElementById(id)?.setAttribute(key,value);
  function build(a){
    const bubbles=Array.from({length:4},(_,i)=>`<circle id="bubble-${i}" r="${3+i%2}" fill="#c8ffff" fill-opacity=".12" stroke="#e7ffff" stroke-opacity=".4" stroke-width="1"/>`).join('');
    const dust=Array.from({length:4},(_,i)=>`<circle id="dust-${i}" r="${1.4+i*.3}" fill="#fff6d5"/>`).join('');
    return `<svg class="scene-svg" viewBox="0 0 1376 768" preserveAspectRatio="xMidYMid meet" role="presentation"><defs><linearGradient id="water-light"><stop stop-color="#e6fff7" stop-opacity="0"/><stop offset=".5" stop-color="#e6fff7" stop-opacity=".07"/><stop offset="1" stop-color="#e6fff7" stop-opacity="0"/></linearGradient><clipPath id="underwater"><rect y="430" width="1376" height="338"/></clipPath><clipPath id="bite-clip"><path d="M948 594Q930 590 931 602Q920 609 931 619Q930 631 947 631L970 626V590Z"/></clipPath><filter id="ground-soft"><feGaussianBlur stdDeviation="5"/></filter></defs><image id="landscape" href="assets/backgrounds/${backgrounds[a]}.webp" width="1376" height="768"/><g id="environment" pointer-events="none">${a==='frog'?`<g clip-path="url(#underwater)"><path id="water-shimmer" d="M250 420L470 420L780 768H480Z" fill="url(#water-light)"/>${bubbles}</g><g id="landing-ripple" fill="none" stroke="#d9ffff" stroke-width="2" opacity="0"><path d="M470 415Q680 445 890 415M500 432Q690 454 870 431"/></g>`:`<g id="sunlight" opacity=".035"><path d="M200 0H540L1030 768H840Z" fill="#fff0b5"/></g>${a==='chicken'?dust:''}`}</g><g id="leaf-bite" clip-path="url(#bite-clip)" opacity="0"><image href="assets/backgrounds/garden.webp" x="-151" y="-59" width="1376" height="768"/></g><g id="leaf-fragments" fill="#7ba33b" opacity="0"><path d="M935 612l7 -3 -2 7Z"/><path d="M948 618l4 5 -7 -1Z"/></g><g id="ground-shadows" fill="#182514" opacity=".2" filter="url(#ground-soft)"><ellipse id="shadow-main"/><ellipse id="shadow-other"/></g><g id="silk-thread" stroke="#b5ac75" stroke-width="1.6" opacity="0"><path d="M845 249V292"/></g><g clip-path="url(#underwater)" pointer-events="none"><g id="swim-trail" opacity="0"><circle id="trail-one" r="2.5" fill="none" stroke="#ddffff" stroke-width="1"/><circle id="trail-two" cx="-16" r="2" fill="none" stroke="#ddffff" stroke-width="1"/></g></g><g id="subject"></g><g id="grains" fill="#dabb70" stroke="#9a783c" stroke-width=".6" opacity="0" pointer-events="none"><ellipse cx="575" cy="636" rx="3" ry="1.4" transform="rotate(-18 575 636)"/><ellipse cx="587" cy="641" rx="2.7" ry="1.4"/><ellipse cx="570" cy="647" rx="2.8" ry="1.3"/></g><path id="egg-crack" d="M488 482l8 13 -11 10 13 12 -7 12" fill="none" stroke="#9c7e51" stroke-width="2" opacity="0"/><g id="generation"></g></svg>`;
  }
  function mount(a,s){
    const prev=Math.max(0,s-1);
    document.getElementById('subject').innerHTML=M.sprite(a,prev,'previous-animal')+M.sprite(a,s,'current-animal');
    document.getElementById('generation').innerHTML=M.sprite(a,0,'next-generation');
    attr('egg-crack','opacity',0);attr('leaf-bite','opacity',0);attr('leaf-fragments','opacity',0);attr('silk-thread','opacity',0);attr('landing-ripple','opacity',0);
  }
  function shadow(id,x,y,rx,opacity=1){attr(id,'cx',x);attr(id,'cy',y);attr(id,'rx',rx);attr(id,'ry',Math.max(5,rx*.09));attr(id,'opacity',opacity)}
  function draw(a,s,p,time,complete,reduced=false,action=null){
    const t=reduced?0:time,wave=Math.sin(t*1.7),breathe=1+(reduced?0:Math.sin(t*1.8)*.006);
    const current='current-animal',previous='previous-animal';
    const behavior=window.LifeBehavior.sample(a,s,t,action,reduced);
    let x=680,y=640,width=280,angle=0,sy=breathe,oldx=x,oldy=y,oldwidth=width,oldangle=0;
    // A short dissolve replaces the complete raster silhouette; no long transparent overlap or duplicate limbs.
    let change= s===0?1:phase(p,.25,.31),oldAlpha=s===0?0:1-change,alpha=change;
    shadow('shadow-main',0,0,0,0);shadow('shadow-other',0,0,0,0);
    if(a==='frog'){
      if(s===0){x=690;y=645+wave*3;width=205;alpha=1}
      if(s===1){x=mix(690,660,p)+Math.sin(t*.55)*13+behavior.swim*30;y=615+Math.cos(t*.65)*4-behavior.swim*8;width=mix(220,290,p);oldx=690;oldy=645;oldwidth=205;change=phase(p,.19,.27);alpha=change;oldAlpha=1-change;}
      if(s===2){x=mix(660,710,p)+Math.sin(t*.6)*8+behavior.swim*20;y=mix(620,630,p)+Math.cos(t*.7)*3-behavior.swim*7;width=mix(280,287,p);angle=-3+Math.sin(t*.9)*.65-behavior.swim;oldx=x;oldy=y;oldwidth=290;change=phase(p,.24,.32);alpha=change;oldAlpha=1-change;
      }
      if(s===3){const move=phase(p,.15,.85);x=mix(710,700,move);y=mix(630,395,move)-(reduced?0:Math.sin(phase(p,.5,.9)*Math.PI)*34)-behavior.hop*13;width=mix(235,255,p);oldx=x;oldy=y;oldwidth=287;change=phase(p,.48,.55);alpha=change;oldAlpha=1-change;shadow('shadow-main',700,398,105,phase(p,.8,1)*(1-behavior.hop*.15));const ripple=behavior.active?Math.sin(phase(behavior.age,.7,1.25)*Math.PI)*.25:Math.sin(phase(p,.82,1)*Math.PI)*.5;attr('landing-ripple','opacity',reduced?0:ripple)}
      if(s===0)y-=behavior.shake*1.2;
    }
    if(a==='butterfly'){
      if(s===0){x=565;y=660;width=74;alpha=1;sy=1+(reduced?0:wave*.002)}
      if(s===1){x=mix(740,789,p)+(behavior.active?behavior.swim*5:0);y=660;width=300*(1+(reduced?0:Math.sin(t*2.4)*.004));oldx=565;oldy=660;oldwidth=74;sy=1;angle=0;M.pose(current,a,s,behavior.feed*8);attr('leaf-bite','opacity',phase(p,.7,1));attr('leaf-fragments','opacity',behavior.feed*.65);attr('leaf-fragments','transform',`translate(0 ${behavior.feed*9})`);shadow('shadow-main',x,665,125,.3)}
      if(s===2){x=845;y=525;width=118;const sway=reduced?0:Math.sin(t*.9)*.7+behavior.shake*.5;M.part(current,'local',`rotate(${sway} 73 0)`);angle=0;oldx=mix(789,845,phase(p,0,.35));oldy=mix(649,515,phase(p,0,.35));oldwidth=mix(300,180,p);change=phase(p,.35,.43);alpha=change;oldAlpha=1-change;attr('silk-thread','opacity',change);attr('silk-thread','transform','')}
      if(s===3){x=mix(845,705,phase(p,.5,1))+(p>=1?Math.sin(t*1.3)*21:0);y=mix(538,645,phase(p,.32,.82))+(p>=1?Math.sin(t*1.6)*7:0);width=mix(205,375,phase(p,.3,.85));oldx=845;oldy=525;oldwidth=118;change=phase(p,.31,.38);alpha=change;oldAlpha=1-phase(p,.66,.74);attr('silk-thread','opacity',oldAlpha);
        const opening=phase(p,.2,.62);M.part(previous,'left',`rotate(${-opening*12} 72 0)`);M.part(previous,'right',`rotate(${opening*12} 74 0)`);
        const spread=mix(.18,1,phase(p,.35,.85)),flap=reduced?1:1-(.5+.5*Math.sin(t*(behavior.active?8:4)))*(behavior.active?.22:.12)*phase(p,.8,1);
        M.part(current,'left',`translate(179 142) scale(${spread*flap} 1) translate(-179 -142)`);M.part(current,'right',`translate(187 142) scale(${spread*flap} 1) translate(-187 -142)`);
        x+=behavior.swim*62;y-=behavior.swim*32;sy=1;
      }
    }
    if(a==='cow'){
      y=680;angle=0;sy=1+(reduced?0:Math.sin(t*1.3)*.0025);const tailTime=t*.7+(behavior.active?Math.sin(behavior.phase*Math.PI)**2*3:0);M.pose(current,a,s,reduced?0:Math.floor(tailTime)%8);
      if(s===0){x=700;width=250;alpha=1;shadow('shadow-main',700,681,100)}
      if(s===1){x=mix(700,750,p);width=mix(250,305,p);oldx=x;oldy=y;oldwidth=mix(250,270,p);shadow('shadow-main',x,684,110)}
      if(s===2){x=mix(750,700,p);width=mix(330,435,p);oldx=x;oldy=y;oldwidth=mix(305,350,p);shadow('shadow-main',x,684,mix(115,165,p))}
    }
    if(a==='chicken'){
      x=490;y=610;angle=0;
      if(s===0){width=110;alpha=1;angle=reduced?0:Math.sin(t*2.3)*.4+behavior.shake*.8;shadow('shadow-main',490,612,43)}
      if(s===1){width=220;y=mix(644,623,phase(p,.3,.9));oldx=490;oldy=610;oldwidth=110;oldangle=wave*2;change=phase(p,.3,.39);alpha=change;oldAlpha=1-change;attr('egg-crack','opacity',phase(p,.07,.19)*(1-phase(p,.3,.39)));shadow('shadow-main',490,624,70)}
      if(s===2){width=175;y=627;oldx=490;oldy=623;oldwidth=220;x=490;M.pose(current,a,s,behavior.feed*8);shadow('shadow-main',x,630,65)}
      if(s===3){width=mix(195,255,p);y=630;x=510;oldx=mix(490,510,p);oldy=627;oldwidth=mix(175,200,p);M.pose(current,a,s,behavior.feed*8);shadow('shadow-main',510,633,91)}
      attr('grains','opacity',s>=2?.75:0);
    }
    M.place(previous,a,Math.max(0,s-1),oldx,oldy,oldwidth,{opacity:oldAlpha,angle:oldangle,sy:1});
    M.place(current,a,s,x,y,width,{opacity:alpha,angle,sy});
    if(a==='frog'){const swimTime=t+behavior.swim*.6;if(s===1)M.swim(current,1,swimTime);if(s===2){M.swim(previous,1,t);M.swim(current,2,swimTime)}if(s===3)M.swim(previous,2,t,phase(p,0,.5));attr('swim-trail','opacity',!reduced&&s>0&&s<3?.3:0);attr('swim-trail','transform',`translate(${x-width*.55} ${y-width*.23})`);attr('trail-one','cy',-((t*.5)%1)*20);attr('trail-two','cy',8-((t*.5+.4)%1)*20)}
    const next = a==='frog'?[960,657,125]:a==='butterfly'?[565,660,65]:a==='cow'?[1040,704,175]:[675,628,83];
    const generationStart=a==='cow'?6:transitionSeconds(a,s)+.25;
    const generationAlpha=complete?(reduced?1:phase(time,generationStart,generationStart+.35)):0;
    M.place('next-generation',a,0,...next,{opacity:generationAlpha,sy:1});
    for(let i=0;i<4;i++){const f=(t*.07+i*.243)%1;attr('bubble-'+i,'cx',370+i*195+Math.sin(t+i)*8);attr('bubble-'+i,'cy',735-f*272);attr('bubble-'+i,'opacity',reduced?0:Math.sin(f*Math.PI)*.55);attr('dust-'+i,'cx',600+i*65+Math.sin(t*.3+i)*20);attr('dust-'+i,'cy',200+i*55+Math.cos(t*.2+i)*16);attr('dust-'+i,'opacity',reduced?0:.15)}
    attr('water-shimmer','opacity',reduced?0:.6+wave*.3);attr('sunlight','opacity',reduced?.025:.03+wave*.008);
  }
  window.LifeScenes=Object.freeze({build,mount,draw,transitionSeconds});
})();
