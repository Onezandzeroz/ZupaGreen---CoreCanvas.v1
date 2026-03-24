import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';

const PORT = 3006;

async function main() {
  const app = next({ 
    dev: true, 
    hostname: 'localhost', 
    port: PORT,
    dir: process.cwd()
  });
  
  const handle = app.getRequestHandler();
  
  await app.prepare();
  
  const server = createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url!, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  });
  
  server.listen(PORT, () => {
    console.log(`Content Studio CMS running on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
