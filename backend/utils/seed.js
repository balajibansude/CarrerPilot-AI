// Run this once to seed the database: node utils/seed.js
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Test = require('../models/Test');
const Material = require('../models/Material');
const { testData, materialData } = require('./seedData');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Seed Tests
    await Test.deleteMany({});
    await Test.insertMany(testData);
    console.log(`✅ Seeded ${testData.length} test categories`);

    // Seed Materials
    await Material.deleteMany({});
    await Material.insertMany(materialData);
    console.log(`✅ Seeded ${materialData.length} study material categories`);

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seed();
