const express = require('express');
const aiRoutes = require('./routes/ai.routes');
const cors = require('cors');
const app = express()
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => {
    const code = req.query.code;
  res.json({ reply: `You said: ${code}` });
})
app.use('/api/ai', aiRoutes);
module.exports = app;