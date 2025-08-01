const db = require('../config/db');

exports.sendMessage = async (req, res) => {
  const { message } = req.body;
  const userId = req.user.id;

  if (!message || message.trim() === "") {
    return res.status(400).json({ message: "Message cannot be empty" });
  }

  try {
    const [result] = await db.execute(
      'INSERT INTO messages (userId, message) VALUES (?, ?)',
      [userId, message]
    );
    res.status(201).json({ message: 'Message sent successfully' });
  } catch (err) {
    console.error('Error saving message:', err);
    res.status(500).json({ message: 'Failed to send message' });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT m.id, m.message, m.userId, u.name AS senderName, m.created_at
      FROM messages m
      JOIN users u ON m.userId = u.id
      ORDER BY m.created_at ASC
    `);
    res.status(200).json(rows);
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ message: 'Failed to load messages' });
  }
};
