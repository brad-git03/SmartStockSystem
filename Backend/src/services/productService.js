const db = require('../config/db');

class ProductService {
    async addProduct(name, barcode, price, stock, userId) {
        const client = await db.getClient();
        try {
            await client.query('BEGIN');

            const { rows } = await client.query(
                'INSERT INTO Products (name, barcode, price, stock) VALUES ($1, $2, $3, $4) RETURNING id',
                [name, barcode, price, stock]
            );
            const productId = rows[0].id;

            await client.query(
                'INSERT INTO InventoryLogs (product_id, user_id, action, quantity_changed) VALUES ($1, $2, $3, $4)',
                [productId, userId, 'ADD', stock]
            );

            await client.query('COMMIT');
            return productId;
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    }

    async getProducts() {
        const { rows } = await db.query('SELECT * FROM Products ORDER BY created_at DESC');
        return rows;
    }

    async deleteProduct(id) {
        const { rowCount } = await db.query('DELETE FROM Products WHERE id = $1', [id]);
        if (rowCount === 0) throw new Error('Product not found');
        return true;
    }

    async updateStock(id, newStock, userId) {
        const client = await db.getClient();
        try {
            await client.query('BEGIN');

            const { rows: product } = await client.query('SELECT stock FROM Products WHERE id = $1', [id]);
            if (product.length === 0) throw new Error('Product not found');

            const diff = newStock - product[0].stock;
            const action = diff >= 0 ? 'ADD' : 'SUBTRACT';

            await client.query('UPDATE Products SET stock = $1 WHERE id = $2', [newStock, id]);
            
            if (diff !== 0) {
                await client.query(
                    'INSERT INTO InventoryLogs (product_id, user_id, action, quantity_changed) VALUES ($1, $2, $3, $4)',
                    [id, userId, action, Math.abs(diff)]
                );
            }

            // Check low stock
            if (newStock < 10) {
                await client.query(
                    'INSERT INTO Notifications (message) VALUES ($1)',
                    [`Low stock alert for product ID ${id}. Current stock: ${newStock}`]
                );
            }

            await client.query('COMMIT');
            return true;
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    }
}

module.exports = new ProductService();
