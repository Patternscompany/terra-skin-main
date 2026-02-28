const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const User = require('./models/User');

const testUsers = [
    { name: 'Priya Sharma', email: 'priya@example.com', password: 'Test@123', role: 'user' },
    { name: 'Rahul Mehta', email: 'rahul@example.com', password: 'Test@123', role: 'user' },
    { name: 'Ananya Singh', email: 'ananya@example.com', password: 'Test@123', role: 'user' },
];

async function seedUsers() {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    for (const u of testUsers) {
        const existing = await User.findOne({ email: u.email });
        if (!existing) {
            const user = new User(u);
            await user.save();
            console.log(`✅ Created user: ${u.name} (${u.email})`);
        } else {
            console.log(`⚠️  User already exists: ${u.email}`);
        }
    }

    console.log('\n--- Test User Credentials ---');
    testUsers.forEach(u => console.log(`${u.email} / ${u.password}`));
    console.log('-----------------------------\n');

    mongoose.disconnect();
}

seedUsers().catch(console.error);
