const mongoose = require("mongoose");

const products = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    brand: {
      type: String,
      required: true,
    },
    rating: {
      rate: {
        type: String,
        enum: ["poor", "good", "excellent"],
        required: true
      },
      count: {
        type: Number
      },
    },
  },
  {
    // The options object, including timestamps,
    // goes here as the second argument.
    timestamps: true,
  }
);

module.exports = mongoose.model("Product", products);
