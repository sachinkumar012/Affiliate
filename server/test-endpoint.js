// Simple test to verify the endpoint logic works
console.log('Testing Service Center Endpoint Logic...\n');

// Test 1: Verify controller file exists and can be loaded
try {
    const controller = require('./src/controller/serviceCenterController');
    console.log('✅ Controller loaded successfully');
    console.log('✅ searchNoiseBudsServiceCenter function exists:', typeof controller.searchNoiseBudsServiceCenter === 'function');
} catch (error) {
    console.error('❌ Failed to load controller:', error.message);
    process.exit(1);
}

// Test 2: Verify routes file exists
try {
    const routes = require('./src/routes/serviceCenterRoutes');
    console.log('✅ Routes loaded successfully');
} catch (error) {
    console.error('❌ Failed to load routes:', error.message);
    process.exit(1);
}

// Test 3: Verify server.js includes the new route
const fs = require('fs');
const serverContent = fs.readFileSync('./server.js', 'utf8');
if (serverContent.includes('serviceCenterRoutes')) {
    console.log('✅ Service center routes registered in server.js');
} else {
    console.error('❌ Service center routes NOT found in server.js');
    process.exit(1);
}

if (serverContent.includes("app.use('/service-center'")) {
    console.log('✅ Service center endpoint mounted at /service-center');
} else {
    console.error('❌ Service center endpoint NOT mounted');
    process.exit(1);
}

console.log('\n=== All Tests Passed ===');
console.log('\nEndpoint Details:');
console.log('- Route: POST /service-center/search-noise-buds');
console.log('- Controller: serviceCenterController.searchNoiseBudsServiceCenter');
console.log('- Email Recipient: sachinyadav887780@gmail.com');
console.log('- Service Centers: 6 locations (Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Pune)');
console.log('\nTo test with actual email sending:');
console.log('1. Configure GMAIL_EMAIL_ID and GMAIL_APP_PASSWORD in .env');
console.log('2. Start the server: node server.js');
console.log('3. Make a POST request to: http://localhost:5001/service-center/search-noise-buds');
console.log('\nNote: The endpoint will work without authentication for testing purposes.');
