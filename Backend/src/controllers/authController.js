const authService = require('../services/authService');

class AuthController {
    async login(req, res) {
        try {
            const { username, password } = req.body;
            if (!username || !password) {
                return res.status(400).json({ status: 'error', message: 'Username and password required' });
            }
            
            const data = await authService.login(username, password);
            res.json({ status: 'success', message: 'Login successful', data });
        } catch (error) {
            res.status(401).json({ status: 'error', message: error.message });
        }
    }

    async registerUser(req, res) {
        try {
            const { username, password, role } = req.body;
            if (!username || !password) {
                return res.status(400).json({ status: 'error', message: 'Username and password required' });
            }

            const id = await authService.registerUser(username, password, role || 'Staff');
            res.status(201).json({ status: 'success', message: 'User created successfully', data: { id } });
        } catch (error) {
            if (error.code === '23505') {
                return res.status(409).json({ status: 'error', message: 'Username already exists' });
            }
            res.status(500).json({ status: 'error', message: 'Internal server error' });
        }
    }

    async getUsers(req, res) {
        try {
            const users = await authService.getUsers();
            res.json({ status: 'success', data: users });
        } catch (error) {
            res.status(500).json({ status: 'error', message: 'Internal server error' });
        }
    }

    async deleteUser(req, res) {
        try {
            await authService.deleteUser(req.params.id);
            res.json({ status: 'success', message: 'User deleted successfully' });
        } catch (error) {
            res.status(404).json({ status: 'error', message: error.message });
        }
    }
}

module.exports = new AuthController();
