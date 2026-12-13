/* Grow a Garden 2D v15.0 — tema e players pessoais multi-plataforma. */
(() => {
  "use strict";
  const $pref = id => document.getElementById(id);
  const THEME_KEY = "gag-theme-dark-v1";
  const SPOTIFY_KEY = "gag-spotify-embed-v1";
  const darkToggle = $pref("darkModeChk");
  const spotifyInput = $pref("spotifyUrl");
  const spotifyPlayer = $pref("spotifyPlayer");
  const spotifyStatus = $pref("spotifyStatus");
  const musicSearchResult = $pref("musicSearchResult");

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
      const match=url.pathname.match(/^\/(?:intl-[a-z]{2}\/)?(track|playlist|album)\/([A-Za-z0-9]+)\/?$/i);
      if(match)return {provider:"Spotify",type:match[1].toLowerCase(),id:match[2],embed:`https://open.spotify.com/embed/${match[1].toLowerCase()}/${match[2]}?utm_source=generator&theme=${document.body.classList.contains("dark-mode")?0:1}`,height:352};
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
  const MUSIC_SEARCH_URLS=Object.freeze({
    spotify:q=>`https://open.spotify.com/search/${encodeURIComponent(q)}`,
    deezer:q=>`https://www.deezer.com/search/${encodeURIComponent(q)}`,
    youtube:q=>`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`,
    youtubeMusic:q=>`https://music.youtube.com/search?q=${encodeURIComponent(q)}`,
    esound:()=>"https://esound.app/music"
  });
  function searchMusicByName(query,provider){
    const clean=String(query||"").trim().slice(0,160),key=String(provider||"spotify");
    if(!clean){if(spotifyStatus)spotifyStatus.textContent="Digite o nome da música ou do artista para pesquisar.";return false;}
    const makeUrl=MUSIC_SEARCH_URLS[key];if(!makeUrl){if(spotifyStatus)spotifyStatus.textContent="Escolha uma plataforma válida.";return false;}
    const url=makeUrl(clean);
    const labels={spotify:"Spotify",deezer:"Deezer",youtube:"YouTube",youtubeMusic:"YouTube Music",esound:"eSound"};
    const link=document.createElement("a");link.href=url;link.target="_blank";link.rel="noopener noreferrer";link.className="small primary";link.textContent=`Abrir resultados no ${labels[key]}`;
    if(musicSearchResult){musicSearchResult.textContent="";musicSearchResult.appendChild(link);}
    // Tentar abrir a pesquisa no mesmo gesto do clique; manter o link visível
    // como alternativa caso o navegador bloqueie a nova aba.
    try{link.click();}catch(error){}
    if(spotifyStatus)spotifyStatus.textContent=`Pesquisa por “${clean}” preparada no ${labels[key]}. Escolha a faixa, copie o link dela e cole em “Coloque o link da sua playlist/música”. Se a aba não abrir, use o botão de resultados abaixo.`;
    return true;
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
      link.className="small primary";link.textContent="Abrir música no eSound";
      spotifyPlayer.appendChild(link);
      spotifyStatus.textContent="O eSound não fornece um player incorporado estável para este link. A música abre no serviço oficial; a reprodução fica fora do jogo.";
    }else{
      const frame=document.createElement("iframe");
      frame.src=parsed.embed;frame.title=`Player pessoal ${parsed.provider}`;
      frame.width="100%";frame.height=String(parsed.height);frame.loading="eager";
      frame.allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      frame.setAttribute("allowfullscreen","");frame.setAttribute("referrerpolicy","strict-origin-when-cross-origin");
      frame.style.border="0";frame.style.borderRadius="14px";frame.style.minWidth="280px";spotifyPlayer.appendChild(frame);
      const externalLink=document.createElement("a");externalLink.href=raw;externalLink.target="_blank";externalLink.rel="noopener noreferrer";externalLink.className="small";externalLink.textContent=`Abrir no ${parsed.provider}`;spotifyPlayer.appendChild(externalLink);
      spotifyStatus.textContent=parsed.provider==="Spotify"
        ?"Player Spotify incorporado. Se tocar só uma prévia, o Spotify informa que isso pode ocorrer quando o navegador não libera mídia protegida (EME). Use Chrome ou Edge atualizado, permita conteúdo protegido e confira se não está em janela anônima. Se continuar, a faixa/conta/região pode exigir o aplicativo; use Abrir no Spotify. O jogo não consegue remover uma limitação imposta pelo serviço."
        :`Player incorporado de ${parsed.provider}. A duração e a reprodução dependem das regras da plataforma, da faixa, da região e da conta.`;
    }
    if(musicSearchResult)musicSearchResult.textContent="";
    if(spotifyInput)spotifyInput.value=raw;
    if(save){try{localStorage.setItem(SPOTIFY_KEY,raw);}catch(error){}pauseGameMusicForSpotify();}
    return true;
  }
  const savedSpotify = (() => { try { return localStorage.getItem(SPOTIFY_KEY) || ""; } catch (error) { return ""; } })();
  if (savedSpotify) renderSpotify(savedSpotify, false);

  const musicSearchButton=$pref("musicSearchBtn");
  const runMusicSearch=()=>searchMusicByName($pref("musicSearchQuery")?.value,$pref("musicProvider")?.value);
  musicSearchButton?.addEventListener("click",runMusicSearch);
  $pref("musicSearchQuery")?.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();runMusicSearch();}});

  $pref("spotifyLoadBtn")?.addEventListener("click", () => {
    if (renderSpotify(spotifyInput?.value || "", true)) {
      const provider=parseMusicLink(spotifyInput?.value||"")?.provider||"música";
      if (typeof toast === "function") toast(`🎧 Player pessoal de ${provider} conectado neste navegador.`);
    }
  });
  spotifyInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") $pref("spotifyLoadBtn")?.click();
  });
  $pref("spotifyClearBtn")?.addEventListener("click", () => {
    try { localStorage.removeItem(SPOTIFY_KEY); } catch (error) {}
    if (spotifyInput) spotifyInput.value = "";
    if (spotifyPlayer) spotifyPlayer.textContent = "";
    if (musicSearchResult) musicSearchResult.textContent = "";
    if (spotifyStatus) spotifyStatus.textContent = "Player desconectado. Cole um link para escolher outra música.";
  });

  window.GAGPreferences = Object.freeze({ parseSpotifyLink, parseMusicLink, searchMusicByName, applyTheme });
})();
