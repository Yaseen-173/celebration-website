const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Admin Auth
router.get('/login', adminController.getLogin);
router.post('/login', adminController.postLogin);
router.get('/logout', adminController.getLogout);

// Protected Admin Routes
router.get('/dashboard', requireAdmin, adminController.getDashboard);

// Celebration Management
router.get('/celebration/new', requireAdmin, adminController.getCreateCelebration);
router.post('/celebration/new', requireAdmin, upload.single('coverImage'), adminController.postCreateCelebration);
router.get('/celebration/edit/:id', requireAdmin, adminController.getEditCelebration);
router.post('/celebration/edit/:id', requireAdmin, upload.single('coverImage'), adminController.postUpdateCelebration);
router.post('/celebration/delete/:id', requireAdmin, adminController.postDeleteCelebration);

// Content Moderation (Wishes & Photos)
router.get('/moderation/:celebrationId', requireAdmin, adminController.getModeration);
router.post('/wish/toggle/:id', requireAdmin, adminController.postToggleWish);
router.post('/wish/delete/:id', requireAdmin, adminController.postDeleteWish);
router.post('/photo/admin-upload', requireAdmin, upload.single('photo'), adminController.postAdminPhoto);
router.post('/photo/toggle/:id', requireAdmin, adminController.postTogglePhoto);
router.post('/photo/delete/:id', requireAdmin, adminController.postDeletePhoto);

module.exports = router;
