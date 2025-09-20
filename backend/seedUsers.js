const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User'); // Adjust path if needed

const MONGODB_URI = 'mongodb+srv://rawatsivans_db_user:2RX9fj6Bgg641N1t@cluster0.fdhjjhk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0'; // Change if needed

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing users (optional)
    await User.deleteMany({});

    const passwordHash = await bcrypt.hash('123456', 10);

    const users = [
      {
        username: 'admin',
        email: 'admin@demo.com',
        password: passwordHash,
        role: 'admin',
      },
      {
        username: 'reporter',
        email: 'reporter@demo.com',
        password: passwordHash,
        role: 'reporter',
      },
    ];

    await User.insertMany(users);
    console.log('Demo users created');

    mongoose.disconnect();
  } catch (err) {
    console.error('Error seeding users:', err);
  }
}

seed();
