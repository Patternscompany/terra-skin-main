const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    fullDescription: { type: String },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    stockQuantity: { type: Number, default: 10, required: true },
    images: [{ type: String }],
    category: { type: String, required: true },
    skinType: [{ type: String }],
    ingredients: [{ type: String }],
    benefits: [{ type: String }],
    isBestSeller: { type: Boolean, default: false },
    isNew: { type: Boolean, default: false },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
