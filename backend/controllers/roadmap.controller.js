import { Roadmap } from "../models/roadmap.model.js";
import { generateRoadmap } from "../utils/ai.js";

export const createRoadmap = async (req, res) => {
    try {
        const { goal } = req.body;

        if(!goal){
            return res.status(400).json({
                success: false,
                message: "Goal is required"
            });
        }

        const steps = generateRoadmap(goal);

        const tasks = steps.map(step => ({
            title: step,
            completed: false
        }));

        const roadmap = await Roadmap.create({
            goal,
            tasks
        });

        res.status(201).json({
            success: true,
            data: roadmap
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}