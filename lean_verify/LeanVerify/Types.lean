-- Grounded in qmoosa-synthetics-protocol (contracts/core/BaseDappContract.sol, contracts/interfaces/IBaseDapp.sol, contracts/src/QmoosaSyntheticsIssuer.sol, contracts/src/SyntheticAsset.sol)
namespace LeanVerify
def qmoosa_synthetics_protocolUnitCostWei : Nat := 100000
def qmoosa_synthetics_protocolMaxCap : Nat := 10000
def qmoosa_synthetics_protocolDecimals : Nat := 18
inductive QmoosaSyntheticsProtocolErr where
  | ok | unauthorized | reentrancyDetected | zeroAddress | underpaid | capExceeded
  deriving Repr, DecidableEq
end LeanVerify
