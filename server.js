const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Serve media files from media directory with cache headers
app.use('/media', express.static(path.join(__dirname, 'public', 'media'), {
  maxAge: '7d',
  etag: true
}));

// CV download route
app.get('/download-cv', (req, res) => {
  const cvPath = path.join(__dirname, 'public', 'media', 'CV_TranHongSon.pdf');
  res.download(cvPath, 'CV_TranHongSon_MarketingManager.pdf', (err) => {
    if (err) {
      // If PDF not found, serve the HTML version
      res.redirect('/');
    }
  });
});

// All routes serve index.html (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio running at http://localhost:${PORT}`);
});

module.exports = app;
