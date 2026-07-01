import Ably from "ably";
import { isModerated } from "../Option2/moderation";

let messages = []; // in-memory store (resets on cold start)

export default async function handler(req, res) {
  console.log("Message endpoint hit:", req.method, req.url);

  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  let body;
  try {
    body = req.body;
    if (typeof body === "string") body = JSON.parse(body);
  } catch (e) {
    console.error("Invalid JSON:", e);
    return res.status(400).send("Invalid JSON");
  }

  const { user, text } = body;
  if (!user || !text) return res.status(400).send("Missing user or text");

  const moderated = isModerated(text);
  const finalMessage = {
    user,
    text: moderated ? "This message was moderated by the auto-moderation system" : text,
    time: new Date().toISOString()
  };

  messages.push(finalMessage);

  try {
    const ably = new Ably.Rest({ key: process.env.ABLY_API_KEY });
    const channel = ably.channels.get("group-chat");
    await channel.publish("message", finalMessage);

    console.log("Message published:", finalMessage);
    res.status(200).json({ success: true, moderated });
  } catch (err) {
    console.error("Failed to publish:", err);
    res.status(500).send("Publish failed");
  }
}
