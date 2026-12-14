/* Preferências visuais e pesquisa musical dentro do jogo. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const THEME_KEY="gag-theme-dark-v1";
  const darkToggle=$("darkModeChk");
  const queryInput=$("musicSearchQuery");
  const searchButton=$("musicSearchBtn");
  const resultsBox=$("musicSearchResult");
  const searchStatus=$("musicSearchStatus");
  const previewAudio=$("musicSearchAudio");
  const previewTitle=$("musicPreviewTitle");
  let currentSearch=0;

  function applyTheme(enabled,persist=true){
    document.body.classList.toggle("dark-mode",!!enabled);
    if(darkToggle)darkToggle.checked=!!enabled;
    if(persist){try{localStorage.setItem(THEME_KEY,enabled?"dark":"light");}catch{}}
  }
  let darkSaved=false;
  try{darkSaved=localStorage.getItem(THEME_KEY)==="dark";}catch{}
  applyTheme(darkSaved,false);
  darkToggle?.addEventListener("change",()=>applyTheme(darkToggle.checked));

  // Remove configurações antigas de serviços externos/turn que não fazem mais parte da interface.
  try{localStorage.removeItem("gag-spotify-embed-v1");localStorage.removeItem("gag-turn-config-v15");}catch{}

  function renderMessage(message,className="music-search-message"){
    if(!resultsBox)return;
    resultsBox.replaceChildren();
    const p=document.createElement("p");p.className=className;p.textContent=message;resultsBox.appendChild(p);
  }
  function safeArtwork(value){
    try{const u=new URL(String(value||""));return u.protocol==="https:"?u.href:"";}catch{return "";}
  }
  function makeMusicResult(track){
    const article=document.createElement("article");article.className="music-result-card";
    const artwork=document.createElement("img");artwork.className="music-result-art";artwork.alt="";artwork.loading="lazy";
    artwork.src=safeArtwork(String(track.artworkUrl100||"").replace("100x100bb","160x160bb"));
    const details=document.createElement("div");details.className="music-result-details";
    const title=document.createElement("b");title.className="music-result-title";title.textContent=String(track.trackName||track.collectionName||"Faixa sem título");
    const artist=document.createElement("span");artist.textContent=String(track.artistName||"Artista desconhecido");
    const album=document.createElement("small");album.textContent=String(track.collectionName||"Álbum não informado");
    const playButton=document.createElement("button");playButton.type="button";playButton.className="small music-preview-button";
    const preview=safeArtwork(track.previewUrl);
    if(!preview){playButton.textContent="Prévia indisponível";playButton.disabled=true;}
    else{
      playButton.textContent="▶ Ouvir prévia";
      playButton.addEventListener("click",async()=>{
        try{
          window.GAGAudio?.pause();
          previewAudio.src=preview;previewAudio.currentTime=0;
          if(previewTitle)previewTitle.textContent=`${track.trackName||"Faixa"} — ${track.artistName||"Artista"}`;
          await previewAudio.play();
          if(searchStatus)searchStatus.textContent="Reproduzindo a prévia dentro do jogo.";
          resultsBox.querySelectorAll(".music-preview-button").forEach(btn=>{if(!btn.disabled)btn.textContent="▶ Ouvir prévia";});
          playButton.textContent="⏸ Tocando";
        }catch(error){if(searchStatus)searchStatus.textContent="O navegador bloqueou a reprodução. Pressione novamente para tocar.";}
      });
    }
    details.append(title,artist,album,playButton);article.append(artwork,details);return article;
  }
  async function searchMusicByName(query){
    const clean=String(query||"").trim().slice(0,120),requestId=++currentSearch;
    if(!clean){if(searchStatus)searchStatus.textContent="Digite o nome de uma música, álbum ou artista.";renderMessage("Sua pesquisa aparecerá aqui.");return false;}
    if(searchButton)searchButton.disabled=true;
    if(searchStatus)searchStatus.textContent=`Pesquisando “${clean}”…`;
    renderMessage("Buscando músicas…");
    try{
      const url=`https://itunes.apple.com/search?term=${encodeURIComponent(clean)}&media=music&entity=song&limit=15&country=br`;
      const response=await fetch(url,{method:"GET",mode:"cors",credentials:"omit",headers:{Accept:"application/json"}});
      if(!response.ok)throw new Error(`HTTP ${response.status}`);
      const data=await response.json();
      if(requestId!==currentSearch)return false;
      const tracks=Array.isArray(data.results)?data.results.filter(item=>item&&typeof item.trackName==="string"):[];
      resultsBox.replaceChildren();
      if(!tracks.length){renderMessage("Nenhuma música encontrada. Tente outro nome, álbum ou artista.");if(searchStatus)searchStatus.textContent="Pesquisa concluída.";return true;}
      const fragment=document.createDocumentFragment();tracks.forEach(track=>fragment.appendChild(makeMusicResult(track)));resultsBox.appendChild(fragment);
      if(searchStatus)searchStatus.textContent=`${tracks.length} resultado(s) encontrado(s) para “${clean}”. Escolha uma faixa para ouvir a prévia.`;
      return true;
    }catch(error){
      if(requestId!==currentSearch)return false;
      renderMessage("Não foi possível pesquisar agora. Confira sua internet e tente novamente.");
      if(searchStatus)searchStatus.textContent="A busca não abriu uma página externa; tente novamente mais tarde.";
      return false;
    }finally{if(requestId===currentSearch&&searchButton)searchButton.disabled=false;}
  }
  const runSearch=()=>searchMusicByName(queryInput?.value||"");
  searchButton?.addEventListener("click",runSearch);
  queryInput?.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();runSearch();}});
  previewAudio?.addEventListener("ended",()=>{if(previewTitle)previewTitle.textContent="Prévia finalizada";if(searchStatus)searchStatus.textContent="A prévia terminou. Escolha outra faixa para ouvir.";});
  previewAudio?.addEventListener("error",()=>{if(searchStatus)searchStatus.textContent="Esta prévia não está disponível para reprodução.";});

  window.GAGPreferences=Object.freeze({searchMusicByName,applyTheme});
})();
