import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    user: {
      type: String,
      required: true,
      unique: true,
      lowecase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowecase: true,
    },
    passward: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export const user = mongoose.models('User', userSchema);
