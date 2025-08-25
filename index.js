import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import usersRouter from "./src/routes/users.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ ok: true, message: "API is running" });
});

app.use("/api/users", usersRouter);

// 404
app.use((req, res) => {
  res.status(404).json({ ok: false, error: "Not found" });
});

// global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ ok: false, error: err.message || "Server error" });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});