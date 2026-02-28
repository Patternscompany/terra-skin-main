import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, ShoppingBag, LogOut, ChevronRight, Mail, UserCircle, Shield, Package } from 'lucide-react';
import Orders from '../components/Orders';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const ProfilePage: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center p-8 bg-white rounded-2xl shadow-sm border max-w-sm">
                    <UserCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
                    <p className="text-gray-500 mb-6">Please login to view your account dashboard and order history.</p>
                    <button
                        onClick={() => navigate('/login')}
                        className="w-full bg-[#8d4745] text-white py-3 rounded-xl font-bold hover:bg-[#7a3f3d] transition-all"
                    >
                        Login Now
                    </button>
                </div>
            </div>
        );
    }

    const handleLogout = () => {
        logout();
        toast.success("✅ Logged out successfully");
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50/50 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Account Dashboard</h1>
                        <p className="text-gray-500 mt-2 text-lg">Manage your profile, view orders, and preferences.</p>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 text-sm text-gray-400 font-medium">
                        <span className="hover:text-gray-600 transition-colors">Home</span>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-[#8d4745]">My Account</span>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8">
                    {/* Sidebar Nav */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden sticky top-32">
                            <div className="p-6 bg-[#8d4745]/5 border-b border-[#8d4745]/10">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-[#8d4745] text-white rounded-2xl flex items-center justify-center text-xl font-black shadow-lg shadow-[#8d4745]/20">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold text-[#8d4745] uppercase tracking-widest">Customer</p>
                                        <h3 className="text-base font-bold text-gray-900 truncate">{user.name}</h3>
                                    </div>
                                </div>
                            </div>

                            <nav className="p-3">
                                <button
                                    onClick={() => setActiveTab('profile')}
                                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 group ${activeTab === 'profile'
                                            ? 'bg-[#8d4745] text-white shadow-lg shadow-[#8d4745]/20'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    <User className={`w-5 h-5 ${activeTab === 'profile' ? 'text-white' : 'text-gray-400 group-hover:text-[#8d4745]'}`} />
                                    <span className="font-bold">Profile Details</span>
                                    {activeTab === 'profile' && <ChevronRight className="ml-auto w-4 h-4 text-white/50" />}
                                </button>

                                <button
                                    onClick={() => setActiveTab('orders')}
                                    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200 mt-2 group ${activeTab === 'orders'
                                            ? 'bg-[#8d4745] text-white shadow-lg shadow-[#8d4745]/20'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    <ShoppingBag className={`w-5 h-5 ${activeTab === 'orders' ? 'text-white' : 'text-gray-400 group-hover:text-[#8d4745]'}`} />
                                    <span className="font-bold">My Orders</span>
                                    {activeTab === 'orders' && <ChevronRight className="ml-auto w-4 h-4 text-white/50" />}
                                </button>

                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold"
                                    >
                                        <LogOut className="w-5 h-5" />
                                        Logout Account
                                    </button>
                                </div>
                            </nav>
                        </div>
                    </div>

                    {/* Main Content Areas */}
                    <div className="lg:col-span-9">
                        {activeTab === 'profile' ? (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-8 h-8 rounded-lg bg-[#8d4745]/10 flex items-center justify-center">
                                            <Shield className="w-4 h-4 text-[#8d4745]" />
                                        </div>
                                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">Security & Info</h2>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-8">
                                        <div className="space-y-1">
                                            <p className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                                                <User className="w-3 h-3" /> Full Name
                                            </p>
                                            <p className="text-lg font-bold text-gray-900 border-b-2 border-gray-50 pb-2">{user.name}</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest">
                                                <Mail className="w-3 h-3" /> Email Address
                                            </p>
                                            <p className="text-lg font-bold text-gray-900 border-b-2 border-gray-50 pb-2">{user.email}</p>
                                        </div>
                                    </div>

                                    <div className="mt-12 p-6 bg-amber-50 rounded-2xl border border-amber-100 flex gap-4">
                                        <div className="bg-white rounded-xl p-2 h-fit shadow-sm border border-amber-100">
                                            <Package className="w-6 h-6 text-amber-600" />
                                        </div>
                                        <div>
                                            <h4 className="text-amber-900 font-bold">Manage your experience</h4>
                                            <p className="text-amber-700/80 text-sm mt-1 leading-relaxed">
                                                To update your details or change your shipping preference, please contact our support team at support@terraskin.com
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-[#8d4745]/10 flex items-center justify-center">
                                            <ShoppingBag className="w-4 h-4 text-[#8d4745]" />
                                        </div>
                                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">Order History</h2>
                                    </div>
                                    <p className="text-sm font-bold text-gray-400">Total Purchase Records</p>
                                </div>
                                <Orders />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
