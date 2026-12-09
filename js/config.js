(() => {
  "use strict";
  window.GAG_CONFIG = Object.freeze({
    VERSION: 14.4,
    SAVE_KEY: "gag-save-v14.4",
    PREFS_KEY: "gag-prefs-v14.4",
    MAX_LEVEL: 56,
    MAX_FARM: 30,
    AUDIO_DEFAULT_VOLUME: 60,
    FARM_STAGES: Object.freeze([
      [3,3,1,0],
      [6,6,8,1200],
      [9,9,16,10000],
      [12,12,24,50000],
      [16,16,32,250000],
      [20,20,40,1000000],
      [25,25,48,3500000],
      [30,30,56,10000000]
    ])
  });
})();
