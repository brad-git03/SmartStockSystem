import React, { useState, useEffect } from 'react';
import { getUsers, addUser, deleteUser } from '../api';
import { Trash2, UserPlus, Shield, UserCircle, Users as UsersIcon } from 'lucide-react';
import toast from 'react-hot-toast';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [newUser, setNewUser] = useState({ username: '', password: '', role: 'Staff' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const res = await getUsers();
            setUsers(res.data.data);
        } catch (error) {
            toast.error("Error fetching users from server.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleAddUser = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const res = await addUser(newUser);
            if (res.data.status === 'success') {
                toast.success('User provisioned successfully!');
                setNewUser({ username: '', password: '', role: 'Staff' });
                fetchUsers();
            } else {
                toast.error(res.data.message);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Error adding user.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if(window.confirm("Remove this user from the system?")) {
            try {
                await deleteUser(id);
                toast.success("User removed successfully.");
                fetchUsers();
            } catch (error) {
                toast.error("Failed to delete user.");
            }
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Add User Form */}
            <div className="lg:col-span-4">
                <div className="card-modern">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-purple-50 p-2.5 rounded-xl text-purple-600">
                            <UserPlus size={24} strokeWidth={2.5} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-800">Provision Access</h2>
                    </div>
                    
                    <form onSubmit={handleAddUser} className="space-y-5">
                        <div className="space-y-1.5">
                            <label className="label-text">Username</label>
                            <input 
                                type="text" 
                                className="input-field" 
                                placeholder="Enter username"
                                value={newUser.username}
                                onChange={(e) => setNewUser({...newUser, username: e.target.value})} 
                                required 
                            />
                        </div>
                        
                        <div className="space-y-1.5">
                            <label className="label-text">Password</label>
                            <input 
                                type="password" 
                                className="input-field" 
                                placeholder="Assign a secure password"
                                value={newUser.password}
                                onChange={(e) => setNewUser({...newUser, password: e.target.value})} 
                                required 
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="label-text">System Role</label>
                            <select 
                                className="input-field appearance-none bg-white"
                                value={newUser.role}
                                onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                            >
                                <option value="Staff">Staff (Standard Access)</option>
                                <option value="Admin">Admin (Full Control)</option>
                                <option value="Manager">Manager</option>
                            </select>
                        </div>

                        <div className="pt-2">
                            <button type="submit" className="btn-primary w-full bg-purple-600 hover:bg-purple-700 shadow-purple-600/20" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <><UserPlus size={18} /> Create Account</>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* User List Table */}
            <div className="lg:col-span-8">
                <div className="card-modern flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-slate-100 p-2.5 rounded-xl text-slate-600">
                            <UsersIcon size={24} strokeWidth={2.5} />
                        </div>
                        <h2 className="text-xl font-bold text-slate-800">System Directory</h2>
                    </div>
                    
                    <div className="overflow-x-auto border border-slate-100 rounded-xl">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider font-bold">
                                    <th className="p-4 rounded-tl-xl w-16">ID</th>
                                    <th className="p-4">User Details</th>
                                    <th className="p-4">Access Level</th>
                                    <th className="p-4 text-right rounded-tr-xl">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm">
                                {isLoading ? (
                                    <tr>
                                        <td colSpan="4" className="p-8 text-center text-slate-400">Loading users...</td>
                                    </tr>
                                ) : users.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="p-8 text-center text-slate-400">No users found.</td>
                                    </tr>
                                ) : (
                                    users.map((user) => (
                                        <tr key={user.id} className="hover:bg-slate-50/80 transition-colors group">
                                            <td className="p-4 text-slate-400 font-medium">#{user.id}</td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-slate-200 text-slate-600 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs">
                                                        {user.username.charAt(0).toUpperCase()}
                                                    </div>
                                                    <span className="font-bold text-slate-800">{user.username}</span>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${
                                                    user.role === 'Admin' 
                                                        ? 'bg-slate-900 text-white border-slate-900' 
                                                        : 'bg-slate-100 text-slate-600 border-slate-200'
                                                }`}>
                                                    {user.role === 'Admin' ? <Shield size={12} /> : <UserCircle size={12} />}
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right">
                                                <button 
                                                    className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                                    onClick={() => handleDelete(user.id)}
                                                    title="Revoke Access"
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
            </div>
        </div>
    );
};

export default UserManagement;