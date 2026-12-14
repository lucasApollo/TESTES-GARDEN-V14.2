(() => {
  "use strict";
  const peerSources=[
    "vendor/peerjs.min.js?v=1.5.5",
    "https://unpkg.com/peerjs@1.5.5/dist/peerjs.min.js",
    "https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js"
  ];
  const appScripts=[
    "js/config.js?v=16.0","js/i18n.js?v=16.0","js/audio.js?v=16.0","js/crops-data.js?v=16.0","js/core.js?v=16.0",
    "js/systems.js?v=16.0","js/room-enhancements.js?v=16.0",
    "js/preferences.js?v=16.0","js/world3d.js?v=16.0"
  ];
  function load(src){
    return new Promise((resolve,reject)=>{
      const script=document.createElement("script");
      script.src=src;script.onload=resolve;script.onerror=()=>reject(new Error("Não foi possível carregar "+src));
      document.head.appendChild(script);
    });
  }
  async function start(){
    const offlineTest=new URLSearchParams(location.search).has("offlineTest");
    const peerPromise=(async()=>{
      if(offlineTest){window.__GAG_PEER_LOAD_FAILED__=true;return false;}
      for(const source of peerSources){
        try{await load(source);if(window.Peer)return true;}catch(error){console.warn(error.message);}
      }
      window.__GAG_PEER_LOAD_FAILED__=true;
      console.warn("PeerJS indisponível. O modo individual continuará disponível.");
      return false;
    })();
    // Carrega o jogo sem bloquear o modo individual à espera de uma CDN.
    for(const source of appScripts)await load(source);
    const peerLoaded=await peerPromise;
    document.dispatchEvent(new CustomEvent("gag-ready",{detail:{peerLoaded}}));
  }
  start().catch(error=>{console.error("Falha ao iniciar Grow a Garden:",error);document.body.dataset.startupError="true";});
})();
