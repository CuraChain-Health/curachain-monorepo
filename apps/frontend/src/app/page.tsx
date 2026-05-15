import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>CuraChain</h1>
      <p>Decentralized clinical funding on Stellar/Soroban</p>
      <nav style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
        <Link href="/clinical-dashboard">Clinical Dashboard</Link>
        <Link href="/patient-portal">Patient Portal</Link>
      </nav>
    </main>
  );
}
