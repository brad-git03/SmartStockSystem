import React, { useState, useEffect } from 'react';
import { processSale, getProducts, getUsers } from '../api';
import { ShoppingCart, CheckCircle, Package, User, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';

const ProcessSale = ({ currentUser }) => {
    const [sale, setSale] = useState({ user_id: currentUser ? currentUser.user_id : '', product_id: '', quantity: '' });
    const [users, setUsers] = useState([]);
    const [products, setProducts] = useState([]);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        const fetchDropdownData = async () => {
            try {
                const [userRes, prodRes] = await Promise.all([getUsers(), getProducts()]);
                setUsers(userRes.data.data);
                setProducts(prodRes.data.data);
            } catch (err) {
                toast.error('Failed to load system data for POS.');
            }
        };
        fetchDropdownData();
    }, []);

    const handleSale = async (e) => {
        e.preventDefault();
        setIsProcessing(true);
        try {
            const res = await processSale(sale);
            if (res.data.status === 'error') {
                toast.error(res.data.message || 'Stock Insufficient');
            } else {
                toast.success('Transaction Completed Successfully!');
                setSale({ ...sale, product_id: '', quantity: '', user_id: currentUser ? currentUser.user_id : '' }); 
                
                const prodRes = await getProducts();
                setProducts(prodRes.data.data);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Error processing transaction.');
        } finally {
            setIsProcessing(false);
        }
    };

    const selectedProduct = products.find(p => p.id === Number(sale.product_id));
    const totalAmount = selectedProduct && sale.quantity ? (selectedProduct.price * sale.quantity) : 0;

    return (
        <div className="card-modern">
            <div className="flex items-center gap-3 mb-8">
                <div className="bg-indigo-50 p-2.5 rounded-xl text-indigo-600">
                    <ShoppingCart size={24} strokeWidth={2.5} />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Point of Sale</h2>
                    <p className="text-sm text-slate-500 font-medium">Process customer checkout easily</p>
                </div>
            </div>

            <form onSubmit={handleSale} className="space-y-6">
                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100 mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-slate-200 text-slate-500 shadow-sm">
                            <User size={20} />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase">Current Cashier</p>
                            <p className="font-bold text-slate-800">{currentUser ? currentUser.username : 'Unknown'}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-bold text-slate-400 uppercase">Status</p>
                        <p className="text-emerald-600 font-bold flex items-center gap-1"><CheckCircle size={14} /> Active</p>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <label className="label-text">Select Product</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <Package size={18} className="text-slate-400" />
                        </div>
                        <select 
                            className="input-field pl-10 appearance-none bg-white" 
                            value={sale.product_id}
                            onChange={(e) => setSale({...sale, product_id: e.target.value})} 
                            required
                        >
                            <option value="" disabled>-- Search or choose item --</option>
                            {products.map((item) => (
                                <option key={item.id} value={item.id} disabled={item.stock === 0}>
                                    {item.name} | ₱{item.price} (In Stock: {item.stock}) 
                                    {item.stock === 0 ? " - OUT OF STOCK" : ""}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4 items-end">
                    <div className="space-y-1.5">
                        <label className="label-text">Quantity</label>
                        <input 
                            type="number" 
                            className="input-field font-medium text-center text-lg h-12" 
                            min="1"
                            value={sale.quantity}
                            onChange={(e) => setSale({...sale, quantity: e.target.value})} 
                            required 
                        />
                    </div>
                    <div className="h-12 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between px-4">
                        <span className="text-sm font-bold text-slate-400">Total:</span>
                        <span className="text-xl font-extrabold text-indigo-600">₱{totalAmount.toFixed(2)}</span>
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-100">
                    <button 
                        type="submit" 
                        className="btn-primary w-full h-14 text-lg bg-indigo-600 shadow-md shadow-indigo-600/20"
                        disabled={isProcessing || !sale.product_id || !sale.quantity}
                    >
                        {isProcessing ? (
                             <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <><CreditCard size={22} /> Process Transaction</>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProcessSale;