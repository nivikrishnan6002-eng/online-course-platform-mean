const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: { type: String, required: [true, "Course title is required"], trim: true, minlength: 3, maxlength: 100 },
  instructor: { type: String, required: [true, "Instructor is required"], trim: true, maxlength: 80 },
  category: { type: String, required: true, enum: ["Development", "Design", "Business", "Data Science", "Marketing", "Other"] },
  level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
  duration: { type: Number, required: true, min: 1, max: 500 },
  price: { type: Number, required: true, min: 0 },
  students: { type: Number, default: 0, min: 0 },
  description: { type: String, trim: true, maxlength: 1000, default: "" },
  status: { type: String, enum: ["Published", "Draft"], default: "Published" }
}, { timestamps: true });

module.exports = mongoose.models.Course || mongoose.model("Course", courseSchema);