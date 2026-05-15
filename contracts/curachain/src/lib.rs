#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Vec, Map};

// ── Data types ────────────────────────────────────────────────────────────────

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Case(u64),
    CaseCount,
    Patient(Address),
}

#[contracttype]
#[derive(Clone)]
pub struct ClinicalCase {
    pub id: u64,
    pub patient: Address,
    pub title: String,
    pub funding_goal: i128,
    pub funding_raised: i128,
    pub approved: bool,
}

#[contracttype]
#[derive(Clone)]
pub struct PatientRecord {
    pub address: Address,
    pub name: String,
    pub condition: String,
    pub active: bool,
}

// ── Contract ──────────────────────────────────────────────────────────────────

#[contract]
pub struct CuraChainContract;

#[contractimpl]
impl CuraChainContract {
    // ── Patient Portal ────────────────────────────────────────────────────────

    /// Register or update a patient record.
    pub fn register_patient(env: Env, patient: Address, name: String, condition: String) {
        patient.require_auth();
        let record = PatientRecord { address: patient.clone(), name, condition, active: true };
        env.storage().persistent().set(&DataKey::Patient(patient), &record);
    }

    /// Retrieve a patient record.
    pub fn get_patient(env: Env, patient: Address) -> Option<PatientRecord> {
        env.storage().persistent().get(&DataKey::Patient(patient))
    }

    // ── Clinical Dashboard ────────────────────────────────────────────────────

    /// Submit a new clinical funding case.
    pub fn submit_case(env: Env, patient: Address, title: String, funding_goal: i128) -> u64 {
        patient.require_auth();
        let id: u64 = env.storage().instance().get(&DataKey::CaseCount).unwrap_or(0) + 1;
        let case = ClinicalCase {
            id,
            patient,
            title,
            funding_goal,
            funding_raised: 0,
            approved: false,
        };
        env.storage().persistent().set(&DataKey::Case(id), &case);
        env.storage().instance().set(&DataKey::CaseCount, &id);
        id
    }

    /// Approve a clinical case (admin/clinician action).
    pub fn approve_case(env: Env, approver: Address, case_id: u64) {
        approver.require_auth();
        let mut case: ClinicalCase = env
            .storage()
            .persistent()
            .get(&DataKey::Case(case_id))
            .expect("case not found");
        case.approved = true;
        env.storage().persistent().set(&DataKey::Case(case_id), &case);
    }

    /// Fund a case by contributing an amount.
    pub fn fund_case(env: Env, funder: Address, case_id: u64, amount: i128) {
        funder.require_auth();
        let mut case: ClinicalCase = env
            .storage()
            .persistent()
            .get(&DataKey::Case(case_id))
            .expect("case not found");
        assert!(case.approved, "case not approved");
        case.funding_raised += amount;
        env.storage().persistent().set(&DataKey::Case(case_id), &case);
    }

    /// Retrieve a clinical case.
    pub fn get_case(env: Env, case_id: u64) -> Option<ClinicalCase> {
        env.storage().persistent().get(&DataKey::Case(case_id))
    }

    /// Total number of cases submitted.
    pub fn case_count(env: Env) -> u64 {
        env.storage().instance().get(&DataKey::CaseCount).unwrap_or(0)
    }
}

// ── Tests ─────────────────────────────────────────────────────────────────────

#[cfg(test)]
mod tests {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env};

    #[test]
    fn test_submit_and_approve_case() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register_contract(None, CuraChainContract);
        let client = CuraChainContractClient::new(&env, &contract_id);

        let patient = Address::generate(&env);
        let title = soroban_sdk::String::from_str(&env, "Cardiac Surgery");

        let id = client.submit_case(&patient, &title, &50000_i128);
        assert_eq!(id, 1);

        let case = client.get_case(&id).unwrap();
        assert!(!case.approved);

        let approver = Address::generate(&env);
        client.approve_case(&approver, &id);

        let case = client.get_case(&id).unwrap();
        assert!(case.approved);
    }

    #[test]
    fn test_register_and_get_patient() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register_contract(None, CuraChainContract);
        let client = CuraChainContractClient::new(&env, &contract_id);

        let patient = Address::generate(&env);
        let name = soroban_sdk::String::from_str(&env, "Alice Mensah");
        let condition = soroban_sdk::String::from_str(&env, "Heart Disease");

        client.register_patient(&patient, &name, &condition);
        let record = client.get_patient(&patient).unwrap();
        assert!(record.active);
    }
}
