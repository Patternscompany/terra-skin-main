import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Package, Calendar, MapPin, Phone } from "lucide-react";

const Orders: React.FC = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/order/my-orders', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await response.json();
        if (response.ok) {
          setOrders(data);
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchOrders();
    }
  }, [token]);

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2].map((i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border animate-pulse">
            <div className="h-6 bg-gray-100 rounded w-1/4 mb-4"></div>
            <div className="h-20 bg-gray-50 rounded-xl mb-4"></div>
            <div className="flex justify-between items-center">
              <div className="h-4 bg-gray-100 rounded w-1/6"></div>
              <div className="h-8 bg-gray-100 rounded-full w-24"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-300">
        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          <Package className="w-8 h-8 text-gray-300" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">No orders yet</h2>
        <p className="text-gray-500 mt-1">When you place an order, it will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {orders.map((order: any) => (
        <div
          key={order._id}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300"
        >
          {/* Order Header */}
          <div className="bg-gray-50/50 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-white rounded-xl shadow-sm border border-gray-100">
                <Package className="w-5 h-5 text-[#8d4745]" />
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</p>
                <h3 className="text-sm font-bold text-gray-900">#{order._id.slice(-8).toUpperCase()}</h3>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden sm:block">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Ordered Date</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span className="text-sm font-medium text-gray-700">{new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                </div>
              </div>

              <div className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase ${order.status === 'Paid'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                : 'bg-amber-50 text-amber-700 border border-amber-100'
                }`}>
                {order.status}
              </div>
            </div>
          </div>

          <div className="p-6">
            <div className="grid lg:grid-cols-12 gap-8">
              {/* Order Items */}
              <div className="lg:col-span-7 space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest pb-2 border-b">Order Breakdown</h4>
                <div className="space-y-4">
                  {order.items.map((item: any, i: number) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-50 rounded-lg flex-shrink-0 overflow-hidden border border-gray-100 p-1">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-300">
                            <Package className="w-6 h-6" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{item.name}</p>
                        <p className="text-xs text-gray-500 mt-1">Unit Price: ₹{item.price.toFixed(2)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-medium text-gray-500">Qty: {item.quantity}</p>
                        <p className="text-sm font-bold text-gray-900 mt-1 text-[#8d4745]">₹{(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Info */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Summary</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Shipping Mode</span>
                      <span className="font-semibold text-gray-900">Standard</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-gray-500">Payment ID</span>
                      <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded border text-gray-600">{order.paymentId || 'N/A'}</span>
                    </div>
                    <div className="pt-3 border-t flex justify-between items-center">
                      <span className="text-base font-bold text-gray-900">Grand Total</span>
                      <span className="text-xl font-black text-[#8d4745]">₹{order.amount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="px-1">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" /> Shipping Details
                  </h4>
                  <div className="text-sm text-gray-600 space-y-1.5">
                    <p className="font-medium text-gray-900">{order.address?.street}</p>
                    <p>{order.address?.city}, {order.address?.pincode}</p>
                    <div className="flex items-center gap-2 mt-2 pt-2 border-t text-gray-500 italic">
                      <Phone className="w-3.5 h-3.5" />
                      <span>{order.address?.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;

