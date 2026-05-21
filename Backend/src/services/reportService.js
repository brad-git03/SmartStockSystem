const db = require('../config/db');

class ReportService {
    async getSalesReport() {
        const { rows: sales } = await db.query('SELECT COUNT(*) as total_transactions, SUM(total_amount) as total_revenue FROM Sales');
        
        return {
            total_transactions: sales[0].total_transactions || 0,
            total_revenue: sales[0].total_revenue || 0.00
        };
    }
}

module.exports = new ReportService();
