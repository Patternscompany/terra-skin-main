import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard,
    Package,
    Users,
    ShoppingBag,
    Plus,
    Edit,
    Trash2,
    DollarSign,
    Users as UsersIcon,
    Package as PackageIcon,
    Loader2,
    X
} from 'lucide-react';
import { toast } from 'react-toastify';

interface DashboardStats {
    totalUsers: number;
    totalOrders: number;
    totalProducts: number;
    totalRevenue: number;
}

const AdminDashboard: React.FC = () => {
    const { token, user } = useAuth();
    const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'users' | 'orders'>('overview');
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [content, setContent] = useState<any[]>([]);
    const [viewingUser, setViewingUser] = useState<any | null>(null);
    const [userOrders, setUserOrders] = useState<any[]>([]);

    // Product Modal State
    const [showProductModal, setShowProductModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        price: 0,
        stockQuantity: 10,
        category: 'serums',
        skinType: ['all'],
        description: '',
        images: ['']
    });

    useEffect(() => {
        if (token) {
            setViewingUser(null);
            setContent([]); // clear stale data before fetching new tab
            fetchStats();
            loadTabData();
        }
    }, [token, activeTab]);

    const fetchStats = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/admin/stats', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            setStats(data);
        } catch (err) {
            console.error(err);
        }
    };

    const loadTabData = async () => {
        setLoading(true);
        try {
            const endpoint = `http://localhost:5000/api/admin/${activeTab}`;
            if (activeTab === 'overview') {
                setLoading(false);
                return;
            }
            const res = await fetch(endpoint, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (!res.ok) {
                toast.error(data.message || 'Failed to load data');
                setContent([]);
            } else {
                setContent(Array.isArray(data) ? data : []);
            }
        } catch (err) {
            toast.error("Failed to load data");
            setContent([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchUserDetails = async (userId: string) => {
        setLoading(true);
        try {
            const res = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            setViewingUser(data.user);
            setUserOrders(data.orders);
        } catch (err) {
            toast.error("Failed to load user details");
        } finally {
            setLoading(false);
        }
    };

    const handleProductSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const method = editingProduct ? 'PUT' : 'POST';
            const url = editingProduct
                ? `http://localhost:5000/api/admin/products/${editingProduct._id}`
                : 'http://localhost:5000/api/admin/products';

            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                toast.success(editingProduct ? "Product updated" : "Product added");
                setShowProductModal(false);
                loadTabData();
                fetchStats();
            }
        } catch (err) {
            toast.error("Operation failed");
        }
    };

    const deleteProduct = async (id: string) => {
        if (!confirm("Are you sure?")) return;
        try {
            const res = await fetch(`http://localhost:5000/api/admin/products/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) {
                toast.success("Product deleted");
                loadTabData();
                fetchStats();
            }
        } catch (err) {
            toast.error("Delete failed");
        }
    };

    if (user?.role !== 'admin') {
        return <div className="pt-24 text-center">Unauthorized Access</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
            {/* Desktop Sidebar */}
            <div className="hidden md:flex w-64 bg-white border-r pt-24 pb-8 flex-col fixed h-full z-10 transition-all">
                <div className="px-6 mb-8">
                    <h2 className="text-2xl font-black text-[#8d4745] tracking-tight">Admin Hub</h2>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Management Suite</p>
                </div>

                <nav className="flex-1 px-3 space-y-1">
                    {[
                        { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
                        { id: 'products', icon: Package, label: 'Products' },
                        { id: 'users', icon: Users, label: 'Users' },
                        { id: 'orders', icon: ShoppingBag, label: 'Orders' },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id as any)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold transition-all ${activeTab === item.id
                                ? 'bg-[#8d4745] text-white shadow-lg shadow-[#8d4745]/20'
                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Mobile Bottom Nav */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-[0_-10px_40px_rgba(0,0,0,0.08)] z-50 flex justify-around p-3 pb-safe">
                {[
                    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
                    { id: 'products', icon: Package, label: 'Products' },
                    { id: 'users', icon: Users, label: 'Users' },
                    { id: 'orders', icon: ShoppingBag, label: 'Orders' },
                ].map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id as any)}
                        className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${activeTab === item.id
                            ? 'text-[#8d4745]'
                            : 'text-gray-400 hover:text-gray-900'
                            }`}
                    >
                        <item.icon className={`w-6 h-6 mb-1 transition-transform ${activeTab === item.id ? 'scale-110 drop-shadow-sm' : ''}`} />
                        <span className={`text-[10px] uppercase tracking-wider font-bold ${activeTab === item.id ? 'opacity-100' : 'opacity-70'}`}>{item.label}</span>
                    </button>
                ))}
            </div>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 pt-20 pb-28 md:pb-8 p-4 md:p-8 w-full max-w-full overflow-hidden">
                {/* Stats Grid */}
                {activeTab === 'overview' && stats && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
                            {[
                                { label: 'Revenue', value: `₹${stats.totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                                { label: 'Customers', value: stats.totalUsers, icon: UsersIcon, color: 'text-blue-600', bg: 'bg-blue-50' },
                                { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'text-amber-600', bg: 'bg-amber-50' },
                                { label: 'Store Items', value: stats.totalProducts, icon: PackageIcon, color: 'text-purple-600', bg: 'bg-purple-50' },
                            ].map((stat, i) => (
                                <div key={i} className="bg-white p-4 md:p-6 rounded-3xl border border-gray-100 shadow-sm">
                                    <div className={`w-10 h-10 md:w-12 md:h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-3 md:mb-4`}>
                                        <stat.icon className="w-5 h-5 md:w-6 md:h-6" />
                                    </div>
                                    <p className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
                                    <h3 className="text-xl md:text-2xl font-black text-gray-900 mt-1">{stat.value}</h3>
                                </div>
                            ))}
                        </div>

                        <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">Welcome back, Admin</h3>
                                <p className="text-gray-500 mt-1">Here is what's happening in your store today.</p>
                            </div>
                            <div className="flex gap-4 w-full md:w-auto">
                                <button className="w-full md:w-auto px-6 py-2.5 bg-[#8d4745] text-white rounded-xl font-bold shadow-lg shadow-[#8d4745]/20">Download Report</button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Products Tab */}
                {activeTab === 'products' && (
                    <div className="space-y-6">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div>
                                <h2 className="text-2xl font-black text-gray-900">Products Inventory</h2>
                                <p className="text-gray-500 mt-1">Manage stock, prices, and catalog.</p>
                            </div>
                            <button
                                onClick={() => {
                                    setEditingProduct(null);
                                    setFormData({ name: '', price: 0, stockQuantity: 10, category: 'serums', skinType: ['all'], description: '', images: [''] });
                                    setShowProductModal(true);
                                }}
                                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#8d4745] text-white rounded-2xl font-bold transition-all hover:shadow-xl hover:shadow-[#8d4745]/20"
                            >
                                <Plus className="w-5 h-5" />
                                New Product
                            </button>
                        </div>

                        {loading ? (
                            <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#8d4745]" /></div>
                        ) : (
                            <div className="grid gap-4">
                                {content.map((p) => (
                                    <div key={p._id} className="bg-white p-4 rounded-2xl border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-all">
                                        <div className="flex items-center gap-4 flex-1 min-w-0">
                                            <div className="w-16 h-16 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 p-1 flex-shrink-0">
                                                <img src={p.images?.[0] || 'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=200'} className="w-full h-full object-cover rounded-lg" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="text-base font-bold text-gray-900 truncate">{p.name}</h4>
                                                <div className="flex flex-wrap items-center gap-2 mt-1 text-sm">
                                                    <span className="text-[#8d4745] font-bold">₹{p.price}</span>
                                                    <span className={`font-bold px-2 py-0.5 rounded text-[10px] uppercase tracking-wider ${p.stockQuantity < 5 ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
                                                        }`}>
                                                        Stock: {p.stockQuantity}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex gap-2 justify-end w-full sm:w-auto border-t sm:border-0 pt-3 sm:pt-0">
                                            <button
                                                onClick={() => {
                                                    setEditingProduct(p);
                                                    setFormData({
                                                        name: p.name,
                                                        price: p.price,
                                                        stockQuantity: p.stockQuantity,
                                                        category: p.category,
                                                        skinType: p.skinType || ['all'],
                                                        description: p.description,
                                                        images: p.images
                                                    });
                                                    setShowProductModal(true);
                                                }}
                                                className="flex-1 sm:flex-none p-2.5 text-blue-600 bg-blue-50/50 hover:bg-blue-100 rounded-xl transition-all flex items-center justify-center gap-2"
                                            >
                                                <Edit className="w-5 h-5" />
                                                <span className="sm:hidden font-bold text-xs uppercase tracking-widest">Edit</span>
                                            </button>
                                            <button
                                                onClick={() => deleteProduct(p._id)}
                                                className="flex-1 sm:flex-none p-2.5 text-red-600 bg-red-50/50 hover:bg-red-100 rounded-xl transition-all flex items-center justify-center gap-2"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                                <span className="sm:hidden font-bold text-xs uppercase tracking-widest">Delete</span>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Users Tab */}
                {activeTab === 'users' && (
                    <div className="space-y-6">
                        {viewingUser ? (
                            <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                <div className="flex items-center justify-between mb-8">
                                    <button
                                        onClick={() => setViewingUser(null)}
                                        className="flex items-center gap-2 text-gray-500 hover:text-gray-900 font-bold"
                                    >
                                        <X className="w-5 h-5" />
                                        Back to List
                                    </button>
                                    <div className="text-right">
                                        <h2 className="text-2xl font-black text-gray-900">{viewingUser.name}</h2>
                                        <p className="text-gray-500">{viewingUser.email}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-1 space-y-6">
                                        <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                                            <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Customer Stats</h3>
                                            <div className="space-y-4">
                                                <div>
                                                    <p className="text-xs font-bold text-gray-400 italic">Total Spent</p>
                                                    <p className="text-2xl font-black text-[#8d4745]">
                                                        ₹{userOrders.reduce((sum, o) => sum + (o.amount ?? 0), 0).toFixed(2)}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-gray-400 italic">Order Count</p>
                                                    <p className="text-2xl font-black text-gray-900">{userOrders.length}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="lg:col-span-2 space-y-6">
                                        <h3 className="text-lg font-bold text-gray-900 px-2">Order History</h3>
                                        {userOrders.length === 0 ? (
                                            <div className="bg-white p-12 rounded-[2rem] border border-gray-100 text-center italic text-gray-400">
                                                No orders placed yet.
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                {userOrders.map((order) => (
                                                    <div key={order._id} className="bg-white p-4 md:p-6 rounded-[2rem] border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-all">
                                                        <div>
                                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">#{order._id?.slice(-6)}</p>
                                                            <p className="font-bold text-gray-900">₹{(order.amount ?? 0).toFixed(2)}</p>
                                                            <p className="text-xs text-gray-500 mt-0.5">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '—'}</p>
                                                        </div>
                                                        <div className="text-left sm:text-right border-t sm:border-0 pt-3 sm:pt-0 block sm:inline-block">
                                                            <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-wider">
                                                                {order.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div>
                                    <h2 className="text-2xl font-black text-gray-900">User Directory</h2>
                                    <p className="text-gray-500 mt-1">View registered customers and their history.</p>
                                </div>
                                {loading ? (
                                    <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#8d4745]" /></div>
                                ) : (
                                    <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden w-full">
                                        <div className="overflow-x-auto w-full">
                                            <table className="w-full min-w-[600px] text-left">
                                                <thead className="bg-gray-50/50 border-b border-gray-100">
                                                    <tr>
                                                        <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Customer</th>
                                                        <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Email</th>
                                                        <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Joined</th>
                                                        <th className="px-8 py-5"></th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-100">
                                                    {content.map((u) => (
                                                        <tr key={u._id} className="hover:bg-gray-50/50 transition-colors">
                                                            <td className="px-8 py-6 flex items-center gap-4">
                                                                <div className="w-12 h-12 bg-[#8d4745]/10 text-[#8d4745] font-black rounded-2xl flex items-center justify-center text-lg shadow-inner">
                                                                    {(u.name || u.email || '?').charAt(0).toUpperCase()}
                                                                </div>
                                                                <span className="font-bold text-gray-900">{u.name || u.email}</span>
                                                            </td>
                                                            <td className="px-8 py-6 text-sm text-gray-600 font-medium">{u.email || '—'}</td>
                                                            <td className="px-8 py-6 text-sm text-gray-500 font-medium">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}</td>
                                                            <td className="px-8 py-6 text-right">
                                                                <button
                                                                    onClick={() => fetchUserDetails(u._id)}
                                                                    className="px-4 py-2 text-xs font-black text-[#8d4745] bg-[#8d4745]/5 hover:bg-[#8d4745]/10 rounded-xl uppercase tracking-widest transition-all"
                                                                >
                                                                    View Details
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}

                {/* Orders Tab */}
                {activeTab === 'orders' && (
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900">Global Orders</h2>
                            <p className="text-gray-500 mt-1">Full transaction history and fulfillment.</p>
                        </div>
                        {loading ? (
                            <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#8d4745]" /></div>
                        ) : (
                            <div className="space-y-4">
                                {content.map((o) => (
                                    <div key={o._id} className="bg-white p-5 md:p-6 rounded-3xl border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-gray-50 rounded-2xl flex-shrink-0">
                                                <ShoppingBag className="w-6 h-6 text-[#8d4745]" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest truncate">ID: #{o._id?.slice(-6)}</p>
                                                <h4 className="text-lg font-bold text-gray-900">₹{(o.amount ?? 0).toFixed(2)}</h4>
                                            </div>
                                        </div>
                                        <div className="text-left sm:text-right flex flex-row sm:flex-col justify-between sm:justify-center items-center sm:items-end border-t sm:border-0 pt-3 sm:pt-0">
                                            <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold uppercase tracking-wider mb-0 sm:mb-1">
                                                {o.status}
                                            </span>
                                            <p className="text-xs text-gray-400">{new Date(o.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Product Modal */}
            {showProductModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="px-8 py-6 border-b flex items-center justify-between">
                            <h3 className="text-2xl font-black text-gray-900">
                                {editingProduct ? 'Update Product' : 'Add New Product'}
                            </h3>
                            <button onClick={() => setShowProductModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleProductSubmit} className="p-8 space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-1">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Product Name</label>
                                    <input
                                        type="text" required
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#8d4745] font-bold"
                                        placeholder="e.g. Lavender Night Cream"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#8d4745] font-bold"
                                    >
                                        <option value="serums">Serums</option>
                                        <option value="moisturizers">Moisturizers</option>
                                        <option value="cleansers">Cleansers</option>
                                        <option value="suncare">Suncare</option>
                                    </select>
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Price (INR)</label>
                                    <input
                                        type="number" required
                                        value={formData.price}
                                        onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#8d4745] font-bold"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Initial Stock</label>
                                    <input
                                        type="number" required
                                        value={formData.stockQuantity}
                                        onChange={e => setFormData({ ...formData, stockQuantity: parseInt(e.target.value) })}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#8d4745] font-bold"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Skin Type</label>
                                    <select
                                        value={formData.skinType?.[0] || 'all'}
                                        onChange={e => setFormData({ ...formData, skinType: e.target.value === 'all' ? ['all'] : [e.target.value] })}
                                        className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#8d4745] font-bold"
                                    >
                                        <option value="all">All Skin Types</option>
                                        <option value="normal">Normal</option>
                                        <option value="dry">Dry</option>
                                        <option value="oily">Oily</option>
                                        <option value="sensitive">Sensitive</option>
                                        <option value="combination">Combination</option>
                                        <option value="mature">Mature</option>
                                        <option value="acne-prone">Acne-Prone</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Description</label>
                                <textarea
                                    required rows={3}
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#8d4745] font-bold"
                                    placeholder="Brief product description..."
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Image URL</label>
                                <input
                                    type="text" required
                                    value={formData.images[0]}
                                    onChange={e => setFormData({ ...formData, images: [e.target.value] })}
                                    className="w-full px-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#8d4745] font-bold"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-[#8d4745] text-white py-4 rounded-[1.5rem] font-black text-lg transition-all hover:bg-[#7a3f3d] shadow-xl shadow-[#8d4745]/20 mt-4"
                            >
                                {editingProduct ? 'Save Changes' : 'Launch Product'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
