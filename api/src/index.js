import cookieParser from "cookie-parser";
import morgan from "morgan";
import fileUpload from "express-fileupload";
import path from "path";
import serverRoute from "./routes/server.route.js";
import cors from "cors";
import {createServer} from "http";
import {initializeSocket} from "./lib/socket.js";
import cron from "node-cron";
import dotenv from "dotenv";
import express from "express";
import fs from "fs";

import userRoutes from "./routes/user.route.js";
import authRoutes from "./routes/auth.route.js";
import adminRoutes from "./routes/admin.route.js";
import songRoutes from "./routes/song.route.js";
import albumRoutes from "./routes/album.route.js";
import statRoutes from "./routes/stat.route.js";
import prismaClient, {connectDB} from "./lib/db.js";

dotenv.config();

const __dirname = path.resolve()
const app = express();
const PORT = process.env.PORT;

const httpServer = createServer(app)
initializeSocket(httpServer)

app.use(cors({
  credentials: true,
  origin: ["http://localhost:3000", process.env.PRODUCTION_URL],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization", 'X-Requested-With']
}))

app.use(express.json()); // To parse json data - req.body
app.use(morgan("dev"));
app.use(cookieParser());
app.use(fileUpload({
  useTempFiles: true,
  tempFileDir: path.join(__dirname, "tmp"),
  createParentPath: true,
  limits: {
    fileSize: 10 * 1024 * 1024
  },
}))

// cron jobs
const tempDir = path.join(process.cwd(), "tmp");
cron.schedule("*/5 * * * *", () => {
  if (fs.existsSync(tempDir)) {
    fs.readdir(tempDir, (err, files) => {
      if (err) {
        console.error("Failed to read tmp dir:", err);
        return;
      }

      files.forEach((file) => {
        const filePath = path.join(tempDir, file);
        fs.unlink(filePath, (err) => {
          if (err) {
            console.error(`Failed to delete ${filePath}:`, err);
          }
        });
      });
    });
  }
});

app.use("/api", serverRoute);
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/song", songRoutes);
app.use("/api/album", albumRoutes);
app.use("/api/stat", statRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
  app.get("*", (req, res) => {
    res.sendFile(path.resolve(__dirname, "../frontend", "dist", "index.html"));
  });
}

// error handler middleware
app.use((err, req, res, next) => {
  res.status(500).json({
    message: process.env.NODE_ENV === "production" ? "Internal Server Error"
        : err.message
  });
});

// Handle graceful shutdown
process.on('SIGINT', async () => {
  await prismaClient.$disconnect();
  console.log('Disconnected from the database');
  process.exit(0);
});

httpServer.listen(PORT, async () => {

  console.log('Express server started at port ' + PORT);

  try {
    await connectDB();
  } catch (error) {
    console.error('Failed to connect to the database:', error);
    process.exit(1);
  }
});