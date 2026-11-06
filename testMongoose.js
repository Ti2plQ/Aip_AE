const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongooseAE');

var Effect = require('./models/effect.js').Effect;

var effect = new Effect({
  title: 'Keylight',
  nick: 'keylight'
});

effect.save().then(() => {
  console.log('Эффект Keylight сохранён');
  return mongoose.disconnect();
});
