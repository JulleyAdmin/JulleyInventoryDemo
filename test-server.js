const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end('<h1>Test Server Working!</h1><p>Node.js server is accessible</p>');
});

server.listen(3001, '0.0.0.0', () => {
  console.log('Test server running on http://localhost:3001');
  console.log('Also accessible via WSL2 IP: http://172.24.106.153:3001');
});