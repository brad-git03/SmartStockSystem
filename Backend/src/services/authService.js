const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

class AuthService {
    async login(username, password) {
        const { rows } = await db.query('SELECT * FROM Users WHERE username = $1', [username]);
        if (rows.length === 0) throw new Error('Invalid username or password');

        const user = rows[0];
        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) throw new Error('Invalid username or password');

        const token = jwt.sign(
            { user_id: user.id, username: user.username, role: user.role },
            process.env.JWT_SECRET || 'fallback_secret',
            { expiresIn: '12h' }
        );

        return {
            token,
            user: { id: user.id, username: user.username, role: user.role }
        };
    }

    async registerUser(username, password, role) {
        const passwordHash = await bcrypt.hash(password, 10);
        const { rows } = await db.query(
            'INSERT INTO Users (username, password_hash, role) VALUES ($1, $2, $3) RETURNING id',
            [username, passwordHash, role]
        );
        return rows[0].id;
    }

    async getUsers() {
        const { rows } = await db.query('SELECT id, username, role, created_at FROM Users');
        return rows;
    }

    async deleteUser(id) {
        const { rowCount } = await db.query('DELETE FROM Users WHERE id = $1', [id]);
        if (rowCount === 0) throw new Error('User not found');
        return true;
    }
}

module.exports = new AuthService();
