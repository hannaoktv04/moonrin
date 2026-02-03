import express from "express";
import cors from "cors";
import path from "path"; 
import { fileURLToPath } from "url"; 

import authRoutes from "./routes/auth.routes.js";
import manhwaRoutes from "./routes/manhwa.routes.js";
import chapterRoutes from "./routes/chapter.routes.js";
import genreRoutes from "./routes/genre.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/uploads", express.static(path.join(__dirname, "../public/uploads"))); 

app.use("/api/auth", authRoutes);
app.use("/api/moonrin", manhwaRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/chapters", chapterRoutes);

app.get("/", (req, res) => {
  res.send("API Manhwa Reader Ready 🚀");
});

export default app;
