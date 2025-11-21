# multi-stage Dockerfile: builder -> runtime
ARG NGINX_VERSION=1.26.2
FROM debian:bullseye AS builder
ARG NGINX_VERSION
ENV NGINX_VERSION=${NGINX_VERSION}
ENV DEBIAN_FRONTEND=noninteractive
WORKDIR /opt

# Install build deps
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    build-essential git autoconf automake libtool pkg-config cmake \
    libpcre3-dev libpcre2-dev libssl-dev zlib1g-dev libxml2-dev libyajl-dev \
    libcurl4-openssl-dev curl \
    libgeoip-dev libmaxminddb-dev \
    liblmdb-dev liblua5.3-dev ssdeep libfuzzy-dev \
    wget ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Copy and run the build script
COPY build-ModSecurity.sh /tmp/build-ModSecurity.sh
RUN chmod +x /tmp/build-ModSecurity.sh && \
    NGINX_VERSION=${NGINX_VERSION} /tmp/build-ModSecurity.sh

# Download OWASP Core Rule Set
RUN git clone --depth 1 https://github.com/coreruleset/coreruleset.git /opt/coreruleset && \
    cd /opt/coreruleset && \
    mv crs-setup.conf.example crs-setup.conf && \
    mv rules/REQUEST-900-EXCLUSION-RULES-BEFORE-CRS.conf.example rules/REQUEST-900-EXCLUSION-RULES-BEFORE-CRS.conf && \
    mv rules/RESPONSE-999-EXCLUSION-RULES-AFTER-CRS.conf.example rules/RESPONSE-999-EXCLUSION-RULES-AFTER-CRS.conf

# Final runtime image
FROM nginx:${NGINX_VERSION} AS runtime

# Install runtime dependencies + git for CRS
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    libpcre2-8-0 libyajl2 libxml2 libcurl4 libgeoip1 libmaxminddb0 \
    liblmdb0 liblua5.3-0 ssdeep libfuzzy2 \
    && rm -rf /var/lib/apt/lists/*

# Create directory structure
RUN mkdir -p /etc/nginx/modules /etc/nginx/modsecurity /var/log/nginx /etc/nginx/secrets

# Copy built module AND ModSecurity libraries
COPY --from=builder /etc/nginx/modules/ngx_http_modsecurity_module.so /etc/nginx/modules/
COPY --from=builder /usr/local/modsecurity/lib/libmodsecurity.so* /usr/local/lib/

# Copy OWASP CRS from builder
COPY --from=builder /opt/coreruleset /etc/nginx/modsecurity/crs

# Update library cache
RUN ldconfig

# Add module loading to main nginx.conf
RUN sed -i '1i load_module /etc/nginx/modules/ngx_http_modsecurity_module.so;' /etc/nginx/nginx.conf

# Setup permissions
RUN mkdir -p /var/log/modsecurity && \
    chown -R nginx:nginx /var/log/modsecurity

# Copy configs and scripts
COPY default.conf /etc/nginx/conf.d/default.conf
COPY modsecurity.conf /etc/nginx/modsecurity/modsecurity.conf
COPY run-nginx.sh /usr/local/bin/run-nginx.sh
RUN chmod +x /usr/local/bin/run-nginx.sh

EXPOSE 80 443
ENTRYPOINT ["/usr/local/bin/run-nginx.sh"]