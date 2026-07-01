import Ably from "ably";

export default async function handler(req, res) {
  console.log("Auth request:", req.method, req.url);

  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    const ably = new Ably.Rest({ key: "ocuAGg.X5rfRw:SMriDJ2Ofcx7kmjD4UNlJMPmJ-yQxkE23DSeiJ7t7XM" });
    const tokenRequest = await ably.auth.createTokenRequest({
      clientId: "anonymous-user"
    });

    console.log("Token generated");
    res.status(200).json(tokenRequest);
  } catch (err) {
    console.error("Auth error:", err);
    res.status(500).send("Auth failed");
  }
}
