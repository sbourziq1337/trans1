#!/usr/bin/env bash
set -euo pipefail

# Defaults (override via docker-compose environment or .env)
: "${VAULT_ADDR:=http://0.0.0.0:8200}"
# If VAULT_DEV_ROOT_TOKEN_ID is not set, use VAULT_TOKEN or fallback to "root"
: "${VAULT_DEV_ROOT_TOKEN_ID:=${VAULT_TOKEN:-root}}"
# Ensure CLI uses the same token for subsequent vault commands
export VAULT_ADDR
export VAULT_DEV_ROOT_TOKEN_ID
export VAULT_TOKEN="${VAULT_TOKEN:-$VAULT_DEV_ROOT_TOKEN_ID}"

echo "Starting Vault (dev mode) listening on ${VAULT_ADDR}"
echo "Vault dev root token id: ${VAULT_DEV_ROOT_TOKEN_ID}"

# Start vault in background and capture its PID so we can wait on it later
vault server -dev -dev-listen-address=0.0.0.0:8200 &
VAULT_PID=$!

# Wait for Vault to become healthy
echo "Waiting for Vault to become ready..."
RETRIES=30
SLEEP=1
i=0
until curl -sSf "${VAULT_ADDR}/v1/sys/health" >/dev/null 2>&1; do
  i=$((i+1))
  if [ $i -ge $RETRIES ]; then
    echo "Vault did not start in time; dumping last 200 lines of logs and exiting"
    # Try to show vault logs (best-effort)
    ps aux | grep -E 'vault' || true
    exit 1
  fi
  sleep $SLEEP
done

echo "Vault is ready. Running bootstrap (policies, secrets, initial data)..."

# Ensure the CLI uses the token we expect
export VAULT_TOKEN="${VAULT_TOKEN}"

# Write policy (ignore errors if already exists)
vault policy write readonly readonly.hcl || true

# Enable KV v2 at path "secret" if not already enabled
if ! vault secrets list -format=json | grep -q "\"secret/\""; then
  vault secrets enable -path=secret kv-v2
fi

# Put some secrets (these are examples; prefer using your .env values or templating)
vault kv put secret/backend \
  EMAIL_HOST="smtp.example.com" \
  EMAIL_PORT="465" \
  EMAIL_USER="noreply@example.com" \
  EMAIL_PASS="supersecret" \
  EMAIL_FROM="noreply@example.com" \
  JWT_SECRET="a-very-strong-secret" || true

vault kv put secret/elasticsearch \
  ELASTIC_PASSWORD="elasticpwd" \
  KIBANA_SYSTEM_PASSWORD="kibanapwd" \
  LOGSTASH_PASSWORD="logstashpwd" || true

vault kv put secret/kibana \
  XPACK_ENCRYPTED_SAVED_OBJECTS_ENCRYPTION_KEY="eebae62441418102ff56ec96b75dbca1" \
  XPACK_REPORTING_ENCRYPTION_KEY="e32a2d1edec62dcd6cdf34ca584b9ff7" \
  XPACK_SECURITY_ENCRYPTION_KEY="9e6aaaef69f757f1eec91fcdfc76a713" || true

echo "Bootstrap finished. Vault running (PID ${VAULT_PID})."

# Wait for the vault server process to exit so the container stays alive while Vault runs
wait "${VAULT_PID}"
