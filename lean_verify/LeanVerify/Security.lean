import LeanVerify.Invariants
namespace LeanVerify
theorem qmoosa_synthetics_protocol_reentrancy_blocked (st : ContractState) (amt val : Nat)
    (hLock : st.locked != 1) : qmoosa_synthetics_protocolMint st amt val = none := by
  simp [qmoosa_synthetics_protocolMint, hLock]

theorem qmoosa_synthetics_protocol_underpaid_rejected (st : ContractState) (amt val : Nat)
    (hUnder : val < amt * qmoosa_synthetics_protocolUnitCostWei) : qmoosa_synthetics_protocolMint st amt val = none := by
  unfold qmoosa_synthetics_protocolMint
  simp [Nat.not_le_of_lt hUnder]

theorem qmoosa_synthetics_protocol_zero_owner_rejected (st : ContractState) :
    qmoosa_synthetics_protocolAcceptOwner st 0 = none := by
  simp [qmoosa_synthetics_protocolAcceptOwner]
end LeanVerify
