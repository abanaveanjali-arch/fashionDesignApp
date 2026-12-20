const mongoose = require("mongoose");

const designSchema = mongoose.Schema(
  {
    id: Number,
    designName: String,
    designerName: String,
    category: String,
    demand: String,
    deliveryDate: Date,
    status: String,
    designImage: String,
  },
  {
    timestamps: true,
  },
);

const designModel = mongoose.model("fashion", designSchema);

module.exports = designModel;
