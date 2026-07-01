const { normalizeBasic, detectProfanity } = require("./profanity_nfa");

// -------------------------------------------
// Base profanity list (single normal spelling)
// -------------------------------------------
const baseWords = [
  "anal",
  "arse",
  "bastard",
  "beaner",
  "bitch",
  "blowjob",
  "boobs",
  "clit",
  "cock",
  "cocaine",
  "coot",
  "cum",
  "cunt",
  "dick",
  "doggystyle",
  "douche",
  "dyke",
  "faggot",
  "fuck",
  "handjob",
  "hitler",
  "hoe",
  "hooker",
  "jizz",
  "kike",
  "ladyboy",
  "marijuana",
  "nazi",
  "negro",
  "nigger",
  "nude",
  "orgasm",
  "pedophile",
  "penis",
  "porn",
  "prick",
  "pussy",
  "rape",
  "retard",
  "scrotum",
  "sex",
  "shemale",
  "shit",
  "slut",
  "spastic",
  "titties",
  "twat",
  "wank",
  "whore"
];

// -------------------------------------------
// Helper: double every character in a string
// Example: "anal" -> "aannaall"
// -------------------------------------------
function doubleCharacters(word) {
  return word
    .split("")
    .map(ch => ch + ch)
    .join("");
}

// -------------------------------------------
// Build samples array:
// - normal word
// - double-character variation
// -------------------------------------------
const samples = [];

for (const word of baseWords) {
  samples.push(word);                  // normal
  samples.push(doubleCharacters(word)); // doubled
}

// -------------------------------------------
// Test runner
// -------------------------------------------
const missedWords = [];

console.log("Starting Profanity Detection Test...\n");

for (const s of samples) {
  // Always normalize before detection
  const n = normalizeBasic(s);
  const matches = detectProfanity(n, { log: false });

  console.log(`INPUT:      [${s}]`);
  console.log(`NORMALIZED: [${n}]`);
  console.log(`MATCHES: `, matches);

  // If the word was expected to be caught but wasn't
  if (!matches || matches.length === 0) {
    missedWords.push({ raw: s, norm: n });
  }

  console.log("--------------------------------------------------");
}

// -------------------------------------------
// Summary
// -------------------------------------------
console.log("\n==============================");
console.log("       TEST SUMMARY");
console.log("==============================");

if (missedWords.length > 0) {
  console.log("❌ The following strings resulted in NO detection:");
  missedWords.forEach((item, index) => {
    console.log(
      `${index + 1}. Raw: "${item.raw}" -> Normalized: "${item.norm}"`
    );
  });
} else {
  console.log("✅ Every single string was flagged as profanity.");
}
