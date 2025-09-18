const { Client } = require('pg');

async function testConnection() {
  const client = new Client({
    host: 'localhost',
    port: 5432,
    database: 'kasi_eats',
    user: 'postgres',
    password: 'password123',
  });

  try {
    await client.connect();
    console.log('✅ Database connection successful');

    const result = await client.query('SELECT version()');
    console.log('📊 Database version:', result.rows[0].version);

    await client.end();
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
  }
}

testConnection();