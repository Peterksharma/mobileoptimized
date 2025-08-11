#!/usr/bin/env node

const { execSync, spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Mobile Performance Test...\n');

// Kill any existing process on port 3000
try {
  console.log('🔄 Stopping any existing server on port 3000...');
  execSync('lsof -ti:3000 | xargs kill -9', { stdio: 'inherit' });
  console.log('✅ Port 3000 cleared\n');
} catch (error) {
  console.log('ℹ️  No existing server found on port 3000\n');
}

// Build the project
try {
  console.log('🔨 Building the project...');
  execSync('npm run build', { stdio: 'inherit', cwd: path.join(__dirname, '../../client') });
  console.log('✅ Build completed\n');
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}

// Start the production server using spawn
console.log('🚀 Starting production server...');
const serverProcess = spawn('npm', ['start'], { 
  cwd: path.join(__dirname, '../../client'),
  stdio: 'pipe'
});

// Handle server output
serverProcess.stdout.on('data', (data) => {
  const output = data.toString();
  if (output.includes('Ready') || output.includes('started')) {
    console.log('✅ Server started and ready\n');
  }
});

serverProcess.stderr.on('data', (data) => {
  console.error('Server stderr:', data.toString());
});

// Wait for server to be ready
console.log('⏳ Waiting for server to be ready...');
setTimeout(() => {
  // Run Lighthouse mobile performance test
  try {
    console.log('📱 Running Lighthouse Mobile Performance Test...\n');
    
    const lighthouseCommand = [
      'npx lighthouse http://localhost:3000',
      '--output=json',
      '--output-path=./lighthouse-mobile-report.json',
      '--chrome-flags="--headless --no-sandbox --disable-gpu --disable-web-security --disable-features=VizDisplayCompositor"',
      '--only-categories=performance',
      '--preset=mobile',
      '--view'
    ].join(' ');
    
    execSync(lighthouseCommand, { 
      stdio: 'inherit', 
      cwd: path.join(__dirname, '../../client')
    });
    
    console.log('\n✅ Mobile Performance Test Completed!');
    console.log('📊 Report saved to: lighthouse-mobile-report.json');
    console.log('🌐 Open the report in your browser to view detailed results');
    
    // Kill the server
    try {
      serverProcess.kill('SIGTERM');
      console.log('🔄 Server stopped');
    } catch (error) {
      console.log('ℹ️  Server cleanup completed');
    }
    
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Lighthouse test failed:', error.message);
    
    // Kill the server on error
    try {
      serverProcess.kill('SIGTERM');
    } catch (cleanupError) {
      // Ignore cleanup errors
    }
    
    process.exit(1);
  }
}, 10000); // Wait 10 seconds for server to start

console.log('⏰ Server will be ready in 10 seconds...');

// Handle process termination
process.on('SIGINT', () => {
  console.log('\n🔄 Cleaning up...');
  serverProcess.kill('SIGTERM');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n🔄 Cleaning up...');
  serverProcess.kill('SIGTERM');
  process.exit(0);
});
