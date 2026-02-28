import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';

const OrderSuccessPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-20">
            <div className="max-w-xl w-full bg-white rounded-[2.5rem] shadow-2xl shadow-[#8d4745]/10 p-10 md:p-16 text-center relative overflow-hidden border border-gray-100">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 via-[#8d4745] to-emerald-400"></div>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#8d4745]/5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-emerald-50 rounded-full blur-3xl"></div>

                <div className="relative">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-emerald-50 rounded-full mb-8 relative">
                        <CheckCircle2 className="w-12 h-12 text-emerald-500 relative z-10 animate-in zoom-in duration-500" />
                        <div className="absolute inset-0 bg-emerald-200 rounded-full animate-ping opacity-20"></div>
                        <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-amber-400 animate-bounce" />
                    </div>

                    <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">
                        Order Confirmed!
                    </h1>

                    <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                        Thank you for your purchase. Your order has been placed successfully and is being processed by our team.
                    </p>

                    <div className="space-y-4">
                        <Link
                            to="/profile"
                            className="flex items-center justify-center gap-3 w-full bg-[#8d4745] text-white py-4 px-8 rounded-2xl font-bold text-lg hover:bg-[#7a3f3d] transition-all transform hover:scale-[1.02] shadow-xl shadow-[#8d4745]/20"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            Track My Order
                            <ArrowRight className="w-5 h-5" />
                        </Link>

                        <Link
                            to="/"
                            className="flex items-center justify-center gap-2 w-full text-gray-400 py-2 font-bold hover:text-gray-600 transition-colors"
                        >
                            Continue Shopping
                        </Link>
                    </div>

                    <div className="mt-12 pt-8 border-t border-gray-100 text-sm text-gray-400">
                        <p>Need help? <span className="text-[#8d4745] font-bold cursor-pointer hover:underline">Contact Support</span></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccessPage;
