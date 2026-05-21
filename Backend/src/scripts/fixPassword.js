const bcrypt = require('bcrypt');
const db = require('../config/db');

async function fixAdminPassword() {
    try {
        console.log('Generating actual bcrypt hash for "admin123"...');
        const hash = await bcrypt.hash('admin123', 10);
        
        console.log('Updating database...');
        await db.query('UPDATE Users SET password_hash = $1 WHERE username = $2', [hash, 'admin']);
        
        console.log('Password fixed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error fixing password:', error);
        process.exit(1);
    }
}

fixAdminPassword();
