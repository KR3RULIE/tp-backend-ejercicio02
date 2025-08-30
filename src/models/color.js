import mongoose, { Schema } from "mongoose";

const colorSchema = new Schema({
  color: {
    type: String,
    required: true,
    minLength: 2,
    maxLength: 100,
    unique: true,
  },
});

const Color = mongoose.model("color", colorSchema);

export default Color;
