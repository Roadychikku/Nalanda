const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        
        // Create default admin if not exists
        await createDefaultAdmin();
    } catch (error) {
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        process.exit(1);
    }
};

const createDefaultAdmin = async () => {
    try {
        const User = require('../models/User');
        const bcrypt = require('bcryptjs');
        
        const adminExists = await User.findOne({ email: 'admin@nalandaenglish.edu' });
        
        if (!adminExists) {
            const hashedPassword = await bcrypt.hash('Admin@123', 10);
            
            await User.create({
                name: 'Nalanda Admin',
                email: 'admin@nalandaenglish.edu',
                password: hashedPassword,
                role: 'admin',
                phone: '9876543210',
                address: {
                    street: 'Institute Road',
                    city: 'Kolkata',
                    state: 'West Bengal',
                    zipCode: '700001'
                },
                isActive: true
            });
            
            console.log('✅ Default admin account created');
            console.log('📧 Email: admin@nalandaenglish.edu');
            console.log('🔑 Password: Admin@123');
        }
    } catch (error) {
        console.error('❌ Error creating default admin:', error.message);
    }
};

module.exports = connectDB;