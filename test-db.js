const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',  // جربي 127.0.0.1 برضو
  database: 'project_management',  // أو project_management
  password: '123456',
  port: 5432,
});

pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Error connecting:', err.message);
  } else {
    console.log('✅ Connected successfully');
    client.query('SELECT NOW()', (err, res) => {
      console.log('Time:', res.rows[0]);
      release();
      pool.end();
    });
  }
});