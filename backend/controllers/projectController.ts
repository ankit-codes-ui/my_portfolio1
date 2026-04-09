import mongoose from 'mongoose';
import { Request, Response, NextFunction } from 'express';
import Project from '../models/Project.js';

export const getProjects = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log("GET /api/projects hit");
    // Check if database is connected
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ 
        success: false, 
        message: 'Database not connected. Please check your MONGO_URI configuration.' 
      });
    }

    let projects = await Project.find().lean();
    
    // Seed 2 sample projects if DB is empty
    if (projects.length === 0) {
      const sampleProjects = [
        {
          title: "E-Voting Platform",
          description: "A full-stack e-voting solution with secure authentication and real-time results.",
          techStack: ["React", "Node.js", "MongoDB", "Express"],
          githubUrl: "https://github.com/Priyanshii-2296/Voting-Website",
          liveUrl: "https://priyanshii-2296.github.io/Voting-Website/",
          imageUrl: "https://picsum.photos/seed/voting/800/600"
        },
        {
          title: "Task Management SaaS",
          description: "Real-time task management tool with drag-and-drop boards and team collaboration.",
          techStack: ["React", "Express", "Socket.io", "Tailwind CSS"],
          githubUrl: "https://github.com",
          liveUrl: "https://demo.com",
          imageUrl: "https://picsum.photos/seed/task/800/600"
        }
      ];
      // Note: In a real app, you might not want to insert on every GET if empty, 
      // but for this demo it ensures data is present.
      await Project.insertMany(sampleProjects);
      projects = await Project.find().lean();
    }
    
    res.status(200).json({ success: true, data: projects });
  } catch (error) {
    next(error);
  }
};
