const reportService = require('../services/reportService');

class ReportController {
    async getSalesReport(req, res) {
        try {
            const data = await reportService.getSalesReport();
            res.json({ status: 'success', message: 'Report generated', data });
        } catch (error) {
            res.status(500).json({ status: 'error', message: 'Internal server error' });
        }
    }
}

module.exports = new ReportController();
