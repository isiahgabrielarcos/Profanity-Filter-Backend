const express = require('express');
const cors = require('cors');
const Ably = require('ably');

const app = express();
app.use(cors());
app.use(express.json());

// ---------- Ably ----------
// Direct key for now (prototype)
const ably = new Ably.Rest({ key: "ocuAGg.X5rfRw:SMriDJ2Ofcx7kmjD4UNlJMPmJ-yQxkE23DSeiJ7t7XM" });
const channel = ably.channels.get('group-chat');

// ---------- In-memory store ----------
let messages = [];

// ---------- Thompson NFA moderation ----------
function isModerated(text) {
  const lower = text.toLowerCase();
  return lower.includes('bad'); // placeholder
}

// ---------- Logging middleware ----------
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - ${req.ip}`);
  next();
});

// ---------- Endpoints ----------

// Health check
app.get('/', (req, res) => res.send('Backend running ✅'));

// Get all messages
app.get('/messages', (req, res) => {
  console.log('Fetching messages:', messages.length, 'stored messages');
  res.json(messages);
});

// Publish message
app.post('/message', async (req, res) => {
  try {
    const { user, text } = req.body;
    if (!user || !text) return res.status(400).send('Missing user or text');

    const moderated = isModerated(text);
    const finalMessage = {
      user,
      text: moderated ? "This message was moderated by the auto-moderation system" : text,
      time: new Date().toISOString()
    };

    messages.push(finalMessage);

    await channel.publish('message', finalMessage);
    console.log('📤 Published message:', finalMessage);

    res.json({ success: true, moderated });
  } catch (err) {
    console.error('Publish error:', err);
    res.status(500).send('Publish failed');
  }
});

// Clear all messages
app.post('/clear', async (req, res) => {
  messages = [];
  try {
    await channel.publish('clear', { info: 'All messages cleared' });
    console.log('🧹 Cleared all messages');
    res.json({ success: true });
  } catch (err) {
    console.error('Clear error:', err);
    res.status(500).send('Clear failed');
  }
});

// ---------- Start server ----------
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
