import React, { useState } from 'react';
import { addProduct } from '../api';
import { PlusCircle, Tag, Barcode, DollarSign, PackagePlus } from 'lucide-react';
import toast from 'react-hot-toast';

const AddProduct = () => {
    const [form, setForm] = useState({ name: '', barcode: '', price: '', stock: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await addProduct(form);
            toast.success(response.data.message || 'Product saved successfully!');
            setForm({ name: '', barcode: '', price: '', stock: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add product. Check connection.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="card-modern">
            <div className="flex items-center gap-3 mb-6">
                <div className="bg-indigo-50 p-2.5 rounded-xl text-indigo-600">
                    <PackagePlus size={24} strokeWidth={2.5} />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Add New Item</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                    <label className="label-text">Product Name</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <Tag size={16} className="text-slate-400" />
                        </div>
                        <input 
                            type="text" 
                            className="input-field pl-10" 
                            placeholder="e.g. Mechanical Keyboard"
                            value={form.name}
                            onChange={(e) => setForm({...form, name: e.target.value})} 
                            required 
                        />
                    </div>
                </div>
                
                <div className="space-y-1.5">
                    <label className="label-text">Barcode / SKU</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                            <Barcode size={16} className="text-slate-400" />
                        </div>
                        <input 
                            type="text" 
                            className="input-field pl-10" 
                            placeholder="Scan or enter barcode"
                            value={form.barcode}
                            onChange={(e) => setForm({...form, barcode: e.target.value})} 
                            required 
                        />
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="label-text">Price (₱)</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                <DollarSign size={16} className="text-slate-400" />
                            </div>
                            <input 
                                type="number" 
                                step="0.01" 
                                className="input-field pl-10 font-medium" 
                                placeholder="0.00"
                                value={form.price}
                                onChange={(e) => setForm({...form, price: e.target.value})} 
                                required 
                            />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label className="label-text">Initial Stock</label>
                        <input 
                            type="number" 
                            className="input-field font-medium text-center px-4" 
                            placeholder="0"
                            value={form.stock}
                            onChange={(e) => setForm({...form, stock: e.target.value})} 
                            required 
                        />
                    </div>
                </div>
                
                <div className="pt-2">
                    <button 
                        type="submit" 
                        className="btn-primary w-full"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                             <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <><PlusCircle size={18} /> Save to Inventory</>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;