(() => {
  "use strict";
  const bgMusic=document.getElementById("bgMusic");
  const musicChk=document.getElementById("musicChk");
  const musicVol=document.getElementById("musicVol");
  const musicVolLabel=document.getElementById("musicVolLabel");
  const MUSIC_PREF_KEY="gag-music-preferences-v14";
  let prefs={enabled:true,volume:60};
  try { const saved=JSON.parse(localStorage.getItem(MUSIC_PREF_KEY)||"null"); if(saved&&typeof saved==="object"){prefs.enabled=saved.enabled!==false;const v=Number(saved.volume);if(Number.isFinite(v))prefs.volume=Math.max(0,Math.min(100,v));} } catch(error) { console.warn("Preferências de áudio inválidas; usando padrão.",error); }
  let started=false;
  const save=()=>{try{localStorage.setItem(MUSIC_PREF_KEY,JSON.stringify(prefs));}catch(error){}};
  const sync=()=>{if(bgMusic){bgMusic.loop=true;bgMusic.volume=prefs.volume/100;}if(musicChk)musicChk.checked=prefs.enabled;if(musicVol)musicVol.value=String(prefs.volume);if(musicVolLabel)musicVolLabel.textContent=prefs.volume+"%";};
  const play=()=>{if(!bgMusic||!prefs.enabled||started)return;const p=bgMusic.play();if(p&&typeof p.then==="function")p.then(()=>{started=true;}).catch(()=>{started=false;});else started=true;};
  const pause=()=>{if(bgMusic){bgMusic.pause();started=false;}};
  sync();
  document.addEventListener("pointerdown",play,{capture:true,passive:true});
  document.addEventListener("keydown",play,{capture:true});
  if(musicChk)musicChk.addEventListener("change",()=>{prefs.enabled=musicChk.checked;save();if(prefs.enabled)play();else pause();});
  if(musicVol)musicVol.addEventListener("input",()=>{prefs.volume=Math.max(0,Math.min(100,Number(musicVol.value)||0));if(bgMusic)bgMusic.volume=prefs.volume/100;if(musicVolLabel)musicVolLabel.textContent=prefs.volume+"%";save();});
  window.GAGAudio={play,pause,getPreferences:()=>({...prefs})};
})();
