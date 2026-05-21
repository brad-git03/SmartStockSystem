import React, { useState } from 'react';
import { loginUser } from '../api';
import { Store, Lock, User, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = ({ onLoginSuccess }) => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const res = await loginUser(credentials);
            if (res.data.status === 'success') {
                localStorage.setItem('token', res.data.data.token);
                toast.success('Login successful!');
                onLoginSuccess({
                    user_id: res.data.data.user.id,
                    username: res.data.data.user.username,
                    role: res.data.data.user.role
                });
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Server connection failed.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 font-sans relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[600px] h-[600px] rounded-full bg-indigo-100/50 blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[500px] h-[500px] rounded-full bg-purple-100/50 blur-[100px] pointer-events-none"></div>
            
            <div className="w-full max-w-md bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100 p-10 z-10">
                <div className="text-center mb-10">
                    <div className="mx-auto bg-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-600/30 transform -rotate-6">
                        <Store size={32} className="text-white transform rotate-6" />
                    </div>
                    <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">SmartStock</h3>
                    <p className="text-slate-500 font-medium">Enterprise Inventory Management</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-1">
                        <label className="label-text">Username</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <User size={18} className="text-slate-400" />
                            </div>
                            <input 
                                type="text" 
                                className="input-field pl-11" 
                                placeholder="Enter your username" 
                                value={credentials.username}
                                onChange={(e) => setCredentials({...credentials, username: e.target.value})} 
                                required 
                                disabled={isLoading}
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-1">
                        <label className="label-text">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock size={18} className="text-slate-400" />
                            </div>
                            <input 
                                type="password" 
                                className="input-field pl-11" 
                                placeholder="Enter your password" 
                                value={credentials.password}
                                onChange={(e) => setCredentials({...credentials, password: e.target.value})} 
                                required 
                                disabled={isLoading}
                            />
                        </div>
                    </div>
                    
                    <button 
                        type="submit" 
                        className="btn-primary w-full mt-8 h-12 text-lg"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <>Sign In <ArrowRight size={18} /></>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;