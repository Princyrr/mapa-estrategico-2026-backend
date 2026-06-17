const mongoose = require("mongoose");

const initiativeSchema = new mongoose.Schema(
  {
    initiativeId: {
      type: String,
      required: true,
      unique: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    observation: {
      type: String,
      default: "",
    },
    link: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Initiative", initiativeSchema);
