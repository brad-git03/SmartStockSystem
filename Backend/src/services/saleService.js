const db = require('../config/db');

class SaleService {
    async processSale(userId, productId, quantity) {
        const client = await db.getClient();
        try {
            await client.query('BEGIN');

            const { rows: productRows } = await client.query('SELECT price, stock FROM Products WHERE id = $1 FOR UPDATE', [productId]);
            if (productRows.length === 0) throw new Error('Product not found');
            
            const product = productRows[0];
            if (product.stock < quantity) throw new Error('Insufficient stock');

            const totalAmount = product.price * quantity;

            // Update product stock
            await client.query('UPDATE Products SET stock = stock - $1 WHERE id = $2', [quantity, productId]);

            // Create Sale record
            const { rows: saleResult } = await client.query(
                'INSERT INTO Sales (user_id, total_amount) VALUES ($1, $2) RETURNING id',
                [userId, totalAmount]
            );
            const saleId = saleResult[0].id;

            // Create SalesDetails record
            await client.query(
                'INSERT INTO SalesDetails (sale_id, product_id, quantity, price_at_time) VALUES ($1, $2, $3, $4)',
                [saleId, productId, quantity, product.price]
            );

            // Create InventoryLog
            await client.query(
                'INSERT INTO InventoryLogs (product_id, user_id, action, quantity_changed) VALUES ($1, $2, $3, $4)',
                [productId, userId, 'SUBTRACT', quantity]
            );

            // Check low stock
            const newStock = product.stock - quantity;
            if (newStock < 10) {
                await client.query(
                    'INSERT INTO Notifications (message) VALUES ($1)',
                    [`Low stock alert: Product ID ${productId} dropped to ${newStock}`]
                );
            }

            await client.query('COMMIT');
            return saleId;
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    }
}

module.exports = new SaleService();
