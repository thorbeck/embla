namespace Embla

/-- The EmblaButton disabled decision: presence of either boolean attribute. -/
def buttonDisabled (disabled loading : Bool) : Bool :=
  disabled || loading

/-- A loading button is disabled. -/
theorem loadingAlwaysDisabled : buttonDisabled false true = true := by
  rfl

/-- An explicitly disabled button remains disabled in both loading states. -/
theorem disabledAlwaysDisabled (loading : Bool) :
    buttonDisabled true loading = true := by
  cases loading <;> rfl

/-- The rendered button is enabled exactly when neither attribute is present. -/
theorem enabledExactlyWhenNeitherPresent (disabled loading : Bool) :
    buttonDisabled disabled loading = false ↔
      (disabled = false ∧ loading = false) := by
  revert disabled loading
  decide

#print axioms loadingAlwaysDisabled
#print axioms disabledAlwaysDisabled
#print axioms enabledExactlyWhenNeitherPresent

end Embla
