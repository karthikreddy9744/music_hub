const express = require('express');
const router = express.Router();
const ctrlFestivals = require('../controllers/festivals');
const ctrlOthers = require('../controllers/others');
const ctrlMain = require('../controllers/main');
const ctrlReviews = require('../controllers/reviews');
const ctrlNews = require('../controllers/news');

router.get('/', ctrlMain.homelist);
router.get('/festivals', ctrlFestivals.festivals);
router.get('/festivals/review/new', ctrlFestivals.addReview);
router.get('/about', ctrlOthers.about);
router.get('/signin', ctrlMain.signin);
router.get('/news', ctrlNews.news);
router.get('/reviews', ctrlReviews.reviews);
router.get('/signup', ctrlMain.signup);
router.get('/profile', ctrlMain.user);
module.exports = router;
