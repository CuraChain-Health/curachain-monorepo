"use client";
import { useEffect, useState } from "react";
import type { Patient } from "@curachain/shared";

export default function PatientPortal() {
  const [patients, setPatients] = useState<Patient[]>([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/patients")
      .then((r) => r.json())
      .then((res) => setPatients(res.data))
      .catch(() => {});
  }, []);

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Patient Portal</h1>
      {patients.length === 0 ? (
        <p>No patients found.</p>
      ) : (
        <ul>
          {patients.map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong> — {p.condition} ({p.status})
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
