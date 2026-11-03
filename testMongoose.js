const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongooseAE');

var schema = mongoose.Schema({ name: String });

schema.methods.renderInfo = function() {
  console.log(this.name + ' применён к композиции After Effects');
};

const Effect = mongoose.model('Effect', schema);

const preset = new Effect({ name: 'Gaussian Blur' });
preset.save().then(() => {
  preset.renderInfo();
  return mongoose.disconnect();
});
