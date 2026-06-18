import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { config } from './config.js';
import { authRouter } from './routes/auth.js';
import { usersRouter } from './routes/users.js';
import { storesRouter } from './routes/stores.js';
import { ratingsRouter } from './routes/ratings.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendRoot = path.resolve(__dirname, '../../frontend');
const frontendDist = path.resolve(__dirname, '../dist');
const frontendIndex = path.join(frontendRoot, 'index.html');

async function bootstrap() {
  const app = express();
  const isProduction = process.env.NODE_ENV === 'production';

  app.use(helmet());
  app.use(cors({ origin: config.clientOrigin, credentials: true }));
  app.use(express.json());
  app.use(cookieParser());
  app.use(morgan('dev'));
  app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));

  app.get('/health', (_, res) => {
    res.json({ status: 'ok' });
  });

  app.use('/api/auth', authRouter);
  app.use('/api/users', usersRouter);
  app.use('/api/stores', storesRouter);
  app.use('/api/ratings', ratingsRouter);

  if (!isProduction) {
    const vite = await createViteServer({
      root: frontendRoot,
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    app.use(async (req, res, next) => {
      try {
        const template = await fs.readFile(frontendIndex, 'utf-8');
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (error) {
        next(error);
      }
    });
  } else {
    app.use(express.static(frontendDist));
    app.use(async (_req, res, next) => {
      try {
        res.sendFile(path.join(frontendDist, 'index.html'));
      } catch (error) {
        next(error);
      }
    });
  }

  app.use((err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).json({ message: err.message || 'Internal Server Error' });
  });

  app.listen(config.port, () => {
    console.log(`Full stack app running on port ${config.port}`);
  });
}

bootstrap();
