var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'After Effects' });
});

/* Страница Keylight */
router.get('/keylight', function(req, res, next) {
  res.send("<h1>Страница Keylight</h1>");
});

/* Страница Glow */
router.get('/glow', function(req, res, next) {
  res.send("<h1>Страница Glow</h1>");
});

/* Страница 3D Camera Tracker */
router.get('/tracker', function(req, res, next) {
  res.send("<h1>Страница 3D Camera Tracker</h1>");
});

module.exports = router;
