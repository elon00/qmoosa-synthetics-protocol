import LeanVerify.Correctness
namespace LeanVerify
def qmoosa_synthetics_protocolInit : ContractState :=
  { owner := 1, pendingOwner := 2, locked := 1, totalSupply := 0, senderBalance := 0 }
example : (qmoosa_synthetics_protocolMint qmoosa_synthetics_protocolInit 2 (2 * qmoosa_synthetics_protocolUnitCostWei)).isSome = true := by decide
example : qmoosa_synthetics_protocolMint { qmoosa_synthetics_protocolInit with locked := 2 } 1 qmoosa_synthetics_protocolUnitCostWei = none := by decide
example : qmoosa_synthetics_protocolAcceptOwner qmoosa_synthetics_protocolInit 0 = none := by decide
end LeanVerify
