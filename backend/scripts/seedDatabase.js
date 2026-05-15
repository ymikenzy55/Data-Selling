const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('../models/Admin');
const Network = require('../models/Network');
const Bundle = require('../models/Bundle');

// Load environment variables
dotenv.config();

// Connect to database
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => {
  console.error('❌ MongoDB Connection Error:', err);
  process.exit(1);
});

// Seed data
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await Admin.deleteMany({});
    await Network.deleteMany({});
    await Bundle.deleteMany({});

    console.log('🗑️  Cleared existing data');

    // Create super admin
    const superAdmin = await Admin.create({
      username: 'admin',
      email: 'admin@firstclassdata.com',
      password: 'admin123',
      phoneNumber: '0244000000',
      role: 'super-admin'
    });

    console.log('✅ Super admin created');
    console.log('   Username: admin');
    console.log('   Password: admin123');

    // Create networks
    const networks = await Network.insertMany([
      {
        name: 'MTN',
        displayName: 'MTN Ghana',
        logo: 'mtn-logo.png',
        color: '#FFCC00',
        order: 2
      },
      {
        name: 'Telecel',
        displayName: 'Telecel Ghana',
        logo: 'telecel-logo.png',
        color: '#E30613',
        order: 1
      },
      {
        name: 'AirtelTigo',
        displayName: 'AirtelTigo',
        logo: 'airteltigo-logo.png',
        color: '#ED1C24',
        order: 3
      }
    ]);

    console.log('✅ Networks created');

    // Create sample bundles
    const bundles = [
      // MTN Bundles
      { network: 'MTN', dataSize: '1GB', price: 4.00, validity: '24 hours', order: 1 },
      { network: 'MTN', dataSize: '2GB', price: 7.50, validity: '3 days', order: 2 },
      { network: 'MTN', dataSize: '3GB', price: 10.00, validity: '7 days', order: 3 },
      { network: 'MTN', dataSize: '4GB', price: 13.00, validity: '7 days', order: 4 },
      { network: 'MTN', dataSize: '5GB', price: 16.00, validity: '7 days', order: 5 },
      { network: 'MTN', dataSize: '6GB', price: 19.00, validity: '7 days', order: 6 },
      { network: 'MTN', dataSize: '8GB', price: 24.00, validity: '14 days', order: 7 },
      { network: 'MTN', dataSize: '10GB', price: 30.00, validity: '30 days', order: 8 },
      { network: 'MTN', dataSize: '15GB', price: 43.00, validity: '30 days', order: 9 },
      { network: 'MTN', dataSize: '20GB', price: 55.00, validity: '30 days', order: 10 },
      { network: 'MTN', dataSize: '25GB', price: 68.00, validity: '30 days', order: 11 },
      { network: 'MTN', dataSize: '30GB', price: 80.00, validity: '30 days', order: 12 },
      { network: 'MTN', dataSize: '40GB', price: 105.00, validity: '30 days', order: 13 },
      { network: 'MTN', dataSize: '50GB', price: 130.00, validity: '30 days', order: 14 },
      { network: 'MTN', dataSize: '100GB', price: 250.00, validity: '30 days', order: 15 },

      // Telecel Bundles
      { network: 'Telecel', dataSize: '1GB', price: 4.00, validity: '24 hours', order: 1 },
      { network: 'Telecel', dataSize: '2GB', price: 7.50, validity: '3 days', order: 2 },
      { network: 'Telecel', dataSize: '3GB', price: 10.00, validity: '7 days', order: 3 },
      { network: 'Telecel', dataSize: '4GB', price: 13.00, validity: '7 days', order: 4 },
      { network: 'Telecel', dataSize: '5GB', price: 16.00, validity: '7 days', order: 5 },
      { network: 'Telecel', dataSize: '6GB', price: 19.00, validity: '7 days', order: 6 },
      { network: 'Telecel', dataSize: '8GB', price: 24.00, validity: '14 days', order: 7 },
      { network: 'Telecel', dataSize: '10GB', price: 30.00, validity: '30 days', order: 8 },
      { network: 'Telecel', dataSize: '15GB', price: 43.00, validity: '30 days', order: 9 },
      { network: 'Telecel', dataSize: '20GB', price: 55.00, validity: '30 days', order: 10 },
      { network: 'Telecel', dataSize: '25GB', price: 68.00, validity: '30 days', order: 11 },
      { network: 'Telecel', dataSize: '30GB', price: 80.00, validity: '30 days', order: 12 },
      { network: 'Telecel', dataSize: '40GB', price: 105.00, validity: '30 days', order: 13 },
      { network: 'Telecel', dataSize: '50GB', price: 130.00, validity: '30 days', order: 14 },
      { network: 'Telecel', dataSize: '100GB', price: 250.00, validity: '30 days', order: 15 },

      // AirtelTigo Bundles
      { network: 'AirtelTigo', dataSize: '1GB', price: 4.00, validity: '24 hours', order: 1 },
      { network: 'AirtelTigo', dataSize: '2GB', price: 7.50, validity: '3 days', order: 2 },
      { network: 'AirtelTigo', dataSize: '3GB', price: 10.00, validity: '7 days', order: 3 },
      { network: 'AirtelTigo', dataSize: '4GB', price: 13.00, validity: '7 days', order: 4 },
      { network: 'AirtelTigo', dataSize: '5GB', price: 16.00, validity: '7 days', order: 5 },
      { network: 'AirtelTigo', dataSize: '6GB', price: 19.00, validity: '7 days', order: 6 },
      { network: 'AirtelTigo', dataSize: '8GB', price: 24.00, validity: '14 days', order: 7 },
      { network: 'AirtelTigo', dataSize: '10GB', price: 30.00, validity: '30 days', order: 8 },
      { network: 'AirtelTigo', dataSize: '15GB', price: 43.00, validity: '30 days', order: 9 },
      { network: 'AirtelTigo', dataSize: '20GB', price: 55.00, validity: '30 days', order: 10 },
      { network: 'AirtelTigo', dataSize: '25GB', price: 68.00, validity: '30 days', order: 11 },
      { network: 'AirtelTigo', dataSize: '30GB', price: 80.00, validity: '30 days', order: 12 },
      { network: 'AirtelTigo', dataSize: '40GB', price: 105.00, validity: '30 days', order: 13 },
      { network: 'AirtelTigo', dataSize: '50GB', price: 130.00, validity: '30 days', order: 14 },
      { network: 'AirtelTigo', dataSize: '100GB', price: 250.00, validity: '30 days', order: 15 },
    ];

    await Bundle.insertMany(bundles.map(b => ({ ...b, createdBy: superAdmin._id })));

    console.log('✅ Bundles created');
    console.log(`\n🎉 Database seeded successfully!`);
    console.log(`\n📊 Summary:`);
    console.log(`   - 1 Super Admin`);
    console.log(`   - 3 Networks`);
    console.log(`   - ${bundles.length} Bundles`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
