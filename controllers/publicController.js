const Celebration = require('../models/Celebration');
const Wish = require('../models/Wish');
const Photo = require('../models/Photo');

// Get active celebration or home page
exports.getHomePage = async (req, res) => {
  try {
    let celebration = await Celebration.findOne({ isActive: true }).sort({ createdAt: -1 });
    if (!celebration) {
      celebration = await Celebration.findOne().sort({ createdAt: -1 });
    }

    if (!celebration) {
      return res.render('public/no-celebration', {
        title: 'Celebration Hub'
      });
    }

    const wishes = await Wish.find({ celebrationId: celebration._id, isApproved: true }).sort({ createdAt: -1 });
    const photos = await Photo.find({ celebrationId: celebration._id, isApproved: true }).sort({ createdAt: -1 });

    res.render('public/index', {
      title: `${celebration.celebrantName}'s ${celebration.occasionType}`,
      celebration,
      wishes,
      photos,
      query: req.query
    });
  } catch (error) {
    console.error('Error loading home page:', error);
    res.status(500).send('Server Error');
  }
};

// Get specific celebration by slug
exports.getCelebrationBySlug = async (req, res) => {
  try {
    const celebration = await Celebration.findOne({ slug: req.params.slug });
    if (!celebration) {
      return res.status(404).render('public/no-celebration', { title: 'Not Found' });
    }

    const wishes = await Wish.find({ celebrationId: celebration._id, isApproved: true }).sort({ createdAt: -1 });
    const photos = await Photo.find({ celebrationId: celebration._id, isApproved: true }).sort({ createdAt: -1 });

    res.render('public/index', {
      title: `${celebration.celebrantName}'s ${celebration.occasionType}`,
      celebration,
      wishes,
      photos,
      query: req.query
    });
  } catch (error) {
    console.error('Error fetching celebration:', error);
    res.status(500).send('Server Error');
  }
};

// Post a wish/message
exports.postWish = async (req, res) => {
  try {
    const { celebrationId, senderName, relationship, message } = req.body;
    if (!celebrationId || !senderName || !message) {
      return res.redirect('back');
    }

    await Wish.create({
      celebrationId,
      senderName,
      relationship: relationship || 'Friend',
      message,
      isApproved: true // Auto-approved by default
    });

    const celebration = await Celebration.findById(celebrationId);
    const redirectUrl = celebration ? `/celebration/${celebration.slug}?submitted=wish#wishes` : '/?submitted=wish#wishes';
    res.redirect(redirectUrl);
  } catch (error) {
    console.error('Error posting wish:', error);
    res.status(500).send('Server Error');
  }
};

// Visitor upload photo
exports.postPhoto = async (req, res) => {
  try {
    const { celebrationId, caption, uploadedBy } = req.body;
    if (!req.file || !celebrationId) {
      return res.redirect('back');
    }

    const imageUrl = '/uploads/' + req.file.filename;

    await Photo.create({
      celebrationId,
      imageUrl,
      caption: caption || '',
      uploadedBy: uploadedBy || 'Guest',
      isAdminUpload: false,
      isApproved: true
    });

    const celebration = await Celebration.findById(celebrationId);
    const redirectUrl = celebration ? `/celebration/${celebration.slug}?submitted=photo#gallery` : '/?submitted=photo#gallery';
    res.redirect(redirectUrl);
  } catch (error) {
    console.error('Error uploading photo:', error);
    res.status(500).send('Server Error');
  }
};
