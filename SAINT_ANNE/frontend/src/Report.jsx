import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router";
import { useReactToPrint } from "react-to-print";

export function Report(){
    const [reportData, setReportData]=useState([]);
    const [filters, setFilters] = useState({
        startDate: "",
        endDate: "",
        month: ""
    });
    const reportRef = useRef(null);

    const handlePrint = useReactToPrint({
        contentRef: reportRef,
        documentTitle: "Stock Report"
    });

    const fetchReport = (params = {}) => {
        axios.get("http://localhost:8895/api/report", { params })
        .then((res)=>{
            setReportData(res.data);
        })
        .catch((error)=>{
            console.log("Failed to fetch report data", error);
        });
    };

    useEffect(()=>{
        fetchReport();
    },[]);

    const inputHandler = (e) => {
        const { name, value } = e.target;
        setFilters((prev) => ({ ...prev, [name]: value }));
    };

    const generateReport = (e) => {
        e.preventDefault();
        const params = filters.month
            ? { month: filters.month }
            : {
                startDate: filters.startDate,
                endDate: filters.endDate
            };

        fetchReport(params);
    };

    const clearFilters = () => {
        setFilters({ startDate: "", endDate: "", month: "" });
        fetchReport();
    };

    const formatMoney = (value) => `${Number(value || 0).toLocaleString()} Frw`;
    
    return(
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-500 p-4">
          <form onSubmit={generateReport} className="w-full max-w-7xl bg-gray-50 rounded shadow p-4 mb-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                <div>
                    <label className="font-medium mb-1 block">Start Date</label>
                    <input
                        type="date"
                        name="startDate"
                        value={filters.startDate}
                        onChange={inputHandler}
                        disabled={Boolean(filters.month)}
                        className="w-full p-2 outline-1 outline-green-500 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded disabled:bg-gray-200"
                    />
                </div>
                <div>
                    <label className="font-medium mb-1 block">End Date</label>
                    <input
                        type="date"
                        name="endDate"
                        value={filters.endDate}
                        onChange={inputHandler}
                        disabled={Boolean(filters.month)}
                        className="w-full p-2 outline-1 outline-green-500 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded disabled:bg-gray-200"
                    />
                </div>
                <div>
                    <label className="font-medium mb-1 block">Monthly Report</label>
                    <input
                        type="month"
                        name="month"
                        value={filters.month}
                        onChange={inputHandler}
                        className="w-full p-2 outline-1 outline-green-500 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"
                    />
                </div>
                <div className="flex gap-2">
                    <button type="submit" className="w-full p-2 bg-green-600 hover:bg-green-700 text-white font-medium rounded cursor-pointer">
                        Generate
                    </button>
                    <button type="button" onClick={clearFilters} className="w-full p-2 bg-gray-600 hover:bg-gray-700 text-white font-medium rounded cursor-pointer">
                        Clear
                    </button>
                </div>
            </div>
          </form>
          <div className="w-full max-w-7xl bg-gray-50 rounded overflow-hidden shadow">
           <div ref={reportRef} className="bg-white p-4">
            <div className="mb-4 text-center">
                <h1 className="text-2xl font-bold text-green-700">Stock Report</h1>
                <p className="text-sm text-gray-600">Stock in, stock out and product value summary</p>
            </div>
            <div className="overflow-x-auto">
             <table className="w-full border border-collapse text-sm">
               <thead className="bg-green-600 text-white">
                  <tr>
                      <th className="p-2 border">No</th>
                      <th className="p-2 border">Product Id</th>
                      <th className="p-2 border">Product Name</th>
                      <th className="p-2 border">Stock-In Date</th>
                      <th className="p-2 border">Stock-Out Date</th>
                      <th className="p-2 border">Qty In</th>
                      <th className="p-2 border">Unit Price</th>
                      <th className="p-2 border">Qty Out</th>
                      <th className="p-2 border">Total</th>
                      <th className="p-2 border">Decision</th>
                  </tr>
               </thead>
               <tbody>
                  {reportData.length === 0 ? (
                   <tr>
                    <td colSpan={10} className="p-4 border text-center text-gray-500">
                        No report data found
                    </td>
                   </tr>
                  ) : (
                   reportData.map((item, idx)=>(
                    <tr key={item._id} className="hover:bg-blue-100">
                       <td className="p-2 border text-center font-medium">{idx + 1}</td>
                       <td className="p-2 border">{item.ProductId}</td>
                       <td className="p-2 border">{item.ProductName}</td>
                       <td className="p-2 border">{item.StockInDate}</td>
                       <td className="p-2 border">{item.StockOutDate}</td>
                       <td className="p-2 border text-center">{item.QuantityIn}</td>
                       <td className="p-2 border text-center">{item.UnitPrice} Frw</td>
                       <td className="p-2 border text-center">{item.QuantityOut}</td>
                       <td className="p-2 border text-center">{formatMoney(item.Total)}</td>
                       <td className={`p-2 border text-center font-semibold ${
                        item.Decision === "Profit" ? "text-green-700" : "text-red-600"
                       }`}>
                        {item.Decision}
                       </td>
                    </tr> 
                   ))
                  )}
               </tbody>
             </table>
            </div>
           </div>
          </div>
          <div className="w-full max-w-7xl flex justify-between gap-2 mt-4">
          <Link to="/" className="font-medium text-blue-100 bg-blue-500 p-2 rounded">Home</Link>
          <button
            type="button"
            onClick={handlePrint}
            className="font-medium text-white bg-green-600 hover:bg-green-700 cursor-pointer p-2 rounded"
          >
            Print Report
          </button>
          </div>
        </div>
    )
}
