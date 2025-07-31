const { spawn } = require('child_process');

console.log('Starting Next.js development server...');

const env = {
  ...process.env,
  HOST: '0.0.0.0',
  PORT: '3000',
  NODE_ENV: 'development'
};

const next = spawn('npx', ['next', 'dev', '-H', '0.0.0.0', '-p', '3000'], {
  env,
  stdio: 'inherit',
  shell: true
});

next.on('error', (err) => {
  console.error('Failed to start server:', err);
});

next.on('exit', (code) => {
  console.log(`Server exited with code ${code}`);
});
EOF < /dev/null
