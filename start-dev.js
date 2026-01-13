// Development startup script
console.log('🚀 Starting GenCreative AI Platform...\n');

console.log('📋 Setup Instructions:');
console.log('='.repeat(50));
console.log('\n1. MongoDB Setup (Choose one option):');
console.log('   Option A: Install MongoDB locally');
console.log('   - Download: https://www.mongodb.com/try/download/community');
console.log('   - Or use MongoDB Atlas (free cloud): https://www.mongodb.com/cloud/atlas');
console.log('\n   Option B: Use MongoDB Atlas (Recommended)');
console.log('   - Sign up at: https://www.mongodb.com/cloud/atlas');
console.log('   - Create a free cluster');
console.log('   - Get connection string');
console.log('   - Update MONGODB_URI in .env file');
console.log('\n2. Start Backend:');
console.log('   npm run server');
console.log('\n3. Start Frontend (in new terminal):');
console.log('   cd client');
console.log('   npm run dev');
console.log('\n4. Access Application:');
console.log('   Frontend: http://localhost:5173');
console.log('   Backend:  http://localhost:5000');
console.log('\n' + '='.repeat(50));
console.log('\n✨ For now, starting frontend only...\n');

// Start frontend
const { spawn } = require('child_process');
const frontend = spawn('npm', ['run', 'dev'], {
  cwd: './client',
  shell: true,
  stdio: 'inherit'
});

frontend.on('error', (error) => {
  console.error('Error starting frontend:', error);
});

console.log('✅ Frontend starting on http://localhost:5173');
console.log('⚠️  Note: Backend requires MongoDB to be running');
