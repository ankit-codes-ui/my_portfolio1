import mongoose from 'mongoose';
import { Request, Response, NextFunction } from 'express';
import Contact from '../models/Contact.js';

export const submitContact = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Check if database is connected
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ 
        success: false, 
        message: 'Database not connected. Message could not be sent.' 
      });
    }

    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }
    
    const newContact = await Contact.create({ name, email, message });
    res.status(201).json({ success: true, message: 'Message sent successfully!', data: newContact });
  } catch (error) {
    next(error);
  }
};
