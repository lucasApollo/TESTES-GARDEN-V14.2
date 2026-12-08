(() => {
  "use strict";
  window.GAG_CONFIG = Object.freeze({
    VERSION: 14.2,
    SAVE_KEY: "gag-save-v14.2",
    PREFS_KEY: "gag-prefs-v14.2",
    MAX_LEVEL: 56,
    MAX_FARM: 30,
    AUDIO_DEFAULT_VOLUME: 60,
    FARM_STAGES: Object.freeze([
      [3,3,1,0],
      [6,6,8,750],
      [9,9,16,5000],
      [12,12,24,25000],
      [16,16,32,100000],
      [20,20,40,400000],
      [25,25,48,1500000],
      [30,30,56,5000000]
    ])
  });
})();
