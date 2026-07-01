const { normalizeBasic, detectProfanity } = require("./profanity_nfa");
const readline = require("readline");

// Setup the interface for terminal input/output
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function startInteractiveTest() {
  console.log("\n==============================================");
  console.log("   NFA PROFANITY DETECTOR: INTERACTIVE MODE");
  console.log("   Type 'exit' or 'quit' to stop.");
  console.log("==============================================\n");

  const ask = () => {
    rl.question("Enter text to test: ", (input) => {
      // Exit condition
      if (input.toLowerCase() === "exit" || input.toLowerCase() === "quit") {
        console.log("Exiting... Goodbye!");
        rl.close();
        return;
      }

      // 1. Normalize the user input
      const normalized = normalizeBasic(input);

      // 2. Run the NFA detection
      // Note: we pass the normalized text 'normalized' to the NFA
      const matches = detectProfanity(normalized, {
        log: false,
        trace: true
      });

      // 3. Display Results
      console.log("\n--- RESULT ---");
      console.log(`Original:   [${input}]`);
      console.log(`Normalized: [${normalized}]`);
      
      if (matches && matches.length > 0) {
        console.log(`Status:     ❌ PROFANITY DETECTED`);
        console.log(`Matches:    `, matches);
      } else {
        console.log(`Status:     ✅ CLEAN (No match found)`);
      }
      console.log("--------------\n");

      // Repeat the question
      ask();
    });
  };

  ask();
}

// Start the loop
startInteractiveTest();