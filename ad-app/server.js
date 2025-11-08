const express = require('express');
const path = require('path');
const compression = require('compression');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet({
  contentSecurityPolicy: false,
}));
app.use(compression());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/blog', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'blog.html'));
});

app.get('/tools', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'tools.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/privacy', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'privacy.html'));
});

app.get('/api/stats', (req, res) => {
  res.json({
    pageViews: Math.floor(Math.random() * 10000),
    adImpressions: Math.floor(Math.random() * 50000),
    revenue: (Math.random() * 500).toFixed(2)
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Ad Revenue Web App running on http://localhost:${PORT}`);
  console.log(`📊 Ready to monetize with ads!`);
});
