const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');
const upload = require('../middleware/upload');

// Home route (active celebration)
router.get('/', publicController.getHomePage);

// Celebration by slug route
router.get('/celebration/:slug', publicController.getCelebrationBySlug);

// Submit a wish
router.post('/wish', publicController.postWish);

// Visitor submit photo
router.post('/upload-photo', upload.single('photo'), publicController.postPhoto);

module.exports = router;
