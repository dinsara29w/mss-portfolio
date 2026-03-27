import mongoose, { Schema, model, models } from "mongoose";

const ProjectSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  tags: {
    type: [String],
    default: [],
  },
  link: {
    type: String,
    required: false,
  },
  order: {
    type: Number,
    default: 0,
  }
}, { timestamps: true });

const Project = models.Project || model("Project", ProjectSchema);

export default Project;
