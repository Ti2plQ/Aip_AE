var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var effectSchema = new Schema({
  title: String,
  nick: {
    type: String,
    unique: true,
    required: true
  },
  avatar: String,
  desc: String,
  created: {
    type: Date,
    default: Date.now
  }
});

module.exports.Effect = mongoose.model('Effect', effectSchema);
