import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Users, 
  LogOut,
  Store,
  Calendar
} from 'lucide-react';
import AddProduct from './components/AddProduct';
import ProcessSale from './components/ProcessSale';
import InventoryList from './components/InventoryList';
import Login from './components/Login';
import UserManagement from './components/UserManagement';
import SalesReports from './components/SalesReports';
import './index.css'; 

function App() {
  const [activeTab, setActiveTab] = useState('inventory');
  const [currentUser, setCurrentUser] = useState(null);

  if (!currentUser) {
      return <Login onLoginSuccess={setCurrentUser} />;
  }

  const handleLogout = () => {
      localStorage.removeItem('token');
      setCurrentUser(null);
  };

  const navItems = [
    { id: 'inventory', icon: Package, label: 'Inventory' },
    { id: 'pos', icon: ShoppingCart, label: 'Point of Sale' },
    { id: 'reports', icon: BarChart3, label: 'Analytics' },
    { id: 'users', icon: Users, label: 'Users' }
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden text-slate-800">
      <Toaster position="top-right" toastOptions={{
        className: 'font-medium rounded-xl shadow-lg border border-slate-100',
        style: { padding: '16px', color: '#1e293b' }
      }} />
      
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col transition-all duration-300 z-20">
        <div className="h-20 flex items-center px-6 gap-3 text-slate-900 font-extrabold text-2xl tracking-tight border-b border-slate-100">
          <div className="bg-indigo-600 p-2.5 rounded-xl shadow-md shadow-indigo-600/20">
            <Store size={24} className="text-white" />
          </div>
          SmartStock
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-1.5 overflow-y-auto">
          <div className="text-xs font-bold text-slate-400 mb-4 px-4 uppercase tracking-widest">Main Menu</div>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                  : 'hover:bg-slate-50 text-slate-500 hover:text-slate-900 font-medium'
              }`}
            >
              <item.icon size={20} className={activeTab === item.id ? 'text-indigo-600' : 'text-slate-400'} strokeWidth={activeTab === item.id ? 2.5 : 2} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        
        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-4 flex items-center gap-3.5 border border-slate-100 mb-3">
             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-md">
               {currentUser.username.charAt(0).toUpperCase()}
             </div>
             <div className="flex-1 overflow-hidden text-left">
               <p className="text-sm font-bold text-slate-800 truncate leading-tight mb-0.5">{currentUser.username}</p>
               <p className="text-xs font-medium text-slate-500 truncate">{currentUser.role || 'Staff'}</p>
             </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-colors font-semibold"
          >
            <LogOut size={18} strokeWidth={2.5} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Background blobs for aesthetics */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-indigo-50/50 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-purple-50/50 blur-3xl pointer-events-none"></div>

        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between z-10 sticky top-0">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              {navItems.find(i => i.id === activeTab)?.label}
            </h1>
            <p className="text-sm text-slate-500 font-medium mt-0.5">Manage your system effectively</p>
          </div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 bg-white border border-slate-200 px-4 py-2.5 rounded-xl shadow-sm">
             <Calendar size={16} className="text-indigo-500" />
             {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-8 z-10">
          <div className="max-w-7xl mx-auto h-full">
            {activeTab === 'inventory' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                <div className="xl:col-span-4"><AddProduct /></div>
                <div className="xl:col-span-8"><InventoryList /></div>
              </div>
            )}

            {activeTab === 'pos' && (
              <div className="max-w-2xl mx-auto">
                <ProcessSale currentUser={currentUser} />
              </div>
            )}
            
            {activeTab === 'reports' && (
              <div className="max-w-4xl mx-auto">
                <SalesReports />
              </div>
            )}

            {activeTab === 'users' && (
              <UserManagement />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;