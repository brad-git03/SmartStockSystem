const fs = require('fs');
const path = require('path');
const db = require('../config/db');

async function initializeDB() {
    try {
        console.log('Reading init.sql...');
        const sqlPath = path.join(__dirname, '../../..', 'database', 'init.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');

        console.log('Connecting to database and executing script...');
        // PostgreSQL can execute multiple statements in a single query string
        await db.query(sql);
        
        console.log('Database successfully initialized!');
        process.exit(0);
    } catch (error) {
        console.error('Error initializing database:', error);
        process.exit(1);
    }
}

initializeDB();
