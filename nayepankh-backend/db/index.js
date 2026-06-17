const { Pool } = require('pg');
require('dotenv').config();

// Parse DATABASE_URL and handle special characters
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.error('❌ DATABASE_URL not found in .env file!');
  process.exit(1);
}

// For NeonDB, we need specific SSL settings
const pool = new Pool({
  connectionString: databaseUrl,
  ssl: {
    rejectUnauthorized: false, // Required for NeonDB
    // Some NeonDB instances need these:
    sslmode: 'require'
  },
  // Connection timeout
  connectionTimeoutMillis: 5000,
  // Idle timeout
  idleTimeoutMillis: 30000,
});

// Test connection with better error logging
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Database connection error:');
    console.error('   Message:', err.message);
    console.error('   Code:', err.code);
    console.error('   Detail:', err.detail || 'No additional details');
    console.error('💡 Make sure your DATABASE_URL is correct in .env');
    console.error('💡 Format: postgresql://username:password@host/database');
    console.error('💡 Check if password contains special characters that need URL encoding');
    return;
  }
  
  console.log('✅ NeonDB connected successfully');
  
  // Test query to verify connection
  client.query('SELECT NOW()', (err, result) => {
    if (err) {
      console.error('❌ Test query failed:', err.message);
    } else {
      console.log('✅ Database time:', result.rows[0].now);
    }
    release();
  });
});

// Export query function
module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};