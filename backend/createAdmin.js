const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const User = require('./models/User');

const ADMIN_EMAIL = 'admin@terraskin.com';
const ADMIN_PASSWORD = 'Admin@123';
const ADMIN_NAME = 'Terra Admin';

async function createAdmin() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    const existing = await User.findOne({ email: ADMIN_EMAIL });
    if (existing) {
        if (existing.role !== 'admin') {
            existing.role = 'admin';
            await existing.save();
            console.log('✅ Existing user upgraded to admin.');
        } else {
            console.log('✅ Admin already exists. No changes needed.');
        }
    } else {
        const admin = new User({
            name: ADMIN_NAME,
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD,
            role: 'admin',
        });
        await admin.save();
        console.log('✅ Admin user created successfully!');
    }

    console.log('\n--- Admin Login Credentials ---');
    console.log(`Email:    ${ADMIN_EMAIL}`);
    console.log(`Password: ${ADMIN_PASSWORD}`);
    console.log('-------------------------------\n');

    mongoose.disconnect();
}

createAdmin().catch(console.error);
