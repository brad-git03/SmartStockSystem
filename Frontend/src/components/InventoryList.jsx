import React, { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../api';
import { Trash2, AlertCircle, RefreshCw, Layers, Search, Barcode } from 'lucide-react';
import toast from 'react-hot-toast';

const InventoryList = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchProducts = async () => {
        setIsLoading(true);
        try {
            const res = await getProducts();
            setProducts(res.data.data);
        } catch (error) {
            toast.error("Error fetching products from server.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if(window.confirm("Are you sure you want to delete this product?")) {
            try {
                await deleteProduct(id);
                toast.success("Product deleted successfully.");
                fetchProducts();
            } catch (error) {
                toast.error("Failed to delete product.");
            }
        }
    };

    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.barcode.includes(searchTerm)
    );

    return (
        <div className="card-modern flex flex-col h-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-600">
                        <Layers size={24} strokeWidth={2.5} />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Current Inventory</h2>
                        <p className="text-sm text-slate-500 font-medium">Manage stock levels and track items</p>
                    </div>
                </div>
                
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={16} className="text-slate-400" />
                        </div>
                        <input 
                            type="text" 
                            className="input-field pl-9 py-2 text-sm" 
                            placeholder="Search name or barcode..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button 
                        onClick={fetchProducts} 
                        className="btn-outline px-3 py-2"
                        title="Refresh Data"
                    >
                        <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
                    </button>
                </div>
            </div>
            
            <div className="overflow-x-auto border border-slate-100 rounded-xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider font-bold">
                            <th className="p-4 rounded-tl-xl">ID</th>
                            <th className="p-4">Product Info</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock Status</th>
                            <th className="p-4 text-right rounded-tr-xl">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                        {isLoading ? (
                            <tr>
                                <td colSpan="5" className="p-8 text-center text-slate-400">
                                    <div className="flex items-center justify-center gap-2">
                                        <RefreshCw size={18} className="animate-spin" /> Loading inventory...
                                    </div>
                                </td>
                            </tr>
                        ) : filteredProducts.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="p-10 text-center">
                                    <div className="inline-flex flex-col items-center justify-center text-slate-400">
                                        <Layers size={48} className="mb-3 opacity-20" />
                                        <p className="text-lg font-medium text-slate-500">No products found</p>
                                        <p className="text-sm mt-1">Try adjusting your search or add a new item.</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredProducts.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                                    <td className="p-4 text-slate-400 font-medium">#{item.id}</td>
                                    <td className="p-4">
                                        <p className="font-bold text-slate-800">{item.name}</p>
                                        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1 font-mono">
                                            <Barcode size={12} /> {item.barcode}
                                        </div>
                                    </td>
                                    <td className="p-4 font-semibold text-slate-700">₱{Number(item.price).toFixed(2)}</td>
                                    <td className="p-4">
                                        {item.stock < 10 ? (
                                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-600 font-bold text-xs border border-rose-100">
                                                <AlertCircle size={14} /> {item.stock} Low Stock
                                            </div>
                                        ) : (
                                            <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 font-bold text-xs border border-emerald-100">
                                                {item.stock} In Stock
                                            </div>
                                        )}
                                    </td>
                                    <td className="p-4 text-right">
                                        <button 
                                            className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                            onClick={() => handleDelete(item.id)}
                                            title="Delete Product"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default InventoryList;