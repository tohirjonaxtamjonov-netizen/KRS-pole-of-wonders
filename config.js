// ============ EDIT ONLY THE TEXT INSIDE THE QUOTES AND THE NUMBERS ============
const CONFIG = {
  // Game title shown at the top
  gameTitle: "KRS — POLE OF WONDERS",

  // Default team names, used only when a team leaves its name empty at the start.
  // Leave "" to use "Team 1 / Team 2 / Team 3" in the chosen language.
  teamNames: ["", "", ""],

  // Points for guessing the whole word
  wordBonus: 500,

  // Chance of landing on each wheel result, in percent. TOTAL must be 100.
  // (The wheel always has 20 equal-size sectors; only the chances change.)
  wheelChances: {
    "0": 5,                   // 1 sector
    "100": 30,                // 6 sectors, COMMON
    "150": 20,                // 4 sectors, UNCOMMON
    "200": 15,                // 3 sectors, RARE
    "250": 10,                // 2 sectors, LEGENDARY
    "BANKRUPT": 5,            // 1 sector
    "+1 LETTER": 5,           // 1 sector
    "+1 EXTRA CHANCE": 5,     // 1 sector
    "+2 EXTRA CHANCES": 5     // 1 sector
  }
};
