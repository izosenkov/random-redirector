// server.js
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Your list of Google Form links
const LINKS = [
  "https://forms.gle/cEcJPpZU5HvcU5t58", "https://forms.gle/g8g3Ycocys4aJpwo7", "https://forms.gle/ygUZPhnrSzY2Zk5aA",
  "https://forms.gle/bnxZh84dJkM41XUk6", "https://forms.gle/8N79KQiRnrijs2PG7", "https://forms.gle/Az4HHB7bf8XiuUtD9",
  "https://forms.gle/PfSDPjSCU3Cu6db17", "https://forms.gle/ndkdJtFPEzYPYW85A", "https://forms.gle/5j14HnNRLBFQ7KHn9",
  "https://forms.gle/Zw3MT87LRAFJgaMk6", "https://forms.gle/j5npNLa6opnKrsbq9", "https://forms.gle/7Z9u6QRR6Xzin1eU9",
  "https://forms.gle/V1sxNajmjM6G4MAZ6", "https://forms.gle/XLZEA9G9H9Hv3XUL6"
];

// optional: allow overriding via env var (comma-separated)
if (process.env.LINKS) {
  const envLinks = process.env.LINKS.split(',').map(s => s.trim()).filter(Boolean);
  if (envLinks.length) Object.assign(LINKS, envLinks);
}

// health check endpoint for App Platform
app.get('/health', (_req, res) => res.status(200).send('ok'));

// redirect root (and any other GET path) to a random link
app.get('*', (req, res) => {
  const i = Math.floor(Math.random() * LINKS.length);
  const target = LINKS[i];

  // Standard HTTP redirect (302)
  res.redirect(302, target);
  // If you prefer meta-refresh fallback for very old clients, uncomment:
  // res.status(200).send(`<meta http-equiv="refresh" content="0;url='${target}'">`);
});

app.listen(port, () => {
  console.log(`Redirector listening on port ${port}`);
});
