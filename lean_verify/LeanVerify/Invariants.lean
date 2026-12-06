import LeanVerify.Transitions
namespace LeanVerify
def qmoosa_synthetics_protocolSupplySafe (st : ContractState) : Prop :=
  st.totalSupply <= qmoosa_synthetics_protocolMaxCap ∧ st.senderBalance <= st.totalSupply
end LeanVerify
