import React, { useState, useEffect } from 'react';
import { getSalesReport } from '../api';
import { BarChart3, Banknote, Receipt, ArrowUpRight, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

const SalesReports = () => {
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchReport = async () => {
        try {
            setLoading(true);
            const res = await getSalesReport();
            if (res.data.status === 'success') {
                setReport(res.data.data);
            }
        } catch (error) {
            toast.error("Error fetching sales report");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReport();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-3">
                    <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                        <TrendingUp size={28} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">Business Analytics</h2>
                        <p className="text-slate-500 text-sm font-medium">Overview of your sales performance</p>
                    </div>
                </div>
                <button className="btn-outline" onClick={fetchReport}>
                    <BarChart3 size={16} /> Refresh Data
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl p-8 border border-slate-100 animate-pulse h-40"></div>
                    <div className="bg-white rounded-2xl p-8 border border-slate-100 animate-pulse h-40"></div>
                </div>
            ) : report ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Widget 1: Transactions */}
                    <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="absolute top-0 right-0 p-6 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                            <Receipt size={120} className="text-blue-600" />
                        </div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6">
                                <Receipt size={24} />
                            </div>
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Total Transactions</p>
                            <div className="flex items-end gap-3">
                                <h3 className="text-4xl font-extrabold text-slate-800">{report.total_transactions}</h3>
                                <span className="flex items-center text-sm font-bold text-emerald-500 mb-1 bg-emerald-50 px-2 py-0.5 rounded-lg">
                                    <ArrowUpRight size={14} /> +0.0%
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Widget 2: Revenue */}
                    <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="absolute top-0 right-0 p-6 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform">
                            <Banknote size={120} className="text-emerald-600" />
                        </div>
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mb-6">
                                <Banknote size={24} />
                            </div>
                            <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Total Revenue</p>
                            <div className="flex items-end gap-3">
                                <h3 className="text-4xl font-extrabold text-slate-800">₱{Number(report.total_revenue).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits:2})}</h3>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-2xl p-10 text-center border border-slate-100 shadow-sm text-slate-500">
                    Failed to load sales data. Please try again.
                </div>
            )}
        </div>
    );
};

export default SalesReports;
