const mongoose = require("mongoose");
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  userId: {
    type: String,
    default: "1",
    required: true
  },
  id: {
    type: Number,
    required : true,
    unique: true
  }
});


module.exports = mongoose.model("Todo", todoSchema);
