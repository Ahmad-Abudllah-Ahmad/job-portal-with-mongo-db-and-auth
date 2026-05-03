const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function createDemoUser() {
    const client = new MongoClient(process.env.MONGODB_URI);
    try {
        await client.connect();
        const db = client.db('mernJobPortal');
        const users = db.collection('users');

        const email = 'demo@user.com';
        const password = 'password123';
        const hashedPassword = await bcrypt.hash(password, 10);

        const existingUser = await users.findOne({ email });
        if (existingUser) {
            console.log('Demo user already exists');
        } else {
            await users.insertOne({
                email,
                password: hashedPassword,
                displayName: 'Demo User',
                createdAt: new Date()
            });
            console.log('Demo user created successfully!');
            console.log('Email: demo@user.com');
            console.log('Password: password123');
        }
    } catch (error) {
        console.error('Error creating demo user:', error);
    } finally {
        await client.close();
    }
}

createDemoUser();
