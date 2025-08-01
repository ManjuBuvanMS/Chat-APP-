const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const userRoutes = require('./routes/userRoutes');
const messageRoutes = require('./routes/messageRoutes');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Serve static files from frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ✅ API routes
app.use('/api/users', userRoutes);
app.use('/api/messages', messageRoutes);

// ✅ Default route: serve signup page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'signup.html'));
});

// ✅ Catch-all route for unmatched static files (like login.html, chat.html)
app.get('/:page', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', req.params.page));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`🔗 http://localhost:${PORT}/login.html`);
});
