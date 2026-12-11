/* Grow a Garden 2D v14.3 — tema escuro e player pessoal do Spotify Embed. */
(() => {
  "use strict";
  const $pref = id => document.getElementById(id);
  const THEME_KEY = "gag-theme-dark-v1";
  const SPOTIFY_KEY = "gag-spotify-embed-v1";
  const darkToggle = $pref("darkModeChk");
  const spotifyInput = $pref("spotifyUrl");
  const spotifyPlayer = $pref("spotifyPlayer");
  const spotifyStatus = $pref("spotifyStatus");

  function applyTheme(enabled, persist = true) {
    document.body.classList.toggle("dark-mode", !!enabled);
    if (darkToggle) darkToggle.checked = !!enabled;
    if (persist) {
      try { localStorage.setItem(THEME_KEY, enabled ? "dark" : "light"); } catch (error) {}
    }
    if (spotifyInput && spotifyInput.value.trim()) renderSpotify(spotifyInput.value.trim(), false);
  }

  let darkSaved = false;
  try { darkSaved = localStorage.getItem(THEME_KEY) === "dark"; } catch (error) {}
  applyTheme(darkSaved, false);
  darkToggle?.addEventListener("change", () => applyTheme(darkToggle.checked));

  function parseMusicLink(raw) {
    const value=String(raw||"").trim();
    let url;try{url=new URL(value);}catch(error){return null;}
    if(url.protocol!=="https:")return null;
    const host=url.hostname.toLowerCase().replace(/^www\./,"");
    if(host==="open.spotify.com"){
      const match=url.pathname.match(/^\/(?:intl-[a-z]{2}\/)?(track|playlist)\/([A-Za-z0-9]+)\/?$/i);
      if(match)return {provider:"Spotify",type:match[1].toLowerCase(),id:match[2],embed:`https://open.spotify.com/embed/${match[1].toLowerCase()}/${match[2]}?utm_source=generator&theme=${document.body.classList.contains("dark-mode")?0:1}`,height:match[1].toLowerCase()==="playlist"?352:152};
    }
    if(["youtube.com","music.youtube.com","m.youtube.com","youtu.be"].includes(host)){
      let id="",type="video";
      if(host==="youtu.be")id=url.pathname.split("/").filter(Boolean)[0]||"";
      else if(url.pathname==="/playlist"){id=url.searchParams.get("list")||"";type="playlist";}
      else if(url.pathname==="/watch")id=url.searchParams.get("v")||"";
      else if(url.pathname.startsWith("/shorts/"))id=url.pathname.split("/")[2]||"";
      if(id&&/^[A-Za-z0-9_-]{5,80}$/.test(id)){
        const embed=type==="playlist"?`https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(id)}`:`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
        return {provider:host.includes("youtube")?"YouTube":"YouTube",type,id,embed,height:type==="playlist"?352:200};
      }
    }
    if(host==="deezer.com"||host==="deezer.page.link"){
      const match=url.pathname.match(/^\/(?:[a-z]{2}\/)?(track|playlist|album)\/(\d+)/i);
      if(match){const type=match[1].toLowerCase(),id=match[2];return {provider:"Deezer",type,id,embed:`https://widget.deezer.com/widget/dark/${type}/${id}`,height:type==="track"?152:352};}
    }
    if(host==="esound.app"||host==="esound.com"||host==="www.esound.com"){
      return {provider:"eSound",type:"external",id:"",embed:null,external:value,height:0};
    }
    return null;
  }
  function parseSpotifyLink(raw) {
    const parsed=parseMusicLink(raw);
    return parsed?.provider==="Spotify"?{type:parsed.type,id:parsed.id}:null;
  }
  function pauseGameMusicForSpotify() {
    try { window.GAGAudio?.pause(); } catch (error) {}
    try {
      const key = "gag-music-preferences-v14";
      const prefs = JSON.parse(localStorage.getItem(key) || "{}");
      prefs.enabled = false;
      localStorage.setItem(key, JSON.stringify(prefs));
      const checkbox = $pref("musicChk");
      if (checkbox) checkbox.checked = false;
    } catch (error) {}
  }
  function renderSpotify(raw, save = true) {
    if (!spotifyPlayer || !spotifyStatus) return false;
    const parsed=parseMusicLink(raw);
    if(!parsed){
      spotifyStatus.textContent="Link não reconhecido. Cole um link HTTPS do Spotify, Deezer, YouTube, YouTube Music ou eSound.";
      return false;
    }
    spotifyPlayer.textContent="";
    if(parsed.external){
      const link=document.createElement("a");
      link.href=parsed.external;link.target="_blank";link.rel="noopener noreferrer";
      link.className="small primary";link.textContent="Abrir eSound";
      spotifyPlayer.appendChild(link);
      spotifyStatus.textContent="Link do eSound reconhecido. Abra o player oficial em uma nova aba; a reprodução incorporada não é disponibilizada de forma consistente pelo serviço.";
    }else{
      const frame=document.createElement("iframe");
      frame.src=parsed.embed;frame.title=`Player pessoal ${parsed.provider}`;
      frame.width="100%";frame.height=String(parsed.height);frame.loading="eager";
      frame.allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      frame.setAttribute("allowfullscreen","");frame.setAttribute("referrerpolicy","strict-origin-when-cross-origin");
      frame.style.border="0";frame.style.borderRadius="14px";spotifyPlayer.appendChild(frame);
      spotifyStatus.textContent=`Player incorporado de ${parsed.provider}. A reprodução integral depende das regras da plataforma, da faixa, da região e da conta; o jogo não contorna essas limitações.`;
    }
    if(spotifyInput)spotifyInput.value=raw;
    if(save){try{localStorage.setItem(SPOTIFY_KEY,raw);}catch(error){}pauseGameMusicForSpotify();}
    return true;
  }
  const savedSpotify = (() => { try { return localStorage.getItem(SPOTIFY_KEY) || ""; } catch (error) { return ""; } })();
  if (savedSpotify) renderSpotify(savedSpotify, false);

  $pref("spotifyLoadBtn")?.addEventListener("click", () => {
    if (renderSpotify(spotifyInput?.value || "", true)) {
      if (typeof toast === "function") toast("🎧 Player pessoal do Spotify conectado neste navegador.");
    }
  });
  spotifyInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") $pref("spotifyLoadBtn")?.click();
  });
  $pref("spotifyClearBtn")?.addEventListener("click", () => {
    try { localStorage.removeItem(SPOTIFY_KEY); } catch (error) {}
    if (spotifyInput) spotifyInput.value = "";
    if (spotifyPlayer) spotifyPlayer.textContent = "";
    if (spotifyStatus) spotifyStatus.textContent = "Player desconectado. Cole um link para escolher outra música.";
  });

  window.GAGPreferences = Object.freeze({ parseSpotifyLink, parseMusicLink, applyTheme });
})();
