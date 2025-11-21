# readonly.hcl
# allow read on whole secret/* tree
path "secret/*" {
  capabilities = ["read", "list"]
}
