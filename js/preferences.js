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

  function parseSpotifyLink(raw) {
    const value = String(raw || "").trim();
    let match = value.match(/^spotify:(track|album|playlist|artist|show|episode):([A-Za-z0-9]+)$/i);
    if (match) return { type: match[1].toLowerCase(), id: match[2] };
    let url;
    try { url = new URL(value); } catch (error) { return null; }
    if (url.protocol !== "https:" || url.hostname.toLowerCase() !== "open.spotify.com") return null;
    match = url.pathname.match(/^\/(?:intl-[a-z]{2}\/)?(track|album|playlist|artist|show|episode)\/([A-Za-z0-9]+)\/?$/i);
    if (!match) return null;
    return { type: match[1].toLowerCase(), id: match[2] };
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
    const parsed = parseSpotifyLink(raw);
    if (!parsed) {
      spotifyStatus.textContent = "Link inválido. Cole um link HTTPS de música, álbum, artista ou playlist do Spotify.";
      return false;
    }
    const theme = document.body.classList.contains("dark-mode") ? 0 : 1;
    const embedUrl = `https://open.spotify.com/embed/${parsed.type}/${parsed.id}?utm_source=generator&theme=${theme}`;
    const frame = document.createElement("iframe");
    frame.src = embedUrl;
    frame.title = "Player pessoal do Spotify";
    frame.width = "100%";
    frame.height = ["playlist", "album", "artist", "show"].includes(parsed.type) ? "352" : "152";
    frame.loading = "lazy";
    frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    frame.style.border = "0";
    frame.style.borderRadius = "14px";
    spotifyPlayer.textContent = "";
    spotifyPlayer.appendChild(frame);
    spotifyStatus.textContent = "Player Spotify carregado. Entre na sua conta pelo próprio Spotify, caso seja solicitado.";
    if (spotifyInput) spotifyInput.value = raw;
    if (save) {
      try { localStorage.setItem(SPOTIFY_KEY, raw); } catch (error) {}
      pauseGameMusicForSpotify();
    }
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

  window.GAGPreferences = Object.freeze({ parseSpotifyLink, applyTheme });
})();
