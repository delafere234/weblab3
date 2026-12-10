const mongoose = require('mongoose');

const userActionSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, required: true },
  page: { type: String },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('UserAction', userActionSchema, 'user_actions');