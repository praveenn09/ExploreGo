const { Schema, model } = require("mongoose");

const aiHistorySchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    radius: {
      type: Number,
      required: true,
    },

    travelStyle: {
      type: String,
    },

    categories: [
      {
        type: String,
      },
    ],

    selectedPlace: {
      type: String,
      default: "",
    },

    rideBooked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = model("travelHistory", aiHistorySchema);