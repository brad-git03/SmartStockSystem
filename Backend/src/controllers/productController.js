const productService = require('../services/productService');

class ProductController {
    async addProduct(req, res) {
        try {
            const { name, barcode, price, stock } = req.body;
            if (!name || !barcode || !price || stock === undefined) {
                return res.status(400).json({ status: 'error', message: 'Missing product data' });
            }

            const id = await productService.addProduct(name, barcode, price, stock, req.user.user_id);
            res.status(201).json({ status: 'success', message: 'Product added successfully', data: { id } });
        } catch (error) {
            if (error.code === '23505') {
                return res.status(409).json({ status: 'error', message: 'Barcode already exists' });
            }
            res.status(500).json({ status: 'error', message: 'Internal server error' });
        }
    }

    async getProducts(req, res) {
        try {
            const products = await productService.getProducts();
            res.json({ status: 'success', data: products });
        } catch (error) {
            res.status(500).json({ status: 'error', message: 'Internal server error' });
        }
    }

    async deleteProduct(req, res) {
        try {
            await productService.deleteProduct(req.params.id);
            res.json({ status: 'success', message: 'Product deleted successfully' });
        } catch (error) {
            res.status(404).json({ status: 'error', message: error.message });
        }
    }

    async updateStock(req, res) {
        try {
            const { stock } = req.body;
            await productService.updateStock(req.params.id, stock, req.user.user_id);
            res.json({ status: 'success', message: 'Stock updated successfully' });
        } catch (error) {
            res.status(400).json({ status: 'error', message: error.message });
        }
    }
}

module.exports = new ProductController();
