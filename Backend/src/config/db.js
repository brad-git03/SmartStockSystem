const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'admin',
    database: process.env.DB_NAME || 'smartstock_db',
    port: 5432,
    max: 10,
    idleTimeoutMillis: 30000
});

module.exports = {
    query: (text, params) => pool.query(text, params),
    getClient: () => pool.connect() // For transactions
};
