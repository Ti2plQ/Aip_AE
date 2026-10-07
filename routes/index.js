var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'After Effects' });
});

/* Страница Keylight */
router.get('/keylight', function(req, res, next) {
  res.render('effect', {
    title: 'Keylight',
    picture: '/images/keylight.png',
    desc: 'Профессиональный инструмент кеинга в Adobe After Effects для удаления зелёного или синего хромакея. Позволяет точно настраивать края маски, подавлять цветные рефлексы (Screen Despill) и чисто отделять объект от фона для дальнейшего композитинга.'
  });
});

/* Страница Glow */
router.get('/glow', function(req, res, next) {
  res.render('effect', {
    title: 'Glow',
    picture: '/images/glow.png',
    desc: 'Популярный эффект свечения в Adobe After Effects, используемый в моушн-дизайне и VFX. Создаёт мягкое или интенсивное световое ореольное свечение вокруг ярких участков слоя, текста, логотипов и неоновых элементов с настройкой порога, радиуса и интенсивности.'
  });
});

/* Страница 3D Camera Tracker */
router.get('/tracker', function(req, res, next) {
  res.render('effect', {
    title: '3D Camera Tracker',
    picture: '/images/tracker.png',
    desc: 'Инструмент автоматического анализа движения камеры на видео в Adobe After Effects. Воссоздаёт виртуальную 3D-камеру и облако опорных точек, позволяя точно привязывать текст, графику и 3D-объекты к реальной съёмке.'
  });
});

module.exports = router;
