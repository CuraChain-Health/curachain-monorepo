import { Router } from "express";
import type { Patient, ApiResponse } from "@curachain/shared";

export const patientRouter = Router();

const patients: Patient[] = [
  { id: "pat-001", name: "Alice Mensah", dob: "1985-03-12", condition: "Heart Disease", status: "active" },
  { id: "pat-002", name: "Kwame Asante", dob: "1990-07-22", condition: "Diabetes", status: "pending" },
];

patientRouter.get("/", (_req, res) => {
  const response: ApiResponse<Patient[]> = { data: patients };
  res.json(response);
});

patientRouter.get("/:id", (req, res) => {
  const p = patients.find((x) => x.id === req.params.id);
  if (!p) return res.status(404).json({ error: "Not found" });
  res.json({ data: p });
});

patientRouter.post("/", (req, res) => {
  const p: Patient = { ...req.body, id: `pat-${Date.now()}` };
  patients.push(p);
  res.status(201).json({ data: p });
});
