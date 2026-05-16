import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: {
      type: String,
      unique: true
    },
    password: String,

    role: {
      type: String,
      enum: ["admin", "recruiter", "jobseeker"],
      default: "jobseeker"
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    skills: [String],
    certifications: [String],
    experience: {
      type: Number,
      default: 0
    },

    resume: String
  },
  { timestamps: true }
);

// Hash password
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

const User = mongoose.model("User", userSchema);
export default User;