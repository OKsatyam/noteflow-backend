import express from "express";
import cors from "cors";
import pageRoutes from "./routes/v1/page.routes";
import folderRoutes from "./routes/v1/folder.routes";
import publicRoutes from "./routes/v1/public.routes";
import userRoutes from "./routes/v1/user.routes";
import uploadRoutes from "./routes/v1/upload.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

// CORS configuration
const allowedOrigins = [
  "http://localhost:3000",
  "https://noteflow-frontend-seven.vercel.app",
];

console.log("=== APP INIT: Setting up CORS configurations ===");

const corsOptions: cors.CorsOptions = {
  origin: function (origin, callback) {
    console.log(`[CORS Request] Origin: ${origin || 'NO_ORIGIN'}`);
    
    // Allow requests with no origin (Postman, mobile apps, server-to-server)
    if (!origin) {
      console.log("[CORS] No origin — allowing request");
      return callback(null, true);
    }
    
    // Allow explicitly defined origins
    if (allowedOrigins.includes(origin)) {
      console.log(`[CORS] Origin allowed: ${origin}`);
      return callback(null, true);
    }
    
    console.error(`[CORS Error] Origin BLOCKED: ${origin}`);
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true, // required for cookies/sessions
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
};

app.use(cors(corsOptions));

// Handle ALL preflight OPTIONS requests before registering any specific routes
app.options("*", cors(corsOptions));

app.use(express.json());
console.log("=== APP INIT: Express JSON parser initialized ===");

// Health check endpoint
app.get("/", (req, res) => {
  console.log("[GET /] Health check endpoint hit");
  res.send("NoteFlow API running");
});

// Register API routes
console.log("=== APP INIT: Registering API Routes ===");
app.use("/api/v1/pages", pageRoutes);
app.use("/api/v1/folders", folderRoutes);
app.use("/api/v1/public", publicRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/upload", uploadRoutes);

// Global Error Handler
app.use(errorHandler);
console.log("=== APP INIT: Global Error handler registered ===");

export default app;