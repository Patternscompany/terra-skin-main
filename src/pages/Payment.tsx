


import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface ShippingAddress {
  name: string;
  mobile: string;
  city: string;
  street: string;
  pincode: string;
  country: string;
}

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  items: OrderItem[];
  total: number;
  address: ShippingAddress;
  date: string;
}

import { useAuth } from "../context/AuthContext";

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const { state, clearCart } = useCart();
  const { user } = useAuth();
  const shippingAddress: ShippingAddress = JSON.parse(
    localStorage.getItem("shippingAddress") || "{}"
  );

  const subtotal = Math.round(state.total * 100) / 100;
  const tax = Math.round((subtotal * 0.08) * 100) / 100;
  const total = parseFloat((subtotal + tax).toFixed(2));

  const handlePayment = async () => {
    if (!user) {
      toast.error("Please login to proceed with payment");
      navigate("/login");
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = async () => {
      if (window.Razorpay) {
        try {
          // 1. Create order on backend
          const response = await fetch('http://localhost:5000/api/payment/create-order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: total, receipt: `receipt_${Date.now()}` })
          });

          if (!response.ok) {
            throw new Error("Failed to create order on backend");
          }

          const backendOrder = await response.json();

          const options = {
            key: "rzp_test_RptOfhz0RQYMte",
            amount: backendOrder.amount,
            currency: backendOrder.currency,
            name: "Terra Skin",
            description: "Product Purchase",
            order_id: backendOrder.id,
            handler: async (response: any) => {
              // 2. Verify payment on backend
              const verifyResponse = await fetch('http://localhost:5000/api/payment/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                  orderDetails: {
                    userId: user.id,
                    items: state.items.map((item: any) => ({
                      productId: item._id || item.id,
                      name: item.name,
                      price: item.price,
                      quantity: item.quantity,
                      image: item.images?.[0] || ""
                    })),
                    amount: total,
                    address: {
                      street: shippingAddress.street,
                      city: shippingAddress.city,
                      state: "N/A",
                      pincode: shippingAddress.pincode,
                      phone: shippingAddress.mobile
                    }
                  }
                })
              });

              if (verifyResponse.ok) {
                const result = await verifyResponse.json();
                if (result.status === 'success') {
                  toast.success("✨ Payment Successful! Your order has been placed.");
                  clearCart();
                  // Give context time to update before navigating
                  setTimeout(() => {
                    navigate("/order-success", { replace: true });
                  }, 1500);
                } else {
                  toast.error("Order processing failed. Please contact support.");
                }
              } else {
                const errorData = await verifyResponse.json();
                toast.error(errorData.message || "Payment verification failed");
              }
            },
            prefill: {
              name: user.name,
              email: user.email,
              contact: shippingAddress.mobile
            },
            theme: { color: "#8d4745" },
          };

          const paymentObject = new window.Razorpay(options);
          paymentObject.open();
        } catch (err) {
          toast.error("Error creating payment order");
        }
      }
    };

    script.onerror = () =>
      toast.error("Failed to load Razorpay. Check your internet connection.");

    document.body.appendChild(script);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <h2 className="text-3xl font-bold text-[#8d4745] mb-8">Checkout</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-5xl">
        {/* Shipping Details */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-700 mb-4">
            Shipping Information
          </h3>
          <div className="space-y-2 text-gray-600">
            <p>
              <span className="font-semibold">Name:</span> {shippingAddress.name}
            </p>
            <p>
              <span className="font-semibold">Mobile:</span> {shippingAddress.mobile}
            </p>
            <p>
              <span className="font-semibold">Address:</span>{" "}
              {shippingAddress.street}, {shippingAddress.city}, {shippingAddress.pincode},{" "}
              {shippingAddress.country}
            </p>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col justify-between">
          <h3 className="text-xl font-semibold text-gray-700 mb-6">Order Summary</h3>
          <div className="space-y-3 text-gray-600 mb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (8%)</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
          </div>
          <div className="border-t pt-4 mb-6 flex justify-between items-center">
            <span className="text-lg font-bold text-gray-900">Total</span>
            <span className="text-lg font-bold text-[#8d4745]">₹{total.toFixed(2)}</span>
          </div>

          <button
            onClick={handlePayment}
            className="w-full bg-[#8d4745] text-white py-3 px-6 rounded-full font-semibold hover:bg-[#7a3f3d] transition-colors duration-300"
          >
            Pay Now ₹{total.toFixed(2)}
          </button>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Payment;

