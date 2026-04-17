import express from "express";
import { createRoadmap } from "../controllers/roadmap.controller.js";

const router = express.Router();

router.post('/generate', createRoadmap);

export default router;