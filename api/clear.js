import Ably from "ably";
import { messages } from "./message";

export default async function handler(req, res) {
  console.log("Clear endpoint hit:", req.method, req.url);

  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).send("Method Not Allowed");

  messages.length = 0; // clear in-memory messages

  try {
    const ably = new Ably.Rest({ key: process.env.ABLY_API_KEY });
    const channel = ably.channels.get("group-chat");
    await channel.publish("clear", { info: "All messages cleared" });

    console.log("All messages cleared");
    res.status(200).json({ success: true });
  } catch (err) {
    console.error("Failed to clear messages:", err);
    res.status(500).send("Clear failed");
  }
}
