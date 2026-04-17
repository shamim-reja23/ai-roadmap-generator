import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {
        type: String
    },
    completed: {
        type: Boolean,
        default: false
    }
});

const roadmapSchema = new mongoose.Schema({
    goal: String,
    tasks: [taskSchema],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Roadmap = mongoose.model('Roadmap', roadmapSchema);