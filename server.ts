import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import compression from "compression";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

import { getProjects } from "./backend/controllers/projectController.js";
import { submitContact } from "./backend/controllers/contactController.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 5000; // Hardcoded for platform reliability

  // Performance Optimization: Compression
  app.use(compression());

  // Middleware
  app.use(express.json());
  app.use(cors()); // Simplified for reliability

  // API Routes - Define these EARLY to avoid interference
  const apiRouter = express.Router();
  
  apiRouter.use((req, res, next) => {
    console.log(`[API] ${req.method} ${req.originalUrl}`);
    next();
  });

  apiRouter.get("/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  apiRouter.get("/projects", getProjects);
  apiRouter.post("/contact", submitContact);
  
  // Fallback for /api to ensure JSON is always returned for API calls
  apiRouter.use("*", (req, res) => {
    console.warn(`404 API hit: ${req.method} ${req.originalUrl}`);
    res.status(404).json({ 
      success: false, 
      message: `API endpoint not found: ${req.originalUrl}` 
    });
  });

  app.use("/api", apiRouter);

  // MongoDB Connection
  const mongoUri = process.env.MONGO_URI;
  
  if (mongoUri && (mongoUri.startsWith("mongodb://") || mongoUri.startsWith("mongodb+srv://"))) {
    mongoose.connect(mongoUri)
      .then(() => console.log("✅ MongoDB Connected"))
      .catch((err) => {
        console.error("❌ MongoDB Connection Error:", err.message);
        // Disable buffering if connection fails to avoid 10s timeouts
        mongoose.set('bufferCommands', false);
      });
  } else {
    const reason = !mongoUri ? "not found" : "invalid format (must start with mongodb:// or mongodb+srv://)";
    console.warn(`⚠️ MONGO_URI ${reason}. Database features will not work.`);
    // Disable buffering since we know we won't have a connection
    mongoose.set('bufferCommands', false);
  }

  // Vite middleware for development or static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Error Handling Middleware
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: "Server Error", error: err.message });
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

startServer();
