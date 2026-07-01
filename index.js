const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const { detectProfanity, normalizeBasic } = require("./profanity_nfa");

const app = express();
app.use(cors());
app.use(express.json());

// Simple in-memory store
let messages = [];

// HTTP logging
app.use((req, res, next) => {
  console.log(`[HTTP] ${req.method} ${req.url}`);
  next();
});

// Health check
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Create server
const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});


io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send previous messages
  socket.emit("previousMessages", messages);

  socket.on("chatMessage", (msg) => {
    console.log("Raw message:", msg);

    // 1️ Normalize
    const normalized = normalizeBasic(msg.text);
    console.log("[NORM]", normalized);

    // 2️ Run NFA
    const matches = detectProfanity(normalized, { log: true });

    // 3️ Safety classification (DO NOT overwrite text)
    const isUnsafe = matches.length > 0;

    const msgWithTime = {
      user: msg.user,
      text: msg.text,                 // always keep original text
      safety: isUnsafe ? "not_safe" : "safe",
      moderated: isUnsafe,            // optional: keep for compatibility
      time: new Date().toISOString()
    };

    // 54 Store & broadcast
    messages.push(msgWithTime);
    io.emit("chatMessage", msgWithTime);

    console.log("Broadcasted:", msgWithTime);
  });

  socket.on("clearMessages", () => {
    console.log("Messages cleared by", socket.id);
    messages = [];
    io.emit("messagesCleared");
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
