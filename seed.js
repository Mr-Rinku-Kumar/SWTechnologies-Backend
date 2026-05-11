require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDB, User } = require('./database');

const seedAdmin = async () => {
    try {
        await connectDB();
        
        const adminEmail = process.env.ADMIN_EMAIL || 'admin@swtechnologies.com';
        const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';
        
        const existingAdmin = await User.findOne({ email: adminEmail });
        
        if (existingAdmin) {
            console.log('Admin already exists');
            process.exit(0);
        }
        
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        
        await User.create({
            name: 'Admin User',
            email: adminEmail,
            password: hashedPassword,
            role: 'admin'
        });
        
        console.log('✅ Admin user created successfully');
        console.log(`📧 Email: ${adminEmail}`);
        console.log(`🔑 Password: ${adminPassword}`);
        process.exit(0);
    } catch (error) {
        console.error('Error seeding admin:', error);
        process.exit(1);
    }
};

seedAdmin();