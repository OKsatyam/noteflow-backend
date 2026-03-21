import express from "express";
import cors from "cors";
import pageRoutes from "./routes/v1/page.routes";
import folderRoutes from "./routes/v1/folder.routes";
import publicRoutes from "./routes/v1/public.routes";
import userRoutes from "./routes/v1/user.routes";
import uploadRoutes from "./routes/v1/upload.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

const allowedOrigins = [
  "http://localhost:3000",
  "https://noteflow-frontend-seven.vercel.app",
];

app.use(
  cors({
    origin: function (origin: string | undefined, callback: Function) {
      // Allow Postman and server-to-server requests
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS blocked: ${origin}`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    preflightContinue: false,
    optionsSuccessStatus: 204,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("NoteFlow API running");
});

app.use("/api/v1/pages", pageRoutes);
app.use("/api/v1/folders", folderRoutes);
app.use("/api/v1/public", publicRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/upload", uploadRoutes);

app.use(errorHandler);

export default app;