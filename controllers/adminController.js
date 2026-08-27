const Celebration = require('../models/Celebration');
const Wish = require('../models/Wish');
const Photo = require('../models/Photo');

// Render Admin Login
exports.getLogin = (req, res) => {
  if (req.session && req.session.isAdmin) {
    return res.redirect('/admin/dashboard');
  }
  res.render('admin/login', { title: 'Admin Login', error: null });
};

// Process Admin Login
exports.postLogin = (req, res) => {
  const { username, password } = req.body;
  const adminUser = process.env.ADMIN_USERNAME || 'admin';
  const adminPass = process.env.ADMIN_PASSWORD || 'admin123';

  if (username === adminUser && password === adminPass) {
    req.session.isAdmin = true;
    return res.redirect('/admin/dashboard');
  }

  res.render('admin/login', { title: 'Admin Login', error: 'Invalid username or password' });
};

// Logout Admin
exports.getLogout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/admin/login');
  });
};

// Admin Dashboard - Overview & list of celebrations
exports.getDashboard = async (req, res) => {
  try {
    const celebrations = await Celebration.find().sort({ createdAt: -1 });

    // Build stats for each celebration
    const celebrationsWithStats = await Promise.all(
      celebrations.map(async (item) => {
        const wishCount = await Wish.countDocuments({ celebrationId: item._id });
        const photoCount = await Photo.countDocuments({ celebrationId: item._id });
        return {
          ...item.toObject(),
          wishCount,
          photoCount
        };
      })
    );

    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      celebrations: celebrationsWithStats
    });
  } catch (error) {
    console.error('Admin Dashboard Error:', error);
    res.status(500).send('Server Error');
  }
};

// Render form to create celebration
exports.getCreateCelebration = (req, res) => {
  res.render('admin/celebration-form', {
    title: 'Create Celebration',
    celebration: null,
    occasions: ['Birthday', 'Marriage', 'Anniversary', 'Engagement', 'Graduation', 'Other']
  });
};

// Create new celebration
exports.postCreateCelebration = async (req, res) => {
  try {
    const { title, occasionType, celebrantName, eventDate, location, whatsappNumber, description, isActive } = req.body;
    let coverImage = '/uploads/default-cover.jpg';
    if (req.file) {
      coverImage = '/uploads/' + req.file.filename;
    }

    if (isActive === 'true') {
      // deactivate other celebrations
      await Celebration.updateMany({}, { isActive: false });
    }

    await Celebration.create({
      title,
      occasionType,
      celebrantName,
      eventDate,
      location,
      whatsappNumber: whatsappNumber ? whatsappNumber.replace(/[^0-9]/g, '') : '',
      description,
      coverImage,
      isActive: isActive === 'true'
    });

    res.redirect('/admin/dashboard');
  } catch (error) {
    console.error('Error creating celebration:', error);
    res.status(500).send('Server Error');
  }
};

// Render form to edit celebration
exports.getEditCelebration = async (req, res) => {
  try {
    const celebration = await Celebration.findById(req.params.id);
    if (!celebration) {
      return res.redirect('/admin/dashboard');
    }

    res.render('admin/celebration-form', {
      title: 'Edit Celebration',
      celebration,
      occasions: ['Birthday', 'Marriage', 'Anniversary', 'Engagement', 'Graduation', 'Other']
    });
  } catch (error) {
    console.error('Error editing celebration:', error);
    res.status(500).send('Server Error');
  }
};

// Update celebration
exports.postUpdateCelebration = async (req, res) => {
  try {
    const { title, occasionType, celebrantName, eventDate, location, whatsappNumber, description, isActive } = req.body;
    const celebration = await Celebration.findById(req.params.id);

    if (!celebration) {
      return res.redirect('/admin/dashboard');
    }

    if (isActive === 'true') {
      await Celebration.updateMany({ _id: { $ne: celebration._id } }, { isActive: false });
    }

    celebration.title = title;
    celebration.occasionType = occasionType;
    celebration.celebrantName = celebrantName;
    celebration.eventDate = eventDate;
    celebration.location = location;
    celebration.whatsappNumber = whatsappNumber ? whatsappNumber.replace(/[^0-9]/g, '') : '';
    celebration.description = description;
    celebration.isActive = isActive === 'true';

    if (req.file) {
      celebration.coverImage = '/uploads/' + req.file.filename;
    }

    await celebration.save();
    res.redirect('/admin/dashboard');
  } catch (error) {
    console.error('Error updating celebration:', error);
    res.status(500).send('Server Error');
  }
};

// Delete celebration
exports.postDeleteCelebration = async (req, res) => {
  try {
    const { id } = req.params;
    await Celebration.findByIdAndDelete(id);
    await Wish.deleteMany({ celebrationId: id });
    await Photo.deleteMany({ celebrationId: id });
    res.redirect('/admin/dashboard');
  } catch (error) {
    console.error('Error deleting celebration:', error);
    res.status(500).send('Server Error');
  }
};

// Manage Wishes & Photos moderation
exports.getModeration = async (req, res) => {
  try {
    const { celebrationId } = req.params;
    const celebration = await Celebration.findById(celebrationId);
    if (!celebration) {
      return res.redirect('/admin/dashboard');
    }

    const wishes = await Wish.find({ celebrationId }).sort({ createdAt: -1 });
    const photos = await Photo.find({ celebrationId }).sort({ createdAt: -1 });

    res.render('admin/moderation', {
      title: `Manage - ${celebration.title}`,
      celebration,
      wishes,
      photos
    });
  } catch (error) {
    console.error('Error loading moderation page:', error);
    res.status(500).send('Server Error');
  }
};

// Toggle Wish Approval
exports.postToggleWish = async (req, res) => {
  try {
    const { id } = req.params;
    const wish = await Wish.findById(id);
    if (wish) {
      wish.isApproved = !wish.isApproved;
      await wish.save();
    }
    res.redirect('back');
  } catch (error) {
    console.error('Error toggling wish:', error);
    res.status(500).send('Server Error');
  }
};

// Delete Wish
exports.postDeleteWish = async (req, res) => {
  try {
    const { id } = req.params;
    await Wish.findByIdAndDelete(id);
    res.redirect('back');
  } catch (error) {
    console.error('Error deleting wish:', error);
    res.status(500).send('Server Error');
  }
};

// Upload Admin Photo to Gallery
exports.postAdminPhoto = async (req, res) => {
  try {
    const { celebrationId, caption } = req.body;
    if (!req.file || !celebrationId) {
      return res.redirect('back');
    }

    const imageUrl = '/uploads/' + req.file.filename;

    await Photo.create({
      celebrationId,
      imageUrl,
      caption: caption || '',
      uploadedBy: 'Admin',
      isAdminUpload: true,
      isApproved: true
    });

    res.redirect(`/admin/moderation/${celebrationId}`);
  } catch (error) {
    console.error('Error uploading admin photo:', error);
    res.status(500).send('Server Error');
  }
};

// Toggle Photo Approval
exports.postTogglePhoto = async (req, res) => {
  try {
    const { id } = req.params;
    const photo = await Photo.findById(id);
    if (photo) {
      photo.isApproved = !photo.isApproved;
      await photo.save();
    }
    res.redirect('back');
  } catch (error) {
    console.error('Error toggling photo:', error);
    res.status(500).send('Server Error');
  }
};

// Delete Photo
exports.postDeletePhoto = async (req, res) => {
  try {
    const { id } = req.params;
    await Photo.findByIdAndDelete(id);
    res.redirect('back');
  } catch (error) {
    console.error('Error deleting photo:', error);
    res.status(500).send('Server Error');
  }
};
