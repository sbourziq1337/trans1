#!/bin/sh
set -e

# Ensure log directory exists
mkdir -p /var/log/nginx

# Remove symlinks (if official image created them)
[ -L /var/log/nginx/access.log ] && rm -f /var/log/nginx/access.log
[ -L /var/log/nginx/error.log ]  && rm -f /var/log/nginx/error.log

# Create real files
touch /var/log/nginx/access.log /var/log/nginx/error.log

# Ensure correct owner (nginx user in official nginx image)
chown -R nginx:nginx /var/log/nginx
chmod 644 /var/log/nginx/*.log


# ---- Install mkcert if not already installed ----
if ! command -v mkcert >/dev/null 2>&1; then
    echo "[*] Installing mkcert..."
    apt-get update
    apt-get install -y wget libnss3-tools

    wget -O /usr/local/bin/mkcert \
        https://github.com/FiloSottile/mkcert/releases/latest/download/mkcert-v1.4.4-linux-amd64
    chmod +x /usr/local/bin/mkcert

    # Generate local CA if not already present
    mkcert -install
fi

# ---- Generate SSL certs ---- 
if [ ! -d /etc/nginx/secrets ]; then
    echo "[*] Creating /etc/nginx/secrets directory..."
    mkdir -p /etc/nginx/secrets
fi

if [ ! -f /etc/nginx/secrets/credentials.pem ] || [ ! -f /etc/nginx/secrets/credentials-key.pem ]; then
    echo "[*] Generating SSL certificates..."
    mkcert -key-file /etc/nginx/secrets/credentials-key.pem \
           -cert-file /etc/nginx/secrets/credentials.pem \
           "localhost"
else
    echo "[*] Certificates already exist, skipping generation."
fi

# ---- Start Nginx ----
exec nginx -g 'daemon off;'