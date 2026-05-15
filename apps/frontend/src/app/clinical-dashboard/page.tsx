"use client";
import { useEffect, useState } from "react";
import type { ClinicalCase } from "@curachain/shared";

export default function ClinicalDashboard() {
  const [cases, setCases] = useState<ClinicalCase[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/clinical/cases")
      .then((r) => r.json())
      .then((res) => setCases(res.data))
      .catch(() => {});
  }, []);

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Clinical Dashboard</h1>
      {cases.length === 0 ? (
        <p>No cases found.</p>
      ) : (
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>ID</th><th>Title</th><th>Goal</th><th>Raised</th><th>Approved</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.title}</td>
                <td>{c.fundingGoal}</td>
                <td>{c.fundingRaised}</td>
                <td>{c.approved ? "✅" : "⏳"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
