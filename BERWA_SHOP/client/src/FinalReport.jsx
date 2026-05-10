import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useReactToPrint } from 'react-to-print';
import { Link } from 'react-router-dom';

const FinalReport = () => {
    const contentRef = useRef(null);
    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: "Berwa_Shop_Inventory_Report",
    });

    const [reportData, setReportData] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // --- Date Filter State ---
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const [prodRes, inRes, outRes] = await Promise.all([
                    axios.get("http://localhost:8080/api/getProducts"),
                    axios.get("http://localhost:8080/api/getAllProductIn"),
                    axios.get("http://localhost:8080/api/getAllProductOut"),
                ]);

                const products = prodRes.data || [];
                const productIns = inRes.data || [];
                const productOuts = outRes.data || [];

                const combinedData = products.map((product) => {
                    const incoming = productIns.find(i => String(i.ProductCode) === String(product._id));
                    const outgoing = productOuts.find(o => String(o.ProductCode) === String(product._id));

                    return {
                        ...product,
                        _in: incoming,
                        _out: outgoing
                    };
                });

                setReportData(combinedData);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching inventory report:", error);
                setLoading(false);
            }
        };
        fetchReport();
    }, []);

    // --- Filtering Logic ---
    // This works just like your PHP "WHERE Order_Date BETWEEN..."
    const filteredData = reportData.filter((item) => {
        if (!fromDate || !toDate) return true; // Show all if dates aren't picked

        const itemDate = new Date(item._in?.Date || item._out?.Date);
        const start = new Date(fromDate);
        const end = new Date(toDate);

        return itemDate >= start && itemDate <= end;
    });

    const formatDate = (dateVal) => {
        if (!dateVal) return "N/A";
        const d = new Date(dateVal);
        return isNaN(d.getTime()) ? "N/A" : d.toLocaleDateString();
    };

    if (loading) return <div className='text-center mt-20 text-white'>Loading...</div>;

    return (
        <div className='min-h-screen p-6 bg-gray-100'>
            <div className='max-w-6xl mx-auto bg-white shadow-xl rounded-lg p-8'>
                
                {/* --- Date Filter Form (Like your PHP Form) --- */}
                <div className='flex flex-wrap gap-4 items-center justify-center mt-8 mb-8 bg-slate-100 p-4 rounded-lg border-2 border-indigo-200'>
                    <div>
                        <label className='block text-sm font-bold text-gray-700'>From:</label>
                        <input 
                            type="datetime-local" 
                            className='border-2 border-gray-300 p-2 rounded-md'
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className='block text-sm font-bold text-gray-700'>To:</label>
                        <input 
                            type="datetime-local" 
                            className='border-2 border-gray-300 p-2 rounded-md'
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                        />
                    </div>
                    <div className='pt-5 flex gap-2'>
                        <button onClick={handlePrint} className='bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700'>
                            Print Report
                        </button>
                        <Link to='/' className='bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600'>
                            Back
                        </Link>
                    </div>
                </div>

                {/* --- Table Section --- */}
                <div ref={contentRef} className='p-4'>
                    <h2 className='text-2xl font-bold text-center mb-4 uppercase'>BERWA - Inventory Final Report</h2>
                    <table className='min-w-full border'>
                        <thead>
                            <tr className='bg-slate-800 text-white text-xs'>
                                <th className='p-2 border'>No</th>
                                <th className='p-2 border'>Product</th>
                                <th className='p-2 border bg-blue-800'>In Qty</th>
                                <th className='p-2 border bg-blue-800'>In Price</th>
                                <th className='p-2 border bg-blue-800'>In Date</th>
                                <th className='p-2 border bg-emerald-800'>Out Qty</th>
                                <th className='p-2 border bg-emerald-800'>Out Date</th>
                                <th className='p-2 border bg-emerald-800'>Out Price</th>
                                <th className='p-2 border'>Total</th>
                                <th className='p-2 border'>Decision</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((item, index) => {
                                const total = (item._in?.Quantity || 0) * (item._in?.UniquePrice || 0);
                                return (
                                    <tr key={item._id} className='text-center text-sm border-b hover:bg-gray-50'>
                                        <td className='p-2 border'>{index + 1}</td>
                                        <td className='p-2 border font-bold'>{item.ProductName}</td>
                                        <td className='p-2 border text-blue-700 font-bold'>{item._in?.Quantity || 0}</td>
                                        <td className='p-2 border'>{item._in?.UniquePrice || 0} Frw</td>
                                        <td className='p-2 border text-emerald-700 font-bold'>{item._in?.Date || 0}</td>
                                        <td className='p-2 border'>{item._out?.Quantity || 0}</td>
                                        <td className='p-2 border'>{item._out?.Date || 0}</td>
                                        <td className='p-2 border'>{item._out?.UniquePrice || 0} Frw</td>
                                        <td className='p-2 border font-bold'>{total} Frw</td>
                                        <td className='p-2 border font-bold'>
                                            {item._out?.UniquePrice > item._in?.UniquePrice ? 
                                                <span className='text-emerald-600'>Profit</span> : 
                                                <span className='text-red-600'>Loss</span>
                                            }
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default FinalReport;