import { Router } from "express";
import type { ClinicalCase, ApiResponse } from "@curachain/shared";

export const clinicalRouter = Router();

// Seed data — replace with Soroban contract calls
const cases: ClinicalCase[] = [
  {
    id: "case-001",
    patientId: "pat-001",
    title: "Cardiac Surgery Funding",
    description: "Urgent cardiac procedure required.",
    fundingGoal: 50000,
    fundingRaised: 12000,
    approved: false,
    createdAt: new Date().toISOString(),
  },
];

clinicalRouter.get("/cases", (_req, res) => {
  const response: ApiResponse<ClinicalCase[]> = { data: cases };
  res.json(response);
});

clinicalRouter.post("/cases", (req, res) => {
  const newCase: ClinicalCase = { ...req.body, id: `case-${Date.now()}`, createdAt: new Date().toISOString() };
  cases.push(newCase);
  res.status(201).json({ data: newCase });
});

clinicalRouter.patch("/cases/:id/approve", (req, res) => {
  const c = cases.find((x) => x.id === req.params.id);
  if (!c) return res.status(404).json({ error: "Not found" });
  c.approved = true;
  res.json({ data: c });
});
