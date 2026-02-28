const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const Product = require('./models/Product');

const products = [
    {
        name: 'Vitamin C Brightening Serum',
        description: 'Illuminate your skin with powerful antioxidants',
        fullDescription: 'Our premium Vitamin C serum combines 20% L-Ascorbic Acid with Vitamin E and Ferulic Acid to deliver maximum brightening power. This potent formula helps reduce dark spots, even skin tone, and protect against environmental damage while promoting collagen synthesis for firmer, more youthful-looking skin.',
        price: 89.99,
        originalPrice: 109.99,
        images: [
            'https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/3373733/pexels-photo-3373733.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        category: 'serums',
        skinType: ['normal', 'dry', 'combination'],
        ingredients: ['Vitamin C (L-Ascorbic Acid)', 'Vitamin E', 'Ferulic Acid', 'Hyaluronic Acid'],
        benefits: ['Brightens skin tone', 'Reduces dark spots', 'Anti-aging properties', 'Antioxidant protection'],
        isBestSeller: true,
        isNew: false,
        rating: 4.8,
        reviews: 247,
        stockQuantity: 15
    },
    {
        name: 'Hyaluronic Acid Moisturizer',
        description: 'Deep hydration treatment crafted for plump, supple skin care',
        fullDescription: 'Experience intense hydration with our lightweight yet nourishing moisturizer. Formulated with multiple molecular weights of Hyaluronic Acid, this cream penetrates deeply to maintain optimal skin moisture levels while strengthening the skin barrier.',
        price: 65.99,
        images: [
            'https://images.pexels.com/photos/3612182/pexels-photo-3612182.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/3612181/pexels-photo-3612181.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        category: 'moisturizers',
        skinType: ['dry', 'sensitive', 'normal'],
        ingredients: ['Hyaluronic Acid', 'Ceramides', 'Niacinamide', 'Squalane'],
        benefits: ['Deep hydration', 'Plumps fine lines', 'Strengthens barrier', 'Long-lasting moisture'],
        isBestSeller: true,
        isNew: false,
        rating: 4.9,
        reviews: 189,
        stockQuantity: 20
    },
    {
        name: 'Gentle Foaming Cleanser',
        description: 'Remove impurities without stripping moisture',
        fullDescription: 'Our sulfate-free cleansing formula gently removes makeup, dirt, and pollutants while maintaining your skins natural moisture balance. Enriched with botanical extracts and amino acids, it leaves skin feeling clean, soft, and refreshed.',
        price: 42.99,
        images: [
            'https://images.pexels.com/photos/4482677/pexels-photo-4482677.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/4482678/pexels-photo-4482678.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        category: 'cleansers',
        skinType: ['sensitive', 'dry', 'normal'],
        ingredients: ['Amino Acids', 'Chamomile Extract', 'Aloe Vera', 'Glycerin'],
        benefits: ['Gentle cleansing', 'Maintains moisture', 'Soothes skin', 'Removes makeup'],
        isBestSeller: false,
        isNew: true,
        rating: 4.6,
        reviews: 94,
        stockQuantity: 30
    },
    {
        name: 'Retinol Night Treatment',
        description: 'Advanced anti-aging formula for overnight renewal',
        fullDescription: 'Transform your skin overnight with our encapsulated retinol treatment. This advanced formula delivers time-released retinol to minimize irritation while maximizing anti-aging benefits. Wake up to smoother, firmer, more radiant skin.',
        price: 125.99,
        originalPrice: 149.99,
        images: [
            'https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/6621461/pexels-photo-6621461.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        category: 'treatments',
        skinType: ['normal', 'combination', 'mature'],
        ingredients: ['Encapsulated Retinol', 'Peptides', 'Vitamin E', 'Jojoba Oil'],
        benefits: ['Reduces fine lines', 'Improves texture', 'Boosts collagen', 'Evening treatment'],
        isBestSeller: true,
        isNew: false,
        rating: 4.7,
        reviews: 156,
        stockQuantity: 12
    },
    {
        name: 'Niacinamide Pore Refiner',
        description: 'Minimize pores and control excess oil',
        fullDescription: 'Our concentrated niacinamide serum helps regulate oil production, minimize the appearance of pores, and improve overall skin texture. This lightweight formula absorbs quickly and works well under makeup.',
        price: 48.99,
        images: [
            'https://images.pexels.com/photos/5938432/pexels-photo-5938432.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        category: 'serums',
        skinType: ['oily', 'combination', 'acne-prone'],
        ingredients: ['Niacinamide 10%', 'Zinc PCA', 'Hyaluronic Acid', 'Witch Hazel'],
        benefits: ['Controls oil', 'Minimizes pores', 'Reduces blemishes', 'Improves texture'],
        isBestSeller: false,
        isNew: true,
        rating: 4.5,
        reviews: 78,
        stockQuantity: 25
    },
    {
        name: 'SPF 50 Daily Defense',
        description: 'Broad-spectrum protection with skincare benefits',
        fullDescription: 'Protect your skin with our lightweight, non-greasy sunscreen that doubles as a daily moisturizer. Formulated with zinc oxide and titanium dioxide for broad-spectrum protection, plus antioxidants for added skin benefits.',
        price: 55.99,
        images: [
            'https://images.pexels.com/photos/5938433/pexels-photo-5938433.jpeg?auto=compress&cs=tinysrgb&w=800',
            'https://images.pexels.com/photos/4465831/pexels-photo-4465831.jpeg?auto=compress&cs=tinysrgb&w=800'
        ],
        category: 'suncare',
        skinType: ['all'],
        ingredients: ['Zinc Oxide', 'Titanium Dioxide', 'Vitamin E', 'Green Tea Extract'],
        benefits: ['SPF 50 protection', 'Anti-aging', 'Non-greasy', 'Daily moisturizer'],
        isBestSeller: true,
        isNew: false,
        rating: 4.8,
        reviews: 203,
        stockQuantity: 40
    }
];

const migrate = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB for migration...');

        await Product.deleteMany({});
        console.log('Cleared existing products.');

        const inserted = await Product.insertMany(products);
        console.log(`Successfully migrated ${inserted.length} products!`);
        inserted.forEach(p => console.log(`  - ${p.name} (stock: ${p.stockQuantity})`));

        process.exit(0);
    } catch (err) {
        console.error('Migration failed:', err);
        process.exit(1);
    }
};

migrate();
