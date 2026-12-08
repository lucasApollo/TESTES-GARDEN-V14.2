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
      [6,6,10,1200],
      [9,9,20,10000],
      [12,12,30,50000],
      [16,16,38,250000],
      [20,20,46,1000000],
      [25,25,52,3500000],
      [30,30,56,10000000]
    ])
  });
})();
