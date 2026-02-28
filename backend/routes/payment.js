const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const Order = require('../models/Order');
const Product = require('../models/Product');

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Order (Razorpay)
router.post('/create-order', async (req, res) => {
    try {
        const { amount, currency = 'INR', receipt } = req.body;
        const options = {
            amount: Math.round(amount * 100), // in paise, ensured integer
            currency,
            receipt
        };

        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (err) {
        console.error('Razorpay Order Error:', err);
        res.status(500).json({ message: err.message });
    }
});

// Verify Payment
router.post('/verify-payment', async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderDetails } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest('hex');

        console.log('Verification Debug:');
        console.log('Order ID:', razorpay_order_id);
        console.log('Payment ID:', razorpay_payment_id);
        console.log('Signature Match:', expectedSignature === razorpay_signature);

        if (expectedSignature === razorpay_signature) {
            // Save order to database
            const newOrder = new Order({
                ...orderDetails,
                paymentId: razorpay_payment_id,
                razorpayOrderId: razorpay_order_id,
                status: 'Paid'
            });
            await newOrder.save();

            // Reduce stock for each item
            for (const item of orderDetails.items) {
                await Product.findByIdAndUpdate(item.productId, {
                    $inc: { stockQuantity: -item.quantity }
                });
            }

            res.json({ status: 'success', order: newOrder });
        } else {
            console.error('Signature Mismatch!');
            res.status(400).json({ status: 'failure' });
        }
    } catch (err) {
        console.error('Verification Error:', err);
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
