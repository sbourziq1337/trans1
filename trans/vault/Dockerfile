FROM debian:bullseye-slim

WORKDIR /vault

# Install dependencies (including unzip)
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
    wget ca-certificates unzip libcap2 libffi7 libgmp10 libssl1.1 libsystemd0 libunistring2 \
 && rm -rf /var/lib/apt/lists/*

# Download and install Vault (1.8.0 as you requested)
RUN wget -q https://releases.hashicorp.com/vault/1.8.0/vault_1.8.0_linux_amd64.zip \
 && unzip vault_1.8.0_linux_amd64.zip \
 && mv vault /usr/local/bin/vault \
 && rm vault_1.8.0_linux_amd64.zip

# Verify installation (will run at build time)
RUN /usr/local/bin/vault --version

# expose port
EXPOSE 8200

COPY . .

# copy entrypoint/start scripts
COPY start.sh /usr/local/bin/start.sh
RUN chmod +x /usr/local/bin/start.sh

# default command
CMD ["/usr/local/bin/start.sh"]
