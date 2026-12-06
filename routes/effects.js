var express = require('express');
var router = express.Router();
var Effect = require('../models/effect').Effect;
var checkAuth = require('../middlewares/checkAuth.js');

/* Страница эффектов */
router.get('/:nick', checkAuth, async function(req, res, next) {
  try {
    var effects = await Effect.find({ nick: req.params.nick });
    console.log(effects);
    if (!effects.length) {
      return next(new Error('Нет такого эффекта в разделе After Effects'));
    }
    var effect = effects[0];
    res.render('effect', {
      title: effect.title,
      picture: effect.avatar,
      desc: effect.desc
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
