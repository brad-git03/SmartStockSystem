const saleService = require('../services/saleService');

class SaleController {
    async processSale(req, res) {
        try {
            const { product_id, quantity } = req.body;
            if (!product_id || !quantity) {
                return res.status(400).json({ status: 'error', message: 'Product ID and quantity required' });
            }

            const saleId = await saleService.processSale(req.user.user_id, product_id, quantity);
            res.status(201).json({ status: 'success', message: 'Transaction Completed Successfully!', data: { saleId } });
        } catch (error) {
            res.status(400).json({ status: 'error', message: error.message });
        }
    }
}

module.exports = new SaleController();
