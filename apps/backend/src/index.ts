import express from "express";
import { clinicalRouter } from "./routes/clinical";
import { patientRouter } from "./routes/patient";

const app = express();
app.use(express.json());

// CORS for local dev
app.use((_req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

app.use("/api/clinical", clinicalRouter);
app.use("/api/patients", patientRouter);

const PORT = process.env.PORT ?? 4000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
