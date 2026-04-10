import mongoose from 'mongoose';

// This schema stores every lost or found item added by users.
const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Electronics', 'ID Card', 'Books', 'Accessories', 'Others']
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true
    },
    date: {
      type: Date,
      required: [true, 'Date is required']
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: ['Lost', 'Found']
    }
  },
  {
    timestamps: true
  }
);

const Item = mongoose.model('Item', itemSchema);

export default Item;
