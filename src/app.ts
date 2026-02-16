import express from "express";
import userRoutes from "./routes/user.routes";
import documentRoutes from "./routes/document.routes";

app.use("/api/documents", documentRoutes);

const app = express();

app.use(express.json());

// register route
app.use("/api/user", userRoutes);

export default app;
console.log("User routes loaded");
