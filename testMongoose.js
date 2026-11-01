const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongooseAE');

const Effect = mongoose.model('Effect', { name: String });

const preset = new Effect({ name: 'Gaussian Blur' });

preset.save().then(() => {
  console.log('Эффект сохранён');
  return mongoose.disconnect();
});
