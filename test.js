const { normalizeBasic, detectProfanity } = require("./profanity_nfa");

const samples = [
  // --- 1. Basic Profanity ---
  "fuck",
  "shit",
  "nigger",

  // --- 2. Diacritics & Unicode (Handled by NFD normalization) ---
  "shït",
  "fücking",
  "nïgger",
  "clëan", // Should normalize to "clean"

  // --- 3. Leetspeak & Symbols (Handled by leetMap) ---
  "f0ck",
  "n1gg3r",
  "5h1t",
  "@nal",
  "p3n15",
  "h0e",

  // --- 4. Obfuscation with Symbols/Punctuation (Handled by Step 5) ---
  "f.u.c.k",
  "f_u_c_k",
  "s!h!i!t",
  "n-i-g-g-e-r",
  "a$$",
  "c*u*n*t",

  // --- 5. Spaced out characters (Handled by Step 6) ---
  "f u c k",
  "n i g g e r",
  "s h i t",

  // --- 6. Hidden Zero-Width Characters (Handled by Step 3) ---
  "f\u200Buc\u200Dk", // fuck with zero-width spaces
  "sh\uFEFFit",      // shit with byte order mark

  // --- 7. Complex Mixed Obfuscation ---
  "f!@#u--c_k",
  "n1gg3r",
  "p.u.s.s.a.y",
  "sh1t f4ce",

  // --- 8. False Positive Testing (Clean words that contain bad strings) ---
  "focus",       // contains "foc"
  "analysis",    // contains "anal"
  "Nigeria",     // contains "niger"
  "whorl",       // contains "whor"
  "swanky",      // contains "wank"
  "tittering",   // contains "titter"
  "pedometer",   // contains "pedo"
  "pussycat",     // contains "pussy"
  "blowjob",
  "boob",
  "clit",
  "cocaine",
  "handjob",
  "hooker",
  "jackoff",
  "marijuana",
  "meth",
  "nude",
  "sex",
  "my number 1 thing in the world is that i orgasm"
];

const missedWords = [];

console.log("Starting Profanity Detection Test...\n");

for (const s of samples) {
  // Always run detection on the NORMALIZED version 'n'
  const n = normalizeBasic(s);
  const matches = detectProfanity(n, { useStricter: false, log: false });

  console.log(`INPUT:      [${s}]`);
  console.log(`NORMALIZED: [${n}]`);
  console.log(`MATCHES: `, matches);
  
  // If the sample was intended to be profanity but wasn't caught
  // (Note: clean words like "focus" SHOULD be in the missed list)
  if (!matches || matches.length === 0) {
    missedWords.push({ raw: s, norm: n });
  }

  console.log("--------------------------------------------------");
}

console.log("\n==============================");
console.log("       TEST SUMMARY");
console.log("==============================");

if (missedWords.length > 0) {
  console.log("The following strings resulted in NO detection:");
  missedWords.forEach((item, index) => {
    console.log(`${index + 1}. Raw: "${item.raw}" -> Normalized: "${item.norm}"`);
  });
  console.log("\nNote: Ensure clean words like 'focus' or 'analysis' are on this list!");
} else {
  console.log("✅ Every single string was flagged as profanity.");
}

