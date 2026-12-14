(() => {
  "use strict";
  const bgMusic=document.getElementById("bgMusic");
  const musicChk=document.getElementById("musicChk");
  const musicVol=document.getElementById("musicVol");
  const musicVolLabel=document.getElementById("musicVolLabel");
  const sfxVol=document.getElementById("sfxVol");
  const sfxVolLabel=document.getElementById("sfxVolLabel");
  const ambienceChk=document.getElementById("ambienceChk");
  const KEY="gag-audio-preferences-v2";
  let prefs={enabled:true,volume:60,sfx:75,ambience:true};
  try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&typeof saved==="object")prefs={...prefs,...saved};}catch{}
  prefs.volume=Math.max(0,Math.min(100,Number(prefs.volume)||0));
  prefs.sfx=Math.max(0,Math.min(100,Number(prefs.sfx)||0));
  let started=false,ctx,ambientTimer=null,ambientNodes=[];
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(prefs));}catch{}};
  const sync=()=>{
    if(bgMusic){bgMusic.loop=true;bgMusic.volume=0;bgMusic.src="assets/audio/relaxed-scene.mp3";}
    if(musicChk)musicChk.checked=!!prefs.enabled;
    if(musicVol)musicVol.value=prefs.volume;
    if(musicVolLabel)musicVolLabel.textContent=prefs.volume+"%";
    if(sfxVol)sfxVol.value=prefs.sfx;
    if(sfxVolLabel)sfxVolLabel.textContent=prefs.sfx+"%";
    if(ambienceChk)ambienceChk.checked=!!prefs.ambience;
  };
  const fade=target=>{
    if(!bgMusic)return;
    const from=bgMusic.volume,steps=10;
    for(let i=1;i<=steps;i++)setTimeout(()=>{if(bgMusic)bgMusic.volume=Math.max(0,Math.min(1,from+(target-from)*i/steps));},i*30);
  };
  const play=()=>{
    if(!bgMusic||!prefs.enabled)return;
    if(started&&!bgMusic.paused)return;
    bgMusic.volume=0;
    const promise=bgMusic.play();
    if(promise?.then)promise.then(()=>{started=true;fade(prefs.volume/100);}).catch(()=>{started=false;});
    else{started=true;fade(prefs.volume/100);}
  };
  const pause=()=>{if(!bgMusic)return;fade(0);setTimeout(()=>{bgMusic.pause();started=false;},350);};
  const tone=kind=>{
    if(!prefs.sfx)return;
    try{
      ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==="suspended")ctx.resume();
      const seq={plant:[440,620],water:[560,720],harvest:[740,980,1240],mutation:[520,780,1180],level:[660,880,1320],ready:[880,1175]}[kind]||[520];
      seq.forEach((hz,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain(),time=ctx.currentTime+i*.075;osc.type=kind==="mutation"?"triangle":"sine";osc.frequency.setValueAtTime(hz,time);gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(.12*prefs.sfx/100,time+.018);gain.gain.exponentialRampToValueAtTime(.0001,time+.18);osc.connect(gain);gain.connect(ctx.destination);osc.start(time);osc.stop(time+.2);});
    }catch{}
  };
  const startAmbient=()=>{
    if(!prefs.ambience||ambientTimer)return;
    try{
      ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==="suspended")ctx.resume();
      const buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),data=buffer.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.045;
      const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
      source.buffer=buffer;source.loop=true;filter.type="lowpass";filter.frequency.value=800;gain.gain.value=.08*prefs.sfx/100;
      source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);source.start();ambientNodes=[source,gain];
      ambientTimer=setInterval(()=>{if(!prefs.sfx)return;const bird=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;bird.type="sine";bird.frequency.setValueAtTime(2100+Math.random()*700,t);bird.frequency.exponentialRampToValueAtTime(1100+Math.random()*600,t+.12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.02*prefs.sfx/100,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+.2);bird.connect(g);g.connect(ctx.destination);bird.start(t);bird.stop(t+.22);},7200);
    }catch{}
  };
  const stopAmbient=()=>{clearInterval(ambientTimer);ambientTimer=null;try{ambientNodes[0]?.stop?.();}catch{}ambientNodes=[];};
  sync();
  document.addEventListener("pointerdown",()=>{play();startAmbient();},{capture:true,passive:true});
  document.addEventListener("keydown",()=>{play();startAmbient();},{capture:true});
  musicChk?.addEventListener("change",()=>{prefs.enabled=musicChk.checked;save();prefs.enabled?play():pause();});
  musicVol?.addEventListener("input",()=>{prefs.volume=+musicVol.value;if(musicVolLabel)musicVolLabel.textContent=prefs.volume+"%";if(bgMusic)fade(prefs.volume/100);save();});
  sfxVol?.addEventListener("input",()=>{prefs.sfx=+sfxVol.value;if(sfxVolLabel)sfxVolLabel.textContent=prefs.sfx+"%";save();});
  ambienceChk?.addEventListener("change",()=>{prefs.ambience=ambienceChk.checked;save();prefs.ambience?startAmbient():stopAmbient();});
  window.GAGAudio={play,pause,tone,getPreferences:()=>({...prefs})};
})();
