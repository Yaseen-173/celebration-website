require('dotenv').config();
const mongoose = require('mongoose');
const Celebration = require('./models/Celebration');
const Wish = require('./models/Wish');
const Photo = require('./models/Photo');

const seedData = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/celebration_db';
    await mongoose.connect(connStr);
    console.log('Connected to MongoDB for Seeding...');

    // Clear existing data cleanly
    await mongoose.connection.dropDatabase();
    console.log('Database cleaned.');

    // Target celebration date: August 23, 2026
    const targetDate = new Date('2026-08-23T00:00:00.000Z');

    // Create Sister's Birthday Celebration
    const celebration = await Celebration.create({
      title: "Sister's Birthday Celebration 🎉",
      occasionType: "Birthday",
      celebrantName: "Ananya",
      eventDate: targetDate,
      location: "Family Residence & Virtual Party",
      whatsappNumber: "919876543210",
      description: "Join us in celebrating my wonderful sister's birthday! Share your sweetest birthday wishes, memories, and photos below to make her day super special!",
      coverImage: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=80",
      slug: "sisters-birthday-august-23",
      isActive: true
    });

    console.log(`Created Celebration: ${celebration.title} (ID: ${celebration._id})`);

    // Create Initial Wishes
    const wishes = [
      {
        celebrationId: celebration._id,
        senderName: "Mom & Dad",
        relationship: "Parents",
        message: "Happy Birthday to our dearest daughter! Wishing you endless joy, happiness, and success always.",
        isApproved: true
      },
      {
        celebrationId: celebration._id,
        senderName: "Rohan",
        relationship: "Brother",
        message: "Happy Birthday Sis! Hope your special day is filled with laughter, gifts, and lots of cake!",
        isApproved: true
      },
      {
        celebrationId: celebration._id,
        senderName: "Priya",
        relationship: "Best Friend",
        message: "Happy Birthday to the most amazing friend! Can't wait to celebrate together. Have a fabulous year ahead!",
        isApproved: true
      }
    ];

    await Wish.insertMany(wishes);
    console.log(`Seeded ${wishes.length} initial wishes.`);

    // Create Initial Photos
    const photos = [
      {
        celebrationId: celebration._id,
        imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
        caption: "Party Balloons & Celebrations 🎈",
        uploadedBy: "Admin",
        isAdminUpload: true,
        isApproved: true
      },
      {
        celebrationId: celebration._id,
        imageUrl: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=800&q=80",
        caption: "Delicious Birthday Cake 🎂",
        uploadedBy: "Priya",
        isAdminUpload: false,
        isApproved: true
      }
    ];

    await Photo.insertMany(photos);
    console.log(`Seeded ${photos.length} initial photo memories.`);

    console.log('✅ Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error during seeding:', error);
    process.exit(1);
  }
};

seedData();
