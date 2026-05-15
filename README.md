# CuraChain Monorepo

Decentralized clinical funding platform built on Stellar/Soroban.

## Structure

```
curachain-monorepo/
├── apps/
│   ├── frontend/          # Next.js 14 — Clinical Dashboard & Patient Portal
│   └── backend/           # Node/Express + TypeScript REST API
├── contracts/
│   └── curachain/         # Soroban Rust smart contract
│       └── src/lib.rs     # CuraChainContract (cases, patients, funding)
└── packages/
    └── shared/            # Shared TypeScript types (Patient, ClinicalCase)
```

## Apps

### Frontend (`apps/frontend`) — port 3000
| Route | Description |
|---|---|
| `/` | Home / navigation |
| `/clinical-dashboard` | Lists all clinical funding cases |
| `/patient-portal` | Lists registered patients |

### Backend (`apps/backend`) — port 4000
| Method | Route | Description |
|---|---|---|
| GET | `/api/clinical/cases` | List all cases |
| POST | `/api/clinical/cases` | Submit a new case |
| PATCH | `/api/clinical/cases/:id/approve` | Approve a case |
| GET | `/api/patients` | List all patients |
| GET | `/api/patients/:id` | Get a patient |
| POST | `/api/patients` | Register a patient |

## Smart Contract (`contracts/curachain`)

Soroban contract orchestrating the platform on-chain:

| Function | Description |
|---|---|
| `register_patient` | Register/update a patient record |
| `get_patient` | Retrieve a patient record |
| `submit_case` | Submit a clinical funding case |
| `approve_case` | Approve a case (clinician/admin) |
| `fund_case` | Contribute funding to an approved case |
| `get_case` | Retrieve a case |
| `case_count` | Total cases submitted |

## Getting Started

```bash
# Install JS dependencies
npm install

# Run frontend + backend in dev mode
npm run dev

# Build Soroban contract (requires Rust + soroban-cli)
cd contracts
cargo build --target wasm32-unknown-unknown --release

# Run contract tests
cargo test
```
