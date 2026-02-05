import express from 'express';
import { registerRoutes } from '../server/routes';
import { createServer } from 'http';
import path from 'path';
import fs from 'fs';

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const httpServer = createServer(app);

// Initialize routes
registerRoutes(httpServer, app).catch(err => {
  console.error('Failed to register routes:', err);
});

// Serve static files
// On Vercel, the build output is usually in /var/task/dist/public or similar
// We use process.cwd() to get the project root
const distPath = path.join(process.cwd(), 'dist', 'public');

app.use(express.static(distPath));

// Fallback for SPA
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ message: 'API route not found' });
  }
  
  const indexPath = path.join(distPath, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    // If the file is not found, we log the path for debugging in Vercel logs
    console.error('Index not found at:', indexPath);
    res.status(404).send('Not Found - Build directory or index.html missing');
  }
});

export default app;
