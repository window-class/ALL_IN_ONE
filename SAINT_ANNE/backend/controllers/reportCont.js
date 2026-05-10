import Product from '../models/Products.js';
import StockIn from '../models/StockIn.js';
import StockOut from '../models/StockOut.js';

export const getReport = async (req, res) => {
    try {
        const { startDate, endDate, month } = req.query;
        const products = await Product.find();
        const stockIns = await StockIn.find();
        const stockOuts = await StockOut.find();

        const numberValue = (value) => Number(value) || 0;
        const joinDates = (records) => records.map((record) => record.Date).join(", ") || "-";
        const filterStart = month ? `${month}-01` : startDate;
        const filterEnd = month ? `${month}-31` : endDate;
        const hasDateFilter = Boolean(filterStart || filterEnd);
        const isInDateRange = (record) => {
            if (filterStart && record.Date < filterStart) return false;
            if (filterEnd && record.Date > filterEnd) return false;
            return true;
        };

        const report = products.map(product => {
            const stockIn = stockIns.filter(
                stock => stock.ProductId.toString() === product._id.toString() && isInDateRange(stock)
            );
            const stockOut = stockOuts.filter(
                stock => stock.ProductId.toString() === product._id.toString() && isInDateRange(stock)
            );
            const quantityIn = stockIn.reduce((total, stock) => total + numberValue(stock.Quantity), 0);
            const quantityOut = stockOut.reduce((total, stock) => total + numberValue(stock.Quantity), 0);
            const total = stockIn.reduce(
                (sum, stock) => sum + numberValue(stock.Quantity) * numberValue(stock.UnitPrice),
                0
            );
            const unitPrices = [...new Set(stockIn.map((stock) => stock.UnitPrice))].join(", ") || "-";

            return {
                _id: product._id,
                ProductId: product.ProductId,
                ProductName: product.ProductName,
                StockInDate: joinDates(stockIn),
                StockOutDate: joinDates(stockOut),
                QuantityIn: quantityIn,
                UnitPrice: unitPrices,
                QuantityOut: quantityOut,
                Total: total,
                Decision: quantityOut <= quantityIn ? "Profit" : "Loss"
            };
        }).filter((item) => !hasDateFilter || item.QuantityIn > 0 || item.QuantityOut > 0);
        res.json(report);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
