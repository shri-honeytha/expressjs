import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    price: {
      type: Number,
      required: true,
    },
    imageURL: {
      type: String,
      required: true,
    },
    rating:{
        type:String,
        default:0,
    },
  },
  {
    timestamps: true,
  },
);
export default mongoose.model("Product",productSchema)