// moderation.js
export function isModerated(text) {
  // Replace with your Thompson NFA logic
  const normalized = text.toLowerCase();
  return normalized.includes("bad"); // example: moderate if text contains "bad"
}
